import { auditReadiness } from "@/data/site";
import {
  Container,
  Lead,
  Section,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/Primitives";
import { delay } from "@/lib/motion";

export function AuditReadiness() {
  return (
    <Section id="audit-readiness" surface="sage">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div data-reveal="">
              <SectionLabel>{auditReadiness.label}</SectionLabel>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div data-reveal="">
              <SectionHeading>{auditReadiness.headline}</SectionHeading>
            </div>
            <div data-reveal="" style={delay(80)}>
              <Lead className="mt-8">{auditReadiness.intro}</Lead>
            </div>
          </div>
        </div>

        {/* Hairline list — short phrases, not a grid of cards. */}
        <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {auditReadiness.points.map((point, index) => (
            <li
              key={point}
              data-reveal=""
              style={delay((index % 3) * 80)}
              className="flex items-baseline gap-3 border-t border-rule-strong pt-5"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 translate-y-[-2px] bg-gold"
              />
              <span className="text-sm leading-relaxed text-charcoal">
                {point}
              </span>
            </li>
          ))}
        </ul>

        <p
          data-reveal=""
          className="mt-12 max-w-[62ch] border-l-2 border-gold pl-5 text-sm leading-relaxed text-muted"
        >
          {auditReadiness.disclaimer}
        </p>
      </Container>
    </Section>
  );
}
