import LandingFooter from "@/components/layout/landing-footer";
import LandingNavbar from "@/components/layout/landing-navbar";
import { ThemeProvider } from "@/context/theme";

export default function LandingLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <div className="bg-background overflow-x-hidden">
        <LandingNavbar />
        {children}
        <LandingFooter />
      </div>
    </ThemeProvider>
  );
}