"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import styles from "./Menu.module.css";

gsap.registerPlugin(CustomEase);

export default function Menu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const tl = useRef(null);

  useEffect(() => {
    CustomEase.create("hop", "0.85,0,0.15,1");

    const cols = document.querySelectorAll(`.${styles["menu-items-col"]}`);

    const col1Links = cols[0]?.querySelectorAll("a");
    const col2Links = cols[1]?.querySelectorAll("a");

    gsap.set([...col1Links, ...col2Links], {
      yPercent: 100,
      opacity: 0,
    });

    tl.current = gsap.timeline({
      paused: true,
    });

    tl.current
      .to(
        `.${styles["bar-1"]}`,
        {
          y: 3.25,
          rotation: 45,
          scaleX: 0.75,
          duration: 1,
          ease: "hop",
        },
        0,
      )
      .to(
        `.${styles["bar-2"]}`,
        {
          y: -3.25,
          rotation: -45,
          scaleX: 0.75,
          duration: 1,
          ease: "hop",
        },
        0,
      )
      .to(
        `.${styles["menu-bg-left-inner"]}`,
        {
          rotate: 0,
          duration: 1,
          ease: "hop",
        },
        0,
      )
      .to(
        `.${styles["menu-bg-right-inner"]}`,
        {
          rotate: 0,
          duration: 1,
          ease: "hop",
        },
        0,
      )
      .to(
        col1Links,
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: "power4.out",
        },
        0.5,
      )
      .to(
        col2Links,
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: "power4.out",
        },
        "<0.15",
      );

    return () => {
      tl.current?.kill();
    };
  }, []);


useEffect(() => {
  if (!tl.current) return;

  const menu = document.querySelector(`.${styles.menu}`);

  if (isMenuOpen) {
    menu.classList.add(styles.active);

    tl.current.eventCallback("onReverseComplete", null);

    tl.current.timeScale(1).play();
  } else {
    tl.current.eventCallback("onReverseComplete", () => {
      menu.classList.remove(styles.active);
    });

    tl.current.timeScale(1).reverse();
  }
}, [isMenuOpen]);



  return (
    <>
      <nav className={styles.nav}>
        <div className={styles["nav-toggle"]}>
          <div
            className={styles["nav-toggle-btn"]}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={styles["bar-1"]}></span>
            <span className={styles["bar-2"]}></span>
          </div>
        </div>

        <div className={styles["nav-logo"]}>
          <a href="#">Carbon Structure</a>
        </div>

        <div className={styles["nav-cta"]}>
          <a href="#">Start Journey</a>
        </div>
      </nav>

<div className={styles.menu}>


        <div className={styles["menu-bg"]}>
          <div className={styles["menu-bg-left"]}>
            <div className={styles["menu-bg-left-inner"]}></div>
          </div>

          <div className={styles["menu-bg-right"]}>
            <div className={styles["menu-bg-right-inner"]}></div>
          </div>
        </div>

        <div className={styles["menu-items"]}>
          <div className={styles["menu-items-col"]}>
            <a href="#">Manifesto</a>
            <a href="#">Spatial Journeys</a>
            <a href="#">Material Archive</a>
            <a href="#">Visit Atelier</a>
            <a href="#">Rituals</a>
          </div>

          <div className={styles["menu-items-col"]}>
            <a href="#">Tactile Vault</a>
            <a href="#">Form Experiments</a>
            <a href="#">Carbon Network</a>
            <a href="#">Shadow Library</a>
            <a href="#">Collections</a>
          </div>
        </div>
      </div>

      <section className={styles.hero}>
        <h1>Dense Geometry</h1>
      </section>
    </>
  );
}
