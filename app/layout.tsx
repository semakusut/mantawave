import "./globals.css"

import type { Metadata, Viewport } from "next"
import { Orbitron, Poppins } from "next/font/google"
import PwaRegistrar from "@/components/elements/PwaRegistrar"

const orbitron = Orbitron({
	weight: ['400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
	variable: "--orbitron",
	display: 'swap',
})

const poppins = Poppins({
	weight: ['300', '400', '500', '600', '700'],
	subsets: ['latin'],
	variable: "--poppins",
	display: 'swap',
})

export const metadata: Metadata = {
	title: "MantaWave — Portal Fasilitas Internal ASN Kementerian Kelautan dan Perikanan",
	description: "Portal fasilitas internal khusus pegawai ASN Kementerian Kelautan dan Perikanan RI — Mantastudio, Gym & Lapangan Olahraga, Billiard, dan Klinik KKP di Gedung Mina Bahari, Jakarta Pusat.",
	metadataBase: new URL("https://mantawave-kkp.vercel.app"),
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "MantaWave",
	},
	icons: {
		apple: "/icons/icon-192.png",
	},
}

export const viewport: Viewport = {
	themeColor: "#005BAC",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="id">
			<body className={`${orbitron.variable} ${poppins.variable}`}>
				{children}
				<PwaRegistrar />
			</body>
		</html>
	)
}
