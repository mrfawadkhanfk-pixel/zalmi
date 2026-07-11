type Node = Record<string, unknown> | null | undefined;

/**
 * Renders one JSON-LD script. Pass a single node or an array (wrapped in
 * @graph). Falsy nodes are dropped so builders can return null safely.
 */
export default function JsonLd({ data }: { data: Node | Node[] }) {
  const nodes = (Array.isArray(data) ? data : [data]).filter(
    (n): n is Record<string, unknown> => Boolean(n),
  );
  if (nodes.length === 0) return null;

  const json =
    nodes.length === 1
      ? { "@context": "https://schema.org", ...nodes[0] }
      : { "@context": "https://schema.org", "@graph": nodes };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
