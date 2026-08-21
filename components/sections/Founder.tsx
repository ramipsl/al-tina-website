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
 * Certifications and the Alberta registration render as ONE record rather
 * than two headed groups. The category distinction survives in the third
 * column — a certification shows issuer and validity, the registration says
 * what it is — so no second heading is needed to keep them apart.
 */
type StandingRow = {
  key: string;
  term: string;
  detail: string;
  meta: string;
};

const STANDING_ROWS: StandingRow[] = [
  ...professionalStanding.certifications.items.map((item) => ({
    key: item.code,
    term: item.code,
    detail: `${item.name} · ${item.issuer}`,
    meta: item.validity,
  })),
  ...professionalStanding.registration.items.map((item) => ({
    key: item.name,
    term: item.name,
    detail: item.issuer,
    meta: item.meta,
  })),
];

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

        {/* One reading sequence: portrait and identity, then biography, then
            a single assurance. Nothing else competes in this band. */}
        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div data-reveal="" className="relative">
              <ImageFrame
                src={business.founderPortraitSrc}
                alt={`${founder.name}, ${founder.role} at ${business.name}`}
                aspect="1 / 1"
                sizes="(min-width: 1024px) 32vw, 90vw"
                priority
              />

              {/* Lower-third scrim so the identity sits legibly on the photo.
                  Only three quick-glance lines now — credentials and
                  registration live in Professional Standing, not here — so
                  the scrim covers noticeably less of the photo than the prior
                  five-line version (was h-[70%], from/95 via/78). Opacities
                  are set against the brightest patches of THIS photo (the
                  blown-out window behind the subject), not the average: the
                  averaged reading passes AA while those patches do not, and
                  the location line — quietest, at the bottom — is what
                  actually sets the floor. Measured against those patches at
                  1440px: name 8.01:1, role 5.17:1, location 4.70:1 — all
                  above the 4.5:1 AA floor for this text size. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-forest-deep/95 via-forest-deep/76 to-transparent"
              />
              <div
                data-reveal=""
                style={delay(80)}
                className="absolute inset-x-0 bottom-0 p-4 sm:p-5"
              >
                {/* Name (primary), role (secondary), location (quietest). */}
                <h3 className="font-serif text-[1.3rem] leading-tight text-ivory sm:text-[1.45rem]">
                  {founder.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-sage">
                  {founder.role}
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-sage/85">
                  {business.location.display}
                </p>
              </div>
            </div>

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

            {/* One assurance, one gold rule, no heading — replaces three
                separately headed blocks that each carried their own rule. */}
            <p
              data-reveal=""
              style={delay(140)}
              className="mt-8 max-w-[62ch] border-l-2 border-gold pl-5 leading-relaxed text-muted"
            >
              {founderSection.assurance}
            </p>
          </div>
        </div>

        <ProfessionalStanding />
      </Container>
    </Section>
  );
}

/*
 * One organized record, not several components. A single visible heading
 * covers certifications and registration together; training and recognition
 * stay behind native disclosures, collapsed by default, with their
 * "not certifications" qualifier on the summary so it reads while closed.
 */
function ProfessionalStanding() {
  return (
    <div className="mt-12 lg:mt-16">
      <div data-reveal="">
        <SectionLabel>{professionalStanding.label}</SectionLabel>
      </div>

      <dl data-reveal="" style={delay(60)} className="mt-7">
        {STANDING_ROWS.map((row, index) => (
          <div
            key={row.key}
            className={
              index === 0
                ? "grid gap-x-8 gap-y-1 py-4 sm:grid-cols-12 sm:items-baseline"
                : "grid gap-x-8 gap-y-1 border-t border-rule py-4 sm:grid-cols-12 sm:items-baseline"
            }
          >
            <dt className="text-sm font-semibold text-forest sm:col-span-3">
              {row.term}
            </dt>
            <dd className="text-sm leading-snug text-muted sm:col-span-5">
              {row.detail}
            </dd>
            <dd className="text-xs leading-snug text-muted/80 sm:col-span-4 sm:text-right">
              {row.meta}
            </dd>
          </div>
        ))}
      </dl>

      <div data-reveal="" style={delay(120)} className="mt-8">
        <Disclosure
          title="Professional & privacy training"
          note={professionalStanding.trainingNote}
        >
          <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {professionalStanding.training.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-semibold text-forest">
                  {group.title}
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5">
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
          note={professionalStanding.recognition.note}
        >
          <ul className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2">
            {professionalStanding.recognition.items.map((item) => (
              <Item key={item}>{item}</Item>
            ))}
          </ul>
        </Disclosure>
      </div>
    </div>
  );
}

function Disclosure({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-t border-rule last:border-b last:border-b-rule">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-sm font-semibold text-forest">
            {title}
          </span>
          {/* Inside the summary on purpose: the qualifier has to be readable
              while the group is collapsed, which is its default state. */}
          <span className="mt-1 block text-xs leading-snug text-muted/80">
            {note}
          </span>
        </span>
        {/* cn() is a plain joiner with no conflict resolution, so the icon's
            own size-4 stands rather than being overridden here. v4 maps
            rotate-180 to the standalone `rotate` property, which
            transition-transform already covers. */}
        <ChevronIcon className="mt-0.5 shrink-0 text-muted transition-transform duration-300 ease-out group-open:rotate-180" />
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
