'use client'

import { DocumentationDashboard } from "@/components/documentation-dashboard";
import { Leva } from "leva";

export default function DocumentationPage() {
  return (
    <>
      <DocumentationDashboard />
      <Leva hidden />
    </>
  );
}

