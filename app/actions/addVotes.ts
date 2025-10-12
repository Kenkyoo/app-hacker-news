'use server'

import prisma from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function addVotes(id: number) {
  await prisma.post.update({
    where: { id },
    data: { vote: { increment: 1 } },
  })

  revalidatePath('/')
}
