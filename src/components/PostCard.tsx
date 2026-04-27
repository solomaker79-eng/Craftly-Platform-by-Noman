import type { User, Post, Like, Comment } from "@/generated/prisma/client";

interface PostWithRelations extends Post {
  author: User;
  likes: Like[];
  comments: Comment[];
}

interface PostCardProps {
  post: PostWithRelations;
  currentUserId?: string;
}

export default function PostCard({ post, currentUserId }: PostCardProps) {
  const timeAgo = getTimeAgo(post.createdAt);
  const isLiked = currentUserId
    ? post.likes.some((l) => l.userId === currentUserId)
    : false;

  return (
    <article className="bg-white border border-gray-200 rounded-2xl p-5 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <i className="fa-solid fa-user text-gray-400" />
            </div>
          )}
          <div>
            <div className="text-sm font-semibold">{post.author.name}</div>
            <div className="text-xs text-gray-400">
              {post.author.role} &bull; {timeAgo}
            </div>
          </div>
        </div>
        <button className="bg-transparent border-none cursor-pointer text-gray-400 hover:text-gray-600">
          <i className="fa-solid fa-ellipsis" />
        </button>
      </div>

      <p className="text-sm leading-relaxed mb-4 whitespace-pre-wrap">
        {post.content}
      </p>

      {post.images && (
        <div className="mb-4 rounded-xl overflow-hidden">
          {JSON.parse(post.images).map((img: string, i: number) => (
            <img
              key={i}
              src={img}
              alt="Post image"
              className="w-full object-cover"
            />
          ))}
        </div>
      )}

      <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
        <button
          className={`flex items-center gap-2 bg-transparent border-none cursor-pointer text-sm transition-colors ${
            isLiked ? "text-red-500" : "text-gray-500 hover:text-red-500"
          }`}
        >
          <i className={`${isLiked ? "fa-solid" : "fa-regular"} fa-heart`} />
          {post.likes.length > 0 && <span>{post.likes.length}</span>}
        </button>
        <button className="flex items-center gap-2 bg-transparent border-none cursor-pointer text-sm text-gray-500 hover:text-blue-500 transition-colors">
          <i className="fa-regular fa-comment" />
          {post.comments.length > 0 && <span>{post.comments.length}</span>}
        </button>
        <button className="flex items-center gap-2 bg-transparent border-none cursor-pointer text-sm text-gray-500 hover:text-green-500 transition-colors">
          <i className="fa-regular fa-share-from-square" />
        </button>
      </div>
    </article>
  );
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
}
