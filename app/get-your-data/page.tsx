'use client'

import { GetDataDashboard } from "@/components/get-data-dashboard";
import { Leva } from "leva";

export default function GetYourDataPage() {
  return (
    <>
      <GetDataDashboard />
      <Leva hidden />
    </>
  );
}

