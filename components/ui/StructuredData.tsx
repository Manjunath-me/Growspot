import type { JsonLd } from '@/lib/schema';

/**
 * Emits JSON-LD into the static HTML.
 *
 * Rendered by a server component so the markup is present in the exported file
 * and never depends on client hydration.
 */
export function StructuredData({ schema }: { schema: JsonLd | readonly JsonLd[] }) {
  const payload = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {payload.map((node, i) => (
        <script
          // eslint-disable-next-line react/no-danger
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
        />
      ))}
    </>
  );
}
