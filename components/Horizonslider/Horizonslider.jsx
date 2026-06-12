"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Horizonslider.module.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HorizonSlider() {
  const wrapperRef = useRef(null);

  const images = [
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
    "/images/img4.jpg",
    "/images/img5.jpg",
    "/images/img6.jpg",
    "/images/img7.jpg",
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
    "/images/img4.jpg",
    "/images/img5.jpg",
    "/images/img6.jpg",
    "/images/img7.jpg",
  ];

  useEffect(() => {
    const sliderWrapper = wrapperRef.current;
    if (!sliderWrapper) return;

    const slides = sliderWrapper.querySelectorAll(`.${styles.slide}`);

    const totalWidth = sliderWrapper.scrollWidth - window.innerWidth;

    gsap.to(sliderWrapper, {
      x: -totalWidth,
      ease: "none",

      scrollTrigger: {
        trigger: sliderWrapper.parentElement,
        start: "top top",
        end: `+=${totalWidth * 0.7}`,
        scrub: 1,
        pin: true,

        onUpdate: () => {
          slides.forEach((slide) => {
            const img = slide.querySelector("img");

            const rect = slide.getBoundingClientRect();

            const center = rect.left + rect.width / 2;

            const distance = center - window.innerWidth / 2;

            const normalized = Math.abs(distance) / (window.innerWidth / 2);

            // card scale
            const scale = gsap.utils.clamp(0.45, 1, 1 - normalized * 0.55);

            // image parallax
            const imageX = distance * 0.15;

            gsap.set(slide, {
              scale,
            });

            gsap.set(img, {
              x: imageX,
            });
          });
        },
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className={styles.horizontalSlider}>
      {/* <div className={styles.logo}>
        <a href="#">Timmons Tiffon</a>
      </div> */}

      <div className={styles.sidebar}>
        <div className={styles.sidebarItem}>
          {/* <p className={styles.header}>
            neuro
            <br />
            holograph
          </p> */}

          {/* <p>
            Lab crafted synthetic leather
            <br />
            (Explore Catalog)
          </p> */}
        </div>

        <div className={styles.sidebarItem}>
          {/* <p>/I2IVU98</p>
          <p>Scroll Experience</p> */}
        </div>
      </div>

      <div className={styles.slider}>
        <div className={styles.sliderWrapper} ref={wrapperRef}>
          {images.map((img, i) => (
            <div className={styles.slide} key={i}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
