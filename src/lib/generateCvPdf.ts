import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import { PROFILE } from "@/data/profile";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 46;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;
const TOP_Y = A4_HEIGHT - 44;
const FOOTER_RULE_Y = 40;
const FOOTER_TEXT_Y = 26;

// Strictly neutral, ATS-safe monochrome/charcoal palette (zero blue highlights or overlays)
const INK_PRIMARY = rgb(0.08, 0.09, 0.11);
const INK_BODY = rgb(0.18, 0.2, 0.23);
const INK_MUTED = rgb(0.36, 0.4, 0.45);
const RULE_STRONG = rgb(0.14, 0.16, 0.2);
const RULE_LIGHT = rgb(0.78, 0.81, 0.85);

/**
 * Normalizes text so every character is safely encodable in PDF WinAnsi standard fonts
 * while preserving clean typographic punctuation (em-dash, en-dash, bullet).
 */
function sanitizePdfText(input: string): string {
  return input
    .replace(/\u2192/g, "->")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x20-\x7E\xA0-\xFF\u2013\u2014\u2018\u2019\u201C\u201D\u2022]/g, "");
}

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const clean = sanitizePdfText(text).trim();
  if (!clean) return [];

  const words = clean.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
        let chunk = "";
        for (const ch of word) {
          const nextChunk = chunk + ch;
          if (font.widthOfTextAtSize(nextChunk, fontSize) <= maxWidth) {
            chunk = nextChunk;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      } else {
        current = word;
      }
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

interface PdfContext {
  page: PDFPage;
  y: number;
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
}

function drawRule(
  page: PDFPage,
  y: number,
  thickness = 0.6,
  color = RULE_LIGHT
) {
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: A4_WIDTH - MARGIN_X, y },
    thickness,
    color,
  });
}

function drawSectionHeading(ctx: PdfContext, title: string, spaceBefore = 15) {
  ctx.y -= spaceBefore;
  ctx.page.drawText(sanitizePdfText(title.toUpperCase()), {
    x: MARGIN_X,
    y: ctx.y,
    size: 10,
    font: ctx.bold,
    color: INK_PRIMARY,
  });
  ctx.y -= 5;
  drawRule(ctx.page, ctx.y, 0.75, RULE_LIGHT);
  ctx.y -= 14;
}

function drawParagraph(
  ctx: PdfContext,
  text: string,
  options?: {
    font?: PDFFont;
    size?: number;
    lineHeight?: number;
    color?: ReturnType<typeof rgb>;
    x?: number;
    maxWidth?: number;
  }
) {
  const font = options?.font ?? ctx.regular;
  const size = options?.size ?? 9.6;
  const lineHeight = options?.lineHeight ?? 13.8;
  const color = options?.color ?? INK_BODY;
  const x = options?.x ?? MARGIN_X;
  const maxWidth = options?.maxWidth ?? CONTENT_WIDTH;

  const lines = wrapText(text, font, size, maxWidth);
  for (const line of lines) {
    ctx.page.drawText(line, { x, y: ctx.y, size, font, color });
    ctx.y -= lineHeight;
  }
}

/**
 * Draws a hanging-indent bullet item with an optional bold lead-in label.
 */
