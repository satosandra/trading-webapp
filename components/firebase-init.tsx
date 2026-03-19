"use client";

import { useEffect } from "react";
import { onForegroundMessage } from "@/lib/firebase";

export default function FirebaseInit() {
    useEffect(() => {
      onForegroundMessage();
    }, []);

    return null;
}