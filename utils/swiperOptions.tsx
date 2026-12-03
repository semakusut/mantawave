import { Autoplay, Navigation, Pagination } from "swiper/modules";

interface SwiperConfig {
    modules: any[]; // Explicit Swiper modules
    spaceBetween?: number;
    slidesPerView?: number | "auto"; // Make it optional
    slidesPerGroup?: number;
    loop: boolean;
    speed?: number;
    watchSlidesProgress?: boolean;
    freeMode?: boolean;
    centeredSlides?: boolean;
    roundLengths?: boolean; // Added for roundLengths
    initialSlide?: number; // Added for initialSlide
    paginationClickable?: boolean;
    slideToClickedSlide?: boolean;
	thumbs?: {
		swiper: any;
	}
    watchOverflow?: boolean;
    navigation?: {
        nextEl?: string;
        prevEl?: string;
    };
    autoplay?: {
        enabled?: boolean;
        delay: number;
        waitForTransition?: boolean;
        disableOnInteraction?: boolean;
        stopOnLastSlide?: boolean;
        reverseDirection?: boolean;
    };
    pagination?: {
        el?: string;
        clickable?: boolean;
    };
    breakpoints?: {
        [key: number]: {
            slidesPerView: number | "auto";
            slidesPerGroup?: number;
            spaceBetween?: number;
        };
    };
}


export const slider1Thumb: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	spaceBetween: 16,
	slidesPerView: 2,
	freeMode: true,
	loop: true,
	watchSlidesProgress: true,
	autoplay: {
		delay: 4000,
	},
	breakpoints: {
		1200: { slidesPerView: 2 },
		992: { slidesPerView: 2 },
		768: { slidesPerView: 4 },
		576: { slidesPerView: 3 },
		0: { slidesPerView: 3 },
	},
};

export const slider: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	slidesPerView: 1,
	spaceBetween: 30,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	autoplay: { delay: 4000 },
	thumbs: { swiper: slider1Thumb }, // Properly defined thumbs
	breakpoints: {
		1200: { slidesPerView: 1 },
		992: { slidesPerView: 1 },
		768: { slidesPerView: 1 },
		576: { slidesPerView: 1 },
		0: { slidesPerView: 1 },
	},
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},
};

export const slider1: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	slidesPerView: 1,
	slidesPerGroup: 1,
	centeredSlides: true,
	loop: true,
	autoplay: { delay: 4000 },
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	},
};

export const slider2: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	slidesPerView: 2,
	spaceBetween: 90,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	autoplay: { delay: 4000 },
	breakpoints: {
		1200: { slidesPerView: 2 },
		992: { slidesPerView: 2 },
		768: { slidesPerView: 1 },
		576: { slidesPerView: 1 },
		0: { slidesPerView: 1 },
	},
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	},
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},
};

export const slider3: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	slidesPerView: 3,
	spaceBetween: 45,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	autoplay: { delay: 4000 },
	breakpoints: {
		1200: { slidesPerView: 3 },
		992: { slidesPerView: 3 },
		768: { slidesPerView: 2 },
		576: { slidesPerView: 1 },
		0: { slidesPerView: 1 },
	},
};

export const slider4: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	slidesPerView: 4,
	spaceBetween: 30,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	autoplay: { delay: 4000 },
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},
	breakpoints: {
		1200: { slidesPerView: 4 },
		992: { slidesPerView: 3 },
		768: { slidesPerView: 2 },
		576: { slidesPerView: 2 },
		0: { slidesPerView: 1 },
	},
};

export const slider5: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	spaceBetween: 5,
	slidesPerGroup: 1,
	centeredSlides: true,
	loop: true,
	breakpoints: {
		1200: { slidesPerView: 5 },
		992: { slidesPerView: 5 },
		768: { slidesPerView: 4 },
		576: { slidesPerView: 4 },
		0: { slidesPerView: 3 },
	},
};

export const slider6: SwiperConfig = {
	modules: [Navigation, Pagination, Autoplay],
	spaceBetween: 15,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	navigation: {
		nextEl: ".swiper-button-next",
	},
	breakpoints: {
		1200: { slidesPerView: 8 },
		992: { slidesPerView: 6 },
		768: { slidesPerView: 5 },
		576: { slidesPerView: 5 },
		0: { slidesPerView: 3 },
	},
};
