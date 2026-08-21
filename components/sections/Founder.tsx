import {
  business,
  founder,
  founderSection,
  professionalStanding,
} from "@/data/site";
import { ArrowIcon, ChevronIcon } from "@/components/ui/Actions";
import {
  Container,
  Rule,
  Section,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/Primitives";
import { ImageFrame } from "@/components/ui/ImagePlaceholder";
import { delay } from "@/lib/motion";

/*
 * Post-nominals are stored comma-separated because that is how the client
 * supplied them. They render middot-separated purely as a reading treatment:
 * same credentials, same order, no editorial change.
 */
const POST_NOMINALS = (founder.credentials ?? "")
  .split(",")
  .map((part) => part.trim())
  .filter(Boolean)
  .join(" · ");

export function Founder() {
  return (
    <Section id="founder" surface="ivory" className="lg:!py-20">
      <Container>
        <Rule />

        {/* Heading row — matches the rhythm used by every other section. */}
        <div className="grid gap-8 pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
          <div className="lg:col-span-4">
            <div data-reveal="">
              <SectionLabel>{founderSection.label}</SectionLabel>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div data-reveal="">
              <SectionHeading>{founderSection.headline}</SectionHeading>
            </div>
          </div>
        </div>

        {/*
          Portrait sits in 4 columns rather than 5. At 5 the square frame ran
          ~480px tall on desktop and left the narrative column visibly short
          beside it; at 4 the two columns finish within ~50px of each other,
          which is what actually removes the dead space here.
        */}
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div data-reveal="" className="relative">
              <ImageFrame
                src={business.founderPortraitSrc}
                alt={`${founder.name}, ${founder.role} at ${business.name}`}
                aspect="1 / 1"
                sizes="(min-width: 1024px) 32vw, 90vw"
                priority
              />

              {/* Lower-third scrim so the name/title sit legibly on the photo
                  instead of below it. Opacities are set against the brightest
                  patches of THIS photo (the blown-out window behind the
                  subject), not the average — the averaged reading passes AA
                  while those patches do not, and the registration line below
                  is a licensure statement that has to stay readable. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-forest-deep/95 via-forest-deep/70 to-transparent"
              />
              <div
                data-reveal=""
                style={delay(80)}
                className="absolute inset-x-0 bottom-0 p-5 sm:p-6"
              >
                {/*
                  Four deliberate lines, in confirmed order: name, then
                  post-nominals, then the role (visually primary), then
                  licensure standing last and quietest — it is a registration
                  fact, not a job title.
                */}
                <h3 className="font-serif text-[1.3rem] leading-tight text-ivory sm:text-[1.45rem]">
                  {founder.name}
                </h3>
                {POST_NOMINALS ? (
                  <p className="mt-1.5 text-[0.8125rem] leading-snug text-ivory/85">
                    {POST_NOMINALS}
                  </p>
                ) : null}
                <p className="mt-2.5 text-sm font-medium text-sage">
                  {founder.role}
                </p>
                <p className="mt-1 text-[0.8125rem] text-sage">
                  {founder.standing}
                </p>
              </div>
            </div>

            {/* Confirmed facts only — rows are omitted, never blanked. */}
            <dl
              data-reveal=""
              style={delay(140)}
              className="mt-5 flex flex-col border-y border-rule"
            >
              {founder.registration ? (
                <Detail label="Registration" value={founder.registration} />
              ) : null}
              <Detail label="Based in" value={business.location.display} />
            </dl>

            {business.linkedin.href ? (
              <a
                href={business.linkedin.href}
                className="group mt-6 inline-flex items-center gap-2.5 text-sm font-medium text-forest"
              >
                <span className="border-b border-gold pb-1">
                  View LinkedIn profile
                </span>
                <ArrowIcon className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </a>
            ) : null}
          </div>

          {/* Editorial column */}
          <div className="lg:col-span-8">
            <div className="space-y-5">
              {founderSection.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal=""
                  style={delay(index * 70)}
                  className={
                    index === 0
                      ? "text-lead text-charcoal"
                      : "leading-relaxed text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/*
              Assurance strip. Same three commitments, same wording — moved
              from stacked blocks to hairline-topped editorial rows so they
              read as a set of guarantees rather than three more paragraphs.
            */}
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-3">
              {founderSection.principles.map((principle, index) => (
                <li
                  key={principle.title}
                  data-reveal=""
                  style={delay(index * 70)}
                  className="border-t border-rule pt-4"
                >
                  <h4 className="text-sm font-semibold text-forest">
                    {principle.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </li>
              ))}
            </ul>

            {founder.biographyNote ? (
              <p
                data-reveal=""
                className="mt-8 text-sm leading-relaxed text-muted"
              >
                {founder.biographyNote}
              </p>
            ) : null}
          </div>
        </div>

        <ProfessionalStanding />
      </Container>
    </Section>
  );
}

/*
 * Credentials, grouped strictly by weight of evidence. Certifications,
 * registration, training and recognition are visually parallel but never
 * merged: training is course completion, not certification, and recognition
 * is invited service, not a credential.
 *
 * The two lower groups are native <details>, collapsed by default. That keeps
 * every supplied entry in the rendered HTML — for search engines and screen
 * readers alike — while cutting the résumé-length wall this section used to
 * be. Native disclosure also means keyboard and AT support come for free
 * rather than being reimplemented with ARIA.
 */
function ProfessionalStanding() {
  const trainingCount = professionalStanding.training.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <div className="mt-10 border-t border-rule pt-8 lg:mt-12 lg:pt-10">
      <div data-reveal="">
        <SectionLabel>{professionalStanding.label}</SectionLabel>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-12">
        {/* Earned, examined, time-bound — always visible */}
        <div data-reveal="" className="lg:col-span-7">
          <h4 className="text-label font-medium text-gold-deep uppercase">
            {professionalStanding.certifications.title}
          </h4>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {professionalStanding.certifications.items.map((item) => (
              <li
                key={item.code}
                className="border-t border-rule pt-3.5"
              >
                <p className="text-sm font-semibold text-forest">{item.code}</p>
                <p className="mt-1 text-sm leading-snug text-muted">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-muted/80">
                  {item.issuer} · {item.validity}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Licensure standing with a regulator — kept distinct from the above */}
        <div data-reveal="" style={delay(80)} className="lg:col-span-5">
          <h4 className="text-label font-medium text-gold-deep uppercase">
            {professionalStanding.registration.title}
          </h4>
          <ul className="mt-4 flex flex-col gap-4">
            {professionalStanding.registration.items.map((item) => (
              <li key={item.name} className="border-t border-rule pt-3.5">
                <p className="text-sm font-semibold text-forest">{item.name}</p>
                <p className="mt-1 text-sm leading-snug text-muted">
                  {item.issuer}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-reveal="" style={delay(160)} className="mt-6">
        <Disclosure
          title="Professional & privacy training"
          count={trainingCount}
        >
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {professionalStanding.training.map((group) => (
              <div key={group.title}>
                <h5 className="text-label font-medium text-gold-deep uppercase">
                  {group.title}
                </h5>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <Item key={item}>{item}</Item>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Disclosure>

        <Disclosure
          title={professionalStanding.recognition.title}
          count={professionalStanding.recognition.items.length}
        >
          <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {professionalStanding.recognition.items.map((item) => (
              <Item key={item}>{item}</Item>
            ))}
          </ul>
        </Disclosure>

        {/*
          Stays OUTSIDE both disclosures on purpose: the training/certification
          distinction has to hold while the groups are collapsed, which is
          their default state.
        */}
        <p className="mt-4 text-xs leading-relaxed text-muted/80">
          {professionalStanding.trainingNote}
        </p>
      </div>
    </div>
  );
}

function Disclosure({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-t border-rule">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-semibold text-forest">{title}</span>
        <span className="flex shrink-0 items-center gap-3 text-muted">
          <span className="text-xs tabular-nums">{count}</span>
          {/* cn() is a plain joiner with no conflict resolution, so the icon's
              own size-4 stands rather than being overridden here. v4 maps
              rotate-180 to the standalone `rotate` property, which
              transition-transform already covers. */}
          <ChevronIcon className="transition-transform duration-300 ease-out group-open:rotate-180" />
        </span>
      </summary>
      <div className="pt-1 pb-7">{children}</div>
    </details>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-gold" />
      <span className="text-sm leading-relaxed text-muted">{children}</span>
    </li>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-3 last:border-b-0">
      <dt className="text-label font-medium text-muted uppercase">{label}</dt>
      <dd className="text-sm text-forest">{value}</dd>
    </div>
  );
}
