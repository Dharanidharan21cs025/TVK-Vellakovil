'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function YouthWingRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/register?wing=youth-wing');
  }, [router]);
  return null;
}
