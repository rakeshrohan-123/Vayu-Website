import { describe, expect, it } from "vitest";
import { collectFieldErrors, enquirySchema } from "./enquiry";

const validEnquiry = {
  name: "Asha Rao",
  email: "asha@example.com",
  company: "Example Foods",
  phone: "+91 98765 43210",
  interest: "Technology training" as const,
  message:
    "I would like to understand the full-stack program and what prior experience is expected.",
  consent: true as const,
  website: "",
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("trims surrounding whitespace", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      name: "  Asha Rao  ",
    });
    expect(result.success && result.data.name).toBe("Asha Rao");
  });

  it("accepts an empty optional phone number", () => {
    expect(
      enquirySchema.safeParse({ ...validEnquiry, phone: "" }).success,
    ).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a message that is too short", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      message: "Too short",
    });
    expect(result.success).toBe(false);
  });

  it("requires consent", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an unknown area of interest", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      interest: "Something else",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a phone number containing letters", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      phone: "call me",
    });
    expect(result.success).toBe(false);
  });

  it("collapses validation issues to one message per field", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      name: "",
      email: "bad",
    });
    expect(result.success).toBe(false);
    if (result.success) return;

    const errors = collectFieldErrors(result.error);
    expect(Object.keys(errors).sort()).toEqual(["email", "name"]);
    expect(typeof errors.name).toBe("string");
  });
});
