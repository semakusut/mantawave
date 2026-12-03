import Layout from "@/components/layout/Layout"
import About1 from "@/components/sections/About1"
import Counter1 from "@/components/sections/Counter1"
import Hero1 from "@/components/sections/Hero1"
import News1 from "@/components/sections/News1"
import Portfolio1 from "@/components/sections/Portfolio1"
import Services1 from "@/components/sections/Services1"
import Sponsors1 from "@/components/sections/Sponsors1"
import Testimonials1 from "@/components/sections/Testimonials1"
import WhyChooseUs1 from "@/components/sections/WhyChooseUs1"
export default function Home() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>
				<Hero1 />
				<About1 />
				<Services1 />
				<WhyChooseUs1 />
				<Counter1 />
				<Portfolio1 />
				<Testimonials1 />
				<Sponsors1 />
				<News1 />
			</Layout>
		</>
	)
}