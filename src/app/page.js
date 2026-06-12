import Image from "next/image";

import Menu from "../../components/Menu/Menu";
import ArtGallery from "../../components/ArtGallery/ArtGallery";
import HorizontalSlider from "../../components/Horizontalslider/HorizontalSlider";
import AnimatedCards from "../../components/Animatedcards/AnimatedCards";
import Horizonslider from "../../components/Horizonslider/Horizonslider";
import OpenDay from "../../components/OpenDay/OpenDay";
// import GalleryWheel from "../../components/Gallerywheel/Gallerywheel";
// import AMWLanding from "../../components/AMWlanding/AMWLanding";
// import Preloader from "../../components/Preloader/Preloader";
// import PortfolioReveal from "../../components/Portfolio/PortfolioReveal";

export default function Home() {
  return (
    <>
      <Menu />
      <ArtGallery />

      <HorizontalSlider />

      <AnimatedCards />
      <Horizonslider />

      <OpenDay />
      {/* 
      <GalleryWheel /> */}

      {/* <AMWLanding /> */}
      {/* <Preloader /> */}
      {/* <PortfolioReveal /> */}
    </>
  );
}
//182

// The ability of objects to take on different forms or behave in different ways.-polymorphism
// The concept of wrapping data and methods within a single unit.-encapsulation
// "The process of defining interfaces that expose only the essential features of a class."-abstraction
