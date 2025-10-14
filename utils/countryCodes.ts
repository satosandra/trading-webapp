import allCountryCodes from "country-codes-list";

interface CountryCodeMap {
  [countryCode: string]: string;
}

export const getCountryCodes = (): CountryCodeMap => {
  return allCountryCodes.customList(
    "countryCode" as any,
    "[{countryCode}] {countryNameEn}: +{countryCallingCode}"
  );
};

export const countryCodes = getCountryCodes();
