import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import CreatePost from "@/components/CreatePost";

export default async function HomePage() {
  const session = await auth();

  const posts = await prisma.post.findMany({
    include: {
      author: true,
      likes: true,
      comments: true,
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <section className="max-w-2xl mx-auto">
      {session?.user ? (
        <CreatePost user={session.user} />
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-4 text-center">
          <p className="text-gray-500 mb-3">
            Join Craftly Internet to connect with developers.
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/login" className="btn btn-outline text-sm">
              Login
            </Link>
            <Link href="/register" className="btn btn-dark text-sm">
              Sign Up
            </Link>
          </div>
        </div>
      )}

      {posts.length > 0 ? (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={session?.user?.id}
          />
        ))
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
          <i className="fa-regular fa-newspaper text-4xl text-gray-300 mb-4 block" />
          <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
          <p className="text-sm text-gray-500">
            Be the first to share something with the Craftly community!
          </p>
        </div>
      )}
    </section>
  );
}
