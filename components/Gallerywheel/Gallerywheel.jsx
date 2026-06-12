"use client";

import styles from "../Gallerywheel/Gallerywheel.module.css";

const images = [
  "/images/01.webp",
  "/images/02.webp",
  "/images/03.webp",
  "/images/04.webp",
  "/images/05.webp",
  "/images/06.webp",
  "/images/07.webp",
  "/images/08.webp",
  "/images/09.webp",
  "/images/10.webp",
];

// Repeat images 3 times
const wheelImages = [...images, ...images, ...images];

export default function GalleryWheel() {
  return (
    <>
      <div className={styles.header}>
        <h1>
          Human stories,
          <br />
          Superhuman audiovisuals
        </h1>
      </div>

      <section className={styles["slider-section"]}>
<div className={styles.wheel}>
          {wheelImages.map((image, index) => (
            <div className={styles["wheel__card"]} key={index}>
              <img src={image} alt="" />
            </div>
          ))}
        </div>
      </section>

      <div className={styles["scroll-down"]}>Scroll down</div>

      <div className={styles["scroll-down-icon"]}>
        <img
          src="https://storage.googleapis.com/studio-design-asset-files/projects/BXaxK3jMq7/s-61x9_2c6bd15e-43e5-4ebf-bf39-a6ff23fb93dd.svg"
          alt=""
        />
      </div>
    </>
  );
}
