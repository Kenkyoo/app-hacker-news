"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteVotes(id: number) {
  await prisma.post.update({
    where: { id },
    data: { vote: { decrement: 1 } },
  });

  revalidatePath("/");
}
