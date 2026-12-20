import "server-only";
import { query } from "@/lib/db";

export type CreateEnquiryInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  interest: string;
  message: string;
  ipHash: string;
  userAgent?: string;
};

export type CreatedEnquiry = {
  id: string;
  reference: string;
  createdAt: Date;
};

export async function createEnquiry(
  input: CreateEnquiryInput,
): Promise<CreatedEnquiry> {
  const { rows } = await query<{
    id: string;
    reference: string;
    created_at: Date;
  }>(
    `insert into enquiries
       (name, email, company, phone, interest, message, consent, ip_hash, user_agent)
     values ($1, $2, $3, $4, $5, $6, true, $7, $8)
     returning id, reference, created_at`,
    [
      input.name,
      input.email,
      input.company || null,
      input.phone || null,
      input.interest,
      input.message,
      input.ipHash,
      input.userAgent?.slice(0, 500) || null,
    ],
  );

  const row = rows[0];
  return { id: row.id, reference: row.reference, createdAt: row.created_at };
}
