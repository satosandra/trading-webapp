import { CiLock } from "react-icons/ci";
import { SlKey } from "react-icons/sl";
import { FiShield } from "react-icons/fi";
import { BsTelephone } from "react-icons/bs";
import { GrNotes } from "react-icons/gr";
import { GrCodeSandbox } from "react-icons/gr";

export const settingsLinks = [
  {
    text: "Change password",
    href: "/dashboard/profile/change-password",
    icon: CiLock,
  },
  {
    text: "Change Pin",
    href: "/dashboard/profile/change-pin",
    icon: SlKey,
  },
  {
    text: "2FA",
    href: "/dashboard/profile/2fa",
    icon: FiShield,
  },
  {
    text: "Support",
    href: "/dashboard/profile/support",
    icon: BsTelephone,
  },
  {
    text: "FAQs",
    href: "/dashboard/profile/faqs",
    icon: GrNotes,
  },
  {
    text: "Bank info",
    href: "/dashboard/profile/bank-info",
    icon: GrCodeSandbox,
  },
];
