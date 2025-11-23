'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TestYourModelPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace('/upload-model');
  }, [router]);

  return null;
}