function drawBullet(
  ctx: PdfContext,
  body: string,
  options?: {
    label?: string;
    size?: number;
    lineHeight?: number;
    gapAfter?: number;
    bulletX?: number;
    textX?: number;
  }
) {
  const size = options?.size ?? 9.5;
  const lineHeight = options?.lineHeight ?? 13.5;
  const gapAfter = options?.gapAfter ?? 3.5;
  const bulletX = options?.bulletX ?? MARGIN_X + 5;
  const textX = options?.textX ?? MARGIN_X + 15;
  const maxWidth = A4_WIDTH - MARGIN_X - textX;

  ctx.page.drawText("\u2022", {
    x: bulletX,
    y: ctx.y,
    size,
    font: ctx.bold,
    color: INK_PRIMARY,
  });

  if (options?.label) {
    const labelText = sanitizePdfText(`${options.label}:`);
    const labelWidth = ctx.bold.widthOfTextAtSize(labelText, size);
    const spaceWidth = ctx.regular.widthOfTextAtSize(" ", size);
    const bodyStartX = textX + labelWidth + spaceWidth;
    const firstLineMaxWidth = A4_WIDTH - MARGIN_X - bodyStartX;

    const cleanBody = sanitizePdfText(body).trim();
    const words = cleanBody.split(/\s+/);

    let firstLineBody = "";
    let consumed = 0;
    for (const word of words) {
      const candidate = firstLineBody ? `${firstLineBody} ${word}` : word;
      if (ctx.regular.widthOfTextAtSize(candidate, size) <= firstLineMaxWidth) {
        firstLineBody = candidate;
        consumed += 1;
      } else {
        break;
      }
    }

    ctx.page.drawText(labelText, {
      x: textX,
      y: ctx.y,
      size,
      font: ctx.bold,
      color: INK_PRIMARY,
    });

    if (firstLineBody) {
      ctx.page.drawText(` ${firstLineBody}`, {
        x: textX + labelWidth,
        y: ctx.y,
        size,
        font: ctx.regular,
        color: INK_BODY,
      });
    }
    ctx.y -= lineHeight;

    const remaining = words.slice(consumed).join(" ");
    if (remaining) {
      drawParagraph(ctx, remaining, {
        font: ctx.regular,
        size,
        lineHeight,
        color: INK_BODY,
        x: textX,
        maxWidth,
      });
    }
  } else {
    drawParagraph(ctx, body, {
      font: ctx.regular,
      size,
      lineHeight,
      color: INK_BODY,
      x: textX,
      maxWidth,
    });
  }

  ctx.y -= gapAfter;
}

function drawLabeledRow(
  ctx: PdfContext,
  label: string,
  value: string,
  size = 9.4,
  lineHeight = 13.4,
  gapAfter = 4.5
) {
  const labelText = sanitizePdfText(`${label}:`);
  const labelWidth = ctx.bold.widthOfTextAtSize(labelText, size);
  const spaceWidth = ctx.regular.widthOfTextAtSize(" ", size);
  const valueStartX = MARGIN_X + labelWidth + spaceWidth;
  const firstLineMaxWidth = A4_WIDTH - MARGIN_X - valueStartX;

  const cleanValue = sanitizePdfText(value).trim();
  const words = cleanValue.split(/\s+/);

  let firstLine = "";
  let consumed = 0;
  for (const word of words) {
    const candidate = firstLine ? `${firstLine} ${word}` : word;
    if (ctx.regular.widthOfTextAtSize(candidate, size) <= firstLineMaxWidth) {
      firstLine = candidate;
      consumed += 1;
    } else {
      break;
    }
  }

  ctx.page.drawText(labelText, {
    x: MARGIN_X,
    y: ctx.y,
    size,
    font: ctx.bold,
    color: INK_PRIMARY,
  });
  if (firstLine) {
    ctx.page.drawText(` ${firstLine}`, {
      x: MARGIN_X + labelWidth,
      y: ctx.y,
      size,
      font: ctx.regular,
      color: INK_BODY,
    });
  }
  ctx.y -= lineHeight;

  const remaining = words.slice(consumed).join(" ");
  if (remaining) {
    drawParagraph(ctx, remaining, {
      font: ctx.regular,
      size,
      lineHeight,
      color: INK_BODY,
      x: MARGIN_X,
      maxWidth: CONTENT_WIDTH,
    });
  }
  ctx.y -= gapAfter;
}

