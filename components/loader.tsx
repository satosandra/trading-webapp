import React from "react";
import { LuLoaderCircle } from "react-icons/lu";

export default function LoadingComponent() {
  return (
    <div className="flex justify-center items-center min-h-[400px] w-full">
      <LuLoaderCircle className="text-3xl animate-spin" />
    </div>
  );
}
