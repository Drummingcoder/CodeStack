"use client";
import Link from "next/link";

export default function Navbar() {
	return (
		<nav className="flex w-full justify-between items-center border-b border-white/10 bg-black px-8 py-4 text-white">
			<Link href="/" className="flex items-center gap-2 text-xl font-bold">
                <img src="/favicon.svg" alt="" className="size-8 rounded-md" />
            </Link>
            <div className="flex items-center gap-6">
                <Link href="/stacks" className="transition hover:text-yellow-500 hover:underline underline-offset-4">Stacks</Link>
                <Link href="/history" className="transition hover:text-yellow-500 hover:underline underline-offset-4">History</Link>
                <Link href="/tools" className="transition hover:text-yellow-500 hover:underline underline-offset-4">Tools</Link>
            </div>
		</nav>
	);
}
