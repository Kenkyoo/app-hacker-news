"use client";

import { addVotes } from "@/app/actions/addVotes";
import { deleteVotes } from "@/app/actions/deleteVotes";
import { useEffect, useState } from "react";

interface PostProps {
  id: number;
  itemNo: number;
  title: string;
  url: string;
  votes: number;
}

export const Post = ({ itemNo, title, url, votes, id }: PostProps) => {
  useEffect(() => {}, [votes]);

  const [vote, setVote] = useState<number>(votes);
  const [userVote, setUserVote] = useState<"like" | "dislike" | null>(null);

  const increaseVotes = async () => {
    if (userVote === "like") return; // ya dio like
    try {
      await addVotes(id);
      setVote((prev) => prev + 1);
      setUserVote("like");
    } catch (error) {
      console.log(error);
    }
  };

  const decreaseVotes = async () => {
    if (userVote === "dislike") return; // ya dio dislike
    try {
      await deleteVotes(id);
      setVote((prev) => prev - 1);
      setUserVote("dislike");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col gap-4 bg-white dark:bg-neutral-900 py-4 px-6 rounded-lg shadow-xl/30">
      <p className="mb-2 text-sm text-gray-500 dark:text-neutral-500">
        {`${itemNo}. `}
      </p>
      <h5 className="font-medium text-sm text-gray-800 dark:text-neutral-200">
        {title}
      </h5>
      <div className="flex items-center gap-4 my-2">
        <button
          className={`text-slate-400 ${
            userVote === "like" ? "text-green-500" : ""
          }`}
          onClick={increaseVotes}
        >
          ▲ Like
        </button>
        <button
          className={`text-slate-400 ${
            userVote === "dislike" ? "text-red-500" : ""
          }`}
          onClick={decreaseVotes}
        >
          ▼ Dislike
        </button>
        <p className="mt-1 text-sm text-gray-500 dark:text-neutral-500">
          {vote} points
        </p>
      </div>
      <p className="mt-1">
        <a
          target="_blank"
          className="text-sm text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
          href={url}
        >
          {`(${url})`}
        </a>
      </p>
    </div>
  );
};
