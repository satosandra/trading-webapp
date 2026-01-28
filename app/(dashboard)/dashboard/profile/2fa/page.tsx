"use client";

import React, { useState, useEffect  } from "react";
import {
  Form,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { toggle2FASchema } from "@/schemas/auth";
import { Switch } from "@/components/ui/switch";
import { useToggle2FA } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { Toggle2FARequest } from "@/types/auth";
import { useAuthStore } from "@/context/auth";

export default function Page() {
  const { user, setUser } = useAuthStore();
  const { isPending: toggling, mutateAsync: toggle2FA } = useToggle2FA();
  const [is2FAEnabled, setIs2FAEnabled] = useState(user?.twoFactorEnabled || false);

  useEffect(() => {
  setIs2FAEnabled(user?.twoFactorEnabled || false);
}, [user?.twoFactorEnabled]);

  const form = useForm<z.infer<typeof toggle2FASchema>>({
    resolver: zodResolver(toggle2FASchema),
    defaultValues: {
     enable: user?.twoFactorEnabled  || false,
    },
    mode: "onChange",
  });

  const handleToggleSwitch = async (checked: boolean) => {
    setIs2FAEnabled(checked);

    const payload: Toggle2FARequest = {
      enable: checked,
    };

    try {
    const response = await toggle2FA(payload);
    popup.success(response.message || "2FA settings updated successfully");

    // Update user in auth store with new 2FA status 
    if (response.data?.user) {
      setUser(response.data.user);
    }
    } catch (error: any) {
       // Rever the switch if API call fails 
       setIs2FAEnabled(!checked);
       popup.error(
        error?.response?.data?.message || 
        error?.message || 
        "Error updating 2FA settings"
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
