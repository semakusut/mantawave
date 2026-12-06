#!/usr/bin/env node
/**
 * Script provisioning privat (owner-only, dijalankan lokal — jangan pernah di-deploy ke publik).
 * Alur: buat akun admin (jika belum ada) -> enroll TOTP -> simpan QR SVG lokal sementara ->
 * verifikasi 6 digit OTP -> hapus file QR -> aktifkan baris public.admin_access.active = true.
 *
 * Env wajib (isi di shell lokal, jangan commit):
 *   SUPABASE_URL
 *   SUPABASE_PUBLISHABLE_KEY
 *   SUPABASE_SECRET_KEY          (service_role / sb_secret_... hanya di shell owner)
 *   ADMIN_EMAIL
 *   ADMIN_PASSWORD               (minimal 16 karakter acak)
 *   ADMIN_LABEL                  (opsional, misal "Admin Utama Biro Umum")
 */
import { createClient } from '@supabase/supabase-js'
import { writeFileSync, unlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

const url = process.env.SUPABASE_URL?.trim()
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim()
const secretKey = process.env.SUPABASE_SECRET_KEY?.trim()
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD || ''
const label = process.env.ADMIN_LABEL?.trim() || 'Admin Biro Umum KKP'

if (!url || !publishableKey || !secretKey || !email || password.length < 16) {
	console.error('Env kurang atau ADMIN_PASSWORD < 16 karakter.')
	console.error('Wajib: SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, ADMIN_EMAIL, ADMIN_PASSWORD (>=16 char).')
	process.exit(1)
}

const adminApi = createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } })
const userApi = createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } })

let qrHtmlPath = null

function cleanupQr() {
	if (qrHtmlPath) {
		try {
			unlinkSync(qrHtmlPath)
		} catch {
			// Abaikan jika sudah dihapus
		}
		qrHtmlPath = null
	}
}

process.on('SIGINT', () => {
	cleanupQr()
	process.exit(130)
})

async function main() {
	console.log(`Menyiapkan provisioning untuk ${email}...`)

	// 1. Cari atau buat user (tanpa mengaktifkan admin_access terlebih dulu)
	const { data: listed, error: listErr } = await adminApi.auth.admin.listUsers({ page: 1, perPage: 200 })
	if (listErr) throw new Error(`Gagal memeriksa daftar user: ${listErr.message}`)

	let user = listed.users.find((u) => u.email?.toLowerCase() === email)
	if (!user) {
		const { data: created, error: createErr } = await adminApi.auth.admin.createUser({
			email,
			password,
			email_confirm: true,
		})
		if (createErr || !created.user) throw new Error(`Gagal membuat user: ${createErr?.message}`)
		user = created.user
		console.log(`Akun baru dibuat (UUID: ${user.id}).`)
	} else {
		console.log(`Menggunakan akun existing (UUID: ${user.id}).`)
	}

	// 2. Sign-in sebagai user untuk enroll & verifikasi TOTP via SDK resmi
	const { error: signInErr } = await userApi.auth.signInWithPassword({ email, password })
	if (signInErr) throw new Error(`Gagal sign-in akun admin: ${signInErr.message}`)

	const { data: factorsData, error: factorsErr } = await userApi.auth.mfa.listFactors()
	if (factorsErr) throw new Error(`Gagal membaca faktor MFA: ${factorsErr.message}`)

	const alreadyVerified = (factorsData?.totp ?? []).find((f) => f.status === 'verified')
	if (alreadyVerified) {
		console.log(`Faktor TOTP verified sudah terpasang (${alreadyVerified.id}).`)
	} else {
		// Bersihkan faktor unverified lama agar tidak menumpuk
		for (const stale of (factorsData?.all ?? []).filter((f) => f.status === 'unverified')) {
			await userApi.auth.mfa.unenroll({ factorId: stale.id }).catch(() => {})
		}

		const { data: enrolled, error: enrollErr } = await userApi.auth.mfa.enroll({
			factorType: 'totp',
			friendlyName: 'Google Authenticator Admin KKP',
		})
		if (enrollErr || !enrolled?.id || !enrolled.totp?.qr_code) {
			throw new Error(`Gagal enroll TOTP: ${enrollErr?.message || 'respons kosong'}`)
		}

		// Tulis QR ke file lokal sementara di tmpdir — JANGAN cetak secret/uri ke terminal
		qrHtmlPath = join(tmpdir(), `mantawave-totp-qr-${Date.now()}.html`)
		const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Scan QR Google Authenticator</title><style>body{font-family:sans-serif;display:grid;place-items:center;min-height:100vh;background:#f4f8fc;color:#0b2545}main{background:#fff;padding:28px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.08);text-align:center}img{width:240px;height:240px}</style></head><body><main><h2>Scan dengan Google Authenticator</h2><p>Akun: ${email}</p><img src="${enrolled.totp.qr_code}" alt="QR TOTP"><p>Tutup halaman ini setelah selesai. File akan otomatis dihapus.</p></main></body></html>`
		writeFileSync(qrHtmlPath, html, { mode: 0o600 })
		console.log(`\nBuka file QR lokal ini di browser lalu scan dengan Google Authenticator:\n  ${qrHtmlPath}\n`)

		const rl = createInterface({ input, output })
		let verified = false
		try {
			for (let attempt = 1; attempt <= 3; attempt++) {
				const rawCode = (await rl.question(`Masukkan 6 digit OTP dari Google Authenticator (percobaan ${attempt}/3): `)).trim()
				if (!/^[0-9]{6}$/.test(rawCode)) {
					console.log('Kode harus 6 digit angka.')
					continue
				}
				const { data: ch, error: chErr } = await userApi.auth.mfa.challenge({ factorId: enrolled.id })
				if (chErr || !ch?.id) {
					console.log(`Gagal challenge: ${chErr?.message}`)
					continue
				}
				const { error: verErr } = await userApi.auth.mfa.verify({
					factorId: enrolled.id,
					challengeId: ch.id,
					code: rawCode,
				})
				if (!verErr) {
					verified = true
					break
				}
				console.log('Kode tidak cocok atau kedaluwarsa. Coba lagi.')
			}
		} finally {
			rl.close()
			cleanupQr()
		}

		if (!verified) {
			await userApi.auth.signOut({ scope: 'local' }).catch(() => {})
			throw new Error('Verifikasi TOTP gagal. Akses admin TIDAK diaktifkan.')
		}
	}

	const { data: aalData } = await userApi.auth.mfa.getAuthenticatorAssuranceLevel()
	if (!alreadyVerified && aalData?.currentLevel !== 'aal2') {
		throw new Error('Sesi belum mencapai AAL2. Akses admin TIDAK diaktifkan.')
	}

	// 3. Aktifkan allowlist public.admin_access hanya setelah TOTP verified
	const { error: upsertErr } = await adminApi
		.from('admin_access')
		.upsert({ user_id: user.id, active: true, label }, { onConflict: 'user_id' })
	if (upsertErr) throw new Error(`Gagal mengaktifkan admin_access: ${upsertErr.message}`)

	await userApi.auth.signOut({ scope: 'local' }).catch(() => {})
	console.log(`\nSelesai! Akun ${email} (UUID: ${user.id}) aktif sebagai admin AAL2.`)
	console.log('Langkah lanjutan di Supabase Dashboard: matikan "Allow new users to sign up" & pertimbangkan mematikan TOTP Enrollment API (biarkan Challenge/Verify tetap aktif).')
}

main().catch((err) => {
	cleanupQr()
	console.error('Provisioning gagal:', err.message)
	process.exit(1)
})
