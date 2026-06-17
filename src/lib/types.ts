export type Tier = "professional" | "student";

export type DocStatus = "pending" | "published" | "rejected";

export type DocType =
  | "research"
  | "design-proposal"
  | "technical-report"
  | "template"
  | "coursework";

export interface PlanDocument {
  id: string;
  docNo: string; // e.g. PH-0042, mirrors a drawing-sheet number
  title: string;
  summary: string;
  tier: Tier;
  docType: DocType;
  tags: string[];
  region: string;
  priceNaira: number;
  status: DocStatus;
  attributed: boolean;
  authorName?: string; // shown only if attributed
  authorInitials: string; // always available, used when anonymized
  institutionOrFirm?: string;
  pageCount: number;
  previewPages: number;
  uploadedAt: string; // ISO date
  rating: number; // 0-5
  ratingCount: number;
  purchaseCount: number;
  moduleCompleted: boolean; // for coursework: must be true to be eligible
}

export interface Purchase {
  id: string;
  documentId: string;
  buyerName: string;
  amountNaira: number;
  platformFeeNaira: number;
  purchasedAt: string;
}

export interface PayoutEntry {
  id: string;
  uploaderName: string;
  period: string;
  amountNaira: number;
  status: "owed" | "paid";
}
