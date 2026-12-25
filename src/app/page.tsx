import { ChevronDown } from "lucide-react";

/* As I learn more, I'll eventually learn to use these libraries and will reactivate them
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LatestPost } from "~/app/_components/post";
import { auth } from "~/server/better-auth";
import { getSession } from "~/server/better-auth/server";
import { api, HydrateClient } from "~/trpc/server";
*/

export default async function Home() {
	return (
			<main className="text-white bg-gradient-to-b from-[#2c0482] to-[#051d59] min-h-screen">
				<div className="min-h-dvh w-full flex flex-col items-center justify-between p-8 gap-12">
					<div></div>
					<div className="flex flex-col items-center justify-center gap-12">
						<h1 className="font-audiowide text-5xl font-extrabold sm:text-[5rem]">
							CodeStack
						</h1>
						<h3 className="text-lg sm:text-[3rem]">Learn about the technologies of the web</h3>
					</div>
					<div className="mt-32 gap-2 p-4 flex flex-col items-center justify-center">
						{/*<ChevronDown className=""/>  For now, will need to learn more for this*/}
					</div>
				</div>

				<div className="container flex flex-col items-center justify-center gap-12 px-4 py-16">
					<h3 className="text-3xl">Ever felt like there were too many technologies to choose from?</h3>
					<h3 className="text-3xl">Learn about why they exist and how to use them here!</h3>
				</div>
			</main>
	);
}