function drawLeftRightHeader(
  ctx: PdfContext,
  leftText: string,
  rightText: string,
  options?: {
    leftSize?: number;
    rightSize?: number;
    leftFont?: PDFFont;
    rightFont?: PDFFont;
    rightColor?: ReturnType<typeof rgb>;
  }
) {
  const leftSize = options?.leftSize ?? 10.2;
  const rightSize = options?.rightSize ?? 9;
  const leftFont = options?.leftFont ?? ctx.bold;
  const rightFont = options?.rightFont ?? ctx.bold;
  const rightColor = options?.rightColor ?? INK_BODY;

  const cleanLeft = sanitizePdfText(leftText);
  const cleanRight = sanitizePdfText(rightText);

  ctx.page.drawText(cleanLeft, {
    x: MARGIN_X,
    y: ctx.y,
    size: leftSize,
    font: leftFont,
    color: INK_PRIMARY,
  });

  if (cleanRight) {
    const rightWidth = rightFont.widthOfTextAtSize(cleanRight, rightSize);
    ctx.page.drawText(cleanRight, {
      x: A4_WIDTH - MARGIN_X - rightWidth,
      y: ctx.y,
      size: rightSize,
      font: rightFont,
      color: rightColor,
    });
  }
}

function drawPageFooter(
  page: PDFPage,
  pageNumber: number,
  totalPages: number,
  regular: PDFFont
) {
  drawRule(page, FOOTER_RULE_Y, 0.5, RULE_LIGHT);

  const leftText = sanitizePdfText(
    `${PROFILE.personal.fullName} \u2014 Curriculum Vitae`
  );
  const rightText = `Page ${pageNumber} of ${totalPages}`;
  const rightWidth = regular.widthOfTextAtSize(rightText, 8);

  page.drawText(leftText, {
    x: MARGIN_X,
    y: FOOTER_TEXT_Y,
    size: 8,
    font: regular,
    color: INK_MUTED,
  });
  page.drawText(rightText, {
    x: A4_WIDTH - MARGIN_X - rightWidth,
    y: FOOTER_TEXT_Y,
    size: 8,
    font: regular,
    color: INK_MUTED,
  });
}

/**
 * Generates a clean, ATS-friendly, two-page A4 CV PDF directly from PROFILE data.
 * Uses pure vector text with zero selection overlays, blue highlights, or annotations.
 */
