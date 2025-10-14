"use client";

import React, { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";

export default function PasswordInput({
  id,
  placeholder,
  ...field
}: {
  name?: string;
  id?: string;
  placeholder?: string;
}) {
  const [type, setType] = useState("password");
  return (
    <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex">
      <input
        type={type}
        className="h-full px-2 text-sm w-full bg-none bg-transparent border-none outline-none outline-0 border-0"
        placeholder={placeholder ? placeholder : ""}
        // name={name ? name : "password"}
        id={id ? id : "password"}
        {...field}
      />

      <button
        type="button"
        className="h-full aspect-square flex justify-center items-center text-xl text-primary bg-none bg-transparent"
        onClick={() =>
          type === "password" ? setType("text") : setType("password")
        }
      >
        {type === "password" ? <BsEye /> : <BsEyeSlash />}
      </button>
    </div>
  );
}
