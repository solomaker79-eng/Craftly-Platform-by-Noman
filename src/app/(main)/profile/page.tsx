import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      posts: { orderBy: { createdAt: "desc" }, take: 10 },
      followers: true,
      following: true,
    },
  });

  if (!user) redirect("/login");

  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden mb-4">
        <div className="h-32 bg-gradient-to-r from-gray-800 to-gray-600" />
        <div className="px-6 pb-6 -mt-12">
          <div className="flex items-end gap-4 mb-4">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center">
                <i className="fa-solid fa-user text-3xl text-gray-400" />
              </div>
            )}
            <div className="mb-2">
              <h1 className="text-xl font-bold">{user.name}</h1>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>
          </div>
          {user.bio && (
            <p className="text-sm text-gray-600 mb-3">{user.bio}</p>
          )}
          {user.location && (
            <p className="text-xs text-gray-400">
              <i className="fa-solid fa-location-dot mr-1" /> {user.location}
            </p>
          )}
          <div className="flex gap-6 mt-4 text-sm">
            <span>
              <strong>{user.followers.length}</strong>{" "}
              <span className="text-gray-500">Followers</span>
            </span>
            <span>
              <strong>{user.following.length}</strong>{" "}
              <span className="text-gray-500">Following</span>
            </span>
            <span>
              <strong>{user.posts.length}</strong>{" "}
              <span className="text-gray-500">Posts</span>
            </span>
          </div>
        </div>
      </div>

      {user.posts.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
          <p className="text-sm text-gray-500">No posts yet. Share something!</p>
        </div>
      )}
    </div>
  );
}
