import { MediaDetails, MediaPageProps } from "@/types";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({
  params,
}: MediaPageProps): Promise<Metadata> {
  return {
    title: `Media - ${params.id}`,
  };
}

export default async function MediaPage({ params }: MediaPageProps) {
  const { id } = await params;
  // console.log("id", id);

  // Fetching single media data from Deezer API
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/media/${id}`,
    {
      cache: "no-store",
    }
  );

  const data: MediaDetails = await res.json();
  // console.log("single media", data);

  if (!data || !data.id || data.error) {
    return <p className="text-center mt-10">Media not found</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center text-white mt-16">
      <Link href={"/"} className="self-start">
        <button className="px-3 py-2 bg-blue-600 hover:bg-blue-700 cursor-pointer rounded-md">
          Back to Home
        </button>
      </Link>
      <Image
        src={data.album.cover}
        alt={data.title}
        width={200}
        height={200}
        className="rounded-2xl shadow-2xl shadow-gray-700 mb-8 mt-16"
      />
      <h1 className="text-3xl text-gray-700 font-bold mb-2">{data.title}</h1>
      <h2 className="text-lg text-gray-500 mb-8">by {data.artist.name}</h2>
      <audio controls src={data.preview} className="w-lg"></audio>
    </div>
  );
}
