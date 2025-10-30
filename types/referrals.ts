// Types for referrals endpoints

export interface Referral {
  id: string;
  user_id: string;
  code: string;
  referred_count: number;
  commission: number;
  created_at: string;
}

export interface ReferralsResponse {
  message: string;
  data: Referral[];
}

export interface ReferralTerm {
  id: number;
  title: string;
  slug: string;
  body: string;
  created_at: string;
}
export interface ReferralTermsResponse {
  message: string;
  data: ReferralTerm[];
  meta: {
    page: number;
    per_page: number;
    total: number;
  };
}
