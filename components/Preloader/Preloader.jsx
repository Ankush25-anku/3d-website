"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../Preloader/Preloader.css";

export default function Preloader() {
  const tl = useRef();

  useEffect(() => {
    tl.current = gsap.timeline();

    tl.current
      .to(".header > h1", {
        duration: 2,
        top: "0",
        ease: "power3.inOut",
        stagger: {
          amount: 0.3,
        },
      })
      .to(".pre-loader-btn", {
        duration: 0.3,
        opacity: 1,
        delay: 2,
      });
  }, []);

  const handleClick = () => {
    const revealTl = gsap.timeline();

    revealTl
      .to(".pre-loader", {
        duration: 1,
        opacity: 0,
        display: "none",
        ease: "power2.inOut",
      })
      .to(
        ".header-row",
        {
          duration: 0.8,
          top: "0",
          ease: "power4.inOut",
          stagger: {
            amount: 0.2,
          },
        },
        "-=1.2"
      )
      .from(
        ".navbar > *, .footer",
        {
          duration: 2,
          y: 40,
          opacity: 0,
          ease: "power4.inOut",
          stagger: {
            amount: 0.2,
          },
        },
        "-=1"
      );
  };

  return (
    <>
      <div className="website-content">
        <div className="navbar">
          <div className="logo">
            Chiara
            <br />
            Luzzana
          </div>

          <div className="menu-icon">Menu</div>
        </div>

        <div className="site-header">
          <div className="row">
            <div className="header-row">
              <span>the</span>
              purity
            </div>
            <div className="header-row-wrapper"></div>
          </div>

          <div className="row">
            <div className="header-row">
              <span>of</span>
              noise
            </div>
            <div className="header-row-wrapper"></div>
          </div>
        </div>

        <div className="footer">
          "Everyday life is her sound"
        </div>
      </div>

      <div className="pre-loader">
        <div className="pre-loader-container">
          <div className="pre-loader-header">
            <div className="header">
              <h1>A creator of</h1>
              <div className="header-wrapper"></div>
            </div>

            <div className="header concat">
              <h1 data-text="sound">sound</h1>
              &nbsp;&nbsp;
              <h1>From pure</h1>
              <div className="header-wrapper"></div>
            </div>

            <div className="header">
              <h1>noise to melody,</h1>
              <div className="header-wrapper"></div>
            </div>

            <div className="header">
              <h1>everyday life</h1>
              <div className="header-wrapper"></div>
            </div>

            <div className="header concat">
              <h1>is her</h1>
              &nbsp;&nbsp;
              <h1 data-text="symphony">symphony</h1>
              <div className="header-wrapper"></div>
            </div>
          </div>

          <div className="pre-loader-btn" onClick={handleClick}>
            <div className="btn">
              Click anywhere

              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 10">
                <path
                  fill="#e2e2dd"
                  d="M59.2,9.6V6.2h-58v-2h58V0.7L67,5.1L59.2,9.6z"
                />
              </svg>

              to enable the sound
            </div>
          </div>
        </div>
      </div>
    </>
  );
}