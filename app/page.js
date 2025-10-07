"use client"
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-4 items-center justify-center my-10">
        <div className="text-4xl font-bold mb-5">Mini URL-A URL Shortner</div>
        <div className="text-lg my-5 text-center px-10">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo, nobis, vel sed ad veritatis minus culpa, laborum et adipisci delectus eius aut doloribus. Dolor est non dignissimos dolorum illum numquam!</div>
        <div className="relative size-24">
          <Image src={"/cover.jpg"} alt="url image" fill />
        </div>
        <div className="flex gap-4">
          <Link href={"/shorten"}>
            <button className="font-bold bg-purple-500 p-4 rounded-lg text-xl">Shorten Now</button>
          </Link>
          <Link href={""}>
            <button className="font-bold bg-purple-500 p-4 rounded-lg text-xl">Shorten Now</button>
          </Link>
        </div>
      </div>
    </>
  );
}
