"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

const HIDDEN_ON = ["/bizos-partner-event"];

export default function ConditionalFooter() {
  const pathname = usePathname();

  if (HIDDEN_ON.some((path) => pathname === path || pathname?.startsWith(`${path}/`))) {
    return null;
  }

  // On the BizOS product page the footer drops the agency's US address and
  // availability badge, and uses BizOS wording for the tagline and newsletter.
  return <Footer hideAgencyDetails={pathname === "/bizos"} />;
}
