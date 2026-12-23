"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollTop() {
  const path = usePathname();
  useEffect(() => {
    if (!window.location.hash)
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [path]);
  return null;
}
