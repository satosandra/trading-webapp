// Types for referrals endpoints

export interface Referral {
  id: number;
  amount: number;
  paid: boolean;
  created_at: string;
  referred: {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    created_at: string;
    username: string;
  };
}

{
}

export interface ReferralsResponse {
  message: string;
  data: {
    ref_code: string;
    total_earnings: number;
    total_referrals: number;
    referrals: Referral[];
  };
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
