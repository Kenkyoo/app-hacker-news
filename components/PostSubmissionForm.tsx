"use client";
import { createPost } from "@/app/submit/actions/addPost";
import { useRef } from "react";

export const PostForm = () => {
  const ref = useRef<HTMLFormElement>(null);
  return (
    <div className="mt-5 p-4 relative z-10 bg-white border border-gray-200 rounded-xl sm:mt-10 md:p-10 dark:bg-neutral-900 dark:border-neutral-700">
      <form
        ref={ref}
        action={async (formData) => {
          await createPost(formData);
          ref.current?.reset();
        }}
      >
        <div className="mb-4 sm:mb-8">
          <label
            htmlFor="title"
            className="block mb-2 text-sm font-medium dark:text-white"
          >
            Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-purple-500 focus:ring-purple-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
            placeholder="Title"
          />
        </div>
        <div className="mb-4 sm:mb-8">
          <label
            htmlFor="url"
            className="block mb-2 text-sm font-medium dark:text-white"
          >
            Url
          </label>
          <input
            type="text"
            name="url"
            id="url"
            className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-purple-500 focus:ring-purple-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
            placeholder="url"
          />
        </div>
        <div>
          <label
            htmlFor="text"
            className="block mb-2 text-sm font-medium dark:text-white"
          >
            Text
          </label>
          <div className="mt-1">
            <textarea
              id="text"
              name="text"
              rows={3}
              className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-purple-500 focus:ring-purple-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
              placeholder="Leave your text here..."
              defaultValue={""}
            />
          </div>
        </div>
        <div className="mt-6 grid">
          <button
            type="submit"
            className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-gradient-to-r from-purple-600 to-blue-400 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
