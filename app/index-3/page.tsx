
import Layout from "@/components/layout/Layout"
import About3 from "@/components/sections/About3"
import FAQs1 from "@/components/sections/FAQs1"
import Hero3 from "@/components/sections/Hero3"
import News3 from "@/components/sections/News3"
import Portfolio3 from "@/components/sections/Portfolio3"
import Services3 from '@/components/sections/Services3'
import Testimonials3 from "@/components/sections/Testimonials3"
import Video1 from "@/components/sections/Video1"
export default function Home3() {

	return (
		<>

			<Layout headerStyle={3} footerStyle={3}>
				<Hero3 />
				<About3 />
				<Services3 />
				<Portfolio3 />
				<Video1 />
				<Testimonials3 />
				<FAQs1 />
				<News3 />
			</Layout>
		</>
	)
}