'use client'

import { UploadDashboard } from "@/components/upload-dashboard";
import { Leva } from "leva";

export default function UploadModelPage() {
  return (
    <>
      <UploadDashboard />
      <Leva hidden />
    </>
  );
}

