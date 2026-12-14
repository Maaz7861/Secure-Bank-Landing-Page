"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calendar, ArrowRight } from "lucide-react"
import { useModal } from "@/context/ModalContext"
import { useLanguage } from "@/context/LanguageContext"

// Source: SECURE UNITED BANK USER FILE (Secure Dhan Samriddhi - FD Deposit Plans)
type FDRate = {
  tenure: string
  rate: string // base interest p.a.
  bonus: string // discipline bonus extra % p.a. at maturity
  roi: string // expected ROI on the slab's reference amount
  quarterly: boolean // quarterly interest withdrawal available
  lock: string // mini lock & quarterly withdrawal
  preLockPenalty: string // pre-lock withdrawal penalty range (+ GST 18%)
  preRate: string // pre-mature interest rate (no bonus)
  penalty: string // after-lock withdrawal penalty (+ GST 18%)
}

type FDSlab = {
  id: string
  label: string
  name: string
  roiOn: string
  rates: FDRate[]
}

const slabs: FDSlab[] = [
  {
    id: "slab1",
    label: "Standard FD",
    name: "₹ 2,500 – ₹ 1.99L",
    roiOn: "₹ 1L",
    rates: [
      { tenure: "13 Months", rate: "10.00%", bonus: "3.00%", roi: "₹ 13,000", quarterly: false, lock: "7 Months", preLockPenalty: "7.50% – 9%", preRate: "9.00%", penalty: "5.00%" },
      { tenure: "25 Months", rate: "10.50%", bonus: "3.50%", roi: "₹ 14,000", quarterly: true, lock: "13 Months", preLockPenalty: "8.00% – 11%", preRate: "9.50%", penalty: "5.50%" },
      { tenure: "37 Months", rate: "11.00%", bonus: "4.00%", roi: "₹ 15,000", quarterly: true, lock: "25 Months", preLockPenalty: "8.50% – 12%", preRate: "10.50%", penalty: "6.50%" },
      { tenure: "49 Months", rate: "11.00%", bonus: "5.00%", roi: "₹ 16,000", quarterly: true, lock: "37 Months", preLockPenalty: "10.50% – 14%", preRate: "10.50%", penalty: "7.50%" },
      { tenure: "61 Months", rate: "11.50%", bonus: "7.00%", roi: "₹ 18,500", quarterly: true, lock: "49 Months", preLockPenalty: "11.50% – 15%", preRate: "11.00%", penalty: "7.50%" },
    ]
  },
  {
    id: "slab2",
    label: "Gold FD",
    name: "₹ 2L – ₹ 14.99L",
    roiOn: "₹ 2L",
    rates: [
      { tenure: "13 Months", rate: "11.00%", bonus: "3.50%", roi: "₹ 29,000", quarterly: true, lock: "7 Months", preLockPenalty: "7.75% – 9%", preRate: "9.00%", penalty: "5.50%" },
      { tenure: "25 Months", rate: "11.00%", bonus: "5.50%", roi: "₹ 33,000", quarterly: true, lock: "13 Months", preLockPenalty: "8.50% – 11%", preRate: "9.50%", penalty: "6.00%" },
      { tenure: "37 Months", rate: "11.50%", bonus: "7.00%", roi: "₹ 37,000", quarterly: true, lock: "25 Months", preLockPenalty: "9.00% – 12%", preRate: "10.50%", penalty: "6.75%" },
      { tenure: "49 Months", rate: "11.50%", bonus: "9.00%", roi: "₹ 41,000", quarterly: true, lock: "37 Months", preLockPenalty: "10.75% – 12%", preRate: "10.50%", penalty: "7.75%" },
      { tenure: "61 Months", rate: "11.50%", bonus: "10.00%", roi: "₹ 43,000", quarterly: true, lock: "37 Months", preLockPenalty: "11.75% – 15%", preRate: "11.00%", penalty: "8.25%" },
    ]
  },
  {
    id: "slab3",
    label: "VIP FD",
    name: "₹ 15L – ₹ 1 Cr+",
    roiOn: "₹ 15L",
    rates: [
      { tenure: "13 Months", rate: "11.50%", bonus: "6.00%", roi: "₹ 2,62,500", quarterly: true, lock: "7 Months", preLockPenalty: "7.75% – 9%", preRate: "10.00%", penalty: "6.50%" },
      { tenure: "25 Months", rate: "11.50%", bonus: "8.50%", roi: "₹ 3,00,000", quarterly: true, lock: "13 Months", preLockPenalty: "8.50% – 11%", preRate: "10.50%", penalty: "7.50%" },
      { tenure: "37 Months", rate: "12.00%", bonus: "10.00%", roi: "₹ 3,30,000", quarterly: true, lock: "25 Months", preLockPenalty: "9.50% – 12%", preRate: "11.00%", penalty: "8.00%" },
      { tenure: "49 Months", rate: "12.00%", bonus: "13.00%", roi: "₹ 3,75,000", quarterly: true, lock: "37 Months", preLockPenalty: "10.75% – 12%", preRate: "11.50%", penalty: "8.50%" },
    ]
  }
]

