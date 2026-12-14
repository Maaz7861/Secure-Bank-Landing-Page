"use client"

import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Check, Building2 } from "lucide-react"
import { motion } from "framer-motion"
import { useModal } from "@/context/ModalContext"
import { useLanguage } from "@/context/LanguageContext"

export function CurrentAccount() {
  const { openAccount } = useModal()
  const { t } = useLanguage()

  // Source: SECURE UNITED BANK USER FILE (Secure Vyapar Khata - Current Account)
  const tiers = [
    {
      name: "SIA Secure Vyapar",
      target: "Small shopkeepers, Local vendors",
      minBalance: "₹ 5,000",
      cashLimit: "₹ 2,00,000 / mo",
      bonus: "0.50% p.a.",
      penalty: "₹ 500 / month",
      features: [
        "Proprietorship, Single",
        "Post-limit cash handling ₹ 4 per ₹ 1,000",
        "Monthly email statement",
        "Standard cheque book charges apply",
        "Standard RTGS/NEFT fees apply",
        "Overdraft (OD) not available",
      ],
      elite: false
    },
    {
      name: "SIA Secure Udyog",
      target: "Regular traders, B2C sellers",
      minBalance: "₹ 25,000",
      cashLimit: "₹ 10,00,000 / mo",
      bonus: "1.00% p.a.",
      penalty: "₹ 700 / month",
      features: [
        "Proprietorship, Partnership, Company",
        "Post-limit cash handling ₹ 5 per ₹ 1,000",
        "Bi-weekly email + App access",
        "50 cheque leaves free / month",
        "50 free RTGS/NEFT per month",
        "OD up to 70% against FD",
      ],
      elite: false
    },
    {
      name: "SIA Secure Corporate",
      target: "Contractors, Pharma distributors, B2B",
      minBalance: "₹ 50,000",
      cashLimit: "₹ 40,00,000 / mo",
      bonus: "1.50% p.a.",
      penalty: "₹ 1,000 / month",
      features: [
        "Company, Partnership, Authorized Signatories",
        "Post-limit cash handling ₹ 6 per ₹ 1,000",
        "Daily email + API integration for billing",
        "Unlimited free chequebooks",
        "Zero RTGS/NEFT charges",
        "OD up to 90% against FD + priority processing",
      ],
      elite: true
    }
  ]

  // Incremental balance incentive on top of the plan's discipline bonus
  const incentives = [
    { range: "₹ 3L – ₹ 4.99L", rate: "0.50%" },
    { range: "₹ 5L – ₹ 9.99L", rate: "1.00%" },
    { range: "₹ 10L – ₹ 4Cr", rate: "1.50%" },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <section className="py-20 bg-secondary/10 border-y border-border/50 relative" id="current">
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="bg-card dark:bg-black rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 border border-border shadow-2xl">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-6 sm:gap-10 mb-8 md:mb-16">
            <div className="lg:w-1/2">
              <div className="flex items-center gap-2 mb-3">
                 <Building2 className="h-5 w-5 text-accent" />
                 <span className="text-xs font-bold tracking-widest uppercase text-accent">For Business</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">SIA Vyapar Khata</h2>
              <p className="text-muted-foreground text-lg mb-6">
                {t(
                  "Current accounts designed for local businesses. Enjoy high free-cash deposit limits and overdraft facilities against your fixed deposits.",
                  "स्थानीय व्यवसायों के लिए डिज़ाइन किया गया चालू खाता। उच्च निःशुल्क नकद जमा सीमा और ओवरड्राफ्ट सुविधाओं का आनंद लें।"
                )}
              </p>
              <Button 
                onClick={() => openAccount({ planName: "SIA Vyapar Khata (Current)", planType: "current" })}
                variant="outline" 
                className="border-accent text-accent hover:bg-accent/10 h-12 px-8 font-bold cursor-pointer"
              >
                {t("Compare Limits & Apply", "सीमाओं की तुलना करें और आवेदन करें")}
              </Button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative h-64 md:h-80 w-full rounded-3xl overflow-hidden shadow-2xl border border-border">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80')] bg-cover bg-center" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              </div>
            </div>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {tiers.map((tier, idx) => (
              <motion.div variants={item} key={idx}>
                <Card className={`h-full bg-background dark:bg-[#0A0A0A] transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-2xl hover:border-primary/50 ${tier.elite ? 'border-primary shadow-md shadow-primary/10 relative overflow-hidden' : 'border-border'}`}>
                  {tier.elite && (
                     <div className="absolute top-0 right-0 w-32 h-32 bg-premium-gradient rounded-full blur-[50px] -mr-16 -mt-16 pointer-events-none opacity-40" />
                  )}
                  <CardContent className="p-6 md:p-8 h-full flex flex-col relative z-10">
                    <div className="mb-6">
                      <h3 className="text-lg font-bold mb-1 flex items-center gap-2 text-foreground">
                        {tier.name}
                        {tier.elite && <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest border border-primary/30">Premium</span>}
                      </h3>
                      <p className="text-xs text-muted-foreground">{tier.target}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8 bg-muted/30 rounded-xl p-4 border border-border/50">
                      <div>
                         <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Min Balance</p>
                         <p className="font-bold text-sm text-foreground">{tier.minBalance}</p>
                      </div>
                      <div>
                         <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Free Cash Dep.</p>
                         <p className="font-bold text-sm text-foreground">{tier.cashLimit}</p>
                      </div>
                      <div>
                         <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Discipline Bonus</p>
                         <p className="font-bold text-sm text-primary">+ {tier.bonus}</p>
                      </div>
                      <div>
                         <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Non-Maint. Penalty</p>
                         <p className="font-bold text-sm text-foreground">{tier.penalty}</p>
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8 flex-1">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-muted-foreground leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={() => openAccount({ planName: `${tier.name} (Current Account)`, planType: "current" })}
                      className="w-full mt-auto bg-cyan-gradient text-black font-bold border-0 hover:opacity-90 shadow-[0_4px_15px_rgba(16,185,129,0.2)] cursor-pointer"
                    >
                      {t("Open Current A/C", "चालू खाता खोलें")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Incremental balance incentive */}
          <div className="mt-8 rounded-2xl border border-border bg-background dark:bg-[#0A0A0A] p-4 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold text-foreground mb-1">
              {t("Incremental Balance Incentive (p.a.)", "इंक्रीमेंटल बैलेंस इंसेंटिव (प्रति वर्ष)")}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {t(
                "Up to 1.50% extra interest, calculated on the daily closing balance under the incremental slab system and credited monthly/quarterly as per applicable rules.",
                "अधिकतम 1.50% अतिरिक्त ब्याज, दैनिक क्लोजिंग बैलेंस और इंक्रीमेंटल स्लैब सिस्टम के अनुसार गणना, मासिक/तिमाही क्रेडिट लागू नियमों के अनुसार।"
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {incentives.map((inc, iIdx) => (
                <div key={iIdx} className="rounded-xl border border-border/60 bg-muted/30 p-3 text-center">
                  <p className="text-[11px] text-muted-foreground font-medium mb-1">{inc.range}</p>
                  <p className="text-base sm:text-lg font-black text-primary">Up to {inc.rate} <span className="text-[10px] font-medium text-muted-foreground">p.a.</span></p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
              * Maximum cash collection is ₹ 1.99 Lakh per day, subject to applicable Income Tax and RBI guidelines, with proper receipts and transaction records.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
