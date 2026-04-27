"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="btn btn-outline text-sm text-red-500 border-red-200 hover:bg-red-50"
    >
      <i className="fa-solid fa-right-from-bracket" /> Sign Out
    </button>
  );
}
