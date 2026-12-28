import { ExternalLink } from "@/components/external-link";

/** Renders **bold** and [label](url) from plain data strings. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, index) => {
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) {
      return (
        <ExternalLink key={index} href={link[2]}>
          {link[1]}
        </ExternalLink>
      );
    }
    return part;
  });
}
