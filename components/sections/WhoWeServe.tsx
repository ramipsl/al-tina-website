import { whoWeServe } from "@/data/site";
import {
  Container,
  Lead,
  Section,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/Primitives";
import { delay } from "@/lib/motion";

export function WhoWeServe() {
  return (
    <Section id="who-we-serve" surface="sage" className="!py-14 lg:!py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div data-reveal="">
              <SectionLabel>{whoWeServe.label}</SectionLabel>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div data-reveal="">
              <SectionHeading>{whoWeServe.headline}</SectionHeading>
            </div>
            <div data-reveal="" style={delay(80)}>
              <Lead className="mt-8">{whoWeServe.intro}</Lead>
            </div>
          </div>
        </div>

        {/* One concise, understated audience line — not another grid of cards. */}
        <p
          data-reveal=""
          style={delay(160)}
          className="mt-10 max-w-[62ch] border-t border-rule-strong pt-6 font-serif text-[1.15rem] leading-relaxed text-forest lg:mt-12"
        >
          {whoWeServe.audiences.join(" · ")}
        </p>
      </Container>
    </Section>
  );
}
