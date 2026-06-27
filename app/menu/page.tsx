"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { DishCard } from "@/components/menu/DishCard";
import { SetMenuCard } from "@/components/menu/SetMenuCard";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { alaCarteMenu, springDiscoveryMenu, springDegustationMenu } from "@/lib/data/menu";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-skillet-cream pt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <FadeReveal>
          <SectionHeading
            label="Our Menu"
            title="The current menu"
            subtitle="All menus evolve seasonally. Our spring edition is available now."
            center
            className="mb-3"
          />
          <p className="text-center font-sans text-[0.65rem] tracking-[0.12em] text-skillet-ink/40 uppercase mb-12">
            All prices subject to 10% service charge &amp; applicable SST
          </p>
        </FadeReveal>

        <Tabs defaultValue="alacarte" className="w-full">
          <FadeReveal>
            <TabsList className="flex w-full max-w-lg mx-auto bg-transparent border-b border-skillet-ink/15 mb-14 rounded-none h-auto p-0 gap-0">
              {[
                { value: "alacarte", label: "À La Carte" },
                { value: "discovery", label: "Spring Discovery" },
                { value: "degustation", label: "Spring Degustation" },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex-1 rounded-none border-b-2 border-transparent bg-transparent pb-3 font-sans text-[0.65rem] tracking-[0.12em] uppercase text-skillet-ink/40 data-[state=active]:border-skillet-burgundy data-[state=active]:text-skillet-ink data-[state=active]:bg-transparent data-[state=active]:shadow-none px-2"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </FadeReveal>

          <TabsContent value="alacarte">
            <div className="space-y-16">
              {alaCarteMenu.map((section) => (
                <div key={section.category}>
                  <FadeReveal>
                    <div className="flex items-center gap-4 mb-8">
                      <p className="font-sans text-[0.65rem] tracking-[0.22em] text-skillet-gold uppercase font-medium">
                        {section.category}
                      </p>
                      <div className="flex-1 h-px bg-skillet-ink/10" />
                    </div>
                  </FadeReveal>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {section.items.map((dish, i) => (
                      <FadeReveal key={dish.id} delay={i * 0.06}>
                        <DishCard dish={dish} />
                      </FadeReveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <FadeReveal>
              <div className="mt-12 p-6 border border-skillet-ink/10 bg-skillet-white">
                <p className="font-sans text-xs text-skillet-ink/50 text-center leading-relaxed">
                  All prices are subject to 10% service charge &amp; applicable SST.
                  <br />
                  Premium water service: Purezza still or Panezza sparkling available on request.
                </p>
              </div>
            </FadeReveal>
          </TabsContent>

          <TabsContent value="discovery">
            <div className="max-w-2xl mx-auto">
              <FadeReveal>
                <SetMenuCard menu={springDiscoveryMenu} />
              </FadeReveal>
              <FadeReveal>
                <div className="mt-6 p-6 border border-skillet-ink/10 bg-skillet-white">
                  <p className="font-sans text-xs text-skillet-ink/50 text-center leading-relaxed">
                    All prices are subject to 10% service charge &amp; applicable SST.
                    <br />
                    Premium water service: Purezza still or Panezza sparkling available on request.
                  </p>
                </div>
              </FadeReveal>
            </div>
          </TabsContent>

          <TabsContent value="degustation">
            <div className="max-w-2xl mx-auto">
              <FadeReveal>
                <SetMenuCard menu={springDegustationMenu} />
              </FadeReveal>
              <FadeReveal>
                <div className="mt-6 p-6 border border-skillet-ink/10 bg-skillet-white">
                  <p className="font-sans text-xs text-skillet-ink/50 text-center leading-relaxed">
                    All prices are subject to 10% service charge &amp; applicable SST.
                    <br />
                    Premium water service: Purezza still or Panezza sparkling available on request.
                  </p>
                </div>
              </FadeReveal>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
