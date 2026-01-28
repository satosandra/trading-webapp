"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useGoogleAuth } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { useRouter } from "next/navigation";

export default function GoogleSignInButton() {
   const router = useRouter();
   const { mutateAsync: googleAuth } = useGoogleAuth();
   const [loading, setLoading] = useState(false);

   const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
     // Sign In with Firebase 
     const result = await signInWithPopup(auth, googleProvider);

     // Get firebase ID token 
     const idToken = await result.user.getIdToken();

     //console.log("Firebase ID Token:", idToken);

     // Send to backend 
     const response = await googleAuth({
        googleIdToken: idToken,
        fcmToken: "dkeoe+pop",
     });

     // Check if user needs to set PIN (for new Google users)
     if (response?.data?.isNewUser) {
      router.push('/sign-up?step=setPIN&googleUser=true');
     } else {
       router.push('/dashboard');
     }
    } catch (error: any) {
     console.error("Google sign-in error:", error);

     if (error.code === "auth/popup-closed-by-user") {
        popup.error("Sign-in cancelled");
     } else if (error.code === "auth/popup-blocked") {
        popup.error("Popup blocked. Please allow popup for this site.");
     } else if (error.code === "auth/cancelled-popup-request") {
        // User cancelled - don't show error 
        return;
     } else {
       popup.error(error?.message || "Failed to sign in with Google"); 
     }
    } finally {
        setLoading(false);
    }
   };


   return (
     <>
      <Button 
        type="button"
        variant="outline"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full h-[45px] rounded-full border-[#D0D5DD] dark:border-white/5 bg-white dark:bg-transparent hover:bg-gray-50"
      >
        <FcGoogle className="text-xl mr-2" />
        {loading ? "Signing in..." : "Continue with Google"}
      </Button>
     </>
   )
}