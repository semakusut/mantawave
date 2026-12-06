'use client'
import { useEffect, useState } from "react"
import BackToTop from '../elements/BackToTop'
import Footer1 from './footer/Footer1'
import Header1 from "./header/Header1"

interface LayoutProps {
	headerStyle?: number
	footerStyle?: number
	hideFooter?: boolean
	fullViewport?: boolean
	children?: React.ReactNode
}

export default function Layout({ hideFooter = false, fullViewport = false, children }: LayoutProps) {
	const [scroll, setScroll] = useState<boolean>(false)
	const [isMobileMenu, setMobileMenu] = useState<boolean>(false)

	const handleMobileMenu = (): void => {
		const next = !isMobileMenu
		setMobileMenu(next)
		document.body.classList.toggle("mobile-menu-active", next)
	}

	useEffect(() => {
		const handleScroll = (): void => {
			setScroll(window.scrollY > 100)
		}

		handleScroll()
		document.addEventListener("scroll", handleScroll, { passive: true })

		return () => {
			document.removeEventListener("scroll", handleScroll)
		}
	}, [])

	return (
		<div className={fullViewport ? "home-viewport-shell" : undefined}>
			<Header1
				scroll={scroll}
				isMobileMenu={isMobileMenu}
				handleMobileMenu={handleMobileMenu}
			/>

			<main className={fullViewport ? "home-viewport-main" : undefined}>
				{children}
			</main>

			{!hideFooter && (
				<>
					<Footer1 />
					{!fullViewport && <BackToTop />}
				</>
			)}
		</div>
	)
}
