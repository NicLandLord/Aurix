import { NextResponse } from "next/server";
import { getAuditBySlugForUser } from "@/lib/audit-store";
import { getCurrentUser } from "@/lib/auth";
import { buildAuditPdf } from "@/lib/report-pdf";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: "Connectez-vous pour exporter le rapport." },
      { status: 401 },
    );
  }

  const { slug } = await params;
  const audit = await getAuditBySlugForUser(slug, user.id);

  if (!audit) {
    return NextResponse.json({ error: "Rapport introuvable." }, { status: 404 });
  }

  const pdfBytes = await buildAuditPdf(audit);

  return new NextResponse(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${audit.slug}.pdf"`,
    },
  });
}
