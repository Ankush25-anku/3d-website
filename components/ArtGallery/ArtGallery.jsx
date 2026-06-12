"use client";

import styles from "../ArtGallery/Artgallery.module.css";

const artworks = [
  {
    id: 1,
    image: "/images/01.jpeg",
    title: "The feminine energy",
    subtitle: "mdcxlii",
  },
  {
    id: 2,
    image: "/images/02.jpeg",
    title: "The artist in studio",
    subtitle: "mdcxlxvi",
  },
  {
    id: 3,
    image: "/images/03.jpeg",
    title: "Titan as warrior monk",
    subtitle: "mcxvll",
  },
  {
    id: 4,
    image: "/images/04.jpeg",
    title: "Coming to a new life",
    subtitle: "mdclx",
  },
];

export default function ArtGallery() {
  return (
    <div className={styles.container}>
      {" "}
      <div className={styles.nav}>
        <div className={styles["nav-item"]}>logo</div>
        <div className={styles["nav-item"]}>art gallery</div>
        <div className={styles["nav-item"]}>menu</div>{" "}
      </div>
      <div className={styles.items}>
        {artworks.map((item, index) => (
          <div key={item.id}>
            <div className={styles.item}>
              <div className={styles["item-wrapper"]}>
                <img src={item.image} alt={item.title} />

                <div className={styles["img-overlay"]}></div>

                <div className={styles["item-copy"]}>
                  <div className={styles["item-name"]}>
                    {item.title}
                    <span>{item.subtitle}</span>
                  </div>

                  <div className={styles.id}>{item.id}</div>
                </div>
              </div>
            </div>

            {index !== artworks.length - 1 && (
              <div className={styles.divider}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
