/** Wire types — kept in sync with backend Pydantic schemas. */

export type UUID = string;

export interface RooftopAnalysis {
  id: UUID;
  imageUrl: string;
  usableAreaM2: number | null;
  suitabilityScore: number | null;
  createdAt: string;
}

export interface Bill {
  id: UUID;
  imageUrl: string;
  monthlyKwh: number | null;
  tariffRate: number | null;
  billingPeriod: string | null;
  createdAt: string;
}

export interface Recommendation {
  id: UUID;
  recommendedWatts: number | null;
  estimatedCostUsd: number | null;
  estimatedAnnualSavingsUsd: number | null;
  paybackPeriodYears: number | null;
}
