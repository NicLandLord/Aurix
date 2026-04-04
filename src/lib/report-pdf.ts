import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { AuditRecord } from "@/lib/audits";
import { getFrameworkById } from "@/lib/audits";

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 48;

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;

    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      currentLine = candidate;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }

      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function drawParagraph({
  page,
  text,
  font,
  fontSize,
  color,
  x,
  y,
  maxWidth,
  lineHeight,
}: {
  page: PDFPage;
  text: string;
  font: PDFFont;
  fontSize: number;
  color: ReturnType<typeof rgb>;
  x: number;
  y: number;
  maxWidth: number;
  lineHeight: number;
}) {
  const lines = wrapText(text, font, fontSize, maxWidth);
  let nextY = y;

  for (const line of lines) {
    page.drawText(line, {
      x,
      y: nextY,
      size: fontSize,
      font,
      color,
    });
    nextY -= lineHeight;
  }

  return nextY;
}

export async function buildAuditPdf(audit: AuditRecord) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([pageWidth, pageHeight]);
  const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdf.embedFont(StandardFonts.Helvetica);
  const amber = rgb(0.93, 0.71, 0.36);
  const foreground = rgb(0.11, 0.10, 0.08);
  const muted = rgb(0.36, 0.33, 0.29);

  page.drawRectangle({
    x: 0,
    y: pageHeight - 140,
    width: pageWidth,
    height: 140,
    color: rgb(0.98, 0.95, 0.90),
  });

  page.drawText("Aurix", {
    x: margin,
    y: pageHeight - 54,
    size: 22,
    font: boldFont,
    color: amber,
  });

  page.drawText("Compliance readiness report", {
    x: margin,
    y: pageHeight - 80,
    size: 10,
    font: boldFont,
    color: muted,
  });

  page.drawText(audit.company, {
    x: margin,
    y: pageHeight - 126,
    size: 24,
    font: boldFont,
    color: foreground,
  });

  const framework = getFrameworkById(audit.framework);
  page.drawText(
    `${framework?.label ?? audit.framework.toUpperCase()} · Score ${audit.score}% · ${audit.readinessLabel}`,
    {
      x: margin,
      y: pageHeight - 152,
      size: 11,
      font: regularFont,
      color: muted,
    },
  );

  let cursorY = pageHeight - 200;

  page.drawText("Résumé exécutif", {
    x: margin,
    y: cursorY,
    size: 14,
    font: boldFont,
    color: foreground,
  });
  cursorY -= 24;
  cursorY = drawParagraph({
    page,
    text: audit.report.executiveSummary,
    font: regularFont,
    fontSize: 10.5,
    color: muted,
    x: margin,
    y: cursorY,
    maxWidth: pageWidth - margin * 2,
    lineHeight: 15,
  });

  cursorY -= 12;
  page.drawText("Scores par domaine", {
    x: margin,
    y: cursorY,
    size: 14,
    font: boldFont,
    color: foreground,
  });
  cursorY -= 22;

  for (const category of audit.categoryScores) {
    page.drawText(`${category.label} — ${category.score}%`, {
      x: margin,
      y: cursorY,
      size: 11,
      font: boldFont,
      color: foreground,
    });
    cursorY -= 14;
    cursorY = drawParagraph({
      page,
      text: category.summary,
      font: regularFont,
      fontSize: 9.5,
      color: muted,
      x: margin,
      y: cursorY,
      maxWidth: pageWidth - margin * 2,
      lineHeight: 13,
    });
    cursorY -= 8;
  }

  const secondPage = pdf.addPage([pageWidth, pageHeight]);
  let secondCursorY = pageHeight - 56;

  secondPage.drawText("Écarts prioritaires", {
    x: margin,
    y: secondCursorY,
    size: 18,
    font: boldFont,
    color: foreground,
  });
  secondCursorY -= 26;

  for (const gap of audit.topGaps) {
    secondPage.drawText(`${gap.title} (${gap.priority})`, {
      x: margin,
      y: secondCursorY,
      size: 11,
      font: boldFont,
      color: foreground,
    });
    secondCursorY -= 14;
    secondCursorY = drawParagraph({
      page: secondPage,
      text: gap.description,
      font: regularFont,
      fontSize: 9.5,
      color: muted,
      x: margin,
      y: secondCursorY,
      maxWidth: pageWidth - margin * 2,
      lineHeight: 13,
    });
    secondCursorY = drawParagraph({
      page: secondPage,
      text: `Action recommandée : ${gap.recommendation}`,
      font: regularFont,
      fontSize: 9.5,
      color: foreground,
      x: margin,
      y: secondCursorY - 3,
      maxWidth: pageWidth - margin * 2,
      lineHeight: 13,
    });
    secondCursorY -= 14;
  }

  secondPage.drawText("Plan d’action", {
    x: margin,
    y: secondCursorY,
    size: 16,
    font: boldFont,
    color: foreground,
  });
  secondCursorY -= 24;

  for (const action of audit.nextActions) {
    secondCursorY = drawParagraph({
      page: secondPage,
      text: `• ${action.label} — ${action.owner} — ${action.dueLabel}`,
      font: regularFont,
      fontSize: 10,
      color: muted,
      x: margin,
      y: secondCursorY,
      maxWidth: pageWidth - margin * 2,
      lineHeight: 15,
    });
  }

  return pdf.save();
}
