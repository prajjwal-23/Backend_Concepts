import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { redirect } from 'next/navigation';
import LogoutButton from '@/components/logoutBtn';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  // ⛔ Redirect if not authenticated
  if (!token) redirect('/login');

  let user;
  try {
    user = verifyToken(token);
  } catch {
    redirect('/login');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md text-center space-y-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-700">Welcome, {user?.name}</p>
        <p className="text-gray-700">Email: {user?.email}</p>
      </div>
      <LogoutButton />
    </div>
  );
}
