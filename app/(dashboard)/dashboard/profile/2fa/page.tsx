"use client";

import { useState, useEffect  } from "react";
import {
  Form
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { AuthUser, UserProfileResponse } from "@/types/user";
import { toggle2FASchema } from "@/schemas/auth";
import { Switch } from "@/components/ui/switch";
import { useToggle2FA } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { useAuthStore } from "@/context/auth";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";


export default function Page() {
  const { user, setUser } = useAuthStore();
  const { isPending: toggling, mutateAsync: toggle2FA } = useToggle2FA(); 
  const [is2FAEnabled, setIs2FAEnabled] = useState(user?.twofactorEnabled || false);

  useEffect(() => {
  setIs2FAEnabled(user?.twofactorEnabled || false);
}, [user?.twofactorEnabled ]);

 
useEffect(() => {
  const fetchUserProfile = async () => {
     try {
      const response = await apiUtils.get<UserProfileResponse>(API_ENDPOINTS.user.get);

      if (response.success && response.data) {
        setUser(response.data);
        setIs2FAEnabled(response.data.twofactorEnabled ||  false);
      }
     } catch (error) {
       console.error("Error fetching user profile:", error);
     }
  };

  if (user && !user.hasOwnProperty('twofactorEnabled')) {  // CHANGE: Check for twofactorEnabled
    fetchUserProfile();
  }
}, [user, setUser]);

  const form = useForm<z.infer<typeof toggle2FASchema>>({
    resolver: zodResolver(toggle2FASchema),
    defaultValues: {
     enable: user?.twofactorEnabled  || false,
    },
    mode: "onChange",
  });

 const handleToggleSwitch = async (checked: boolean) => {
    try {
     const response = await toggle2FA({ enable: checked });
     popup.success(response.message || `2FA ${checked ? 'enabled' : 'disabaled'} successfully`);
     setIs2FAEnabled(checked);

     if (response.data?.user) {
      setUser(response.data.user);
      setIs2FAEnabled(response.data.user.twofactorEnabled || false); 
     }
    } catch (error: any) {
     // Revert on error 
     setIs2FAEnabled(!checked);
     popup.error(
      error?.response?.data?.message || 
      `Error ${checked ? 'enabling' : 'disabling'} 2FA`
     );
    }
 };



  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        2FA
      </h2>
      <Form {...form}>
        <div className="flex items-center justify-between space-x-2 min-h-[100px] w-full bg-form-input rounded dark:bg-foreground/10 p-4">
          <div>
            <h2 className="text-base md:text-lg font-medium">
              {is2FAEnabled ? "Deactivate" : "Activate"} 2FA
            </h2>
            <p className="text-sm">
              2FA is currently {is2FAEnabled ? "enabled" : "disabled"}
            </p>
          </div>
          <Switch 
            id="toggle-2fa"
            checked={is2FAEnabled}
            onCheckedChange={handleToggleSwitch}
          />
        </div>
      </Form>
    </div>
  );
}
