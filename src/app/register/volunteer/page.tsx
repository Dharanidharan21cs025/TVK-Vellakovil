'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function VolunteerRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/register?wing=volunteers-wing');
  }, [router]);
  return null;
}
