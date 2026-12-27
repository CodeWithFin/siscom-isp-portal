import { NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db";
import { generateGrowthRef } from "@/lib/growth-catalog";
import { normalizeKenyanPhone } from "@/lib/format";
import { notifyGrowthApplication, sendRequestSms } from "@/lib/notifications";

export const runtime = "nodejs";

const KINDS = ["call", "demo", "partner", "infratech", "event"] as const;

const bodySchema = z.object({
  kind: z.enum(KINDS),
  isp: z.object({
    name: z.string().min(2).max(255),
    county: z.string().min(2).max(80),
    contact: z.string().min(2).max(255),
    email: z.string().email(),
    phone: z.string().min(9).max(30),
    notes: z.string().max(2000).optional().or(z.literal("")),
  }),
  detailKey: z.string().min(1).max(40),
  detailLabel: z.string().min(1).max(120),
  detailValue: z.string().max(500),
  status: z.string().min(1).max(80),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const phone = normalizeKenyanPhone(data.isp.phone);
    if (!phone) {
      return NextResponse.json(
        { error: "Phone must be a valid Kenyan number (+254...)." },
        { status: 400 },
      );
    }

    let referenceCode = generateGrowthRef("REQ");
    for (let i = 0; i < 5; i += 1) {
      const existing = await query(
        `SELECT 1 FROM growth_applications WHERE reference_code = $1`,
        [referenceCode],
      );
      if (existing.rowCount === 0) break;
      referenceCode = generateGrowthRef("REQ");
    }

    const detail = `${data.detailLabel}: ${data.detailValue || "–"}${
      data.isp.notes ? ` · ${data.isp.notes.trim()}` : ""
    }`;

    // Map request kinds to the two DB-allowed kind values; store the actual
    // request kind inside the items JSON so it isn't lost.
    const dbKind =
      data.kind === "infratech" ? "INFRASTRUCTURE" : "BILLING_FINANCE";

    const insert = await query<{
      id: string;
      reference_code: string;
    }>(
      `INSERT INTO growth_applications (
        reference_code, kind, status,
        isp_name, registration_number, ca_licence, county,
        active_subscribers, arpu, billing_system, payment_channels,
        contact_name, email, phone_number, notes,
        monthly_collections, indicative_limit,
        items, financing, access_finance, consent
      ) VALUES (
        $1,$2,'NEW',
        $3,'—','—',$4,
        0,0,'—','—',
        $5,$6,$7,$8,
        0,0,
        $9::jsonb,NULL,false,$10::jsonb
      )
      RETURNING id, reference_code`,
      [
        referenceCode,
        dbKind,
        data.isp.name.trim(),
        data.isp.county.trim(),
        data.isp.contact.trim(),
        data.isp.email.trim(),
        phone,
        detail,
        JSON.stringify([
          {
            productId: data.kind,
            product: data.status,
            spec: detail,
            config: { [data.detailKey]: data.detailValue },
            plan: "Request",
          },
        ]),
        JSON.stringify({ data: true, kind: data.kind, label: data.status }),
      ],
    );

    const row = insert.rows[0];

    await Promise.all([
      notifyGrowthApplication({
        referenceCode: row.reference_code,
        ispName: data.isp.name,
        contactName: data.isp.contact,
        phoneNumber: phone,
        itemCount: 0,
        financingAmount: null,
        county: data.isp.county,
      }),
      sendRequestSms({
        contactName: data.isp.contact,
        phoneNumber: phone,
        referenceCode: row.reference_code,
        statusLabel: data.detailLabel,
      }),
    ]);

    return NextResponse.json({
      referenceCode: row.reference_code,
      applicationId: row.id,
    });
  } catch (err) {
    console.error("[requests]", err);
    return NextResponse.json(
      { error: "Could not submit your request. Please try again." },
      { status: 500 },
    );
  }
}
