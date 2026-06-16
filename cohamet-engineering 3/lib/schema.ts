import { z } from "zod";

const baseString = z.string().trim();

export const contactSchema = z.object({
  firstName: baseString.min(1, "First name is required"),
  email: baseString.email("Enter a valid email address"),
  company: baseString.optional().default(""),
  subject: z.enum(["General Enquiry", "Request a Quote", "Training"]),
  message: baseString.min(1, "Please add a short message"),
  // honeypot — must stay empty
  website: baseString.optional().default(""),
});

export const trainingSchema = z.object({
  firstName: baseString.min(1, "First name is required"),
  lastName: baseString.min(1, "Last name is required"),
  email: baseString.email("Enter a valid email address"),
  trainingType: z.enum([
    "CNC Operator",
    "CNC Setter",
    "Basic Programming",
    "Advanced Programming",
  ]),
  website: baseString.optional().default(""),
});

export const certificationSchema = z.object({
  firstName: baseString.min(1, "First name is required"),
  email: baseString.email("Enter a valid email address"),
  company: baseString.optional().default(""),
  message: baseString.optional().default(""),
  wantIso: z.boolean().optional().default(false),
  wantBbbee: z.boolean().optional().default(false),
  website: baseString.optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type TrainingInput = z.infer<typeof trainingSchema>;
export type CertificationInput = z.infer<typeof certificationSchema>;

const yesNo = z.enum(["Yes", "No"]);
const scale5 = z.coerce.number().int().min(1).max(5);

export const supplierEvaluationSchema = z.object({
  company: baseString.min(1, "Company name is required"),
  address: baseString.min(1, "Physical address is required"),
  // Sales contact
  salesRole: baseString.optional().default(""),
  salesName: baseString.min(1, "Sales contact name is required"),
  salesPhone: baseString.min(1, "Sales contact phone is required"),
  salesEmail: baseString.email("Enter a valid sales contact email"),
  // Accounts contact
  accountsName: baseString.optional().default(""),
  accountsPhone: baseString.optional().default(""),
  accountsEmail: z.union([z.literal(""), baseString.email()]).optional().default(""),
  // About the business
  businessType: baseString.optional().default(""),
  productsServices: baseString.optional().default(""),
  // Certification & documentation
  hasCompanyProfile: yesNo,
  hasIso9001: yesNo,
  hasIso14001Ohsas: yesNo,
  // Operations
  engageCustomers: yesNo,
  sendQuotation: yesNo,
  inspectionProcess: yesNo,
  monitoringProcess: yesNo,
  verifyingProcess: yesNo,
  virtualCalls: yesNo,
  // Deliveries
  sendCertificates: yesNo,
  // Health, Safety & Environment
  protectiveGear: yesNo,
  healthSafetyPolicies: yesNo,
  // Returns + social
  returnsTerms: baseString.optional().default(""),
  websiteUrl: baseString.optional().default(""),
  socialLinks: baseString.optional().default(""),
  // honeypot
  website: baseString.optional().default(""),
});

export const customerFeedbackSchema = z.object({
  firstName: baseString.min(1, "First name is required"),
  lastName: baseString.min(1, "Last name is required"),
  company: baseString.optional().default(""),
  city: baseString.optional().default(""),
  country: baseString.optional().default(""),
  phone: baseString.optional().default(""),
  email: baseString.email("Enter a valid email address"),
  productService: baseString.min(1, "Please name the product or service"),
  expectations: z.enum(["Very poorly", "Poorly", "Moderately", "Well", "Very well"]),
  useAgain: z.enum(["Not at all", "Slightly", "Maybe", "Very", "Extremely"]),
  recommend: z.coerce.number().int().min(0).max(10),
  factors: z.array(z.string()).optional().default([]),
  factorsOther: baseString.optional().default(""),
  qualityRating: scale5,
  satQuality: scale5,
  satValue: scale5,
  satReliability: scale5,
  satUsability: scale5,
  satCustomerService: scale5,
  suggestions: baseString.optional().default(""),
  // honeypot
  website: baseString.optional().default(""),
});

export type SupplierEvaluationInput = z.infer<typeof supplierEvaluationSchema>;
export type CustomerFeedbackInput = z.infer<typeof customerFeedbackSchema>;
