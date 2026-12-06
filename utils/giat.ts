export interface GiatPost {
	id: string
	slug: string
	category: "Band & Musik" | "Acara KKP" | "Olahraga & Gym" | "Billiard"
	dateLabel: string
	unitAuthor: string
	title: string
	summary: string
	image: string
	location: string
	participants: string
	body: string[]
	tags: string[]
}
