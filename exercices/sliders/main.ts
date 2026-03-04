import "@/style.css";
import "./style.css";

import Swiper from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const slideColors: string[] = [
    "#F4A030",
    "#A8D8A8",
    "#F9E4B7",
    "#C8A97E",
    "#F2B5C5",
    "#D4ED8A",
];

const circle = document.querySelector<HTMLElement>(".active-circle")!;

function updateCircleColor(index: number): void {
    const color = slideColors[index % slideColors.length];
    circle.style.background = color;
}

const swiper = new Swiper(".main-swiper", {
    modules: [Navigation, Autoplay],
    slidesPerView:5,
    loop: true,

    autoplay: {
        delay: 10,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
    },

    speed: 500,
});

updateCircleColor(swiper.realIndex);

swiper.on("slideChange", () => {
    updateCircleColor(swiper.realIndex);
});

export default swiper;