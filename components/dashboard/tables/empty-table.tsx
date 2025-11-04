import React from "react";

export default function EmptyTable({ message }: { message: string }) {
  return (
    <div className="w-full min-h-[300px] flex justify-center items-center p-4">
      <p>{message}</p>
    </div>
  );
}
