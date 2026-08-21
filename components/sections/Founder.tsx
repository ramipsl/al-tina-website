import {
  business,
  founder,
  founderSection,
  professionalStanding,
} from "@/data/site";
import { ArrowIcon } from "@/components/ui/Actions";
import {
  Container,
  Rule,
  Section,
  SectionHeading,
  SectionLabel,
} from "@/components/ui/Primitives";
import { ImageFrame } from "@/components/ui/ImagePlaceholder";
import { delay } from "@/lib/motion";

export function Founder() {
  return (
    <Section id="founder" surface="ivory">
      <Container>
        <Rule />

        {/* Heading row — matches the rhythm used by every other section. */}
        <div className="grid gap-10 pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-16">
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

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Portrait and verifiable details */}
          <div className="lg:col-span-5">
            <div data-reveal="" className="relative">
              {/*
                Source photo is square (886×886) — a matching 1:1 frame shows
                the whole image with no crop and no scale, rather than the
                zoomed 4:5 crop used previously.

                `priority` loads it eagerly rather than lazily: the file is
                tiny (<40KB), and without this, the gradient/name overlay
                (pure CSS, no network dependency) can render on top of an
                still-empty frame while the browser decides this
                below-the-fold image is close enough to fetch — which reads
                as a broken/missing photo rather than a loading delay.
              */}
              <ImageFrame
                src={business.founderPortraitSrc}
                alt={`${founder.name}, ${founder.role} at ${business.name}`}
                aspect="1 / 1"
                sizes="(min-width: 1024px) 40vw, 90vw"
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-forest-deep/95 via-forest-deep/65 to-transparent"
              />
              <div
                data-reveal=""
                style={delay(80)}
                className="absolute inset-x-0 bottom-0 p-5 sm:p-7"
              >
                {/*
                  Identity hierarchy, deliberately ordered: name carries the
                  post-nominals at a lighter weight so it still reads as a
                  name; the role stays the visually primary line beneath it;
                  registration standing sits last and quieter, because it is a
                  licensure fact rather than a job title.
                */}
                <h3 className="font-serif text-[1.4rem] leading-tight text-ivory sm:text-[1.6rem]">
                  {founder.name}
                  {founder.credentials ? (
                    <span className="text-[0.78em] font-normal text-ivory/80">
                      , {founder.credentials}
                    </span>
                  ) : null}
                </h3>
                <p className="mt-2 text-sm font-medium text-sage">
                  {founder.role}
                </p>
                {/* Full-opacity sage at 13px: this is a licensure statement
                    sitting over a photograph, so it needs contrast headroom
                    rather than the /80 tint used for decorative captions. The
                    role line above stays primary on weight and size. */}
                <p className="mt-1 text-[0.8125rem] text-sage">
                  {founder.standing}
                </p>
              </div>
            </div>

            <div data-reveal="" style={delay(140)} className="mt-8">
              {/* Confirmed facts only — rows are omitted, never blanked, until confirmed. */}
              <dl className="flex flex-col border-y border-rule">
                {founder.registration ? (
                  <Detail label="Registration" value={founder.registration} />
                ) : null}
                <Detail label="Based in" value={business.location.display} />
              </dl>

              {business.linkedin.href ? (
                <a
                  href={business.linkedin.href}
                  className="group mt-8 inline-flex items-center gap-2.5 text-sm font-medium text-forest"
                >
                  <span className="border-b border-gold pb-1">
                    View LinkedIn profile
                  </span>
                  <ArrowIcon className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Editorial column */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6">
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

            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
              {founderSection.principles.map((principle, index) => (
                <li
                  key={principle.title}
                  data-reveal=""
                  style={delay(index * 70)}
                  className="border-t border-rule pt-5"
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
              <p data-reveal="" className="mt-10 text-sm leading-relaxed text-muted">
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
 * is invited service, not a credential. Plain text columns with hairline
 * rules — no badges, no cards, no dashboard.
 */
function ProfessionalStanding() {
  return (
    <div className="mt-20 border-t border-rule pt-12 lg:mt-24 lg:pt-16">
      <div data-reveal="">
        <SectionLabel>{professionalStanding.label}</SectionLabel>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {/* Earned, examined, time-bound */}
        <div data-reveal="" className="flex flex-col gap-8">
          <Group title={professionalStanding.certifications.title}>
            <ul className="mt-5 flex flex-col gap-5">
              {professionalStanding.certifications.items.map((item) => (
                <li key={item.code}>
                  <p className="text-sm font-semibold text-forest">
                    {item.code}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-muted/80">
                    {item.issuer} · {item.validity}
                  </p>
                </li>
              ))}
            </ul>
          </Group>

          <Group title={professionalStanding.registration.title}>
            <ul className="mt-5 flex flex-col gap-5">
              {professionalStanding.registration.items.map((item) => (
                <li key={item.name}>
                  <p className="text-sm font-semibold text-forest">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </Group>
        </div>

        {/* Course completion — kept visibly separate from certification */}
        <div data-reveal="" style={delay(80)} className="flex flex-col gap-8">
          {professionalStanding.training.map((group) => (
            <Group key={group.title} title={group.title}>
              <ul className="mt-5 flex flex-col gap-3">
                {group.items.map((item) => (
                  <Item key={item}>{item}</Item>
                ))}
              </ul>
            </Group>
          ))}
          <p className="text-xs leading-relaxed text-muted/80">
            {professionalStanding.trainingNote}
          </p>
        </div>

        {/* Invited service and appointments — not credentials */}
        <div data-reveal="" style={delay(160)}>
          <Group title={professionalStanding.recognition.title}>
            <ul className="mt-5 flex flex-col gap-3">
              {professionalStanding.recognition.items.map((item) => (
                <Item key={item}>{item}</Item>
              ))}
            </ul>
          </Group>
        </div>
      </div>
    </div>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-rule pt-5">
      <h4 className="text-label font-medium text-gold-deep uppercase">
        {title}
      </h4>
      {children}
    </div>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="mt-2 size-1 shrink-0 bg-gold"
      />
      <span className="text-sm leading-relaxed text-muted">{children}</span>
    </li>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-4 last:border-b-0">
      <dt className="text-label font-medium text-muted uppercase">{label}</dt>
      <dd className="text-sm text-forest">{value}</dd>
    </div>
  );
}
