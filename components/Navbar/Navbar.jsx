"use client";

import { List, X } from "@phosphor-icons/react";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navRef = useRef(null);
  const navTopRef = useRef(null);
  const navItemsRef = useRef(null);
  const navHomeRef = useRef(null);

  useEffect(() => {
    gsap.set(navRef.current, {
      height: "60px",
    });

    gsap.set(navTopRef.current, {
      opacity: 0,
      scale: 0.9,
      display: "none",
    });
  }, []);

  const toggleMenu = () => {
    if (!isOpen) {
      gsap.to(navRef.current, {
        height: "370px",
        duration: 0.75,
        ease: "power4.inOut",
      });

      gsap.to(navTopRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        delay: 0.5,
        onStart: () => {
          gsap.set(navTopRef.current, {
            display: "block",
          });
        },
      });
    } else {
      gsap.to(navRef.current, {
        height: "60px",
        duration: 0.75,
        ease: "power4.inOut",
      });

      gsap.to(navTopRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.2,
        onComplete: () => {
          gsap.set(navTopRef.current, {
            display: "none",
          });
        },
      });
    }

    setIsOpen(!isOpen);
  };

  return (
    <div className="nav" ref={navRef}>
      <div className="nav-top" ref={navTopRef}>
        {/* menu content */}
      </div>

      <div className="nav-bottom">
        <div className="nav-home" onClick={toggleMenu}>
          <div className="nav-item">
            {isOpen ? <X size={20} /> : <List size={20} />}
            <p>More</p>
          </div>
        </div>

        <div className="nav-items" ref={navItemsRef}>
          <div className="nav-item">Home</div>

          <div className="nav-item">Services</div>

          <div className="nav-item">Projects</div>

          <div className="nav-item">Contact</div>
        </div>
      </div>
    </div>
  );
}


// 355