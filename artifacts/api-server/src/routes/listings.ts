import { Router, type IRouter } from "express";
import { db, listingsTable, insertListingSchema } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { ListListingsQueryParams, CreateListingBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/listings", async (req, res) => {
  try {
    const params = ListListingsQueryParams.parse(req.query);
    const conditions = [];

    if (params.providerId !== undefined) {
      conditions.push(eq(listingsTable.providerId, params.providerId));
    }
    if (params.serviceType) {
      conditions.push(eq(listingsTable.serviceType, params.serviceType as string));
    }

    const rows = await db
      .select()
      .from(listingsTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    res.json(rows);
  } catch (err) {
    req.log.error({ err }, "Failed to list listings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/listings", async (req, res) => {
  try {
    const body = CreateListingBody.parse(req.body);
    const input = insertListingSchema.parse({
      providerId: body.providerId,
      serviceType: body.serviceType,
      nameEn: body.nameEn,
      nameFr: body.nameFr,
      nameEs: body.nameEs,
      nameNl: body.nameNl,
      descriptionEn: body.descriptionEn,
      descriptionFr: body.descriptionFr,
      descriptionEs: body.descriptionEs,
      descriptionNl: body.descriptionNl,
      pricePerDay: body.pricePerDay?.toString(),
      currency: body.currency ?? "EUR",
      available: body.available ?? true,
      imageUrl: body.imageUrl,
      specs: body.specs as Record<string, unknown> | undefined,
    });

    const [created] = await db.insert(listingsTable).values(input).returning();
    res.status(201).json(created);
  } catch (err: any) {
    req.log.error({ err }, "Failed to create listing");
    if (err?.issues) {
      res.status(400).json({ error: "Validation failed", details: JSON.stringify(err.issues) });
    } else {
      res.status(500).json({ error: "Internal server error" });
    }
  }
});

export default router;
