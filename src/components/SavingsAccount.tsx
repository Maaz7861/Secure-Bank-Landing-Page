"use client"

import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Check, Info } from "lucide-react"
import { useModal } from "@/context/ModalContext"
import { useLanguage } from "@/context/LanguageContext"

export function SavingsAccount() {
  const { openAccount } = useModal()
  const { t } = useLanguage()

  // Source: SECURE UNITED BANK USER FILE (Secure Samriddhi Khata - Savings Account)
  const tiers = [
    {
      name: "SIA Secure Basic",
      target: "Farmers, Students, Daily Earners",
      minBalance: "₹ 500",
      rate: "2.00%",
      details: [
        { label: "Daily Withdrawal Limit", value: "₹ 10,000" },
        { label: "Non-Maintenance Penalty", value: "₹ 100 / month" },
        { label: "Closing Charges", value: "₹ 100 (within 1 year)" },
        { label: "Secure Coin Rewards", value: "Standard Points" },
      ],
      features: [
        "Single operation only",
        "Withdrawal slip only (no cheque book)",
        "Free Basic Passbook",
        "SMS & App alerts ₹ 50 / quarter",
        "Auto-sweep to FD not available",
      ],
      popular: false
    },
    {
      name: "SIA Secure Smart",
      target: "Salaried, Middle-class families",
      minBalance: "₹ 5,000",
      rate: "5.50%",
      details: [
        { label: "Daily Withdrawal Limit", value: "₹ 1,00,000" },
        { label: "Non-Maintenance Penalty", value: "₹ 250 / month" },
        { label: "Closing Charges", value: "₹ 500 (within 1 year)" },
        { label: "Secure Coin Rewards", value: "1x Multiplier" },
      ],
      features: [
        "Single, Joint, Minor",
        "5 cheque books (20 leaves) free / year",
        "Premium Passbook",
        "Free SMS alerts",
        "Sweep to FD on request (above ₹ 25,000)",
      ],
      popular: true
    },
    {
      name: "SIA Secure Elite",
      target: "HNIs, Core Investors, Management",
      minBalance: "₹ 25,000",
      rate: "10.00%",
      details: [
        { label: "Daily Withdrawal Limit", value: "₹ 5,00,000" },
        { label: "Non-Maintenance Penalty", value: "₹ 500 / month" },
        { label: "Closing Charges", value: "Nil" },
        { label: "Secure Coin Rewards", value: "3x Multiplier" },
      ],
      features: [
        "Single, Joint, Minor",
        "25 cheque books (20 leaves) free / year",
        "Premium Passbook with VIP Cover",
        "Free SMS + Dedicated Support",
        "Auto-sweep to FD (balance above ₹ 50,000)",
      ],
      popular: false
    }
  ]

  // Incremental slab system - interest applies slab-wise on the balance, capped at the plan's max rate
  const slabs = [
    { range: "₹ 1 – ₹ 99K", rate: "2.00%" },
    { range: "₹ 1L – ₹ 2.99L", rate: "4.50%" },
    { range: "₹ 3L – ₹ 4.99L", rate: "6.50%" },
    { range: "₹ 5L – ₹ 9.99L", rate: "7.75%" },
    { range: "₹ 10L – ₹ 4Cr", rate: "10.00%" },
  ]

  return (
    <section className="py-20 bg-background relative overflow-hidden" id="savings">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="bg-card dark:bg-black rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 border border-border shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 sm:mb-4">SIA Samriddhi Khata</h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
              {t(
                "A savings account designed for everyone. Choose the tier that matches your daily transaction needs and start earning higher returns today.",
                "सभी के लिए डिज़ाइन किया गया बचत खाता। अपनी दैनिक आवश्यकताओं के अनुसार स्तर चुनें और अधिक लाभ कमाएं।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {tiers.map((tier, idx) => (
              <div key={idx} className={`relative flex flex-col ${tier.popular ? 'md:-translate-y-4' : ''}`}>
                <Card className={`flex-1 flex flex-col h-full bg-background dark:bg-[#0A0A0A] transition-all hover:shadow-xl ${tier.popular ? 'border-primary ring-1 ring-primary shadow-primary/10' : 'border-border'}`}>
                  <CardContent className="p-4 sm:p-6 md:p-8 flex flex-col h-full relative overflow-hidden">
                    {tier.popular && (
                      <div className="absolute top-0 right-0 p-4">
                        <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Recommended
                        </span>
                      </div>
                    )}
                    
                    <div className="mb-6 mt-2">
                      <h3 className="text-xl font-bold mb-1 text-foreground">{tier.name}</h3>
                      <p className="text-xs text-muted-foreground">{tier.target}</p>
                    </div>
                    
                    <div className="mb-6 pb-6 border-b border-border/50">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Interest Rate (Up to)</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-foreground">{tier.rate}</span>
                        <span className="text-sm font-medium text-muted-foreground">p.a.</span>
                      </div>
                    </div>

                    <div className="mb-8 flex-1">
                      <div className="flex items-center justify-between mb-4 bg-muted/30 p-3 rounded-lg">
                        <span className="text-sm font-medium">Min. Balance</span>
                        <span className="font-bold text-foreground">{tier.minBalance}</span>
                      </div>
                      
                      <dl className="mb-5 space-y-2 text-xs">
                        {tier.details.map((d, dIdx) => (
                          <div key={dIdx} className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">{d.label}</dt>
                            <dd className="font-semibold text-foreground text-right">{d.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="space-y-3">
                        {tier.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            <div className="mt-0.5 bg-primary/10 p-0.5 rounded-full text-primary">
                              <Check className="h-3 w-3" />
                            </div>
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mt-auto pt-6">
                      <Button 
                        onClick={() => openAccount({ planName: `${tier.name} (Up to ${tier.rate} p.a.)`, planType: "savings" })}
                        className="w-full font-bold bg-cyan-gradient text-black border-0 hover:opacity-90 shadow-[0_4px_15px_rgba(16,185,129,0.15)] cursor-pointer"
                      >
                        {tier.popular ? t("Apply Now", "अभी आवेदन करें") : t("Explore & Open", "देखें और खोलें")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          {/* Incremental slab rates */}
          <div className="mt-10 rounded-2xl border border-border bg-background dark:bg-[#0A0A0A] p-4 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold text-foreground mb-1">
              {t("Incremental Slab Interest Rates", "इंक्रीमेंटल स्लैब ब्याज दरें")}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {t(
                "Interest is calculated on the daily closing balance, slab by slab, and capped at your plan's maximum rate (Basic 2%, Smart 5.50%, Elite 10%). Upgrade your plan to earn more.",
                "ब्याज दैनिक क्लोजिंग बैलेंस पर स्लैब के अनुसार गिना जाता है और आपके प्लान की अधिकतम दर (Basic 2%, Smart 5.50%, Elite 10%) तक सीमित रहता है।"
              )}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {slabs.map((slab, sIdx) => (
                <div key={sIdx} className="rounded-xl border border-border/60 bg-muted/30 p-3 text-center">
                  <p className="text-[11px] text-muted-foreground font-medium mb-1">{slab.range}</p>
                  <p className="text-base sm:text-lg font-black text-primary">Up to {slab.rate}</p>
                  <p className="text-[10px] text-muted-foreground">p.a.</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button 
              onClick={() => openAccount({ planName: "SIA Samriddhi Khata (Savings)", planType: "savings" })}
              variant="link" 
              className="gap-2 text-primary hover:text-primary/80 font-medium cursor-pointer"
            >
              Compare all features <Info className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
