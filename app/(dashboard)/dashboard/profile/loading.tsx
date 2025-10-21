import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[500px] h-full w-full">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
    </div>
  );
}
