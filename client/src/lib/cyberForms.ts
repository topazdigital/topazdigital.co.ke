export type CyberFieldType = "text" | "email" | "tel" | "number" | "date" | "select" | "textarea" | "file";

export interface CyberFormField {
  name: string;
  label: string;
  type: CyberFieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: string[];
  accept?: string;
  multiple?: boolean;
}

const basic = (extra: CyberFormField[] = []): CyberFormField[] => [
  { name: "full_name", label: "Full name (as on ID)", type: "text", required: true, placeholder: "e.g. Jane Wanjiku" },
  { name: "id_number", label: "National ID number", type: "text", required: true, placeholder: "e.g. 12345678" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, placeholder: "07XX XXX XXX" },
  { name: "email", label: "Email address", type: "email", required: true, placeholder: "you@example.com" },
  ...extra,
  { name: "documents", label: "Upload required documents", type: "file", required: true, accept: "image/*,.pdf", multiple: true, help: "ID copies, certificates, forms and any supporting documents (images or PDF)." },
  { name: "notes", label: "Anything else we should know", type: "textarea", placeholder: "Optional notes" },
];

const S = (options: string[]) => ({ name: "service_option", label: "Option", type: "select" as const, required: true, options });

const extraBySlug: Record<string, CyberFormField[]> = {
  "kra-pin-registration": [
    { name: "date_of_birth", label: "Date of birth", type: "date", required: true },
    { name: "gender", label: "Gender", type: "select", required: true, options: ["Male", "Female"] },
  ],
  "kra-pin-retrieval": [
    { name: "registered_phone", label: "Registered phone number", type: "tel" },
    { name: "registered_email", label: "Registered email", type: "email" },
  ],
  "kra-individual-return": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "tax_year", label: "Tax year", type: "text", required: true, placeholder: "e.g. 2025" },
    { name: "employer_name", label: "Employer name", type: "text" },
    { name: "p9_file", label: "P9 form (upload)", type: "file", accept: "image/*,.pdf", multiple: true },
  ],
  "kra-company-return": [
    { name: "company_kra_pin", label: "Company KRA PIN", type: "text", required: true },
    { name: "company_name", label: "Company name", type: "text", required: true },
    { name: "financial_year", label: "Financial year", type: "text", required: true },
  ],
  "kra-vat-registration": [
    { name: "business_name", label: "Business name", type: "text", required: true },
    { name: "business_reg_no", label: "Business registration number", type: "text" },
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "bank_details", label: "Bank name and account number", type: "text" },
  ],
  "kra-vat-return": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "month", label: "Month", type: "text", required: true, placeholder: "e.g. January 2026" },
  ],
  "kra-tax-compliance": [{ name: "kra_pin", label: "KRA PIN", type: "text", required: true }],
  "kra-amendment": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "amend_what", label: "What to update", type: "textarea", required: true, placeholder: "Name, email, phone, address..." },
  ],
  "kra-exemption": [
    { name: "organization_name", label: "Organization name", type: "text", required: true },
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
  ],

  "ecitizen-account": [
    { name: "email", label: "Email address", type: "email", required: true },
    { name: "phone", label: "Phone number", type: "tel", required: true },
  ],
  "ecitizen-password-reset": [
    { name: "recovery_type", label: "What do you need help with?", type: "select", required: true, options: ["Password reset", "Change phone number", "Change email address", "Password reset + phone/email change"] },
    { name: "username", label: "eCitizen username / ID number", type: "text" },
    { name: "registered_phone", label: "Currently registered phone", type: "tel" },
    { name: "registered_email", label: "Currently registered email", type: "email" },
    { name: "new_phone", label: "New phone number (if changing)", type: "tel" },
    { name: "new_email", label: "New email address (if changing)", type: "email" },
  ],
  "ecitizen-phone-email-change": [
    { name: "change_type", label: "What to change", type: "select", required: true, options: ["Phone number", "Email address", "Both"] },
    { name: "registered_phone", label: "Currently registered phone", type: "tel" },
    { name: "registered_email", label: "Currently registered email", type: "email" },
    { name: "new_phone", label: "New phone number", type: "tel" },
    { name: "new_email", label: "New email address", type: "email" },
  ],
  "water-sewage-connection": [
    { name: "connection_type", label: "Connection type", type: "select", required: true, options: ["Water only", "Sewage only", "Water and sewage"] },
    { name: "property_location", label: "Property location / plot number", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
    { name: "title_number", label: "Title number / lease", type: "text" },
  ],
  "electricity-connection": [
    { name: "connection_type", label: "Connection type", type: "select", required: true, options: ["New connection", "Additional load", "Reconnection"] },
    { name: "property_location", label: "Property location / plot number", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
    { name: "wiring_cert", label: "Wiring certificate (upload)", type: "file", accept: "image/*,.pdf", multiple: true },
  ],
  "passport-application": [
    { name: "date_of_birth", label: "Date of birth", type: "date", required: true },
    { name: "place_of_birth", label: "Place of birth", type: "text", required: true },
    { name: "passport_pages", label: "Passport pages", type: "select", required: true, options: ["32 pages", "48 pages", "64 pages"] },
    { name: "parent_id_number", label: "Parent ID number", type: "text" },
  ],
  "passport-renewal": [
    { name: "old_passport_number", label: "Old passport number", type: "text", required: true },
    { name: "passport_pages", label: "Passport pages", type: "select", required: true, options: ["32 pages", "48 pages", "64 pages"] },
  ],
  "good-conduct": [
    { name: "date_of_birth", label: "Date of birth", type: "date", required: true },
    { name: "place_of_birth", label: "Place of birth", type: "text" },
  ],
  "birth-certificate": [
    { name: "child_name", label: "Child's full name", type: "text", required: true },
    { name: "date_of_birth", label: "Date of birth", type: "date", required: true },
    { name: "mother_name", label: "Mother's full name", type: "text" },
    { name: "father_name", label: "Father's full name", type: "text" },
  ],
  "death-certificate": [
    { name: "deceased_name", label: "Deceased full name", type: "text", required: true },
    { name: "date_of_death", label: "Date of death", type: "date", required: true },
  ],
  "marriage-certificate": [
    { name: "spouse1_name", label: "Spouse 1 full name", type: "text", required: true },
    { name: "spouse2_name", label: "Spouse 2 full name", type: "text", required: true },
    { name: "date_of_marriage", label: "Date of marriage", type: "date", required: true },
  ],
  "business-registration": [
    { name: "business_name_1", label: "Business name (1st choice)", type: "text", required: true },
    { name: "business_name_2", label: "Business name (2nd choice)", type: "text" },
    { name: "business_name_3", label: "Business name (3rd choice)", type: "text" },
    { name: "nature_of_business", label: "Nature of business", type: "text", required: true },
    { name: "postal_address", label: "Postal address", type: "text" },
  ],
  "company-registration": [
    { name: "company_name_1", label: "Company name (1st choice)", type: "text", required: true },
    { name: "company_name_2", label: "Company name (2nd choice)", type: "text" },
    { name: "directors", label: "Directors (names and ID numbers)", type: "textarea", required: true },
    { name: "shareholding", label: "Shareholding details", type: "textarea" },
  ],
  "land-search": [{ name: "title_number", label: "Title number", type: "text", required: true }],
  "police-clearance": [
    { name: "lost_id_number", label: "Lost ID number", type: "text", required: true },
    { name: "date_lost", label: "Date lost", type: "date" },
  ],

  "tsc-number-application": [
    { name: "date_of_birth", label: "Date of birth", type: "date", required: true },
    { name: "kcse_mean_grade", label: "KCSE mean grade", type: "text" },
    { name: "institution", label: "Training institution", type: "text" },
  ],
  "tsc-registration": [
    { name: "tsc_number", label: "TSC number (if any)", type: "text" },
    { name: "current_school", label: "Current school", type: "text" },
  ],
  "tsc-profile-update": [
    { name: "tsc_number", label: "TSC number", type: "text", required: true },
    { name: "update_details", label: "What to update", type: "textarea", required: true },
  ],
  "tsc-transfer": [
    { name: "tsc_number", label: "TSC number", type: "text", required: true },
    { name: "current_school", label: "Current school", type: "text", required: true },
    { name: "desired_county", label: "Desired county", type: "text", required: true },
  ],
  "tsc-leave": [
    { name: "tsc_number", label: "TSC number", type: "text", required: true },
    { name: "leave_type", label: "Leave type", type: "select", required: true, options: ["Maternity", "Sick", "Study", "Compassionate", "Annual"] },
    { name: "start_date", label: "Start date", type: "date", required: true },
    { name: "end_date", label: "End date", type: "date", required: true },
  ],
  "tsc-payslip": [
    { name: "tsc_number", label: "TSC number", type: "text", required: true },
    { name: "month", label: "Month", type: "text", required: true, placeholder: "e.g. January 2026" },
  ],
  "tsc-wealth-declaration": [
    { name: "tsc_number", label: "TSC number", type: "text", required: true },
    { name: "assets_summary", label: "Assets summary", type: "textarea" },
  ],

  "driving-license-new": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "blood_group", label: "Blood group", type: "text" },
    { name: "license_category", label: "License category", type: "text", placeholder: "e.g. B, C, D" },
  ],
  "driving-license-renewal": [
    { name: "driving_license_number", label: "Driving license number", type: "text", required: true },
    { name: "expiry_date", label: "Expiry date", type: "date" },
  ],
  "smart-dl": [
    { name: "driving_license_number", label: "Driving license number", type: "text", required: true },
    { name: "kra_pin", label: "KRA PIN", type: "text" },
  ],
  "vehicle-registration": [
    { name: "chassis_number", label: "Chassis number", type: "text", required: true },
    { name: "make_model", label: "Make and model", type: "text", required: true },
    { name: "year_of_manufacture", label: "Year of manufacture", type: "text" },
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "seller_name", label: "Seller name", type: "text" },
  ],
  "logbook-transfer": [
    { name: "vehicle_reg_number", label: "Vehicle registration number", type: "text", required: true },
    { name: "seller_name", label: "Seller full name", type: "text", required: true },
    { name: "seller_id", label: "Seller ID number", type: "text", required: true },
    { name: "buyer_name", label: "Buyer full name", type: "text", required: true },
    { name: "buyer_id", label: "Buyer ID number", type: "text", required: true },
  ],
  "vehicle-inspection": [{ name: "vehicle_reg_number", label: "Vehicle registration number", type: "text", required: true }],
  "psv-badge": [
    { name: "driving_license_number", label: "Driving license number", type: "text", required: true },
    { name: "route", label: "Route", type: "text" },
  ],

  "nhif-registration": [
    { name: "kra_pin", label: "KRA PIN", type: "text" },
    { name: "dependants", label: "Dependants (names and ID/birth cert numbers)", type: "textarea" },
  ],
  "nhif-contributions": [{ name: "member_number", label: "Member number", type: "text", required: true }],
  "nssf-registration": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "employer_name", label: "Employer name", type: "text" },
  ],
  "sha-registration": [
    { name: "kra_pin", label: "KRA PIN", type: "text", required: true },
    { name: "dependants", label: "Dependants (names and ID/birth cert numbers)", type: "textarea" },
  ],

  "helb-application": [
    { name: "admission_number", label: "Admission number", type: "text", required: true },
    { name: "institution", label: "Institution", type: "text", required: true },
    { name: "bank_name", label: "Bank name", type: "text" },
    { name: "bank_account", label: "Bank account number", type: "text" },
  ],
  "helb-repayment": [{ name: "helb_account", label: "HELB account number", type: "text", required: true }],
  "kuccps-placement": [
    { name: "kcse_index", label: "KCSE index number", type: "text", required: true },
    { name: "kcse_year", label: "KCSE year", type: "text", required: true },
  ],
  "knec-certificate": [
    { name: "index_number", label: "Index number", type: "text", required: true },
    { name: "exam_year", label: "Exam year", type: "text", required: true },
    { name: "exam_type", label: "Exam type", type: "select", required: true, options: ["KCPE", "KCSE"] },
  ],
  "transcript-request": [
    { name: "institution", label: "Institution", type: "text", required: true },
    { name: "admission_number", label: "Admission number", type: "text", required: true },
  ],

  "single-business-permit": [
    { name: "business_name", label: "Business name", type: "text", required: true },
    { name: "premises", label: "Premises location", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
  ],
  "land-rates": [
    { name: "title_number", label: "Title number", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
  ],
  "county-parking": [
    { name: "vehicle_reg", label: "Vehicle registration number", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
  ],
  "building-permit": [
    { name: "title_number", label: "Title number", type: "text", required: true },
    { name: "plot_number", label: "Plot number", type: "text", required: true },
    { name: "county", label: "County", type: "text", required: true },
  ],

  "crb-clearance": [{ name: "kra_pin", label: "KRA PIN", type: "text", required: true }],
  "bank-statement": [
    { name: "bank_name", label: "Bank name", type: "text", required: true },
    { name: "account_number", label: "Account number", type: "text", required: true },
    { name: "period", label: "Period", type: "text", required: true, placeholder: "e.g. Jan 2026 - Mar 2026" },
  ],
  "mpesa-statement": [
    { name: "mpesa_phone", label: "M-Pesa phone number", type: "tel", required: true },
    { name: "period", label: "Period", type: "text", required: true, placeholder: "e.g. Last 6 months" },
  ],
  "hustler-fund": [
    { name: "phone", label: "Registered phone", type: "tel", required: true },
  ],

  "sim-registration": [
    { name: "sim_phone", label: "SIM phone number", type: "tel", required: true },
    { name: "operator", label: "Operator", type: "select", required: true, options: ["Safaricom", "Airtel", "Telkom"] },
  ],
  "email-setup": [
    { name: "domain", label: "Domain name", type: "text", required: true },
    { name: "mailboxes", label: "Number of mailboxes", type: "number" },
  ],
  "website-maintenance": [{ name: "website_url", label: "Website URL", type: "text", required: true }],
  "cv-writing": [
    { name: "target_role", label: "Target role / industry", type: "text", required: true },
    { name: "experience_summary", label: "Experience summary", type: "textarea" },
  ],
  "online-application": [{ name: "job_links", label: "Job links", type: "textarea", required: true }],
  "printing-services": [
    { name: "copies", label: "Number of copies", type: "number" },
    { name: "color", label: "Color or black & white", type: "select", options: ["Color", "Black & White"] },
  ],
};

export function getCyberFormFields(service: { slug: string }): CyberFormField[] {
  const extras = extraBySlug[service.slug] || [];
  return basic(extras);
}