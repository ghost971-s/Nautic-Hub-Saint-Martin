import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "fr" | "es" | "nl";

type Translations = Record<string, string>;
type Dictionary = Record<Language, Translations>;

const DICTIONARY: Dictionary = {
  en: {
    "nav.home": "Home",
    "nav.directory": "Directory",
    "nav.register": "Register Provider",
    "hero.title": "SXM Nautic Center",
    "hero.subtitle": "The 360° Nautical Hub of Saint-Martin",
    "hero.desc": "Find trusted boat rentals, expert repair services, premium chandlery, and spare parts across the island.",
    "hero.cta": "Explore Directory",
    "hero.cta2": "Register Business",
    "categories.title": "Explore by Category",
    "category.rental": "Boat Rentals & Charters",
    "category.rental.desc": "Yachts, catamarans, and jet skis for your perfect day at sea.",
    "category.repair": "Repair & Maintenance",
    "category.repair.desc": "Expert marine mechanics, electrical, and hull maintenance.",
    "category.chandlery": "Chandlery & Fitting",
    "category.chandlery.desc": "Deck equipment, safety gear, and premium nautical supplies.",
    "category.parts": "Spare Parts Sales",
    "category.parts.desc": "Engines, replacement parts, and marine electronics.",
    "directory.title": "Nautical Directory",
    "directory.subtitle": "Find the best marine professionals in Saint-Martin",
    "directory.filter.location": "Filter by Location",
    "directory.filter.category": "Filter by Category",
    "directory.filter.service": "Service Type",
    "directory.search": "Search providers...",
    "directory.empty": "No providers found matching your criteria.",
    "provider.verified": "Verified Professional",
    "provider.contact": "Contact Information",
    "provider.listings": "Available Listings",
    "register.title": "Join the SXM Nautic Network",
    "register.subtitle": "Register your marine business and reach thousands of boating enthusiasts.",
    "register.step1": "Select Category",
    "register.step2": "Company Info",
    "register.step3": "Services",
    "register.step4": "Descriptions",
    "register.step5": "Listings (Optional)",
    "form.next": "Next Step",
    "form.prev": "Previous",
    "form.submit": "Complete Registration",
    "common.loading": "Loading...",
    "common.error": "An error occurred.",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.directory": "Annuaire",
    "nav.register": "Inscription Prestataire",
    "hero.title": "SXM Nautic Center",
    "hero.subtitle": "Le Hub Nautique 360° de Saint-Martin",
    "hero.desc": "Trouvez des locations de bateaux de confiance, des services de réparation experts, de l'accastillage premium et des pièces détachées sur toute l'île.",
    "hero.cta": "Explorer l'Annuaire",
    "hero.cta2": "Inscrire mon entreprise",
    "categories.title": "Explorer par Catégorie",
    "category.rental": "Locations & Charters",
    "category.rental.desc": "Yachts, catamarans et jet-skis pour une journée parfaite en mer.",
    "category.repair": "Réparation & Entretien",
    "category.repair.desc": "Mécaniciens marine experts, électricité et entretien de coque.",
    "category.chandlery": "Accastillage",
    "category.chandlery.desc": "Équipement de pont, matériel de sécurité et fournitures nautiques.",
    "category.parts": "Vente de Pièces",
    "category.parts.desc": "Moteurs, pièces de rechange et électronique marine.",
    "directory.title": "Annuaire Nautique",
    "directory.subtitle": "Trouvez les meilleurs professionnels du nautisme à Saint-Martin",
    "directory.filter.location": "Filtrer par Lieu",
    "directory.filter.category": "Filtrer par Catégorie",
    "directory.filter.service": "Type de Service",
    "directory.search": "Rechercher des prestataires...",
    "directory.empty": "Aucun prestataire trouvé pour ces critères.",
    "provider.verified": "Professionnel Vérifié",
    "provider.contact": "Coordonnées",
    "provider.listings": "Annonces Disponibles",
    "register.title": "Rejoignez le Réseau SXM Nautic",
    "register.subtitle": "Inscrivez votre entreprise maritime et touchez des milliers de passionnés.",
    "register.step1": "Sélectionner la Catégorie",
    "register.step2": "Infos Entreprise",
    "register.step3": "Services",
    "register.step4": "Descriptions",
    "register.step5": "Annonces (Optionnel)",
    "form.next": "Étape Suivante",
    "form.prev": "Précédent",
    "form.submit": "Terminer l'Inscription",
    "common.loading": "Chargement...",
    "common.error": "Une erreur est survenue.",
  },
  es: {
    "nav.home": "Inicio",
    "nav.directory": "Directorio",
    "nav.register": "Registrar Proveedor",
    "hero.title": "SXM Nautic Center",
    "hero.subtitle": "El Centro Náutico 360° de Saint-Martin",
    "hero.desc": "Encuentre alquiler de barcos de confianza, servicios de reparación expertos, efectos navales premium y repuestos en toda la isla.",
    "hero.cta": "Explorar Directorio",
    "hero.cta2": "Registrar Negocio",
    "categories.title": "Explorar por Categoría",
    "category.rental": "Alquiler de Barcos y Charters",
    "category.rental.desc": "Yates, catamaranes y motos de agua para su día perfecto en el mar.",
    "category.repair": "Reparación y Mantenimiento",
    "category.repair.desc": "Mecánicos marinos expertos, electricidad y mantenimiento de cascos.",
    "category.chandlery": "Efectos Navales",
    "category.chandlery.desc": "Equipamiento de cubierta, equipo de seguridad y suministros náuticos.",
    "category.parts": "Venta de Repuestos",
    "category.parts.desc": "Motores, repuestos y electrónica marina.",
    "directory.title": "Directorio Náutico",
    "directory.subtitle": "Encuentre los mejores profesionales marinos en Saint-Martin",
    "directory.filter.location": "Filtrar por Ubicación",
    "directory.filter.category": "Filtrar por Categoría",
    "directory.filter.service": "Tipo de Servicio",
    "directory.search": "Buscar proveedores...",
    "directory.empty": "No se encontraron proveedores que coincidan con sus criterios.",
    "provider.verified": "Profesional Verificado",
    "provider.contact": "Información de Contacto",
    "provider.listings": "Anuncios Disponibles",
    "register.title": "Únase a la Red SXM Nautic",
    "register.subtitle": "Registre su negocio marino y llegue a miles de entusiastas de la navegación.",
    "register.step1": "Seleccionar Categoría",
    "register.step2": "Info de la Empresa",
    "register.step3": "Servicios",
    "register.step4": "Descripciones",
    "register.step5": "Anuncios (Opcional)",
    "form.next": "Siguiente Paso",
    "form.prev": "Anterior",
    "form.submit": "Completar Registro",
    "common.loading": "Cargando...",
    "common.error": "Ocurrió un error.",
  },
  nl: {
    "nav.home": "Home",
    "nav.directory": "Gids",
    "nav.register": "Aanbieder Registreren",
    "hero.title": "SXM Nautic Center",
    "hero.subtitle": "Het 360° Nautische Centrum van Sint-Maarten",
    "hero.desc": "Vind betrouwbare bootverhuur, deskundige reparatiediensten, premium scheepsuitrusting en reserveonderdelen over het hele eiland.",
    "hero.cta": "Verken Gids",
    "hero.cta2": "Bedrijf Registreren",
    "categories.title": "Verken op Categorie",
    "category.rental": "Bootverhuur & Charters",
    "category.rental.desc": "Jachten, catamarans en jetski's voor uw perfecte dag op zee.",
    "category.repair": "Reparatie & Onderhoud",
    "category.repair.desc": "Deskundige scheepswerktuigkundigen, elektriciteit en romponderhoud.",
    "category.chandlery": "Scheepsuitrusting",
    "category.chandlery.desc": "Dekuitrusting, veiligheidsuitrusting en nautische benodigdheden.",
    "category.parts": "Verkoop Reserveonderdelen",
    "category.parts.desc": "Motoren, reserveonderdelen en maritieme elektronica.",
    "directory.title": "Nautische Gids",
    "directory.subtitle": "Vind de beste maritieme professionals in Sint-Maarten",
    "directory.filter.location": "Filter op Locatie",
    "directory.filter.category": "Filter op Categorie",
    "directory.filter.service": "Servicetype",
    "directory.search": "Zoek aanbieders...",
    "directory.empty": "Geen aanbieders gevonden die aan uw criteria voldoen.",
    "provider.verified": "Geverifieerde Professional",
    "provider.contact": "Contactgegevens",
    "provider.listings": "Beschikbare Aanbiedingen",
    "register.title": "Word lid van het SXM Nautic Netwerk",
    "register.subtitle": "Registreer uw maritieme bedrijf en bereik duizenden watersportliefhebbers.",
    "register.step1": "Selecteer Categorie",
    "register.step2": "Bedrijfsinfo",
    "register.step3": "Diensten",
    "register.step4": "Beschrijvingen",
    "register.step5": "Aanbiedingen (Optioneel)",
    "form.next": "Volgende Stap",
    "form.prev": "Vorige",
    "form.submit": "Registratie Voltooien",
    "common.loading": "Laden...",
    "common.error": "Er is een fout opgetreden.",
  }
};

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  // Load preferred language from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sxm-lang") as Language;
    if (saved && ["en", "fr", "es", "nl"].includes(saved)) {
      setLang(saved);
    }
  }, []);

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("sxm-lang", newLang);
  };

  const t = (key: string): string => {
    return DICTIONARY[lang][key] || DICTIONARY["en"][key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
