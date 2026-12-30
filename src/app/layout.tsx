import "~/styles/globals.css";
import Navbar from "~/app/_components/nav";

import type { Metadata } from "next";
import { Geist, Audiowide, Mukta_Vaani } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
	title: "CodeStack",
	description: "Learn about the technologies of the web",
	icons: [{ rel: "icon", url: "/favicon.svg" }],
};

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist-sans",
});

/*header font*/
const audiowide = Audiowide({
	subsets: ["latin"],
	variable: "--font-audio",
	weight: "400",
});

/*main font*/
const mukta = Mukta_Vaani({
	subsets: ["latin"],
	variable: "--font-mukta",
	weight: "400",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${mukta.variable}`} lang="en">
			<body>
				<TRPCReactProvider>
					<Navbar />
					{children}
				</TRPCReactProvider>
			</body>
		</html>
	);
}
