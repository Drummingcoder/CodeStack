import { ChevronDown } from "lucide-react";
import Card from "~/app/_components/card";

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
  { name: "Tailwind", src: "/tailwind.svg", className: "bottom-[25%] right-[26%] -rotate-6" },
  { name: "PostgreSQL", src: "/postgresql.svg", className: "top-[68%] left-[8%] -rotate-3" },
  { name: "Python", src: "/python.svg", className: "top-[75%] right-[9%] rotate-6" },
  { name: "Javascript", src: "/javascript.svg", className: "top-[75%] right-[50%] rotate-6" },
];

const t3Items = [
  { key: "nextjs-fe", src: "/nextjs.svg", label: "The full-stack framework: Next.js" },
  { key: "typescript", src: "/typescript.svg", label: "The language: TypeScript" },
  { key: "trpc", src: "/trpc.svg", label: "The API: tRPC" },
  { key: "prisma", src: "/prisma.svg", label: "The ORM: Prisma" },
];

const firsthis = [
  { key: "html", src: "/html.svg", label: "1991: HTML creates web pages" },
  { key: "javascript", src: "/javascript.svg", label: "1995: JavaScript adds interactivity" },
  { key: "php", src: "/php.svg", label: "1995: PHP powers dynamic servers" },
  { key: "css", src: "/css.svg", label: "1996: CSS adds styling and layout" },
];

const secondhis = [
  { key: "nodejs", src: "/nodejs.svg", label: "2009: Node.js brings JS to the backend" },
  { key: "typescript", src: "/typescript.svg", label: "2012: TypeScript adds static types" },
  { key: "react", src: "/react.svg", label: "2013: React introduces components" },
  { key: "nextjs", src: "/nextjs.svg", label: "2016: Next.js unifies full-stack web" },
];

const cardItems = [
  {
    key: "purpose",
    tile: "Purpose",
    texted: "React was built to bring declarative JavaScript to the web for faster coding.",
  },
  {
    key: "use-cases",
    tile: "Use Cases",
    texted: "Interactive web apps, dashboards, single-page applications.",
  },
  {
    key: "difficulty",
    tile: "Difficulty",
    texted: "Beginner to intermediate.",
  },
  {
    key: "learn",
    tile: "Learn It At",
    texted: "The official docs at react.dev, the free Full Stack Open course, or Next.js Learn.",
  },
];

{/*for later use*/}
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
				<div className="flex flex-col items-center justify-center gap-9">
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

					<h1 className="font-audiowide text-[8vw] font-extrabold">
						CodeStack
					</h1>
					<h3 className="text-[4vw] text-nowrap">An overview on the technologies of the web</h3>
				</div>
				<div className="mt-32 gap-2 p-4 flex flex-col items-center justify-center">
					{/*<ChevronDown className=""/>  For now, will need to learn more for this*/}
				</div>
			</div>

			<div className="bg-stars min-h-dvh w-full flex flex-col items-center justify-between p-8 gap-12">
				<div className="h-fit w-full flex flex-row items-start">
					<div className="w-2/3 m-4 pr-16 flex flex-col ml-[6vw]">
						<h2 className="text-[clamp(1rem,7vmin,5rem)] font-bold text-center m-4">Overview of Web Stacks</h2>
						<p className="text-[clamp(1rem,3.5vmin,5rem)]">Every website runs on a tech stack: a proven mix of languages, frameworks, and databases built to handle the frontend, backend, and data together. Understanding stacks saves you from reinventing the wheel and makes it much easier to pick tools that play well together. Here, you'll get a clear overview of the major web stacks and how it fits together.</p>
						<button className="self-center cursor-pointer rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-95 mt-[3.5vh]">Learn more</button>
					</div>
					<div className="h-fit w-auto ml-auto mr-4 pointer-events-none flex flex-col items-start border border-orange-500 rounded-xl bg-black">
						<h5 className="text-[clamp(1rem,3.5vmin,5rem)] font-bold self-center">The T3 Stack</h5>
						<div className="mt-2 flex flex-col gap-3">
							{t3Items.map((item) => (
								<div key={item.key} className="flex flex-row items-center p-4">
								<img
									src={item.src}
									alt=""
									aria-hidden="true"
									className="size-[clamp(2.5rem,8vmin,5rem)] rounded-md bg-white p-1"
								/>
								<span className="ml-4 text-[clamp(1rem,2vmin,5rem)]">{item.label}</span>
								</div>
							))}
						</div>
					</div>
				</div>
				<div className="h-fit flex flex-row items-stretch">
					<div className="w-[22%] pointer-events-none flex flex-col items-start border border-yellow-500 rounded-xl bg-black">
						<div className="mt-2 flex flex-col gap-3">
							{firsthis.map((item) => (
								<div key={item.key} className="flex flex-row items-center p-4">
								<img
									src={item.src}
									alt=""
									aria-hidden="true"
									className="size-[clamp(2.5rem,8vmin,5rem)] rounded-md bg-white p-1"
								/>
								<span className="ml-4 text-[clamp(1rem,2vmin,5rem)]">{item.label}</span>
								</div>
							))}
						</div>
					</div>
					<div className="self-center bg-yellow-500 w-[4vw] h-[2vh]"></div>
					<div className="w-[22%] pointer-events-none flex flex-col items-start border border-yellow-500 rounded-xl bg-black">
						<div className="mt-2 flex flex-col gap-3">
							{secondhis.map((item) => (
								<div key={item.key} className="flex flex-row items-center p-4">
								<img
									src={item.src}
									alt=""
									aria-hidden="true"
									className="size-[clamp(2.5rem,8vmin,5rem)] rounded-md bg-white p-1"
								/>
								<span className="ml-4 text-[clamp(1rem,2vmin,5rem)]">{item.label}</span>
								</div>
							))}
						</div>
					</div>
					<div className="m-4 w-auto flex flex-col flex-1 items-center justify-center text-center">
						<h2 className="text-[clamp(1rem,7vmin,5rem)] font-bold text-center m-4">Overview of History</h2>
						<p className="text-[clamp(1rem,3.5vmin,5rem)]">Learn about the evolution of the web and why technologies popped up when it did!</p>
						<button className="self-center cursor-pointer rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-95 mt-[3.5vh]">Learn more</button>
					</div>
				</div>
				<div className="h-fit w-full flex flex-row">
					<div className="w-2/3 m-2 pr-16 flex flex-col justify-center ml-[3vw] items-center">
						<h2 className="text-[clamp(1rem,7vmin,5rem)] font-bold text-center mb-6">Overview of Programming Tools</h2>
						<p className="text-[clamp(1rem,3.5vmin,5rem)]">Whether you're building a website or a game, there are plenty of languages and tools to choose from. Get a quick overview of what each one does here!</p>
						<button className="self-center cursor-pointer rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-95 mt-[3.5vh]">Explore</button>
					</div>
					<div className="h-fit w-1/3 ml-auto mr-4 pointer-events-none flex flex-col items-start border border-orange-500 rounded-xl bg-black">
						<div className="mt-2 w-[30vw] items-center">
							<Card title="React" src="/react.svg" objs={cardItems} />
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
