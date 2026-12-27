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

const floatingLogos = [
  { name: "CSS", src: "/css.svg", className: "top-[21%] left-[12%] -rotate-12" },
  { name: "Typescript", src: "/typescript.svg", className: "top-[20%] right-[14%] rotate-12" },
  { name: "React", src: "/react.svg", className: "bottom-[28%] left-[28%] rotate-6" },
  { name: "Tailwind", src: "/tailwind.svg", className: "bottom-[32%] right-[26%] -rotate-6" },
  { name: "PostgreSQL", src: "/postgresql.svg", className: "top-[58%] left-[8%] -rotate-3" },
  { name: "Python", src: "/python.svg", className: "top-[55%] right-[9%] rotate-6" },
  { name: "Javascript", src: "/javascript.svg", className: "top-[75%] right-[50%] rotate-6" },
];

const t3Items = [
  { key: "nextjs-fe", src: "/nextjs.svg", label: "The full-stack framework: Next.js" },
  { key: "typescript", src: "/typescript.svg", label: "The language: TypeScript" },
  { key: "trpc", src: "/trpc.svg", label: "The API: tRPC" },
  { key: "prisma", src: "/prisma.svg", label: "The ORM: Prisma" },
];

const mernItems = [
  { key: "mongodb", src: "/mongodb.svg", label: "The database: MongoDB" },
  { key: "express", src: "/express.svg", label: "The backend: Express.js" },
  { key: "react", src: "/react.svg", label: "The frontend: React" },
  { key: "nodejs", src: "/nodejs.svg", label: "The runtime: Node.js" },
];

const lampItems = [
  { key: "linux", src: "/linux.svg", label: "The OS: Linux" },
  { key: "apache", src: "/apache.svg", label: "The web server: Apache" },
  { key: "mysql", src: "/mysql.svg", label: "The database: MySQL" },
  { key: "php", src: "/php.svg", label: "The backend: PHP" },
];

export default async function Home() {
	return (
			<main className="text-white bg-linear-to-b from-[#070b1c] to-[#020129] min-h-screen">
				<div className="bg-stars min-h-dvh w-full flex flex-col items-center justify-between p-8 gap-12">
					<div></div>
					<div className="flex flex-col items-center justify-center gap-12">
						
						<div className="pointer-events-none absolute inset-0 hidden sm:block">
							{floatingLogos.map((logo) => (
							<img
								key={logo.name}
								src={logo.src}
								alt=""
								aria-hidden="true"
								className={`absolute h-10 w-10 opacity-20 md:h-12 md:w-12 ${logo.className}`}
							/>
							))}
						</div>

						<h1 className="font-audiowide text-5xl font-extrabold sm:text-[5rem]">
							CodeStack
						</h1>
						<h3 className="text-lg sm:text-[3rem]">An overview on the technologies of the web</h3>
					</div>
					<div className="mt-32 gap-2 p-4 flex flex-col items-center justify-center">
						{/*<ChevronDown className=""/>  For now, will need to learn more for this*/}
					</div>
				</div>

				<div className="bg-stars min-h-dvh w-full flex flex-col items-center justify-between p-8 gap-12">
					<div className="h-fit">
						<h2 className="text-4xl font-bold text-center m-4">Overview of Web Stacks</h2>
						<div className="self-end flex flex-row items-start">
							<div className="h-fit pointer-events-none flex flex-col items-start">
								<h5 className="text-xl font-bold self-center">The T3 Stack</h5>
								<div className="mt-2 flex flex-col">
									{t3Items.map((item) => (
										<div key={item.key} className="flex flex-row items-center p-4">
										<img
											src={item.src}
											alt=""
											aria-hidden="true"
											className="h-10 w-10 rounded-md bg-white p-1 md:h-12 md:w-12"
										/>
										<span className="ml-4">{item.label}</span>
										</div>
									))}
								</div>
							</div>
							<div className="h-fit pointer-events-none flex flex-col items-left">
								<h5 className="text-xl font-bold self-center">The Mern Stack</h5>
								<div className="mt-2 flex flex-col">
									{mernItems.map((item) => (
										<div key={item.key} className="flex flex-row items-center p-4">
										<img
											src={item.src}
											alt=""
											aria-hidden="true"
											className="h-10 w-10 rounded-md bg-white p-1 md:h-12 md:w-12"
										/>
										<span className="ml-4">{item.label}</span>
										</div>
									))}
								</div>
							</div>
							<div className="h-fit pointer-events-none flex flex-col items-left">
								<h5 className="text-xl font-bold self-center">The Mern Stack</h5>
								<div className="mt-2 flex flex-col">
									{lampItems.map((item) => (
										<div key={item.key} className="flex flex-row items-center p-4">
										<img
											src={item.src}
											alt=""
											aria-hidden="true"
											className="h-10 w-10 rounded-md bg-white p-1 md:h-12 md:w-12"
										/>
										<span className="ml-4">{item.label}</span>
										</div>
									))}
								</div>
							</div>
						</div>
						<button>Learn more</button>
					</div>
					<h2 className="text-4xl font-bold">Overview of History</h2>
					<h2 className="text-4xl font-bold">Overview of a Random Language</h2>
				</div>
			</main>
	);
}
