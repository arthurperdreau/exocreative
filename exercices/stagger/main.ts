import "@/style.css";
import "./style.css";
import { gsap } from "gsap";
const delays: number[] = [0, 0.18, 0.28, 0.42, 0.55, 0.70];

const wipes   = document.querySelectorAll<HTMLElement>('.panel__wipe');
function runAnimation(): void {
    gsap.set(wipes, { scaleY: 1, transformOrigin: 'top center' });

    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    wipes.forEach((wipe, i) => {
        tl.to(
            wipe,
            {
                scaleY: 0,
                duration: 1,
                ease: 'power2.inOut',
            },
            delays[i]
        );
    });


}



document.getElementById('replay')?.addEventListener('click', runAnimation);

window.addEventListener('load', () => {
    setTimeout(runAnimation, 400);
});
