export interface Referral {
  _id: string;
  referredId: {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
  username?: string;
  avatar?: string;  
  status: string;
  createdAt: string;
};
refereeId: string;
  userType: string;
  bonusMilestones?: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReferralsResponse {
  success: boolean;
  message: string;
  data: {
    referrals: Referral[];
    totalReferralBonusEarned: number;
  }[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  timestamp: string;
  path: string;
}


export interface ReferralTerm {
  _id: string;
  title: string;
  slug: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReferralTermsResponse {
  success: boolean;
  message: string;
  data: ReferralTerm[];
  timestamp: string;
  path: string;
}

export interface ReferralUplineResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    refereeId: {
      _id: string;
      firstname: string;
      lastname: string;
      email: string;
      status: string;
      createdAt: string;
    };
    referredId: string;
    userType: string;
    bonusMilestones: any[];
    createdAt: string;
    updatedAt: string;
  };
  timestamp: string;
  path: string;
}