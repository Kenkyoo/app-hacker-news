import { PostForm } from '@/components/PostSubmissionForm'

export default function Submit() {
  return (
      <div className="max-w-2xl w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
    <div className="mx-auto max-w-2xl">
      <div className="text-center">
        <h2 className="text-xl text-gray-800 font-bold sm:text-3xl dark:text-white">
          Post a news
        </h2>
      </div>
        <PostForm />
        </div>
  </div>
  )
}
