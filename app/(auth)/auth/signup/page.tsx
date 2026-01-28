import { Suspense } from "react";
import SignUpContent from "@/components/auth/pages/signup-content";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignUpContent />
    </Suspense>
  );
}