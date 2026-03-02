import LandingFooter from "@/components/layout/landing-footer";
import LandingNavbar from "@/components/layout/landing-navbar";

export default async function LandingLayout({
  children
}: {
 children: React.ReactNode;
}) {
  return (
    <div 
      className="bg-[#FFFCFD] overflow-x-hidden">
     <LandingNavbar />
      {children}
      <LandingFooter />
    </div>
  )
}