import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BiTrash } from "react-icons/bi";

export default function AddedBank({
  avatarUrl,
  isEditMode,
}: {
  avatarUrl?: string;
  isEditMode?: boolean;
}) {
  return (
    <div className="bg-card dark:bg-foreground/10 min-h-[70px] w-full rounded flex gap-2 items-center p-2 md:p-3 lg:p-4">
      <Avatar className="h-[60px] w-[60px] aspect-square">
        <AvatarImage src={avatarUrl} />
        <AvatarFallback className="text-2xl font-semibold bg-background text-foreground">
          CN
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h3 className="text-sm font-medium text-foreground">King Daniel</h3>
        <p className="text-content/70 dark:text-foreground/70 text-sm font-medium">
          Paycom | 8060900721
        </p>
      </div>
      {isEditMode && (
        <button>
          <BiTrash className="text-red-500" />
        </button>
      )}
    </div>
  );
}
