import FacilitySpecsPage from "@/components/sections/FacilitySpecsPage"
import { FACILITY_SPECS, FacilitySpecsData } from "@/utils/facilitySpecs"
import { notFound } from "next/navigation"

export function generateStaticParams() {
	return [
		{ slug: "mantastudio" },
		{ slug: "gym-olahraga" },
		{ slug: "billiard" },
	]
}

export default function FasilitasDetailPage({ params }: { params: { slug: string } }) {
	const facility = FACILITY_SPECS[params.slug as FacilitySpecsData["slug"]]
	if (!facility) {
		notFound()
	}
	return <FacilitySpecsPage facility={facility} />
}
