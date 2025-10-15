import { FiHome } from "react-icons/fi";
import { TbUsers } from "react-icons/tb";
import { RiClapperboardAiFill } from "react-icons/ri";

export const sidebarMenu = [
  {
    id: 1,
    text: "Home",
    link: "/dashboard",
    icon: FiHome,
  },
  {
    id: 2,
    text: "Referral",
    link: "/dashboard/referrals",
    icon: TbUsers,
  },
  {
    id: 3,
    text: "Leaderboard",
    link: "/dashboard/leaderboard",
    icon: RiClapperboardAiFill,
  },
];
