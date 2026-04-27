import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-60 shrink-0">
      <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-4">
        <Link
          href="/profile"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-regular fa-user w-5 text-center" /> Profile
        </Link>
        <Link
          href="/portfolio"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-solid fa-briefcase w-5 text-center" /> Portfolio
        </Link>
        <Link
          href="/apps"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-solid fa-mobile-screen-button w-5 text-center" /> My
          Apps
        </Link>
        <Link
          href="/messages"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-regular fa-envelope w-5 text-center" /> Messages
        </Link>
        <Link
          href="/notifications"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-regular fa-bell w-5 text-center" /> Notifications
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 text-sm text-gray-700 no-underline py-2 px-3 rounded-lg hover:bg-gray-50 transition"
        >
          <i className="fa-solid fa-gear w-5 text-center" /> Settings
        </Link>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-4">
        <p className="text-xs text-gray-500 mb-2">
          Craftly Robot v2.0 is now available for download. Build your first app
          today!
        </p>
        <Link
          href="#"
          className="text-xs font-bold text-black no-underline hover:underline"
        >
          Download Now &rarr;
        </Link>
      </div>
    </aside>
  );
}
