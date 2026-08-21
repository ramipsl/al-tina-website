import { audienceFocus, outcomesStrip, services, type Service } from "@/data/site";
import {
  Container,
  Lead,
  Rule,
  Section,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/Primitives";
import { panel } from "@/components/ui/Panel";
import { cn } from "@/lib/cn";
import { delay } from "@/lib/motion";

/*
 * `blur: false` — these sit on the section's flat white surface, not over
 * any real visual content, so a backdrop blur would be a no-op that still
 * forces a compositing layer. `quiet` keeps them subtle: the editorial row
 * around them is still the main event.
 */
const FACET_PANEL = panel({ variant: "quiet", blur: false });

export function Services() {
  return (
    <Section id="services" surface="white">
      <Container>
        <Rule />
        <div className="grid gap-8 pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
          <div className="lg:col-span-4">
            <div data-reveal="">
              <SectionLabel>{services.label}</SectionLabel>
            </div>

            {/*
              Editorial section counter. It restates the count already given
              in the heading, so it is aria-hidden — a screen reader should
              hear "Six areas of work." once, not a stray "06" before it.
              Its clamp is tuned to stay under the h2's clamp at BOTH ends —
              a flatter curve here overtook the heading at mobile, where the
              h2 bottoms out at 2rem — so it anchors the empty left column
              without ever competing with the heading for first read.
            */}
            <div
              data-reveal=""
              style={delay(60)}
              aria-hidden="true"
              className="mt-7 flex items-end gap-4 lg:mt-9"
            >
              <span className="font-serif text-[clamp(1.75rem,1.1rem+2.1vw,3rem)] leading-[0.85] tabular-nums text-gold-deep">
                06
              </span>
              <span className="mb-1.5 h-px w-10 bg-gold/70" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div data-reveal="">
              <SectionHeading>{services.headline}</SectionHeading>
            </div>
            <div data-reveal="" style={delay(80)}>
              <Lead className="mt-6">{services.intro}</Lead>
            </div>

            {/* Four scannable outcomes rather than one run-on line. Hairline
                tops and gold ticks, matching the marker language used by the
                confidentiality pillars and the founder standing lists. */}
            <div data-reveal="" style={delay(140)} className="mt-8">
              <p className="text-label font-medium text-gold-deep uppercase">
                {outcomesStrip.label}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-4">
                {outcomesStrip.items.map((item, index) => (
                  <li
                    key={item}
                    data-reveal=""
                    style={delay(180 + index * 50)}
                    className="flex items-start gap-2.5 border-t border-rule pt-3"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1 shrink-0 bg-gold"
                    />
                    <span className="text-sm leading-snug text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-9 sm:mt-10 lg:mt-12">
          {services.items.map((service) => (
            <ServiceRow key={service.number} service={service} />
          ))}
          <Rule />
        </div>

        {/* Two brief, audience-specific framings — text only, not a seventh
            and eighth service row, so the six-item count above stays exact. */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-16 lg:mt-16">
          {audienceFocus.map((focus, index) => (
            <div
              key={focus.title}
              data-reveal=""
              style={delay(index * 80)}
              className={cn(
                "pt-6",
                index === 1
                  ? "border-t border-rule sm:border-t-0 sm:border-l sm:border-rule sm:pt-0 sm:pl-16"
                  : "border-t border-rule",
              )}
            >
              <h4 className="font-serif text-[1.05rem] leading-snug text-forest">
                {focus.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {focus.body}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted/80">
                {focus.note}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <article className="group grid gap-6 border-t border-rule py-10 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <header className="lg:col-span-4">
        <div
          data-reveal=""
          className="flex items-baseline gap-4 lg:sticky lg:top-28"
        >
          <span className="text-label font-medium text-gold-deep tabular-nums transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
            {service.number}
          </span>
          <h3 className="text-h3 max-w-[16ch] text-forest">{service.title}</h3>
        </div>
      </header>

      <div className="lg:col-span-8">
        <p
          data-reveal=""
          style={delay(60)}
          className="max-w-[58ch] text-lead text-charcoal"
        >
          {service.summary}
        </p>

        <dl className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
          <Facet label="The problem" value={service.problem} delayMs={120} />
          <Facet
            label="What we improve"
            value={service.work}
            delayMs={180}
          />
          <Facet label="The outcome" value={service.outcome} delayMs={240} />
        </dl>

        {/* Boundary wording for services that need it — carried over from the
            standalone Audit Readiness section so the safeguard travels with
            the service it constrains. */}
        {service.safeguard ? (
          <p
            data-reveal=""
            style={delay(300)}
            className="mt-6 max-w-[68ch] border-l-2 border-gold pl-5 text-xs leading-relaxed text-muted"
          >
            {service.safeguard}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function Facet({
  label,
  value,
  delayMs,
}: {
  label: string;
  value: string;
  delayMs: number;
}) {
  return (
    <div
      data-reveal=""
      style={delay(delayMs)}
      className={cn("rounded-xl p-5", FACET_PANEL)}
    >
      <dt className="text-label font-medium text-gold-deep uppercase">
        {label}
      </dt>
      <dd className="mt-3 text-sm leading-relaxed text-muted">{value}</dd>
    </div>
  );
}
