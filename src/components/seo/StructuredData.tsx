type StructuredDataProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
  id: string;
};

const toArray = (
  value: StructuredDataProps["data"],
): Array<Record<string, unknown>> =>
  Array.isArray(value) ? value : [value];

const serializeJson = (value: StructuredDataProps["data"]) =>
  JSON.stringify(toArray(value)).replace(/</g, "\\u003c");

/**
 * JSON-LD helper that renders static structured data without
 * hydration mismatches or duplicated script tags.
 */
export function StructuredData({ data, id }: StructuredDataProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: serializeJson(data) }}
    />
  );
}

