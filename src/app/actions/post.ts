"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const content = formData.get("content") as string;
  if (!content?.trim()) {
    throw new Error("Post content is required");
  }

  await prisma.post.create({
    data: {
      content: content.trim(),
      authorId: session.user.id,
    },
  });

  revalidatePath("/");
}
