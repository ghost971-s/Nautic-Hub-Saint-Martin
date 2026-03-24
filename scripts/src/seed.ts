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
      // ─── BOAT RENTALS & CHARTERS ───────────────────────────────────────
      {
        companyName: "The Moorings Saint-Martin",
        taxId: "SXM-TM-00101",
        location: "Simpson Bay",
        address: "Simpson Bay Marina, Welfare Road, Sint Maarten",
        phone: "+1 721 544 2374",
        email: "sxm@moorings.com",
        website: "https://www.moorings.com",
        categoryId: rental.id,
        serviceTypes: ["Charter"],
        descriptionEn: "World-renowned charter company offering bareboat and crewed catamaran and monohull charters from Simpson Bay Marina. Expert base team on-site.",
        descriptionFr: "Société de charter de renommée mondiale proposant des catamarans et monocoques en bareboat ou avec équipage depuis la marina de Simpson Bay.",
        descriptionEs: "Empresa de chárter de renombre mundial que ofrece catamaranes y monocascos en bareboat o con tripulación desde Simpson Bay Marina.",
        descriptionNl: "Wereldberoemde chartermaatschappij met bareboat en bemande catamaran- en monorompcharters vanuit Simpson Bay Marina.",
        verified: true,
      },
      {
        companyName: "Dream Yacht Charter SXM",
        taxId: "SXM-DYC-00202",
        location: "Simpson Bay",
        address: "Port de Plaisance Marina, Cole Bay, Sint Maarten",
        phone: "+1 721 544 3700",
        email: "sxm@dreamyachtcharter.com",
        website: "https://www.dreamyachtcharter.com",
        categoryId: rental.id,
        serviceTypes: ["Charter"],
        descriptionEn: "One of the largest charter fleets in the Caribbean, offering bareboat, skippered and crewed yacht charters. Over 50 yachts based in St. Martin.",
        descriptionFr: "L'une des plus grandes flottes de charter des Caraïbes, avec des voiliers en bareboat, avec skipper ou équipage. Plus de 50 unités basées à Saint-Martin.",
        descriptionEs: "Una de las flotas de chárter más grandes del Caribe, con barcos en bareboat, con patrón o tripulación. Más de 50 unidades en Sint Maarten.",
        descriptionNl: "Een van de grootste charters in het Caribisch gebied, met bareboat, schipper en bemande jachten. Meer dan 50 boten in Sint Maarten.",
        verified: true,
      },
      {
        companyName: "Captain Oliver's Resort & Marina",
        taxId: "SXM-CO-00303",
        location: "Oyster Pond",
        address: "Oyster Pond Bay Road, Saint Martin 97150",
        phone: "+590 590 87 40 26",
        email: "info@captainolivers.com",
        website: "https://www.captainolivers.com",
        categoryId: rental.id,
        serviceTypes: ["Rental", "Charter"],
        descriptionEn: "Family-run marina and resort on the border of French and Dutch Saint-Martin. Day charter boats, fishing trips and motorboat rentals available.",
        descriptionFr: "Marina familiale à la frontière franco-hollandaise de Saint-Martin. Location de bateaux à la journée, sorties pêche et location de vedettes.",
        descriptionEs: "Marina familiar en la frontera de Saint-Martin francés y holandés. Chárter de un día, excursiones de pesca y alquiler de lanchas.",
        descriptionNl: "Familiemarina op de grens van Frans en Nederlands Saint-Martin. Dagjescharters, visserstochtjes en motorboothuur beschikbaar.",
        verified: true,
      },
      {
        companyName: "Island Bird Sailing",
        taxId: "FR97150-IBS-01",
        location: "Marigot",
        address: "Port de Marigot, Quai des Croisières, 97150 Saint-Martin",
        phone: "+590 690 30 12 45",
        email: "contact@islandbirdsailing.com",
        website: "https://www.islandbirdsailing.com",
        categoryId: rental.id,
        serviceTypes: ["Rental", "Charter"],
        descriptionEn: "Day sails and sunset cruises around Saint-Martin, Anguilla, and the nearby islands. Catamarans and sailboats available with experienced local crew.",
        descriptionFr: "Sorties en voilier à la journée et croisières coucher de soleil autour de Saint-Martin, Anguilla et les îles voisines. Catamarans et voiliers avec équipage local expérimenté.",
        descriptionEs: "Veladas y cruceros al atardecer alrededor de Saint-Martin, Anguila y las islas cercanas. Catamaranes y veleros con tripulación local experimentada.",
        descriptionNl: "Dagtochten en zonsondergangscruises rond Saint-Martin, Anguilla en nabijgelegen eilanden. Catamarans en zeilboten met ervaren lokale bemanning.",
        verified: true,
      },
      {
        companyName: "Lagoon Sail SXM",
        taxId: "FR97150-LS-02",
        location: "Marigot",
        address: "Marina Fort Louis, Marigot, 97150 Saint-Martin",
        phone: "+590 690 75 88 20",
        email: "reservation@lagoonsail.com",
        website: "https://www.lagoonsail.com",
        categoryId: rental.id,
        serviceTypes: ["Rental", "Charter"],
        descriptionEn: "Lagoon catamaran specialist based at Marina Fort Louis. Half-day, full-day and weekly charters. Snorkeling equipment included.",
        descriptionFr: "Spécialiste du catamaran Lagoon basé à la Marina Fort Louis. Demi-journée, journée et charters à la semaine. Équipement de snorkeling inclus.",
        descriptionEs: "Especialista en catamaranes Lagoon en Marina Fort Louis. Medias jornadas, jornadas completas y chárter semanal. Equipo de snorkel incluido.",
        descriptionNl: "Lagoon catamaranspecialist gevestigd in Marina Fort Louis. Halve dag, hele dag en weekcharters. Snorkelapparatuur inbegrepen.",
        verified: false,
      },

      // ─── REPAIR & MAINTENANCE ──────────────────────────────────────────
      {
        companyName: "SXM Yacht Services",
        taxId: "SXM-YS-00401",
        location: "Cole Bay",
        address: "Bobby's Marina Road, Cole Bay, Sint Maarten",
        phone: "+1 721 542 0062",
        email: "info@sxmyachtservices.com",
        website: "https://www.sxmyachtservices.com",
        categoryId: repair.id,
        serviceTypes: ["Repair", "Maintenance"],
        descriptionEn: "Full-service yacht repair and maintenance. Specializes in diesel engines, electrical systems, rigging, and hull work. Haul-out facility available.",
        descriptionFr: "Réparation et maintenance complètes de voiliers. Spécialisé dans les moteurs diesel, l'électricité, le gréement et la carène. Aire de carénage disponible.",
        descriptionEs: "Reparación y mantenimiento completo de yates. Especializado en motores diésel, sistemas eléctricos, jarcia y casco. Varadero disponible.",
        descriptionNl: "Volledig jachtreparatie en -onderhoud. Gespecialiseerd in dieselmotoren, elektrische systemen, takelagerie en rompwerk. Helling beschikbaar.",
        verified: true,
      },
      {
        companyName: "Marine Tech SXM",
        taxId: "SXM-MT-00502",
        location: "Simpson Bay",
        address: "Airport Road 12, Simpson Bay, Sint Maarten",
        phone: "+1 721 545 3388",
        email: "marinetech@sintmaarten.net",
        categoryId: repair.id,
        serviceTypes: ["Repair", "Maintenance"],
        descriptionEn: "Marine electronics installation and repair: chart plotters, VHF, AIS, autopilot, solar panels. Certified Garmin and Furuno service center.",
        descriptionFr: "Installation et réparation d'électronique marine : traceurs, VHF, AIS, pilote automatique, panneaux solaires. Centre agréé Garmin et Furuno.",
        descriptionEs: "Instalación y reparación de electrónica marina: trazadores, VHF, AIS, piloto automático, paneles solares. Centro autorizado Garmin y Furuno.",
        descriptionNl: "Mariene elektronica installatie en reparatie: kaartplotters, VHF, AIS, automatische piloot, zonnepanelen. Gecertificeerd Garmin en Furuno servicecentrum.",
        verified: true,
      },
      {
        companyName: "Caraïbe Marine Services",
        taxId: "FR97150-CMS-03",
        location: "Marigot",
        address: "Zone Industrielle de Hope Estate, 97150 Saint-Martin",
        phone: "+590 590 51 06 70",
        email: "contact@caraibemarine.com",
        categoryId: repair.id,
        serviceTypes: ["Repair", "Maintenance"],
        descriptionEn: "Mechanical and electrical marine repairs on the French side. Yamaha, Mercury and Suzuki outboard specialist. Anti-fouling and hull painting.",
        descriptionFr: "Réparations mécaniques et électriques marines côté français. Spécialiste Yamaha, Mercury et Suzuki hors-bord. Antifouling et peinture carène.",
        descriptionEs: "Reparaciones mecánicas y eléctricas marinas en el lado francés. Especialista en fuerabordas Yamaha, Mercury y Suzuki. Antifouling y pintura de casco.",
        descriptionNl: "Mechanische en elektrische scheepsreparaties aan de Franse kant. Yamaha, Mercury en Suzuki buitenboordmotor specialist. Antifouling en rompbeschildering.",
        verified: true,
      },

      // ─── CHANDLERY & FITTING ───────────────────────────────────────────
      {
        companyName: "Budget Marine Sint Maarten",
        taxId: "SXM-BM-00601",
        location: "Cole Bay",
        address: "W.G. Buncamper Road 33, Cole Bay, Sint Maarten",
        phone: "+1 721 542 2067",
        email: "sintmaarten@budgetmarine.com",
        website: "https://www.budgetmarine.com",
        categoryId: chandlery.id,
        serviceTypes: ["Chandlery"],
        descriptionEn: "The Caribbean's largest chandlery chain. Extensive stock of deck hardware, safety equipment, anchoring gear, ropes, fenders, navigation instruments and marine clothing.",
        descriptionFr: "La plus grande chaîne de shipchandler des Caraïbes. Large stock de quincaillerie de pont, équipements de sécurité, mouillage, cordages, défenses, instruments de navigation et vêtements marins.",
        descriptionEs: "La cadena de ferretería náutica más grande del Caribe. Amplio stock de herrajes de cubierta, equipos de seguridad, fondeo, cabos, defensas, instrumentos de navegación y ropa náutica.",
        descriptionNl: "De grootste scheepswinkelketen van het Caribisch gebied. Uitgebreide voorraad dekbeslag, veiligheidsuitrusting, ankermateriaal, touw, stootwillen, navigatie-instrumenten en mariene kleding.",
        verified: true,
      },
      {
        companyName: "Island Water World",
        taxId: "SXM-IWW-00702",
        location: "Cole Bay",
        address: "Welfare Road 4, Cole Bay, Sint Maarten",
        phone: "+1 721 542 2313",
        email: "info@islandwaterworld.com",
        website: "https://www.islandwaterworld.com",
        categoryId: chandlery.id,
        serviceTypes: ["Chandlery"],
        descriptionEn: "Well-stocked chandlery and water sports store. Snorkeling, diving, fishing, and sailing equipment. Paints, varnishes, adhesives and all maintenance products.",
        descriptionFr: "Shipchandler et magasin de sports nautiques bien achalandé. Équipements de snorkeling, plongée, pêche et voile. Peintures, vernis, colles et tous produits d'entretien.",
        descriptionEs: "Ferretería náutica y tienda de deportes acuáticos bien surtida. Equipos de snorkel, buceo, pesca y vela. Pinturas, barnices, adhesivos y todos los productos de mantenimiento.",
        descriptionNl: "Goed gesorteerde scheepswinkel en watersportwinkel. Snorkel-, duik-, vis- en zeiluitrusting. Verven, vernissen, lijmen en alle onderhoudsproducten.",
        verified: true,
      },

      // ─── SPARE PARTS SALES ─────────────────────────────────────────────
      {
        companyName: "Dockside Management & Parts",
        taxId: "SXM-DMP-00801",
        location: "Simpson Bay",
        address: "Simpson Bay Lagoon, Airport Road, Sint Maarten",
        phone: "+1 721 544 5096",
        email: "parts@docksidemanagement.com",
        website: "https://www.docksidemanagement.com",
        categoryId: parts.id,
        serviceTypes: ["Parts"],
        descriptionEn: "Marine parts specialist: outboard and inboard engines, propellers, steering systems, pumps, filters, and marine electronics. Fast worldwide ordering service.",
        descriptionFr: "Spécialiste en pièces marines : moteurs hors-bord et in-bord, hélices, systèmes de direction, pompes, filtres et électronique marine. Service de commande mondial rapide.",
        descriptionEs: "Especialista en piezas marinas: motores fueraborda e intraborda, hélices, sistemas de dirección, bombas, filtros y electrónica marina. Servicio de pedido mundial rápido.",
        descriptionNl: "Marine onderdelen specialist: buiten- en inboordmotoren, schroeven, stuursystemen, pompen, filters en mariene elektronica. Snelle wereldwijde bestelservice.",
        verified: true,
      },
      {
        companyName: "Sint Maarten Marine Supply",
        taxId: "SXM-SMS-00902",
        location: "Simpson Bay",
        address: "Welfare Road 7, Simpson Bay, Sint Maarten",
        phone: "+1 721 545 2221",
        email: "supply@sxmmarinesupply.com",
        categoryId: parts.id,
        serviceTypes: ["Parts"],
        descriptionEn: "Distributor for Yamaha, Mercury, Volvo Penta and Johnson outboard parts. Genuine OEM parts in stock. Custom orders within 3–5 business days.",
        descriptionFr: "Distributeur de pièces Yamaha, Mercury, Volvo Penta et Johnson hors-bord. Pièces OEM d'origine en stock. Commandes spéciales sous 3 à 5 jours ouvrés.",
        descriptionEs: "Distribuidor de piezas Yamaha, Mercury, Volvo Penta y Johnson para fuerabordas. Piezas OEM originales en stock. Pedidos personalizados en 3-5 días hábiles.",
        descriptionNl: "Distributeur van Yamaha, Mercury, Volvo Penta en Johnson buitenboordmotor onderdelen. Originele OEM-onderdelen op voorraad. Speciale bestellingen binnen 3-5 werkdagen.",
        verified: true,
      },
    ])
    .returning();

  console.log(`Inserted ${providers.length} providers`);

  // Grab references by company name
  const moorings = providers.find(p => p.companyName === "The Moorings Saint-Martin")!;
  const dreamYacht = providers.find(p => p.companyName === "Dream Yacht Charter SXM")!;
  const islandBird = providers.find(p => p.companyName === "Island Bird Sailing")!;
  const dockside = providers.find(p => p.companyName === "Dockside Management & Parts")!;
  const smsSupply = providers.find(p => p.companyName === "Sint Maarten Marine Supply")!;

  const listings = await db
    .insert(listingsTable)
    .values([
      // The Moorings listings
      {
        providerId: moorings.id,
        serviceType: "Charter",
        nameEn: "Moorings 4500.4 Catamaran",
        nameFr: "Catamaran Moorings 4500.4",
        nameEs: "Catamarán Moorings 4500.4",
        nameNl: "Moorings 4500.4 Catamaran",
        descriptionEn: "45ft performance catamaran, 4 cabins, 4 heads, sleeps 8. Air-conditioned, generator, watermaker, full sailing equipment included.",
        descriptionFr: "Catamaran performant de 45 pieds, 4 cabines, 4 salles de bain, capacité 8 personnes. Climatisation, groupe électrogène, dessalinisateur, voilure complète.",
        descriptionEs: "Catamarán de 45 pies, 4 cabinas, 4 baños, para 8 personas. Aire acondicionado, generador, osmotizador, equipo de vela completo.",
        descriptionNl: "45ft prestatiecatamaran, 4 hutten, 4 badkamers, slaapt 8. Airconditioning, generator, watermaker, volledig zeiltuig inbegrepen.",
        pricePerDay: "1200",
        currency: "USD",
        available: true,
        specs: { length: "45ft", cabins: 4, capacity: 8, engine: "2x Yanmar 57HP", watermaker: true, ac: true },
      },
      {
        providerId: moorings.id,
        serviceType: "Charter",
        nameEn: "Moorings 3800 Monohull",
        nameFr: "Monocoque Moorings 3800",
        nameEs: "Monocasco Moorings 3800",
        nameNl: "Moorings 3800 Monorompjacht",
        descriptionEn: "38ft sailing yacht, 3 cabins, 2 heads. Perfect for couples or small families. Easy to handle for less experienced sailors.",
        descriptionFr: "Voilier 38 pieds, 3 cabines, 2 salles de bain. Idéal pour les couples ou les petites familles. Facile à manœuvrer pour les navigateurs moins expérimentés.",
        descriptionEs: "Velero de 38 pies, 3 cabinas, 2 baños. Perfecto para parejas o familias pequeñas. Fácil de manejar para navegantes menos experimentados.",
        descriptionNl: "38ft zeilboot, 3 hutten, 2 badkamers. Perfect voor stellen of kleine gezinnen. Gemakkelijk te hanteren voor minder ervaren zeilers.",
        pricePerDay: "650",
        currency: "USD",
        available: true,
        specs: { length: "38ft", cabins: 3, capacity: 6, engine: "Yanmar 40HP" },
      },
      // Dream Yacht Charter listings
      {
        providerId: dreamYacht.id,
        serviceType: "Charter",
        nameEn: "Lagoon 42 — Bareboat",
        nameFr: "Lagoon 42 — Bareboat",
        nameEs: "Lagoon 42 — Bareboat",
        nameNl: "Lagoon 42 — Bareboat",
        descriptionEn: "Iconic Lagoon 42 catamaran. 4 double cabins, 4 bathrooms. Ideal for a group of 8. All safety equipment provided.",
        descriptionFr: "Iconique catamaran Lagoon 42. 4 cabines doubles, 4 salles de bain. Idéal pour un groupe de 8 personnes. Tout l'équipement de sécurité fourni.",
        descriptionEs: "Icónico catamarán Lagoon 42. 4 cabinas dobles, 4 baños. Ideal para grupos de 8 personas. Todo el equipo de seguridad incluido.",
        descriptionNl: "Iconische Lagoon 42 catamaran. 4 dubbele hutten, 4 badkamers. Ideaal voor een groep van 8. Alle veiligheidsuitrusting meegeleverd.",
        pricePerDay: "950",
        currency: "EUR",
        available: true,
        specs: { length: "42ft", cabins: 4, capacity: 8, engine: "2x Volvo 45HP" },
      },
      // Island Bird listings
      {
        providerId: islandBird.id,
        serviceType: "Charter",
        nameEn: "Full-Day Sail to Pinel Island & Tintamarre",
        nameFr: "Voile à la journée — Îlet Pinel & Tintamarre",
        nameEs: "Vela de día completo — Isla Pinel y Tintamarre",
        nameNl: "Volledige dag zeilen — Pinel Island & Tintamarre",
        descriptionEn: "Day sail to Pinel Island and uninhabited Tintamarre. Lunch, snorkeling gear and drinks included. Departs from Marigot at 9am.",
        descriptionFr: "Sortie en mer vers l'îlet Pinel et Tintamarre, île déserte. Déjeuner, matériel de snorkeling et boissons inclus. Départ de Marigot à 9h.",
        descriptionEs: "Velada al islote Pinel y la deshabitada Tintamarre. Almuerzo, equipo de snorkel y bebidas incluidos. Sale de Marigot a las 9h.",
        descriptionNl: "Dagtocht naar Pinel Island en het onbewoonde Tintamarre. Lunch, snorkelspullen en drankjes inbegrepen. Vertrekt vanuit Marigot om 9 uur.",
        pricePerDay: "110",
        currency: "EUR",
        available: true,
        specs: { duration: "Full day (8h)", departureTime: "09:00", returnTime: "17:00", maxPassengers: 12, mealIncluded: true },
      },
      // Dockside parts listings
      {
        providerId: dockside.id,
        serviceType: "Parts",
        nameEn: "Yamaha F150 XCA Outboard (150HP)",
        nameFr: "Moteur Hors-bord Yamaha F150 XCA (150CV)",
        nameEs: "Motor Fueraborda Yamaha F150 XCA (150CV)",
        nameNl: "Yamaha F150 XCA Buitenboordmotor (150PK)",
        descriptionEn: "Brand new Yamaha F150 XCA 4-stroke outboard motor. 150HP, fuel injection, electric start. Includes 2-year Yamaha warranty.",
        descriptionFr: "Nouveau moteur hors-bord Yamaha F150 XCA 4 temps. 150CV, injection directe, démarrage électrique. Garantie Yamaha 2 ans incluse.",
        descriptionEs: "Motor fueraborda Yamaha F150 XCA 4 tiempos nuevo. 150CV, inyección electrónica, arranque eléctrico. Garantía Yamaha 2 años incluida.",
        descriptionNl: "Nieuw Yamaha F150 XCA 4-takt buitenboordmotor. 150PK, brandstofinjectie, elektrische start. Inclusief 2 jaar Yamaha garantie.",
        pricePerDay: null,
        currency: "USD",
        available: true,
        specs: { brand: "Yamaha", model: "F150 XCA", hp: 150, stroke: "4-stroke", fuelType: "Gasoline" },
      },
      {
        providerId: dockside.id,
        serviceType: "Parts",
        nameEn: "Garmin GPSMAP 923xsv Chartplotter",
        nameFr: "Traceur GPS Garmin GPSMAP 923xsv",
        nameEs: "Trazador GPS Garmin GPSMAP 923xsv",
        nameNl: "Garmin GPSMAP 923xsv Kaartplotter",
        descriptionEn: "9\" combo chartplotter/sonar with built-in WiFi and Bluechart G3 charts preloaded. Includes GT52HW transducer.",
        descriptionFr: "Combo traceur/sondeur 9\" avec WiFi intégré et cartes Bluechart G3 préchargées. Transducteur GT52HW inclus.",
        descriptionEs: "Combo trazador/sonar de 9\" con WiFi integrado y cartas Bluechart G3 precargadas. Incluye transductor GT52HW.",
        descriptionNl: "9\" combo kaartplotter/sonar met ingebouwde WiFi en voorgeladen Bluechart G3-kaarten. Inclusief GT52HW transducer.",
        pricePerDay: null,
        currency: "USD",
        available: true,
        specs: { brand: "Garmin", model: "GPSMAP 923xsv", screen: "9 inch", wifi: true },
      },
      // Sint Maarten Marine Supply listing
      {
        providerId: smsSupply.id,
        serviceType: "Parts",
        nameEn: "Mercury Verado 250HP Outboard",
        nameFr: "Moteur Hors-bord Mercury Verado 250CV",
        nameEs: "Motor Fueraborda Mercury Verado 250CV",
        nameNl: "Mercury Verado 250PK Buitenboordmotor",
        descriptionEn: "Mercury Verado 250HP 4-stroke supercharged outboard. Smooth, powerful and fuel-efficient. Ideal for center console and sport boats.",
        descriptionFr: "Moteur hors-bord Mercury Verado 250CV, 4 temps suralimenté. Silencieux, puissant et économe en carburant. Idéal pour center console et bateaux sport.",
        descriptionEs: "Motor Mercury Verado 250CV 4 tiempos sobrealimentado. Suave, potente y eficiente en combustible. Ideal para center console y embarcaciones deportivas.",
        descriptionNl: "Mercury Verado 250PK 4-takt supercharged buitenboordmotor. Soepel, krachtig en zuinig. Ideaal voor center console en sportboten.",
        pricePerDay: null,
        currency: "USD",
        available: true,
        specs: { brand: "Mercury", model: "Verado 250", hp: 250, stroke: "4-stroke", supercharged: true },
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
