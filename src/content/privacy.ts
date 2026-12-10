/**
 * Privacy Policy — text from "Privacy_Policy_BN_Education_Group_GmbH_Asters_WW_edits_Switzerland.docx"
 * (all tracked changes accepted), wording kept exactly as in the document. Inline text understands `**bold**`, `[label](#anchor)` and e-mail addresses.
 *
 * Values that were still placeholders in the source document are kept together in `policyMeta`
 * and in the retention periods below, so they're easy to confirm or change.
 */

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  AirplaneTilt,
  ArrowCounterClockwise,
  CloudArrowUp,
  DownloadSimple,
  Eye,
  GraduationCap,
  HandPalm,
  PauseCircle,
  PencilSimpleLine,
  Scales,
  Trash,
} from "@phosphor-icons/react/ssr";

export const policyMeta = {
  company: "BN Education Group GmbH",
  address: "Seeblick 1, 6330 Cham, Switzerland",
  email: "privacy@bngroup.ch",
  /** Source document: "Last Updated: [Date]" */
  lastUpdated: "7 December 2026",
} as const;

export type LeadItem = { lead?: string; text: string; highlight?: boolean };

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "controller" }
  | { type: "h3"; marker: string; text: string }
  | { type: "list"; items: LeadItem[] }
  | { type: "note"; title: string; text: string }
  | { type: "statement"; title: string; text: string }
  | { type: "purposes"; rows: { title: string; text: string; basis: string }[] }
  | { type: "cards"; items: (LeadItem & { icon: PhosphorIcon })[] }
  | { type: "retention"; items: { label: string; text: string }[] }
  | { type: "transfers"; items: { lead: string; text: string }[] }
  | { type: "contact"; text: string };

export type PolicySection = {
  id: string;
  title: string;
  /** Quieter remark shown after the heading (not in the section menu). */
  titleNote?: string;
  blocks: PolicyBlock[];
};

