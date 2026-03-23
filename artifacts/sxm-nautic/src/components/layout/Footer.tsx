import { Link } from "wouter";
import { Anchor, Mail, Phone, MapPin } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-white">
                <Anchor className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                SXM Nautic
              </span>
            </div>
            <p className="text-primary-foreground/70 max-w-sm mb-6 leading-relaxed">
              {t("hero.desc")}
            </p>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>Saint-Martin, FWI</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary" />
                <span>contact@sxmnautic.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary" />
                <span>+590 590 00 00 00</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-primary-foreground/70 hover:text-white transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/directory" className="text-primary-foreground/70 hover:text-white transition-colors">
                  {t("nav.directory")}
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-primary-foreground/70 hover:text-white transition-colors">
                  {t("nav.register")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Services</h4>
            <ul className="space-y-4">
              <li className="text-primary-foreground/70">{t("category.rental")}</li>
              <li className="text-primary-foreground/70">{t("category.repair")}</li>
              <li className="text-primary-foreground/70">{t("category.chandlery")}</li>
              <li className="text-primary-foreground/70">{t("category.parts")}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} SXM Nautic Center. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
