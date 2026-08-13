import { Container, Rule, Section, SectionLabel } from "@/components/ui/Primitives";
import { QuietLink } from "@/components/ui/Actions";

/**
 * Restrained holding page for a legal document that hasn't been drafted
 * yet. Deliberately does not invent policy content — that would read as a
 * real, finished document. Exists so footer links resolve to something
 * rather than a 404 until real copy is supplied.
 */
export function LegalPlaceholder({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <Section surface="ivory" className="min-h-[60vh]">
      <Container>
        <Rule />
        <div className="pt-12 lg:pt-16">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-8 text-h2 max-w-[22ch] text-forest">{title}</h1>
          <p className="mt-8 max-w-[52ch] text-lead text-muted">
            This page is being finalized and does not yet reflect
            Al-Tina&rsquo;s complete {label.toLowerCase()}.
          </p>
          <div className="mt-10">
            <QuietLink href="/">Back to Al-Tina</QuietLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
