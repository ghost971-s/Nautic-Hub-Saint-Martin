import { useParams } from "wouter";
import { Link } from "wouter";
import { ArrowLeft, MapPin, Phone, Mail, Globe, Star, CheckCircle2, Package, Ship } from "lucide-react";
import { useI18n, Language } from "@/hooks/use-i18n";
import { Button } from "@/components/ui/button";
import { useGetProvider } from "@workspace/api-client-react";

export default function ProviderDetails() {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useI18n();

  const { data: provider, isLoading, error } = useGetProvider(Number(id), {
    query: { enabled: !!id && !isNaN(Number(id)) }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/30 pt-32 pb-20 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !provider) {
    return (
      <div className="min-h-screen bg-muted/30 pt-32 pb-20 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Provider not found</h2>
        <Link href="/directory">
          <Button variant="outline" className="rounded-xl">Back to Directory</Button>
        </Link>
      </div>
    );
  }

  const getDesc = (p: any, l: Language) => {
    if (l === 'fr') return p.descriptionFr || p.descriptionEn;
    if (l === 'es') return p.descriptionEs || p.descriptionEn;
    if (l === 'nl') return p.descriptionNl || p.descriptionEn;
    return p.descriptionEn;
  };

  const getListingName = (lst: any, l: Language) => {
    if (l === 'fr') return lst.nameFr || lst.nameEn;
    if (l === 'es') return lst.nameEs || lst.nameEn;
    if (l === 'nl') return lst.nameNl || lst.nameEn;
    return lst.nameEn;
  };

  const getListingDesc = (lst: any, l: Language) => {
    if (l === 'fr') return lst.descriptionFr || lst.descriptionEn;
    if (l === 'es') return lst.descriptionEs || lst.descriptionEn;
    if (l === 'nl') return lst.descriptionNl || lst.descriptionEn;
    return lst.descriptionEn;
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Hero Banner */}
      <div className="h-64 md:h-80 bg-primary relative overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-primary/80 z-10" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent z-10" />
        
        <div className="absolute top-8 left-4 sm:left-8 z-20">
          <Link href="/directory">
            <Button variant="ghost" className="text-white hover:bg-white/20 rounded-xl gap-2">
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="bg-card rounded-3xl p-6 md:p-10 shadow-xl border border-border mb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Logo/Initial */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-primary font-display font-bold text-6xl shadow-inner shrink-0 border-4 border-white">
              {provider.companyName.charAt(0)}
            </div>

            <div className="flex-1 w-full">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                <div>
                  <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-2">
                    {provider.companyName}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-muted-foreground font-medium">
                    <span className="flex items-center gap-1.5 text-secondary">
                      <MapPin className="w-5 h-5" /> {provider.location.replace("_", " ")}
                    </span>
                    {provider.verified && (
                      <span className="flex items-center text-sm text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                        <CheckCircle2 className="w-4 h-4 mr-1.5" /> {t("provider.verified")}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {provider.serviceTypes.map((type) => (
                  <span key={type} className="px-3 py-1 bg-secondary/10 text-secondary font-semibold text-sm rounded-lg border border-secondary/20">
                    {type}
                  </span>
                ))}
              </div>

              <p className="text-foreground/80 leading-relaxed max-w-4xl text-lg whitespace-pre-wrap">
                {getDesc(provider, lang) || "No description provided."}
              </p>
            </div>
            
            {/* Contact Card Desktop */}
            <div className="w-full md:w-80 bg-muted/50 rounded-2xl p-6 border border-border shrink-0">
              <h3 className="font-display font-semibold text-lg mb-4">{t("provider.contact")}</h3>
              <div className="space-y-4">
                {provider.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{provider.address}</span>
                  </div>
                )}
                {provider.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground shrink-0" />
                    <a href={`tel:${provider.phone}`} className="text-sm text-foreground hover:text-secondary font-medium transition-colors">{provider.phone}</a>
                  </div>
                )}
                {provider.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground shrink-0" />
                    <a href={`mailto:${provider.email}`} className="text-sm text-foreground hover:text-secondary font-medium transition-colors break-all">{provider.email}</a>
                  </div>
                )}
                {provider.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground shrink-0" />
                    <a href={provider.website.startsWith('http') ? provider.website : `https://${provider.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-primary font-medium transition-colors break-all">
                      {provider.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Listings Section */}
        {provider.listings && provider.listings.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <Package className="w-8 h-8 text-secondary" />
              {t("provider.listings")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {provider.listings.map((listing) => (
                <div key={listing.id} className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all group flex flex-col h-full">
                  <div className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center">
                    {listing.imageUrl ? (
                      <img src={listing.imageUrl} alt={getListingName(listing, lang)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <Ship className="w-16 h-16 text-muted-foreground/30" />
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                      {listing.serviceType}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h3 className="font-display font-bold text-xl text-foreground line-clamp-1">
                        {getListingName(listing, lang)}
                      </h3>
                      {listing.pricePerDay && (
                        <div className="text-right shrink-0">
                          <span className="font-bold text-lg text-secondary">
                            {listing.currency || '€'}{listing.pricePerDay}
                          </span>
                          <span className="text-xs text-muted-foreground block">/day</span>
                        </div>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                      {getListingDesc(listing, lang)}
                    </p>

                    {listing.specs && Object.keys(listing.specs).length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {Object.entries(listing.specs).slice(0, 3).map(([k, v]) => (
                          <div key={k} className="bg-muted px-2 py-1 rounded text-xs text-muted-foreground border border-border/50">
                            <span className="font-medium capitalize">{k}:</span> {String(v)}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <Button variant={listing.available ? "default" : "secondary"} className="w-full rounded-xl mt-auto" disabled={!listing.available}>
                      {listing.available ? "Inquire Now" : "Currently Unavailable"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
