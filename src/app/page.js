import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from '@heroicons/react/24/solid'


export default function Home() {
  return (
    <div className="text-center flex flex-col items-center">
      <Image src="/home-hero-img.png"
        alt="Home Hero Image"
        width={300}
        height={400}
        className="w-full absolute z-[-1]"
      />
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold text-center mt-[65vh] ">Task Management & <br />To-Do List</h1>
        <p className="max-w-[300px] text-gray-500 text-base mt-5">
          This productive tool is designed to help
          you better manage your task
          project-wise conveniently!
        </p>
        <Link href="/dashboard" className="mt-6 bg-violet-600 text-white px-4 py-2 rounded-xl min-w-[80vw]">
          <button className="text-center relative w-full">
            Let's Start
            <ArrowRightIcon className="w-5 h-full absolute right-0 top-0" />
          </button>
        </Link>
      </div>
    </div>
  )
}