import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../pages/api/auth/[...nextauth]";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <div className="flex items-center gap-4 mb-4">
        {session.user?.image && (
          <img src={session.user.image} alt="Profile" className="w-16 h-16 rounded-full" />
        )}
        <div>
          <div className="font-semibold">{session.user?.name}</div>
          <div className="text-gray-500">{session.user?.email}</div>
          <div className="text-sm text-gray-400">Role: {session.user?.role || "user"}</div>
        </div>
      </div>
      {/* Add user preferences and settings here */}
    </div>
  );
}
