"use client";

import { useEffect } from "react";
import gsap from "gsap";
import styles from "./OpenDay.module.css";

export default function OpenDay() {
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      [`.${styles.row1}`, `.${styles.row2}`],
      {
        y: "-100%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.3,
      },
    )

      .fromTo(
        `.${styles.brandName}`,
        {
          x: "-100%",
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.5",
      )

      .fromTo(
        `.${styles.box}`,
        {
          y: 0,
        },
        {
          y: "100%",
          duration: 1,
          ease: "power4.out",
        },
        "-=1",
      )

      .fromTo(
        [
          `.${styles.header} h1`,
          `.${styles.contactContainer} p`,
          `.${styles.projectList} p`,
          `.${styles.letsTalk} p`,
        ],
        {
          y: 400,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
        },
        "-=0.5",
      )

      .from(
        `.${styles.hStripe}`,
        {
          y: 500,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.5",
      )

      .from(
        `.${styles.line}`,
        {
          scaleX: 0,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.8",
      )

      .from(
        `.${styles.text}`,
        {
          scale: 0,
          duration: 1.5,
          ease: "power4.out",
        },
        "-=1",
      )

      .from(
        `.${styles.marquee}`,
        {
          y: 150,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.5",
      );

    gsap.to(`.${styles.text}`, {
      rotation: 360,
      duration: 20,
      ease: "none",
      repeat: -1,
    });

    return () => tl.kill();
  }, []);

  return (
    <>
      <div className={styles.container}>
        {/* Row 1 */}
        <div className={`${styles.row1} ${styles.borderBottom}`}>
          <div
            className={`${styles.brandName} ${styles.flexCenter} ${styles.borderRight}`}
          >
            <div className={styles.header}>
              <h1>
                <span>o</span>pen day
              </h1>
            </div>
          </div>

          <div className={`${styles.brandContact} ${styles.flexCenter}`}>
            <div className={styles.contactContainer}>
              <p>Sunday</p>
              <p>16:00</p>
              <p>31 Atonelli Street</p>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className={`${styles.row2} ${styles.borderBottom}`}>
          <div className={styles.heroCopy}>
            <div className={styles.iRow1}>
              <div className={`${styles.projects} ${styles.col}`}>
                <div className={styles.projectList}>
                  <p>Irakli</p>
                  <p>Berikashvill</p>
                  <p>Aka</p>
                  <p>BERIKA</p>
                  <p>SPACEJAM 92</p>
                </div>

                <div className={styles.hStripe}>
                  <span>303_hz</span>
                </div>
              </div>

              <div className={`${styles.circleText} ${styles.flexCenter}`}>
                <div className={styles.text}>
                  <svg viewBox="0 0 100 100" width="200" height="200">
                    <defs>
                      <path
                        id="circle"
                        d="
                        M 50,50
                        m -37,0
                        a 37,37 0 1,1 74,0
                        a 37,37 0 1,1 -74,0"
                      />
                    </defs>

                    <text fontSize="14">
                      <textPath href="#circle">
                        sunday sunday sunday sunday sunday sunday
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div className={styles.iRow2}>
              <div className={`${styles.letsTalk} ${styles.flexCenter}`}>
                <p>
                  Let's talk about <span>Mixing</span>
                </p>
              </div>

              <div className={styles.stripe}>
                <div className={styles.line}></div>
              </div>
            </div>
          </div>

          <div className={styles.heroImg}>
            <div className={`${styles.imgContainer} ${styles.borderRight}`}>
              <div className={styles.box}></div>

              <img className={styles.image} src="/assets/hero.jpg" alt="" />
            </div>

            <div className={styles.emptyRows}>
              <div
                className={`${styles.whiteSpace} ${styles.borderBottom}`}
              ></div>

              <div className={styles.whiteSpace}></div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.marquee}>
        <span>
          discuss your ideas / unexpected time / spatial experiences / best
          specialists / impulse / independent online store / you can't download
          the experience
        </span>
      </div>
    </>
  );
}
