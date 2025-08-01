'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LogoutButton from '@/components/logoutBtn';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true); // ✅ loading state

  useEffect(() => {
    async function fetchProfile() {
      try {
        let res = await fetch('/api/auth/profile');

        // if (res.status === 401){
        //   await fetch('/api/auth/refresh', { method: 'POST' });
        //   res = await fetch('/api/auth/profile');
        // }
        if (!res.ok) throw new Error('Unauthorized');

        const data = await res.json();
        setUser(data.user);
      } catch {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md text-center space-y-4">
        <h1 className="text-2xl font-bold">Welcome</h1>
        <p className="text-gray-700">Name: {user?.name}</p>
        <p className="text-gray-700">Email: {user?.email}</p>
      </div>
      <LogoutButton />
    </div>
  );
}
