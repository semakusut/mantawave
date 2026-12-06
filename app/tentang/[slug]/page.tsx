import FacilityTimelinePage from "@/components/sections/FacilityTimelinePage"
import { FACILITY_TIMELINES, FacilityTimelineData } from "@/utils/facilityTimelines"
import { notFound } from "next/navigation"

export function generateStaticParams() {
	return [
		{ slug: "mantastudio" },
		{ slug: "gym-olahraga" },
		{ slug: "billiard" },
	]
}

export default function TentangFasilitasPage({ params }: { params: { slug: string } }) {
	const facility = FACILITY_TIMELINES[params.slug as FacilityTimelineData["slug"]]
	if (!facility) {
		notFound()
	}
	return <FacilityTimelinePage facility={facility} />
}
