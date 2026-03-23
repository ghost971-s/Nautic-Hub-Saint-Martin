import { Link } from "wouter";
import { motion } from "framer-motion";
import { Ship, Wrench, Package, Settings, ChevronRight, Star } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { Button } from "@/components/ui/button";
import { useListProviders } from "@workspace/api-client-react";

export default function Home() {
  const { t } = useI18n();

  const CATEGORIES = [
    {
      id: "rental",
      icon: Ship,
      title: t("category.rental"),
      desc: t("category.rental.desc"),
      color: "from-blue-500 to-cyan-400",
      bg: "bg-blue-50",
      text: "text-blue-600"
    },
    {
      id: "repair",
      icon: Wrench,
      title: t("category.repair"),
      desc: t("category.repair.desc"),
      color: "from-orange-500 to-amber-400",
      bg: "bg-orange-50",
      text: "text-orange-600"
    },
    {
      id: "chandlery",
      icon: Package,
      title: t("category.chandlery"),
      desc: t("category.chandlery.desc"),
      color: "from-emerald-500 to-teal-400",
      bg: "bg-emerald-50",
      text: "text-emerald-600"
    },
    {
      id: "parts",
      icon: Settings,
      title: t("category.parts"),
      desc: t("category.parts.desc"),
      color: "from-purple-500 to-indigo-400",
      bg: "bg-purple-50",
      text: "text-purple-600"
    },
  ];

  // Fetch some providers to show as featured
  const { data: providers, isLoading } = useListProviders({});

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* hero section beautiful boats crystal clear water saint martin */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop"
            alt="Saint Martin Waters"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-primary/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-sm mb-6 tracking-wide uppercase">
              {t("hero.subtitle")}
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-xl leading-tight">
              SXM Nautic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-secondary">Center</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-light drop-shadow-md">
              {t("hero.desc")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/directory">
                <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 bg-secondary hover:bg-secondary/90 text-white shadow-xl shadow-secondary/25 border-none rounded-xl">
                  {t("hero.cta")}
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:text-white rounded-xl">
                  {t("hero.cta2")}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("categories.title")}
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Link href={`/directory?category=${cat.id}`}>
                    <div className="group h-full bg-card rounded-3xl p-8 border border-border shadow-lg shadow-black/5 hover:shadow-xl hover:border-secondary/30 transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
                      <div className={`w-20 h-20 rounded-2xl ${cat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                        <Icon className={`w-10 h-10 ${cat.text}`} />
                      </div>
                      <h3 className="font-display font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Providers (Preview) */}
      <section className="py-24 bg-muted/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Featured Professionals
              </h2>
              <p className="text-muted-foreground">Top-rated marine services in Saint-Martin</p>
            </div>
            <Link href="/directory" className="hidden sm:flex text-secondary font-semibold hover:text-secondary/80 items-center transition-colors">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card h-64 rounded-3xl animate-pulse border border-border" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {providers?.slice(0, 3).map((provider) => (
                <div key={provider.id} className="bg-card rounded-3xl p-6 border border-border shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary font-bold text-xl">
                      {provider.companyName.charAt(0)}
                    </div>
                    {provider.verified && (
                      <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        <Star className="w-3 h-3 fill-emerald-600 mr-1" /> Verified
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-1 line-clamp-1">
                    {provider.companyName}
                  </h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <span className="font-medium text-secondary">{provider.location.replace("_", " ")}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {provider.serviceTypes.slice(0, 2).map((type) => (
                      <span key={type} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-medium border border-border">
                        {type}
                      </span>
                    ))}
                    {provider.serviceTypes.length > 2 && (
                      <span className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-medium border border-border">
                        +{provider.serviceTypes.length - 2}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto pt-4 border-t border-border">
                    <Link href={`/providers/${provider.id}`}>
                      <Button variant="outline" className="w-full rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
              {(!providers || providers.length === 0) && (
                <div className="col-span-3 text-center py-12 bg-card rounded-3xl border border-border border-dashed">
                  <p className="text-muted-foreground mb-4">No providers registered yet.</p>
                  <Link href="/register">
                    <Button variant="secondary" className="rounded-xl">Be the first to register</Button>
                  </Link>
                </div>
              )}
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/directory">
              <Button variant="outline" className="w-full rounded-xl">
                View All Providers
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
