import prisma from "@/lib/db";
import { Post } from "@/components";

export default async function Posts() {
  const { data, info } = await prisma.post
    .findMany({
      take: 20,
      orderBy: {
        createdAt: "desc",
      },
    })
    .withAccelerateInfo();

  console.log({ info });

  return (
    <>
      <ul className="space-y-10 max-w-2xl w-full py-5 my-4">
        {data.map((post, itemNo) => (
          <li key={post.id}>
            <Post
              id={post.id}
              itemNo={itemNo + 1}
              title={post.title}
              votes={post.vote}
              url={post.url}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