export const policySections: PolicySection[] = [
  {
    id: "controller",
    title: "Controller Identity and Contact Details",
    blocks: [
      { type: "p", text: "The controller responsible for the processing of your personal data is:" },
      { type: "controller" },
      {
        type: "note",
        title: "EU Representative (if applicable)",
        text: "When we process personal data of persons who are in the EU/EEA in relation to the offering services to them or monitoring their behaviour, and an EU representative is required under Article 27 GDPR, the appointed representative’s details will be published here.",
      },
    ],
  },
  {
    id: "scope",
    title: "Scope and Roles",
    blocks: [
      {
        type: "p",
        text: "BN Education Group GmbH is an educational consultancy. We collect data regarding prospective students (your child) and parents/legal guardians through our website.",
      },
      {
        type: "p",
        text: "We act as the **Controller** for the initial collection and processing of your data to facilitate the application process. When we share your child’s data with the target school you have selected, we act as a **Controller** (determining which data to send) or, where the school dictates the processing, as a **Processor**. We conclude the necessary data protection agreements with partner schools before any transfer.",
      },
      {
        type: "p",
        text: "We process personal data in accordance with the Swiss Federal Act on Data Protection (FADP) and, where applicable, the EU General Data Protection Regulation (GDPR). Because we process data relating to children (including unborn children), we apply heightened safeguards in line with the principle of the best interests of the child.",
      },
    ],
  },
  {
    id: "data-we-collect",
    title: "What Data We Collect",
    blocks: [
      { type: "p", text: "We collect data strictly necessary to present your child to the desired school." },
      { type: "h3", marker: "A", text: "Parent/Legal Guardian Data" },
      {
        type: "list",
        items: [
          {
            lead: "Identification",
            text: "first name, surname, registered address and/or actual place of residence, email, phone number, passport data (including passport data for traveling abroad), identification code and/or details of other ID-documents.",
          },
          { text: "Communication preferences and correspondence with BN Education Group." },
        ],
      },
      { type: "h3", marker: "B", text: "Future/Prospective Child Data" },
      {
        type: "list",
        items: [
          {
            lead: "Identification",
            text: "first name, surname, date of birth (or expected due date), gender, nationality, passport data (including passport data for traveling abroad), identification code and/or details of other ID-documents.",
          },
          {
            lead: "Educational background",
            text: "current kindergarten/school, language skills, grades, academic performance, specialty and qualifications, academic degree, academic title, extracurricular interests.",
          },
          {
            lead: "Application and admission history",
            text: "information on past and current school applications and admissions, admission decisions, offers received, refusals.",
          },
          {
            lead: "Special categories (sensitive data)",
            text: "Information regarding the child’s health, allergies, disabilities, biometric information or religious affiliation (relevant for denominational schools) is processed only with your explicit consent, obtained via a separate checkbox or by entering into an agreement with you or your legal guardians. This data is necessary for the school to assess support needs and fulfil its duty of care.",
            highlight: true,
          },
          {
            lead: "Financial information",
            text: "bank statements, account balances, proof of income, sponsorship information and other financial documents (or their copies) required to demonstrate financial means for a visa application.",
          },
          {
            lead: "Employment information",
            text: "employer’s name and contact details, job title, employment status, length of employment, salary information, employment certificates and other supporting documents (or their copies) necessary for a visa application.",
          },
          {
            lead: "Visa and travel documents or information",
            text: "passport details, previous visa applications and issued visas, parental authorisations and other supporting documents (or their copies).",
          },
        ],
      },
      { type: "h3", marker: "C", text: "Technical Data" },
      {
        type: "list",
        items: [
          {
            text: "IP address, browser type, and access times via essential cookies required for website functionality (see [Section 10](#cookies)).",
          },
        ],
      },
    ],
  },
  {
    id: "purposes",
    title: "Purposes and Legal Basis for Processing",
    titleNote: "(required under GDPR)",
    blocks: [
      {
        type: "purposes",
        rows: [
          {
            title: "Consultation & Application Management",
            text: "To assess your requirements, compile a profile, including using AI-assisted tools, and present your child to the target school(s) you select.",
            basis:
              "Pre-contractual measures (Art. 6(1)(b)GDPR) or Legitimate Interest (Art. 6(1)(f) GDPR) in providing educational consultancy services efficiently and effectively, including assessing educational opportunities, preparing prospective students profiles, and facilitating educational placement.",
          },
          {
            title: "Child Welfare Assessment",
            text: "To communicate specific needs (e.g., learning support, medical allergies) to the school so it can prepare adequately.",
            basis: "Explicit Consent (Art. 9(2)(a) GDPR) for health and other sensitive data.",
          },
          {
            title: "Communication",
            text: "To update you on the application status.",
            basis:
              "Consent (Art. 6(1)(a) GDPR) or Legitimate Interest (Art. 6(1)(f) GDPR) in maintaining effective communication with parents/legal guardians, responding to enquiries and ensuring the proper administration of ongoing consultancy engagements.",
          },
          {
            title: "Legal Compliance",
            text: "To comply with applicable Swiss and EU legal obligations.",
            basis: "Legal Obligation (Art. 6(1)(c) GDPR).",
          },
          {
            title: "Statistical Analysis and Improvement of Services",
            text: "To evaluate general patterns in student applications, compare admission outcomes across schools and countries, and assess the effectiveness of our consultancy services.",
            basis:
              "Consent (Art. 6(1)(a) GDPR) or Legitimate Interest (Art. 6(1)(f) GDPR) in analysing application outcomes, improving the quality of our services and developing more effective educational guidance.",
          },
          {
            title: "Protection of Our Rights",
            text: "To maintain records of agreements with parents/legal guardians, retain relevant correspondence and application documentation, document consent where consent is relied upon.",
            basis:
              "Legitimate Interest (Art. 6(1)(f) GDPR) in pursuing or defending legal claims, or Explicit Consent (Art. 9(2)(a) GDPR) for establishing, exercising and defending our legal rights and protecting ourselves against potential legal claims.",
          },
          {
            title: "Information Security",
            text: "To monitor technical access logs, detect suspicious login activity, prevent unauthorised access to student application records, investigate potential security incidents.",
            basis:
              "Legitimate Interest (Art. 6(1)(f) GDPR) in protecting our website, IT infrastructure, business operations and personal data against unauthorised access, fraud, misuse and security incidents.",
          },
          {
            title: "Marketing Communications",
            text: "To send marketing and advertising messages about our services, promotions, terms of cooperation, etc, as well as to include your information in the advertising mailing list database.",
            basis:
              "Consent (Art. 6(1)(a) GDPR) or Legitimate Interest (Art. 6(1)(f) GDPR) in promoting our educational consultancy services and developing our customer database by informing you about new services, educational programs, and related opportunities.",
          },
          {
            title: "Obtaining visas and travel documents",
            text: "To provide assistance in obtaining visas and travel documents.",
            basis:
              "Contractual necessity Art. 6(1)(b) GDPR) or Legitimate Interest (Art. 6(1)(f) GDPR) in coordinating applications, checking document completeness, arranging submission of applications and supporting documents to relevant visa application centres or other competent authorities.",
          },
        ],
      },
      {
        type: "note",
        title: "Note on Children’s Data",
        text: "Because the data subject (the child) may be a minor or unborn, we rely on the parent/guardian’s consent and representation. We do not knowingly process children’s data for marketing purposes. We adhere to the principle that the best interests of the child are a primary consideration. If the child is already of legal age (or alternative age of consent in your country), they must provide consent themselves.",
      },
      {
        type: "note",
        title: "Note on AI-assisted tools",
        text: "We may use AI-assisted tools to process personal data of the child and parents/legal guardians for the following purposes: (a) to reduce administrative work, (b) to keep each (prospective) student’s information in one place, and (c) to track requests from target schools and deadlines for responses. We take appropriate measures to support the development of AI literacy of our personnel and to protect personal data when using AI-assisted tools, including limiting the data provided to what is necessary for the relevant purpose, restricting access to authorised personnel.",
      },
      {
        type: "note",
        title: "Note on Processing for the Purpose of Statistical Analysis and Improvement of Services",
        text: "We may process data on educational background and/or application and admission history, including pseudonymised data, to the extent necessary for these purposes. Pseudonymisation replaces direct identifiers (e.g., name) with artificial aliases allowing data to be re-identified with a separate key.",
      },
      {
        type: "note",
        title: "Note on Marketing Communications",
        text: "You may withdraw your consent at any time by notifying us using the contact details specified herein or by following the unsubscribe instructions included in the relevant message. Withdrawal of consent shall not affect the lawfulness of processing carried out before such withdrawal.",
      },
    ],
  },
  {
    id: "data-minimisation",
    title: "Data Minimisation and Proportionality",
    blocks: [
      {
        type: "p",
        text: "We only collect data that is strictly necessary to evaluate the prospective enrolment and to plan for the child’s educational integration. We do not collect data regarding the family’s financial situation or political opinions unless legally required (in which case, separate forms will be used).",
      },
    ],
  },
  {
    id: "sharing",
    title: "Data Sharing and Transfers",
    blocks: [
      { type: "statement", title: "We do not sell your data.", text: "We share data only as follows:" },
      {
        type: "cards",
        items: [
          {
            icon: GraduationCap,
            lead: "Target Schools",
            text: "We transfer the relevant profile data (including sensitive data if consented to) to the specific school(s) you instruct us to apply to. The school becomes an independent controller for its own admission process.",
          },
          {
            icon: CloudArrowUp,
            lead: "IT Providers",
            text: "These include in particular website hosting, email service, AI tools and cloud storage providers (processors bound by data processing agreements).",
          },
          { icon: Scales, lead: "Legal Authorities", text: "If required by Swiss or EU law." },
          {
            icon: AirplaneTilt,
            lead: "Visa application centres or other competent authorities",
            text: "If necessary for obtaining visas or travel documents.",
          },
        ],
      },
      {
        type: "transfers",
        items: [
          {
            lead: "From Switzerland",
            text: "If the target school is located outside Switzerland in countries recognised by Switzerland as providing an adequate level of data protection (e.g., in the EU or UK), we transfer data to that school without additional transfer safeguards. Where transfers go to other third countries (e.g., in die USA) without an adequate level of data protection, appropriate safeguards will be implemented such as standard contractual clauses or other legally recognised transfer mechanism.",
          },
          {
            lead: "To Switzerland",
            text: "The EU’s adequacy decision concerning Switzerland allows personal data to be transferred from the EU to Switzerland without additional transfer safeguards.",
          },
        ],
      },
    ],
  },
  {
    id: "retention",
    title: "Retention Period",
    blocks: [
      {
        type: "p",
        text: "BN Education Group GmbH retains personal data only for as long as necessary to fulfil the purposes for which it was collected. The following retention periods generally apply:",
      },
      {
        type: "retention",
        items: [
          {
            label: "Inquiries that do not proceed",
            text: "Data is deleted within 12 months unless you request to remain on a waiting list.",
          },
          {
            label: "Successful placements",
            text: "Data is transferred to the school’s records; BN Education Group retains minimal records for 2 years for follow-up, then deletes them. Contractual arrangements with you may be retained for longer (up to 10 years) in compliance with applicable legal obligations.",
          },
          { label: "Website technical logs", text: "Deleted within 90 days." },
        ],
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your Rights",
    blocks: [
      { type: "p", text: "Under the FADP (and GDPR where applicable), you have the right to:" },
      {
        type: "cards",
        items: [
          { icon: Eye, lead: "Access", text: "Request a copy of the data we hold about you and your child." },
          { icon: PencilSimpleLine, lead: "Rectification", text: "Correct inaccurate data (e.g., a corrected due date or address)." },
          {
            icon: Trash,
            lead: "Erasure",
            text: "Request deletion of data that is no longer necessary, subject to legal retention obligations.",
          },
          {
            icon: PauseCircle,
            lead: "Restriction",
            text: "Limit how we use the data while a dispute is resolved (applies only under GDPR).",
          },
          {
            icon: HandPalm,
            lead: "Objection",
            text: "Object to the processing of data, when we process such data based on our legitimate interests.",
          },
          {
            icon: ArrowCounterClockwise,
            lead: "Withdrawal of Consent",
            text: "Withdraw consent at any time with effect for the future; this does not affect the lawfulness of processing prior to withdrawal.",
          },
          { icon: DownloadSimple, lead: "Data Portability", text: "Receive your data in a structured, commonly used format." },
        ],
      },
      {
        type: "contact",
        text: "We will respond within 30 days as required by the FADP (one month, extendable, under the GDPR).",
      },
      {
        type: "p",
        text: "If you believe we have violated your data protection rights, you have the right to lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC) in Switzerland, or with your local EU supervisory authority.",
      },
    ],
  },
  {
    id: "automated-decisions",
    title: "Automated Decision-Making",
    blocks: [
      {
        type: "p",
        text: "We use AI-assisted tools to support our administrative and educational consultancy activities. Unless otherwise allowed under applicable law, AI-generated content that may be relevant to a student’s application is reviewed by our consultants before being used or communicated.",
      },
      {
        type: "p",
        text: "We in principle do not use solely automated decision-making (including profiling) to determine admission outcomes. Any school placement decision involves human review by our consultants and the school’s admissions team. As far as decisions are, exceptionally, exclusively automated and lead to a negative legal consequence for you or otherwise significantly impairs you (“automated individual decisions”), we will inform you accordingly. In this case, you may state your position and request that a natural person review the relevant decision.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Tracking",
    blocks: [
      {
        type: "p",
        text: "Our website uses session and technical cookies necessary for the site to function. We do not use tracking cookies or analytics tools that monitor behaviour without your prior, explicit opt-in consent. If such tools are introduced, a separate cookie banner will be presented.",
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    blocks: [
      {
        type: "p",
        text: "We implement appropriate technical and organisational measures (e.g., SSL encryption, access controls, pseudonymisation of waiting-list data) to protect data, including in particular highly sensitive data, against unauthorised access. We regularly review our security practices.",
      },
    ],
  },
];
