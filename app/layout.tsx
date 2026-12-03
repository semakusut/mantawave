import "./globals.css"

import type { Metadata } from "next"
import { Orbitron } from "next/font/google"

const orbitron = Orbitron({
	weight: ['400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
	variable: "--orbitron",
	display: 'swap',
})

export const metadata: Metadata = {
	title: "MantaWave — Studio Band Internal ASN Kementerian Kelautan dan Perikanan",
	description: "Fasilitas studio latihan band, rekaman, dan produksi musik internal khusus pegawai ASN Kementerian Kelautan dan Perikanan RI — Gedung Mina Bahari, Jakarta Pusat.",
	metadataBase: new URL("https://mantawave.vercel.app"),
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="id">
			<body className={`${orbitron.variable}`}>{children}</body>
		</html>
	)
}
