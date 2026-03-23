import { Router, type IRouter } from "express";
import { db, providersTable, listingsTable, insertProviderSchema } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import { ListProvidersQueryParams, CreateProviderBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/providers", async (req, res) => {
  try {
    const params = ListProvidersQueryParams.parse(req.query);
    const conditions = [];

    if (params.categoryId !== undefined) {
      conditions.push(eq(providersTable.categoryId, params.categoryId));
    }
    if (params.location) {
      conditions.push(eq(providersTable.location, params.location as string));
    }

    const rows = await db
      .select()
      .from(providersTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    let result = rows;
    if (params.serviceType) {
      result = rows.filter((r) =>
        Array.isArray(r.serviceTypes) && (r.serviceTypes as string[]).includes(params.serviceType as string)
      );
    }

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list providers");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/providers", async (req, res) => {
  try {
    const body = CreateProviderBody.parse(req.body);
    const input = insertProviderSchema.parse({
      companyName: body.companyName,
      taxId: body.taxId,
      location: body.location,
      address: body.address,
      phone: body.phone,
      email: body.email,
      website: body.website,
      categoryId: body.categoryId,
      serviceTypes: body.serviceTypes ?? [],
      descriptionEn: body.descriptionEn,
      descriptionFr: body.descriptionFr,
      descriptionEs: body.descriptionEs,
      descriptionNl: body.descriptionNl,
    });

    const [created] = await db.insert(providersTable).values(input).returning();
    res.status(201).json(created);
  } catch (err: any) {
    req.log.error({ err }, "Failed to create provider");
    if (err?.issues) {
      res.status(400).json({ error: "Validation failed", details: JSON.stringify(err.issues) });
    } else {
      res.status(500).json({ error: "Internal server error" });
    }
  }
});

router.get("/providers/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    const [provider] = await db
      .select()
      .from(providersTable)
      .where(eq(providersTable.id, id));

    if (!provider) {
      res.status(404).json({ error: "Provider not found" });
      return;
    }

    const listings = await db
      .select()
      .from(listingsTable)
      .where(eq(listingsTable.providerId, id));

    res.json({ ...provider, listings });
  } catch (err) {
    req.log.error({ err }, "Failed to get provider");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