// One labelled cell: label is shown only on small screens (the table header covers large screens)
function Cell({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex lg:block justify-between items-center gap-4 ${className}`}>
      <span className="lg:hidden text-xs text-muted-foreground uppercase font-semibold shrink-0">{label}</span>
      <div className="text-right lg:text-left">{children}</div>
    </div>
  )
}

export function FixedDeposit() {
  const { openAccount } = useModal()
  const { t } = useLanguage()

  const gridCols = "lg:grid-cols-[1fr_0.9fr_1fr_1.2fr_1.2fr_1fr_1.3fr_auto]"

  return (
    <section className="py-20 bg-background" id="deposits">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight mb-4">SIA Dhan Samriddhi (Fixed Deposit)</h2>
            <p className="text-muted-foreground">
              {t(
                "Market-leading fixed deposit rates. Secure your future with interest up to 12.00% p.a. plus a discipline bonus of up to 13% p.a. at maturity, tailored to your investment slab.",
                "मार्केट-लीडिंग फिक्स्ड डिपॉजिट ब्याज दरें। अपनी निवेश स्लैब के अनुसार 12.00% प्रति वर्ष तक ब्याज और परिपक्वता पर 13% प्रति वर्ष तक डिसिप्लिन बोनस के साथ अपना भविष्य सुरक्षित करें।"
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-secondary/50 p-3 rounded-lg border border-border text-sm">
            <AlertCircle className="h-5 w-5 text-primary" />
            <span><strong className="text-foreground">Quarterly Payout:</strong> Withdraw earned interest every 3 months.</span>
          </div>
        </div>

        <Tabs defaultValue="slab3" className="w-full">
          <div className="flex justify-center md:justify-start mb-8">
            <TabsList className="grid w-full md:w-auto grid-cols-3 bg-secondary/80 p-1 h-auto">
              {slabs.map((slab) => (
                <TabsTrigger key={slab.id} value={slab.id} className="px-2 sm:px-4 py-2 text-[11px] sm:text-sm">
                  <span className="flex flex-col items-center leading-tight gap-0.5">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold opacity-70">{slab.label}</span>
                    <span>{slab.name}</span>
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {slabs.map((slab) => (
            <TabsContent key={slab.id} value={slab.id} className="focus-visible:outline-none">
              <Card className="border-border bg-card/50 overflow-hidden">
                <div className={`hidden lg:grid ${gridCols} gap-4 p-4 bg-secondary/50 border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground`}>
                  <div>Tenure</div>
                  <div className="text-primary font-bold">Interest (p.a.)</div>
                  <div>Bonus (p.a.) at Maturity</div>
                  <div>Expected ROI on {slab.roiOn}</div>
                  <div>Mini Lock</div>
                  <div>Pre-mature Rate</div>
                  <div>Penalty (+GST)</div>
                  <div className="text-right">Action</div>
                </div>

                <div className="divide-y divide-border/50">
                  {slab.rates.map((rate, rIdx) => (
                    <div
                      key={rIdx}
                      onClick={() => openAccount({ planName: `SIA ${slab.label} ${rate.tenure} (${rate.rate} p.a. + ${rate.bonus} bonus)`, planType: "fd" })}
                      className={`grid grid-cols-1 ${gridCols} gap-3 lg:gap-4 p-4 items-center hover:bg-secondary/30 transition-colors cursor-pointer group`}
                    >
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground hidden lg:block" />
                        <span className="font-semibold text-sm">{rate.tenure}</span>
                      </div>

                      <Cell label="Interest (p.a.)" className="lg:bg-transparent bg-primary/5 p-3 lg:p-0 rounded-lg">
                        <span className="text-lg lg:text-xl font-bold text-primary">{rate.rate}</span>
                      </Cell>

                      <Cell label="Bonus at Maturity">
                        <span className="text-base font-bold text-accent">+ {rate.bonus}</span>
                      </Cell>

                      <Cell label={`Expected ROI on ${slab.roiOn}`}>
                        <span className="text-sm font-medium">{rate.roi}</span>
                      </Cell>

                      <Cell label="Mini Lock">
                        <span className="text-sm text-muted-foreground block">{rate.lock}</span>
                        <span className="text-[10px] text-muted-foreground/80 block">
                          Qtrly payout: {rate.quarterly ? "Yes" : "No"}
                        </span>
                      </Cell>

                      <Cell label="Pre-mature Rate">
                        <span className="text-sm font-medium text-foreground block">{rate.preRate}</span>
                        <span className="text-[10px] text-muted-foreground/80 block">no bonus</span>
                      </Cell>

                      <Cell label="Penalty (+GST 18%)">
                        <span className="text-sm text-destructive font-medium block">{rate.penalty}</span>
                        <span className="text-[10px] text-muted-foreground/80 block">Pre-lock: {rate.preLockPenalty}</span>
                      </Cell>

                      <div className="lg:text-right">
                        <Button className="h-8 px-3 text-xs bg-cyan-gradient text-black font-bold border-0 opacity-90 group-hover:opacity-100 transition-opacity w-full lg:w-auto">
                          Book FD <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-muted-foreground leading-relaxed">
                <p>
                  * Discipline bonus is paid at maturity only. Premature withdrawal is always allowed after the mini lock period at the pre-mature rate (no bonus). Premature withdrawal penalties attract 18% GST.
                  {slab.rates.some((r) => !r.quarterly) && " Quarterly interest withdrawal is not available on the 13-month Standard FD."}
                </p>
                <Button
                  onClick={() => openAccount({ planName: "SIA Dhan Samriddhi (FD)", planType: "fd" })}
                  variant="link"
                  className="h-auto p-0 text-primary hover:underline cursor-pointer font-bold shrink-0"
                >
                  {t("Open FD Now →", "अभी एफडी खोलें →")}
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
