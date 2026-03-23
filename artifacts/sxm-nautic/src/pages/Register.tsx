import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Ship, Wrench, Package, Settings, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useCreateProvider } from "@workspace/api-client-react";

const LOCATIONS = ["Marigot", "Simpson Bay", "Grand Case", "Oyster Pond", "Cole Bay", "Other"] as const;

// Form Schema
const registerSchema = z.object({
  categoryId: z.number().min(1, "Category is required"),
  companyName: z.string().min(2, "Company name is required"),
  taxId: z.string().optional(),
  location: z.enum(["Marigot", "Simpson Bay", "Grand Case", "Oyster Pond", "Cole Bay", "Other"]),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  serviceTypes: z.array(z.enum(["Rental", "Charter", "Repair", "Maintenance", "Chandlery", "Parts"])).min(1, "Select at least one service type"),
  descriptionEn: z.string().min(10, "English description is required (min 10 chars)"),
  descriptionFr: z.string().optional(),
  descriptionEs: z.string().optional(),
  descriptionNl: z.string().optional(),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const CATEGORY_MAP = [
  { id: 1, icon: Ship, titleKey: "category.rental", services: ["Rental", "Charter"] as const },
  { id: 2, icon: Wrench, titleKey: "category.repair", services: ["Repair", "Maintenance"] as const },
  { id: 3, icon: Package, titleKey: "category.chandlery", services: ["Chandlery"] as const },
  { id: 4, icon: Settings, titleKey: "category.parts", services: ["Parts"] as const },
];

export default function Register() {
  const { t } = useI18n();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      categoryId: 0,
      companyName: "",
      taxId: "",
      location: "Marigot",
      address: "",
      phone: "",
      email: "",
      website: "",
      serviceTypes: [],
      descriptionEn: "",
      descriptionFr: "",
      descriptionEs: "",
      descriptionNl: "",
    }
  });

  const createProviderMutation = useCreateProvider();

  const selectedCategoryId = form.watch("categoryId");
  const activeCategory = CATEGORY_MAP.find(c => c.id === selectedCategoryId);

  const handleNext = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = selectedCategoryId > 0;
      if (!isValid) form.setError("categoryId", { message: "Please select a category" });
    } else if (step === 2) {
      isValid = await form.trigger(["companyName", "location", "email", "website"]);
    } else if (step === 3) {
      isValid = await form.trigger(["serviceTypes"]);
    }
    
    if (isValid) {
      setStep(s => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const res = await createProviderMutation.mutateAsync({ data });
      toast({
        title: "Registration Successful!",
        description: "Your provider profile has been created.",
      });
      setLocation(`/providers/${res.id}`);
    } catch (err: any) {
      toast({
        title: "Registration Failed",
        description: err.message || "Please check your inputs and try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <main className="min-h-screen bg-muted/20 pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-bold text-foreground mb-3">{t("register.title")}</h1>
          <p className="text-muted-foreground text-lg">{t("register.subtitle")}</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-border -z-10 -translate-y-1/2 rounded-full"></div>
          <div 
            className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-500" 
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>
          
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
                step > s ? "bg-primary border-primary text-white" :
                step === s ? "bg-white border-primary text-primary shadow-lg shadow-primary/20" :
                "bg-white border-border text-muted-foreground"
              }`}>
                {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step >= s ? "text-primary" : "text-muted-foreground"}`}>
                {t(`register.step${s}`)}
              </span>
            </div>
          ))}
        </div>

        {/* Form Area */}
        <div className="bg-card rounded-3xl p-6 sm:p-10 shadow-xl border border-border">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: CATEGORY */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-display font-bold">What type of business are you?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CATEGORY_MAP.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = selectedCategoryId === cat.id;
                      return (
                        <div 
                          key={cat.id}
                          onClick={() => {
                            form.setValue("categoryId", cat.id);
                            form.setValue("serviceTypes", []); // Reset services when category changes
                            form.clearErrors("categoryId");
                          }}
                          className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col items-center text-center gap-4 ${
                            isSelected 
                              ? "border-primary bg-primary/5 shadow-md" 
                              : "border-border hover:border-primary/40 hover:bg-muted"
                          }`}
                        >
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isSelected ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="w-8 h-8" />
                          </div>
                          <span className="font-bold text-lg">{t(cat.titleKey)}</span>
                        </div>
                      )
                    })}
                  </div>
                  {form.formState.errors.categoryId && (
                    <p className="text-destructive text-sm font-medium text-center">{form.formState.errors.categoryId.message}</p>
                  )}
                </motion.div>
              )}

              {/* STEP 2: COMPANY INFO */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-display font-bold">Company Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium">Company Name *</label>
                      <Input {...form.register("companyName")} className="bg-background rounded-xl h-12" placeholder="SXM Ocean Charters" />
                      {form.formState.errors.companyName && <p className="text-destructive text-sm">{form.formState.errors.companyName.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Location Area *</label>
                      <Controller
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger className="bg-background rounded-xl h-12">
                              <SelectValue placeholder="Select Area" />
                            </SelectTrigger>
                            <SelectContent>
                              {LOCATIONS.map((loc) => (
                                <SelectItem key={loc} value={loc}>{loc.replace("_", " ")}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Tax ID / SIRET</label>
                      <Input {...form.register("taxId")} className="bg-background rounded-xl h-12" placeholder="Optional" />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium">Full Address</label>
                      <Input {...form.register("address")} className="bg-background rounded-xl h-12" placeholder="Marina Fort Louis, Marigot" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone</label>
                      <Input {...form.register("phone")} className="bg-background rounded-xl h-12" placeholder="+590 690 00 00 00" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input type="email" {...form.register("email")} className="bg-background rounded-xl h-12" placeholder="contact@example.com" />
                      {form.formState.errors.email && <p className="text-destructive text-sm">{form.formState.errors.email.message}</p>}
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium">Website</label>
                      <Input type="url" {...form.register("website")} className="bg-background rounded-xl h-12" placeholder="https://www.example.com" />
                      {form.formState.errors.website && <p className="text-destructive text-sm">{form.formState.errors.website.message}</p>}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: SERVICES */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-display font-bold">Select Your Services</h2>
                  <p className="text-muted-foreground mb-6">Choose the specific services your business provides.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeCategory?.services.map((service) => (
                      <Controller
                        key={service}
                        control={form.control}
                        name="serviceTypes"
                        render={({ field }) => {
                          const isChecked = field.value.includes(service);
                          return (
                            <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${isChecked ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted'}`}>
                              <Checkbox 
                                checked={isChecked}
                                onCheckedChange={(checked) => {
                                  const updated = checked 
                                    ? [...field.value, service] 
                                    : field.value.filter(v => v !== service);
                                  field.onChange(updated);
                                }}
                                className="w-5 h-5 rounded border-primary data-[state=checked]:bg-primary"
                              />
                              <span className="font-semibold">{service}</span>
                            </label>
                          )
                        }}
                      />
                    ))}
                  </div>
                  {form.formState.errors.serviceTypes && (
                    <p className="text-destructive text-sm font-medium mt-2">{form.formState.errors.serviceTypes.message}</p>
                  )}
                </motion.div>
              )}

              {/* STEP 4: DESCRIPTIONS */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-display font-bold">Business Description</h2>
                  <p className="text-muted-foreground mb-6">Provide translations to reach our international audience. English is required.</p>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold flex items-center gap-2">🇬🇧 English Description *</label>
                      <Textarea {...form.register("descriptionEn")} className="bg-background rounded-xl min-h-[120px] resize-y" placeholder="Describe your business, fleet, or expertise..." />
                      {form.formState.errors.descriptionEn && <p className="text-destructive text-sm">{form.formState.errors.descriptionEn.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold flex items-center gap-2">🇫🇷 French Description <span className="text-muted-foreground font-normal text-xs">(Optional)</span></label>
                      <Textarea {...form.register("descriptionFr")} className="bg-background rounded-xl min-h-[100px] resize-y" placeholder="Décrivez votre entreprise..." />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold flex items-center gap-2">🇪🇸 Spanish Description <span className="text-muted-foreground font-normal text-xs">(Optional)</span></label>
                      <Textarea {...form.register("descriptionEs")} className="bg-background rounded-xl min-h-[100px] resize-y" placeholder="Describe tu negocio..." />
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            <div className="flex justify-between items-center pt-8 border-t border-border mt-8">
              <Button 
                type="button"
                variant="outline" 
                onClick={() => setStep(s => s - 1)}
                className={`rounded-xl px-6 h-12 ${step === 1 ? 'invisible' : ''}`}
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> {t("form.prev")}
              </Button>
              
              {step < 4 ? (
                <Button 
                  type="button" 
                  onClick={handleNext}
                  className="rounded-xl px-8 h-12 bg-primary hover:bg-primary/90 shadow-md"
                >
                  {t("form.next")} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  type="submit" 
                  disabled={createProviderMutation.isPending}
                  className="rounded-xl px-8 h-12 bg-secondary hover:bg-secondary/90 shadow-lg shadow-secondary/25 text-white"
                >
                  {createProviderMutation.isPending ? t("common.loading") : t("form.submit")}
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
