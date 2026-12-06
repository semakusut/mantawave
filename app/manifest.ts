import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'MantaWave KKP — Portal Fasilitas Internal ASN',
		short_name: 'MantaWave',
		description: 'Portal booking Mantastudio, jadwal pemakaian, dan dokumentasi giat internal ASN KKP RI.',
		start_url: '/',
		scope: '/',
		display: 'standalone',
		orientation: 'portrait-primary',
		background_color: '#ffffff',
		theme_color: '#005BAC',
		lang: 'id',
		icons: [
			{
				src: '/icons/icon-192.png',
				sizes: '192x192',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/icons/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/icons/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'maskable',
			},
		],
	}
}
