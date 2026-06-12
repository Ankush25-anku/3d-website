"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import styles from "./Animatedcards.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedCards() {
  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const leftXValues = [-800, -900, -400];
    const rightXValues = [800, 900, 400];

    const leftRotationValues = [-30, -20, -35];
    const rightRotationValues = [30, 20, 35];

    const yValues = [100, -150, -400];

    const rows = gsap.utils.toArray(`.${styles.row}`);

    rows.forEach((row, index) => {
      const cardLeft = row.querySelector(`.${styles["card-left"]}`);
      const cardRight = row.querySelector(`.${styles["card-right"]}`);

      if (!cardLeft || !cardRight) return;

      gsap.fromTo(
        cardLeft,
        {
          x: 0,
          y: 0,
          rotation: 0,
        },
        {
          x: leftXValues[index],
          y: yValues[index],
          rotation: leftRotationValues[index],
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        cardRight,
        {
          x: 0,
          y: 0,
          rotation: 0,
        },
        {
          x: rightXValues[index],
          y: yValues[index],
          rotation: rightRotationValues[index],
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    gsap.to(`.${styles.logo}`, {
      scale: 1,
      duration: 0.5,
      ease: "power1.out",
      scrollTrigger: {
        trigger: `.${styles.main}`,
        start: "top 25%",
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.to(`.${styles.line} p`, {
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "power1.out",
      scrollTrigger: {
        trigger: `.${styles.main}`,
        start: "top 25%",
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.to(`.${styles.btn} button`, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      delay: 0.25,
      ease: "power1.out",
      scrollTrigger: {
        trigger: `.${styles.main}`,
        start: "top 25%",
        toggleActions: "play reverse play reverse",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return (
    <div className={styles["animated-cards"]}>
      <section className={styles.hero}>
        <div className={styles.img}>
          <img src="/assets/pro-logo.png" alt="" />
        </div>
      </section>

      <section className={styles.main}>
        <div className={styles["main-content"]}>
          <div className={styles.logo}>
            <img src="/assets/logo.JPG" alt="" />
          </div>

          <div className={styles.copy}>
            <div className={styles.line}>
              <p>Delve into coding without clutter.</p>
            </div>

            <div className={styles.line}>
              <p>One subscription. Endless web design.</p>
            </div>

            <div className={styles.line}>
              <p>Take the fast lane to mastery.</p>
            </div>
          </div>

          <div className={styles.btn}>
            <button>Get PRO</button>
          </div>
        </div>

        <div className={styles.row}>
          <div className={`${styles.card} ${styles["card-left"]}`}>
            <img src="/assets/img-1.jpg" alt="" />
          </div>

          <div className={`${styles.card} ${styles["card-right"]}`}>
            <img src="/assets/img-2.jpg" alt="" />
          </div>
        </div>

        <div className={styles.row}>
          <div className={`${styles.card} ${styles["card-left"]}`}>
            <img src="/assets/img-3.jpg" alt="" />
          </div>

          <div className={`${styles.card} ${styles["card-right"]}`}>
            <img src="/assets/img-4.jpg" alt="" />
          </div>
        </div>

        <div className={styles.row}>
          <div className={`${styles.card} ${styles["card-left"]}`}>
            <img src="/assets/img-5.jpg" alt="" />
          </div>

          <div className={`${styles.card} ${styles["card-right"]}`}>
            <img src="/assets/img-6.jpg" alt="" />
          </div>
        </div>
      </section>

      <section className={styles.footer}>
        <a href="#">Link in description</a>
      </section>
    </div>
  );
}
