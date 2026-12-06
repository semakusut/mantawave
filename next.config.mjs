/** @type {import('next').NextConfig} */
const supabaseOrigin = process.env.SUPABASE_URL
	? (() => {
			try {
				return new URL(process.env.SUPABASE_URL).origin
			} catch {
				return ""
			}
		})()
	: ""

const isDev = process.env.NODE_ENV !== "production"
// Versi unik setiap kali build dijalankan agar sw.js otomatis mengganti cache ke build terbaru
const buildVersion = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || `b${Date.now()}`

// CSP ketat di production (tanpa unsafe-eval); dev butuh unsafe-eval untuk Fast Refresh Next.js
const adminCsp = [
	"default-src 'self'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'",
	"object-src 'none'",
	`script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
	"style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
	"font-src 'self' https://fonts.gstatic.com data:",
	`img-src 'self' data: blob:${supabaseOrigin ? ` ${supabaseOrigin}` : ""}`,
	"connect-src 'self'",
].join("; ")

const nextConfig = {
	env: {
		BUILD_VERSION: buildVersion,
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "X-Frame-Options", value: "SAMEORIGIN" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
				],
			},
			{
				source: "/sw.js",
				headers: [
					{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate, max-age=0" },
					{ key: "Service-Worker-Allowed", value: "/" },
				],
			},
			{
				source: "/admin/:path*",
				headers: [
					{ key: "Cache-Control", value: "private, no-cache, no-store, must-revalidate, max-age=0" },
					{ key: "Pragma", value: "no-cache" },
					{ key: "Expires", value: "0" },
					{ key: "Referrer-Policy", value: "no-referrer" },
					{ key: "X-Frame-Options", value: "DENY" },
					{ key: "Content-Security-Policy", value: adminCsp },
				],
			},
			{
				source: "/api/admin/:path*",
				headers: [
					{ key: "Cache-Control", value: "private, no-cache, no-store, must-revalidate, max-age=0" },
					{ key: "Referrer-Policy", value: "no-referrer" },
				],
			},
			{
				source: "/api/auth/admin/:path*",
				headers: [
					{ key: "Cache-Control", value: "private, no-cache, no-store, must-revalidate, max-age=0" },
					{ key: "Referrer-Policy", value: "no-referrer" },
				],
			},
		]
	},
	async redirects() {
		// Arahkan rute lama template dan bookmark lama ke rute aktif MantaWave KKP
		return [
			{ source: "/about-us", destination: "/tentang/mantastudio", permanent: true },
			{ source: "/tentang", destination: "/tentang/mantastudio", permanent: true },
			{ source: "/fasilitas", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/services-1", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/services-2", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/services-details", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/our-game", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/game-details", destination: "/fasilitas/mantastudio", permanent: true },
			{ source: "/blog-list", destination: "/giat", permanent: true },
			{ source: "/blog-details", destination: "/giat", permanent: true },
			{ source: "/index-2", destination: "/", permanent: true },
			{ source: "/index-3", destination: "/", permanent: true },
		]
	},
}

export default nextConfig
