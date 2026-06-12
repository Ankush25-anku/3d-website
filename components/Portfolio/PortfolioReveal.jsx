"use client";

import { useEffect } from "react";
import gsap from "gsap";
import "../Portfolio/PortfolioReveal.css";

export default function PortfolioReveal() {
  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(".intro > div", {
      duration: 1.8,
      opacity: 0,
      y: -100,
      ease: "power4.out",
      delay: 1,
      stagger: {
        amount: 0.3,
      },
    });

    tl.from(
      ".hr",
      {
        duration: 1.8,
        width: 0,
        ease: "power4.out",
        stagger: {
          amount: 0.3,
        },
      },
      "-=1.5",
    );

    tl.from(
      ".reveal div",
      {
        duration: 1.8,
        y: 200,
        ease: "power4.out",
        stagger: {
          amount: 0.8,
        },
      },
      "-=2",
    );

    tl.from(
      ".nav-item",
      {
        duration: 1.8,
        opacity: 0,
        y: 100,
        ease: "power4.out",
        stagger: {
          amount: 0.3,
        },
      },
      "-=2",
    );
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="reveal">
          <div className="h1 primary">
            C<span>o</span>nst<span>a</span>nce
          </div>
        </div>

        <div className="reveal">
          <div className="h1 primary">
            So<span>u</span>ville &nbsp;&nbsp;&nbsp;&nbsp;
          </div>
        </div>
      </div>

      <div className="hr"></div>

      <div className="row intro">
        <div className="p">front-end developer</div>
        <div className="p">available for freelance</div>
        <div className="p">email</div>
        <div className="p">montreal, canada</div>
      </div>

      <div className="white-space"></div>

      <div className="row">
        <div className="nav-item about">
          <div>About</div>
          <div className="id">01</div>
        </div>

        <div className="reveal">
          <div className="h1 secondary">French</div>
        </div>

        <div className="nav-item projects">
          <div>Projects</div>
          <div className="id">02</div>
        </div>
      </div>

      <div className="hr"></div>

      <div className="row">
        <div className="reveal">
          <div className="h1 secondary">Frontend</div>
        </div>

        <div className="reveal">
          <div className="h1 secondary">Developer &nbsp;&nbsp;</div>
        </div>
      </div>

      <div className="hr"></div>

      <div className="row">
        <div className="reveal">
          <div className="h1 secondary">Based</div>
        </div>

        <div className="nav-item contact">
          <div>Contact</div>
          <div className="id">03</div>
        </div>

        <div className="reveal">
          <div className="h1 secondary">in Montreal</div>
        </div>
      </div>

      <div className="hr"></div>
    </div>
  );
}