export async function generateCvPdfBytes(): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${PROFILE.personal.fullName} — Curriculum Vitae`);
  pdfDoc.setAuthor(PROFILE.personal.fullName);
  pdfDoc.setSubject("Curriculum Vitae");
  pdfDoc.setCreator(PROFILE.personal.fullName);

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const italic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // =========================================================================
  // PAGE 1: Header, Profile Summary, Professional Experience, Education, Skills
  // =========================================================================
  const page1 = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  const ctx1: PdfContext = {
    page: page1,
    y: TOP_Y,
    regular,
    bold,
    italic,
  };

  // Candidate Name
  page1.drawText(sanitizePdfText(PROFILE.personal.fullName.toUpperCase()), {
    x: MARGIN_X,
    y: ctx1.y,
    size: 21,
    font: bold,
    color: INK_PRIMARY,
  });
  ctx1.y -= 18;

  // Headline
  page1.drawText(
    sanitizePdfText(
      "B.Tech CSE (AI & ML) Student  |  AI Systems & Business Operations"
    ),
    {
      x: MARGIN_X,
      y: ctx1.y,
      size: 10.5,
      font: regular,
      color: INK_BODY,
    }
  );
  ctx1.y -= 16;

  // Plain-text ATS-friendly Contact Strip (zero link boxes or blue overlays)
  const contactLine = [
    PROFILE.personal.location,
    PROFILE.contact.email,
    PROFILE.contact.githubHandle,
    PROFILE.contact.linkedinHandle,
  ]
    .filter(Boolean)
    .join("  |  ");

  drawParagraph(ctx1, contactLine, {
    font: regular,
    size: 9,
    lineHeight: 12.5,
    color: INK_MUTED,
  });
  ctx1.y += 3;
  drawRule(page1, ctx1.y, 1.3, RULE_STRONG);
  ctx1.y -= 6;

  // 1. PROFILE SUMMARY
  drawSectionHeading(ctx1, "Profile Summary", 14);
  drawParagraph(ctx1, PROFILE.about.narrative[0], {
    size: 9.6,
    lineHeight: 14,
  });
  ctx1.y -= 5;
  drawParagraph(ctx1, PROFILE.about.narrative[1], {
    size: 9.6,
    lineHeight: 14,
  });
  ctx1.y -= 5;
  drawLabeledRow(
    ctx1,
    "Target Role Alignment",
    PROFILE.contact.preferredRoles.join("  |  "),
    9.3,
    13.5,
    2
  );

  // 2. PROFESSIONAL EXPERIENCE (Dedicated & Prominent)
  drawSectionHeading(ctx1, "Professional Experience", 14);

  const expMetaParts = [
    PROFILE.experience.yearsLabel,
    !PROFILE.experience.isPeriodPlaceholder ? PROFILE.experience.period : "",
    !PROFILE.experience.isLocationPlaceholder ? PROFILE.experience.location : "",
  ].filter(Boolean);

  drawLeftRightHeader(
    ctx1,
    `${PROFILE.experience.role} \u2014 ${PROFILE.experience.organization}`,
    expMetaParts.join("  |  "),
    {
      leftSize: 10.6,
      rightSize: 9.8,
      leftFont: bold,
      rightFont: bold,
      rightColor: INK_PRIMARY,
    }
  );
  ctx1.y -= 15;

  drawParagraph(ctx1, PROFILE.experience.intro, {
    font: italic,
    size: 9.3,
    lineHeight: 13.4,
    color: INK_MUTED,
  });
  ctx1.y -= 6;

  for (const pillar of PROFILE.experience.pillars) {
    drawBullet(ctx1, pillar.summary, {
      label: pillar.title,
      size: 9.5,
      lineHeight: 13.6,
      gapAfter: 4,
    });
  }

  // 3. EDUCATION
  drawSectionHeading(ctx1, "Education", 12);

  const eduMetaParts = [
    !PROFILE.education.isTimelinePlaceholder ? PROFILE.education.timeline : "",
    !PROFILE.education.isLocationPlaceholder ? PROFILE.education.location : "",
    !PROFILE.education.isGradePlaceholder ? PROFILE.education.gradeNote : "",
  ].filter(Boolean);

  drawLeftRightHeader(
    ctx1,
    PROFILE.education.institution,
    eduMetaParts.join("  |  "),
    {
      leftSize: 10.4,
      rightSize: 9.2,
      leftFont: bold,
      rightFont: regular,
      rightColor: INK_MUTED,
    }
  );
  ctx1.y -= 14;

  drawParagraph(
    ctx1,
    `${PROFILE.education.degree} \u2014 ${PROFILE.education.specialization}`,
    {
      font: bold,
      size: 9.5,
      lineHeight: 13.4,
      color: INK_BODY,
    }
  );
  ctx1.y -= 4;

  for (const area of PROFILE.education.focusAreas) {
    drawBullet(ctx1, area, {
      size: 9.4,
      lineHeight: 13.2,
      gapAfter: 3,
    });
  }

  // 4. CORE CAPABILITIES & SKILLS
  drawSectionHeading(ctx1, "Core Capabilities & Skills", 12);

  const appliedSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "experience")
    .map((s) => s.name)
    .join(", ");
  const familiarSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "familiar")
    .map((s) => s.name)
    .join(", ");
  const learningSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "learning")
    .map((s) => s.name)
    .join(", ");
  const professionalSkills = PROFILE.skills.professionalSkills
    .map((s) => s.name)
    .join(", ");

  drawLabeledRow(ctx1, "Technical (Applied Experience)", appliedSkills, 9.4, 13.5, 5);
  drawLabeledRow(
    ctx1,
    "Technical (Working Familiarity)",
    `${familiarSkills} (Gemini Vision, FastEmbed RAG, Multi-Agent Workflows)`,
    9.4,
    13.5,
    5
  );
  drawLabeledRow(ctx1, "Technical (Active Learning)", learningSkills, 9.4, 13.5, 5);
  drawLabeledRow(
    ctx1,
    "Business & Commercial Operations",
    professionalSkills,
    9.4,
    13.5,
    2
  );

  drawPageFooter(page1, 1, 2, regular);

  // =========================================================================
  // PAGE 2: Selected Projects & Applied Systems, Core Strengths
  // =========================================================================
  const page2 = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  const ctx2: PdfContext = {
    page: page2,
    y: TOP_Y,
    regular,
    bold,
    italic,
  };

  // Compact running header on Page 2
  drawLeftRightHeader(
    ctx2,
    PROFILE.personal.fullName,
    `${PROFILE.contact.email}  |  ${PROFILE.contact.githubHandle}`,
    {
      leftSize: 10.2,
      rightSize: 8.8,
      leftFont: bold,
      rightFont: regular,
      rightColor: INK_MUTED,
    }
  );
  ctx2.y -= 7;
  drawRule(page2, ctx2.y, 0.75, RULE_LIGHT);
  ctx2.y -= 4;

  // 5. SELECTED PROJECTS & APPLIED SYSTEMS
  drawSectionHeading(ctx2, "Selected Projects & Applied Systems", 11);

  const resumeProjects = PROFILE.projects.items.filter(
    (p) => p.status !== "Concept Draft"
  );

  for (const project of resumeProjects) {
    const titleLine = project.subtitle
      ? `${project.title} \u2014 ${project.subtitle}`
      : project.title;
    const rightMeta = `${project.timeline}  |  ${project.status}`;

    drawLeftRightHeader(ctx2, titleLine, rightMeta, {
      leftSize: 9.8,
      rightSize: 8.5,
      leftFont: bold,
      rightFont: regular,
      rightColor: INK_MUTED,
    });
    ctx2.y -= 12.2;

    drawParagraph(
      ctx2,
      `Role: ${project.role}  |  Stack: ${project.stack.join(", ")}`,
      {
        font: italic,
        size: 8.6,
        lineHeight: 11.6,
        color: INK_MUTED,
      }
    );
    ctx2.y -= 1.5;

    drawBullet(ctx2, project.tagline, {
      size: 9,
      lineHeight: 12.2,
      gapAfter: 1.5,
    });

    // Pick a non-redundant grounded highlight for key builds
    if (project.featured || project.id === "shivamos") {
      const highlightText =
        project.id === "shivamos"
          ? project.highlights[1] ?? project.highlights[0]
          : project.highlights[0];

      if (highlightText) {
        drawBullet(ctx2, highlightText, {
          size: 8.9,
          lineHeight: 12,
          gapAfter: 1.5,
        });
      }
    }

    ctx2.y -= 4.5;
  }

  // 6. CORE STRENGTHS
  drawSectionHeading(ctx2, "Core Strengths", 8);

  for (const strength of PROFILE.about.strengths) {
    drawBullet(ctx2, strength.detail, {
      label: strength.title,
      size: 9.2,
      lineHeight: 12.6,
      gapAfter: 3,
    });
  }

  drawPageFooter(page2, 2, 2, regular);

  return pdfDoc.save();
}

/**
 * Generates the CV PDF in-memory and triggers an immediate file download in the browser.
 * Honors PROFILE.personal.resumePdfUrl if explicitly configured.
 */
export async function downloadCvPdf(): Promise<void> {
  if (PROFILE.personal.resumePdfUrl) {
    const link = document.createElement("a");
    link.href = PROFILE.personal.resumePdfUrl;
    link.download = "Siddhant-Shrivastava-CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const bytes = await generateCvPdfBytes();
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Siddhant-Shrivastava-CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
