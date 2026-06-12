"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "../Horizontalslider/Horizontalslider.module.css";

gsap.registerPlugin(ScrollTrigger);

const slidesData = [
{
image: "/assets/img1.jpeg",
title: ["Refined Reception", "Lasting Impact"],
},
{
image: "/assets/img2.jpeg",
title: ["Practical Luxury", "Smart Living"],
},
{
image: "/assets/img3.jpeg",
title: ["Modern Concrete", "Warm Details"],
},
{
image: "/assets/img4.jpeg",
title: ["Curved Elements", "Modern Flow"],
},
{
image: "/assets/img5.jpeg",
title: ["Minimal Design", "Natural Light"],
},
];

export default function HorizontalSlider() {
const stickyRef = useRef(null);
const sliderRef = useRef(null);
const slidesRef = useRef(null);

useEffect(() => {
const lenis = new Lenis();


const updateLenis = (time) => {
  lenis.raf(time * 1000);
};

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add(updateLenis);
gsap.ticker.lagSmoothing(0);

const stickySection = stickyRef.current;
const slidesContainer = slidesRef.current;
const slider = sliderRef.current;

const slides = gsap.utils.toArray(`.${styles.slide}`);

const stickyHeight = window.innerHeight * 6;
const totalMove = slidesContainer.scrollWidth - slider.offsetWidth;
const slideWidth = slider.offsetWidth;

slides.forEach((slide) => {
  const title = slide.querySelector(`.${styles.title} h1`);

  gsap.set(title, {
    y: -200,
  });
});

ScrollTrigger.create({
  trigger: stickySection,
  start: "top top",
  end: `+=${stickyHeight}`,
  scrub: 1,
  pin: true,

  onUpdate: (self) => {
    const progress = self.progress;
    const mainMove = progress * totalMove;

    gsap.set(slidesContainer, {
      x: -mainMove,
    });

    const currentSlide = Math.floor(mainMove / slideWidth);
    const slideProgress = (mainMove % slideWidth) / slideWidth;

    slides.forEach((slide, index) => {
      const image = slide.querySelector("img");

      if (image) {
        if (index === currentSlide || index === currentSlide + 1) {
          const relativeProgress =
            index === currentSlide
              ? slideProgress
              : slideProgress - 1;

          const parallaxAmount =
            relativeProgress * slideWidth * 0.25;

          gsap.set(image, {
            x: parallaxAmount,
            scale: 1.35,
          });
        } else {
          gsap.set(image, {
            x: 0,
            scale: 1.35,
          });
        }
      }
    });
  },
});

return () => {
  ScrollTrigger.getAll().forEach((trigger) =>
    trigger.kill()
  );

  gsap.ticker.remove(updateLenis);

  lenis.destroy();
};


}, []);

return (
<> <section className={styles.sticky} ref={stickyRef}> <div className={styles.slider} ref={sliderRef}> <div className={styles.slides} ref={slidesRef}>
{slidesData.map((slide, index) => ( <div className={styles.slide} key={index}> <div className={styles.img}> <img src={slide.image} alt="" /> </div>


            <div className={styles.title}>
              <h1>
                {slide.title[0]}
                <br />
                {slide.title[1]}
              </h1>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section className={styles.outro}>
    <h1>
      Shaping timeless spaces with contemporary vision
    </h1>
  </section>
</>


);
}
