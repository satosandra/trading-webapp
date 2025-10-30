// API endpoints configuration for KSBTech API
// Reference: https://documenter.getpostman.com/view/23476273/2sB3QGsW3E

export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    email: {
      resendOtp: "/auth/email/resend",
      verify: "/auth/email/verify",
    },
    phone: {
      resendOtp: "/auth/phone/resend",
      verify: "/auth/phone/verify",
    },
    twoFactor: {
      resendOtp: "/auth/2fa/resend",
      verifyOtp: "/auth/2fa/verify",
      toggle: "/auth/2fa/toggle",
    },
    password: {
      resendOtp: "/auth/password/resend",
      verifyToken: "/auth/password/verify",
      reset: "/auth/password/reset",
      change: "/auth/password/change",
    },
    pin: {
      resendOtp: "/auth/pin/resend",
      verifyToken: "/auth/pin/verify",
      reset: "/auth/pin/reset",
      set: "/auth/pin/set",
      change: "/auth/pin/change",
    },
  },
  user: {
    get: "/user",
    updateProfile: "/user/profile",
    updateAvatar: "/user/avatar",
    toggleBiometrics: "/user/biometrics/toggle",
    deactivate: "/user/deactivate",
    identity: {
      getServiceCharge: "/user/identity/charge",
      checkStatus: "/user/identity/status",
      validate: "/user/identity/validate",
      validateOtp: "/user/identity/otp",
    },
  },
  wallet: {
    balance: "/wallet/balance",
    transactions: "/wallet/transactions",
    recentBeneficiaries: "/wallet/beneficiaries/recent",
    findBeneficiary: "/wallet/beneficiaries/find",
    transfer: "/wallet/transfer",
    withdraw: "/wallet/withdraw",
    withdrawToBank: "/wallet/withdraw/bank",
    getVirtualAccounts: "/wallet/virtual-accounts",
    generateVirtualAccount: "/wallet/virtual-accounts", // POST
    fund: "/wallet/fund",
    depositRequest: "/wallet/deposit",
    verifyTransaction: "/wallet/transaction/verify",
  },
  bankAccounts: {
    get: "/bank-accounts",
    verify: "/bank-accounts/verify",
    verifyCopy: "/bank-accounts/verify/copy",
    add: "/bank-accounts", // POST
    delete: "/bank-accounts", // DELETE
  },
  notifications: {
    get: "/notifications",
    view: "/notifications/:id",
    markAsRead: "/notifications/read",
    markAsUnread: "/notifications/unread",
  },
  services: {
    airtime: {
      getProvider: "/services/airtime/providers",
      buy: "/services/airtime/buy",
      verifyPhoneCopy: "/services/airtime/verify-phone-copy",
    },
    betting: {
      getProviders: "/services/betting/providers",
      verifyWalletNumber: "/services/betting/verify-wallet-number",
      fundWallet: "/services/betting/fund-wallet",
    },
    data: {
      getProviders: "/services/data/providers",
      getPlans: "/services/data/plans",
      buy: "/services/data/buy",
    },
    education: {
      getProviders: "/services/education/providers",
      getProducts: "/services/education/products",
      verifyJambReg: "/services/education/verify-jamb-reg-no",
      buyPin: "/services/education/buy-pin",
    },
    electricity: {
      getProviders: "/services/electricity/providers",
      verifyMeterNumber: "/services/electricity/verify-meter-number",
      buyUnit: "/services/electricity/buy-unit",
    },
    tv: {
      getProviders: "/services/tv/providers",
      getProducts: "/services/tv/products",
      verifySmartcard: "/services/tv/verify-smartcard-no",
      subscribe: "/services/tv/subscribe",
    },
    internationalAirtime: {
      getCountries: "/services/international-airtime/countries",
      getProvider: "/services/international-airtime/providers",
      buy: "/services/international-airtime/buy",
    },
    internationalData: {
      getCountries: "/services/international-data/countries",
      getProviders: "/services/international-data/providers",
      getPlans: "/services/international-data/plans",
      buy: "/services/international-data/buy",
    },
  },
  trades: {
    crypto: {
      fetchCrypto: "/crypto/fetch",
      fetchRates: "/crypto/rates",
      fetchNetworks: "/crypto/networks",
      breakdown: "/crypto/breakdown",
      trade: "/crypto/trade",
      markAsTransferred: "/crypto/mark-as-transferred",
    },
    giftcard: {
      getCategories: "/giftcard/categories",
      getRates: "/giftcard/rates",
      getGiftcards: "/giftcard/list",
      getHottest: "/giftcard/hottest",
      breakdown: "/giftcard/breakdown",
      trade: "/giftcard/trade",
    },
    flight: {
      getAirlines: "/flights/airlines",
      getFlightClasses: "/flights/classes",
      searchCities: "/flights/cities",
      getOffers: "/flights/offers",
      validateOfferPrice: "/flights/offers/:offer/validate-price",
      bookFlight: "/flights/book",
    },
  },
  transactions: {
    crypto: {
      get: "/transactions/crypto",
      getDetails: "/transactions/crypto/:id",
    },
    giftcard: {
      get: "/transactions/giftcard",
      getDetails: "/transactions/giftcard/:id",
    },
    services: {
      get: "/transactions/services",
      getDetails: "/transactions/services/:id",
    },
  },
  referrals: {
    get: "/referrals",
    getTerms: "/referral-terms",
  },
  leaderboard: {
    get: "/leaderboard",
  },
  general: {
    getVirtualAccountProviders: "/virtual-account-providers",
  },
};
