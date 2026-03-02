import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const mimeType = file.type || "application/pdf";

    const isImage = mimeType.startsWith("image/");
    const isPdf = mimeType === "application/pdf";

    if (!isImage && !isPdf) {
      return NextResponse.json(
        { error: "Unsupported file type. Upload PDF, PNG, or JPG." },
        { status: 400 }
      );
    }

    const contentBlock = isPdf
      ? {
          type: "document" as const,
          source: {
            type: "base64" as const,
            media_type: "application/pdf" as const,
            data: base64,
          },
        }
      : {
          type: "image" as const,
          source: {
            type: "base64" as const,
            media_type: mimeType as "image/png" | "image/jpeg" | "image/gif" | "image/webp",
            data: base64,
          },
        };

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: [
            contentBlock,
            {
              type: "text",
              text: `Extract all structured data from this document (invoice, receipt, or contract). Return a JSON object with these fields:

{
  "document_type": "invoice" | "receipt" | "contract" | "other",
  "vendor": "Company/person name",
  "date": "YYYY-MM-DD",
  "invoice_number": "Invoice/receipt number if present",
  "line_items": [
    {"description": "Item description", "quantity": 1, "unit_price": 0.00, "amount": 0.00}
  ],
  "subtotal": 0.00,
  "tax": 0.00,
  "total": 0.00,
  "currency": "USD",
  "due_date": "YYYY-MM-DD or null",
  "payment_terms": "Net 30 or null",
  "notes": "Any additional relevant info"
}

Return ONLY valid JSON. No markdown, no code fences. If a field is not present in the document, use null.`,
            },
          ],
        },
      ],
    });

    const textContent = message.content.find((c) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      return NextResponse.json(
        { error: "No text response from AI" },
        { status: 500 }
      );
    }

    let extracted;
    try {
      extracted = JSON.parse(textContent.text);
    } catch {
      const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        extracted = JSON.parse(jsonMatch[0]);
      } else {
        return NextResponse.json(
          { error: "Failed to parse AI response", raw: textContent.text },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      filename: file.name,
      extracted,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Extraction error:", message);
    return NextResponse.json(
      { error: "Extraction failed", details: message },
      { status: 500 }
    );
  }
}
