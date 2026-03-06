import { FiHome } from "react-icons/fi";
import { TbUsers } from "react-icons/tb";
import { RiClapperboardAiFill } from "react-icons/ri";
import { MdOutlineCardGiftcard } from "react-icons/md";
import { BsCurrencyBitcoin } from "react-icons/bs";
import { LuHistory } from "react-icons/lu";

export const sidebarMenu = [
  {
    id: 1,
    text: "Home",
    link: "/dashboard",
    icon: FiHome,
  },
  {
    id: 4,
    text: "Gift Cards",
    link: "/dashboard/giftcard",
    icon: MdOutlineCardGiftcard,
  },
   {
   id: 5,
   text: "Crypto",
   link: "/dashboard/crypto",
   icon: BsCurrencyBitcoin,
  },
  {
   id: 6,
   text: "Transactions",
   link: "/dashboard/transactions",
   icon: LuHistory
  },
   {
    id: 3,
    text: "Leaderboard",
    link: "/dashboard/leaderboard",
    icon: RiClapperboardAiFill,
  },
  {
    id: 2,
    text: "Referral",
    link: "/dashboard/referrals",
    icon: TbUsers,
  },
];
