"use server";

import prisma from "@/lib/db";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  const text = formData.get("text");
  const url = formData.get("url");

  const newPost = await prisma.post.create({
    data: {
      title: title?.toString() ?? "",
      content: text?.toString() ?? "",
      url: url?.toString() ?? "",
      vote: 0,
    },
  });

  console.log({ newPost }, "has been created.");

  redirect("/");
}
