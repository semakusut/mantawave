
import Layout from "@/components/layout/Layout"
import About2 from "@/components/sections/About2"
import CTA1 from "@/components/sections/CTA1"
import Hero2 from "@/components/sections/Hero2"
import News2 from "@/components/sections/News2"
import Portfolio2 from "@/components/sections/Portfolio2"
import Services2 from "@/components/sections/Services2"
import Sponsors2 from '@/components/sections/Sponsors2'
import Team1 from '@/components/sections/Team1'
import Testimonials2 from "@/components/sections/Testimonials2"
export default function Home2() {

	return (
		<>

			<Layout headerStyle={2} footerStyle={2}>
				<Hero2 />
				<Sponsors2 />
				<Services2 />
				<Portfolio2 />
				<Testimonials2 />
				<CTA1 />
				<About2 />
				<Team1 />
				<News2 />
			</Layout>
		</>
	)
}