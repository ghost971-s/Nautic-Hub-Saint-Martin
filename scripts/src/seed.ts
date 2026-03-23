import { db, categoriesTable, providersTable, listingsTable } from "@workspace/db";

async function seed() {
  console.log("Seeding SXM Nautic Center database...");

  await db.delete(listingsTable);
  await db.delete(providersTable);
  await db.delete(categoriesTable);

  const categories = await db
    .insert(categoriesTable)
    .values([
      {
        slug: "boat-rentals-charters",
        nameEn: "Boat Rentals & Charters",
        nameFr: "Location & Charters de Bateaux",
        nameEs: "Alquiler y Chárter de Barcos",
        nameNl: "Bootverhuur & Charters",
        icon: "Ship",
        serviceTypes: ["Rental", "Charter"],
      },
      {
        slug: "repair-maintenance",
        nameEn: "Repair & Maintenance",
        nameFr: "Réparation & Maintenance",
        nameEs: "Reparación y Mantenimiento",
        nameNl: "Reparatie & Onderhoud",
        icon: "Wrench",
        serviceTypes: ["Repair", "Maintenance"],
      },
      {
        slug: "chandlery-fitting",
        nameEn: "Chandlery & Fitting",
        nameFr: "Accastillage & Équipement",
        nameEs: "Ferretería Náutica",
        nameNl: "Scheepvaartbenodigdheden",
        icon: "Package",
        serviceTypes: ["Chandlery"],
      },
      {
        slug: "spare-parts-sales",
        nameEn: "Spare Parts Sales",
        nameFr: "Vente de Pièces Détachées",
        nameEs: "Venta de Piezas de Repuesto",
        nameNl: "Verkoop van Reserveonderdelen",
        icon: "Settings",
        serviceTypes: ["Parts"],
      },
    ])
    .returning();

  console.log(`Inserted ${categories.length} categories`);

  const [rental, repair, chandlery, parts] = categories;

  const providers = await db
    .insert(providersTable)
    .values([
      {
        companyName: "Caribbean Blue Charters",
        taxId: "FR12345678901",
        location: "Simpson Bay",
        address: "Simpson Bay Marina, Unit 12",
        phone: "+590 690 123 456",
        email: "info@caribbluecharters.com",
        website: "https://caribbluecharters.com",
        categoryId: rental.id,
        serviceTypes: ["Rental", "Charter"],
        descriptionEn: "Premium yacht and catamaran rentals in Simpson Bay. Day trips and weekly charters available.",
        descriptionFr: "Location de yachts et catamarans haut de gamme dans la baie de Simpson. Excursions à la journée et charters à la semaine.",
        descriptionEs: "Alquiler de yates y catamaranes de lujo en Simpson Bay. Excursiones de un día y chárter semanal.",
        descriptionNl: "Premium jacht- en catamaranhuur in Simpson Bay. Dagtochten en weekcharters beschikbaar.",
        verified: true,
      },
      {
        companyName: "Marigot Jet Ski Center",
        taxId: "FR98765432100",
        location: "Marigot",
        address: "Port de Marigot, Quai B",
        phone: "+590 590 987 654",
        email: "contact@marigotjetski.com",
        categoryId: rental.id,
        serviceTypes: ["Rental"],
        descriptionEn: "Jet ski and water sports equipment rentals directly from Marigot port.",
        descriptionFr: "Location de jet skis et équipements de sports nautiques depuis le port de Marigot.",
        descriptionEs: "Alquiler de motos de agua y equipos de deportes acuáticos desde el puerto de Marigot.",
        descriptionNl: "Jet ski en watersportuitrusting verhuur vanuit de haven van Marigot.",
        verified: true,
      },
      {
        companyName: "SXM Marine Repair",
        taxId: "SXM-TAX-00123",
        location: "Cole Bay",
        address: "Cole Bay Industrial Zone, Unit 5",
        phone: "+1 721 542 1234",
        email: "repairs@sxmmarine.com",
        website: "https://sxmmarine.com",
        categoryId: repair.id,
        serviceTypes: ["Repair", "Maintenance"],
        descriptionEn: "Full-service marine repair: engines, electrical systems, hull painting and osmosis treatment.",
        descriptionFr: "Réparation marine complète : moteurs, systèmes électriques, peinture carène et traitement osmose.",
        descriptionEs: "Reparación marina completa: motores, sistemas eléctricos, pintura de casco y tratamiento de ósmosis.",
        descriptionNl: "Volledige scheepsreparatie: motoren, elektrische systemen, rompbeschildering en osmosebehandeling.",
        verified: true,
      },
      {
        companyName: "Oyster Pond Boatworks",
        location: "Oyster Pond",
        address: "Oyster Pond Marina, Dock 3",
        phone: "+1 721 543 5678",
        email: "info@oysterpond-boatworks.com",
        categoryId: repair.id,
        serviceTypes: ["Repair", "Maintenance"],
        descriptionEn: "Specialized in fiberglass repairs, anti-fouling, and mechanical overhaul for all boat types.",
        descriptionFr: "Spécialisé en réparations fibre de verre, antifouling et révision mécanique pour tous types de bateaux.",
        descriptionEs: "Especializado en reparaciones de fibra de vidrio, antifouling y revisión mecánica para todos los tipos de barcos.",
        descriptionNl: "Gespecialiseerd in glasvezelreparaties, antifouling en mechanische revisie voor alle boottypen.",
        verified: false,
      },
      {
        companyName: "Le Bon Accastillage",
        taxId: "FR55566677788",
        location: "Marigot",
        address: "Rue de Hollande 14, Marigot",
        phone: "+590 590 299 100",
        email: "ventes@bonaccastillage.com",
        categoryId: chandlery.id,
        serviceTypes: ["Chandlery"],
        descriptionEn: "Complete chandlery with deck hardware, safety equipment, navigation instruments and clothing.",
        descriptionFr: "Shipchandler complet : quincaillerie de pont, équipements de sécurité, instruments de navigation et vêtements.",
        descriptionEs: "Ferretería náutica completa: herrajes de cubierta, equipos de seguridad, instrumentos de navegación y ropa.",
        descriptionNl: "Complete scheepswinkel met dekbeslag, veiligheidsuitrusting, navigatie-instrumenten en kleding.",
        verified: true,
      },
      {
        companyName: "Grand Case Marine Parts",
        location: "Grand Case",
        address: "Boulevard de Grand Case 7",
        phone: "+590 690 445 566",
        email: "parts@gcmarineparts.com",
        categoryId: parts.id,
        serviceTypes: ["Parts"],
        descriptionEn: "Outboard motors, spare engine parts, marine electronics, pumps and filters for all major brands.",
        descriptionFr: "Moteurs hors-bord, pièces moteur, électronique marine, pompes et filtres pour toutes grandes marques.",
        descriptionEs: "Motores fuera de borda, piezas de motor, electrónica marina, bombas y filtros para todas las marcas principales.",
        descriptionNl: "Buitenboordmotoren, reserveonderdelen, mariene elektronica, pompen en filters voor alle grote merken.",
        verified: true,
      },
    ])
    .returning();

  console.log(`Inserted ${providers.length} providers`);

  const [cbc, , , , , gcmp] = providers;
  const cbcId = cbc.id;
  const gcmpId = gcmp.id;

  const listings = await db
    .insert(listingsTable)
    .values([
      {
        providerId: cbcId,
        serviceType: "Charter",
        nameEn: "Lagoon 42 Catamaran",
        nameFr: "Catamaran Lagoon 42",
        nameEs: "Catamarán Lagoon 42",
        nameNl: "Lagoon 42 Catamaran",
        descriptionEn: "Spacious 42ft catamaran, perfect for island-hopping around Saint-Martin. Sleeps 8.",
        descriptionFr: "Catamaran 42 pieds spacieux, idéal pour naviguer autour de Saint-Martin. Capacité 8 personnes.",
        descriptionEs: "Amplio catamarán de 42 pies, perfecto para ir de isla en isla alrededor de Saint-Martin. Duerme 8.",
        descriptionNl: "Ruime 42ft catamaran, perfect voor eilandhoppen rond Saint-Martin. Slaapplaats voor 8.",
        pricePerDay: "850",
        currency: "EUR",
        available: true,
        specs: { length: "42ft", capacity: 8, engine: "2x Volvo 45HP", cabins: 4 },
      },
      {
        providerId: cbcId,
        serviceType: "Rental",
        nameEn: "Beneteau Oceanis 38",
        nameFr: "Voilier Beneteau Oceanis 38",
        nameEs: "Velero Beneteau Oceanis 38",
        nameNl: "Beneteau Oceanis 38 Zeilboot",
        descriptionEn: "Classic sailing yacht for day rentals or multi-day adventures.",
        descriptionFr: "Voilier classique pour location journalière ou aventures multi-jours.",
        descriptionEs: "Velero clásico para alquiler diario o aventuras de varios días.",
        descriptionNl: "Klassisch zeilboot voor dagverhuur of meerdaagse avonturen.",
        pricePerDay: "450",
        currency: "EUR",
        available: true,
        specs: { length: "38ft", capacity: 6, engine: "Yanmar 40HP", cabins: 2 },
      },
      {
        providerId: gcmpId,
        serviceType: "Parts",
        nameEn: "Yamaha F150 Outboard Motor",
        nameFr: "Moteur Hors-bord Yamaha F150",
        nameEs: "Motor Fuera de Borda Yamaha F150",
        nameNl: "Yamaha F150 Buitenboordmotor",
        descriptionEn: "Brand new Yamaha F150 4-stroke outboard, 150HP. Includes 2-year warranty.",
        descriptionFr: "Nouveau moteur hors-bord Yamaha F150 4 temps, 150CV. Garantie 2 ans incluse.",
        descriptionEs: "Motor fuera de borda Yamaha F150 4 tiempos nuevo, 150CV. Incluye garantía de 2 años.",
        descriptionNl: "Nieuw Yamaha F150 4-takt buitenboordmotor, 150PK. Inclusief 2 jaar garantie.",
        pricePerDay: null,
        currency: "EUR",
        available: true,
        specs: { brand: "Yamaha", model: "F150", hp: 150, stroke: "4-stroke" },
      },
      {
        providerId: gcmpId,
        serviceType: "Parts",
        nameEn: "Garmin ECHOMAP UHD 73cv",
        nameFr: "Sondeur GPS Garmin ECHOMAP UHD 73cv",
        nameEs: "GPS Sonda Garmin ECHOMAP UHD 73cv",
        nameNl: "Garmin ECHOMAP UHD 73cv GPS Dieptemeter",
        descriptionEn: "Chartplotter and CHIRP sonar combo, 7\" screen, includes transducer.",
        descriptionFr: "Combo traceur de cartes et sonar CHIRP, écran 7\", transducteur inclus.",
        descriptionEs: "Combo trazador de cartas y sonar CHIRP, pantalla 7\", incluye transductor.",
        descriptionNl: "Kaartplotter en CHIRP sonar combo, 7\" scherm, inclusief transducer.",
        pricePerDay: null,
        currency: "EUR",
        available: true,
        specs: { brand: "Garmin", model: "ECHOMAP UHD 73cv", screen: "7 inch" },
      },
    ])
    .returning();

  console.log(`Inserted ${listings.length} listings`);
  console.log("Seed complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
