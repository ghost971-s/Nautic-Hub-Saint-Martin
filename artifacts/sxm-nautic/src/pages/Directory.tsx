import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Filter, Star, Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import { useI18n, Language } from "@/hooks/use-i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useListProviders } from "@workspace/api-client-react";

const LOCATIONS = ["Marigot", "Simpson Bay", "Grand Case", "Oyster Pond", "Cole Bay", "Other"] as const;
const SERVICE_TYPES = ["Rental", "Charter", "Repair", "Maintenance", "Chandlery", "Parts"] as const;
type ServiceType = typeof SERVICE_TYPES[number];

export default function Directory() {
  const { t, lang } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");

  const { data: providers, isLoading } = useListProviders({});

  const filteredProviders = providers?.filter(p => {
    const matchesSearch = p.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === "all" || p.location === locationFilter;
    const matchesService = serviceFilter === "all" || p.serviceTypes.includes(serviceFilter as ServiceType);
    return matchesSearch && matchesLocation && matchesService;
  });

  const getDesc = (p: any, l: Language) => {
    if (l === 'fr') return p.descriptionFr || p.descriptionEn;
    if (l === 'es') return p.descriptionEs || p.descriptionEn;
    if (l === 'nl') return p.descriptionNl || p.descriptionEn;
    return p.descriptionEn;
  };

  return (
    <main className="min-h-screen bg-muted/30 pt-24 pb-20">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 mb-8 mt-[-24px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{t("directory.title")}</h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl">{t("directory.subtitle")}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm sticky top-28">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                <Filter className="w-5 h-5 text-secondary" />
                <h3 className="font-display font-semibold text-lg">Filters</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder={t("directory.search")} 
                      className="pl-9 rounded-xl bg-background"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">{t("directory.filter.location")}</label>
                  <Select value={locationFilter} onValueChange={setLocationFilter}>
                    <SelectTrigger className="rounded-xl bg-background">
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {LOCATIONS.map((loc) => (
                        <SelectItem key={loc} value={loc}>{loc.replace("_", " ")}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">{t("directory.filter.service")}</label>
                  <Select value={serviceFilter} onValueChange={setServiceFilter}>
                    <SelectTrigger className="rounded-xl bg-background">
                      <SelectValue placeholder="All Services" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Services</SelectItem>
                      {SERVICE_TYPES.map((st) => (
                        <SelectItem key={st} value={st}>{st}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full rounded-xl"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationFilter("all");
                    setServiceFilter("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-card h-48 rounded-2xl animate-pulse border border-border" />
                ))}
              </div>
            ) : filteredProviders?.length === 0 ? (
              <div className="bg-card rounded-2xl p-12 text-center border border-border border-dashed flex flex-col items-center">
                <Search className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">No results found</h3>
                <p className="text-muted-foreground">{t("directory.empty")}</p>
                <Button 
                  variant="secondary" 
                  className="mt-6 rounded-xl"
                  onClick={() => {
                    setSearchTerm("");
                    setLocationFilter("all");
                    setServiceFilter("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProviders?.map((provider, idx) => (
                  <motion.div 
                    key={provider.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow group flex flex-col sm:flex-row gap-6"
                  >
                    <div className="w-20 h-20 sm:w-32 sm:h-32 shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-primary font-display font-bold text-3xl sm:text-5xl">
                      {provider.companyName.charAt(0)}
                    </div>
                    
                    <div className="flex-1 flex flex-col">
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                        <div>
                          <h3 className="font-display font-bold text-2xl text-foreground group-hover:text-primary transition-colors">
                            {provider.companyName}
                          </h3>
                          <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
                            <MapPin className="w-4 h-4 text-secondary" />
                            <span>{provider.location.replace("_", " ")}</span>
                            {provider.verified && (
                              <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full ml-2">
                                <Star className="w-3 h-3 fill-emerald-600 mr-1" /> {t("provider.verified")}
                              </span>
                            )}
                          </div>
                        </div>
                        <Link href={`/providers/${provider.id}`}>
                          <Button className="rounded-xl bg-secondary hover:bg-secondary/90 text-white shadow-md w-full sm:w-auto">
                            View Profile
                          </Button>
                        </Link>
                      </div>

                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4 max-w-3xl leading-relaxed">
                        {getDesc(provider, lang) || "No description provided."}
                      </p>

                      <div className="mt-auto flex flex-wrap items-center gap-y-3 gap-x-6 border-t border-border/50 pt-4">
                        <div className="flex flex-wrap gap-2">
                          {provider.serviceTypes.map(type => (
                            <span key={type} className="text-xs px-2.5 py-1 rounded-md bg-muted text-foreground border border-border font-medium">
                              {type}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-4 ml-auto text-sm text-muted-foreground">
                          {provider.phone && (
                            <div className="flex items-center gap-1.5 hover:text-primary transition-colors">
                              <Phone className="w-4 h-4" /> <span className="hidden sm:inline">{provider.phone}</span>
                            </div>
                          )}
                          {provider.email && (
                            <div className="flex items-center gap-1.5 hover:text-primary transition-colors">
                              <Mail className="w-4 h-4" /> <span className="hidden sm:inline">Email</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
