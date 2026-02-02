export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    refreshToken: "/auth/refresh-token",
    google: "/auth/social/google/signin",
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
      forgotPassword: "/auth/forgot-password",
      resetPassword: "/auth/reset-password",
      changePassword: "/auth/change-password",
      resendOtp: "/auth/password/resend",
      verifyToken: "/auth/password/verify",
      reset: "/auth/password/reset",
      change: "/auth/password/update",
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
    get: "/profile",
    updateProfile: "/profile",
    updateAvatar: "/user/avatar",
    toggleBiometrics: "/user/biometrics/toggle",
    deactivate: "/auth/deactivate",
    identity: {
      getServiceCharge: "/user/identity/charge",
      checkStatus: "/user/identity/status",
      validate: "/user/identity/validate",
      validateOtp: "/user/identity/otp",
    },
  },
  wallet: {
    balance: "/wallet",
    transactions: "/wallet/transactions",
    recentBeneficiaries: "/wallet/beneficiaries/recent",
    findBeneficiary: "/wallet/beneficiaries/find",
    transfer: "/wallet/transfer",
    withdraw: "/wallet/withdraw",
    withdrawToBank: "/wallet/bank-transfer",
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
    add: "/bank-accounts",
    delete: "/bank-accounts/:id",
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
      fetchCrypto: "/crypto",
      fetchRates: "/crypto/rates",
      fetchNetworks: "/crypto/:cryptoId/networks",
      breakdown: "/crypto/calculate-breakdown",
      buy: "/crypto/buy",
      sell: "/crypto/sell",
      markAsTransferred: "/crypto/:id/transfer",
    },
    giftcard: {
      getCategories: "/giftcards/categories",
      getRates: "/giftcard/rates",
      getGiftcards: "/giftcards",
      getHottest: "/giftcard/hottest",
      breakdown: "/giftcards/breakdown",
      trade: "/giftcards/sell",
      buy: "/giftcards/buy",
      getGiftcardRates: "/giftcards/giftcard-rates",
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
      get: "/crypto-transactions",
      getDetails: "/crypto-transactions/:reference",
    },
    giftcard: {
      get: "/giftcard-transactions",
      getDetails: "/giftcard-transactions/:reference",
      getStats: "/giftcard-transactions/stats"
    },
    services: {
      get: "/transactions/services",
      getDetails: "/transactions/services/:id",
    },
    monthlyVolume: "/transactions/monthly-volume",
    yearlyVolume: "/transactions/yearly-volume",
  },
  referrals: {
    get: "/referrals",
    getTerms: "/referrals/terms",
    getUpline: "/referrals/upline",
  },
  leaderboard: {
    get: "/leaderboard",
    myRank: "/leaderboard/my-rank"
  },
  general: {
    checkUsernameAvailability: "/username-check",
    getVirtualAccountProviders: "/virtual-account-providers",
    allBanks: "/reference/banks",
    allCountries: "/reference/countries",
    getImageKitSignature: "/media/signature",
    getBanners: "/reference/banners",
    faqs: "/faqs"
  },
};
