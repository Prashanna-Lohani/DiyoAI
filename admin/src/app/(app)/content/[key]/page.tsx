import { notFound } from "next/navigation";

import { getDocDef } from "@/lib/docs";
import { readEffective } from "@/lib/store";

import { DocEditor } from "./doc-editor";

export const dynamic = "force-dynamic";

export default async function ContentPage({ params }: { params: Promise<{ key: string }> }) {
  const doc = getDocDef((await params).key);
  if (!doc) notFound();

  const { value, hasSaved } = await readEffective(doc);
  return (
    <DocEditor
      docKey={doc.key}
      label={doc.label}
      description={doc.description}
      initial={value}
      defaults={doc.defaults()}
      panels={doc.panels}
      hasSaved={hasSaved}
    />
  );
}
