"use client";
import { memo, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Double_arrow from "../images/Double_arrow.png";
import basecamplogo2 from "../../../../public/assets/images/Basecamp_White.png";

// Lazy load Lottie component
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface BasecampCardProps {
  whatsNewAnimation: any;
  logoSrc?: string; // when set, shows this image instead of the Basecamp logo
  background?: string;
  subtitle?: string;
  href?: string;
}

const BasecampCard = memo(({
  whatsNewAnimation,
  logoSrc,
  background = "#fdae07",
  subtitle = "Unlock the frameworks to scale up your business.",
  href = "/basecamp",
}: BasecampCardProps) => {
  const [blink, setBlink] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => setBlink((prev) => !prev), 1000);
    return () => clearInterval(interval);
  }, []);

  // lottie-web mutates its animation data, so each card needs its own copy
  // (two cards sharing one object froze the page).
  const animationData = useMemo(
    () => (whatsNewAnimation ? JSON.parse(JSON.stringify(whatsNewAnimation)) : null),
    [whatsNewAnimation]
  );

  if (!mounted) return null;

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;


  return (
    <div
      className="position-relative w-100 d-flex flex-column flex-md-row justify-content-between align-items-center p-4 text-white"
      style={{
        background: background,
        // borderRadius: "24px",
        overflow: "hidden",
      }}
    >
      {/* What's New Lottie Animation */}
      <div
        className={`position-absolute ${blink ? " opacity-100" : " opacity-75"}`}
        style={{
          top: isMobile ? "-25px" : "-5px",
          left: isMobile ? "-25px" :"-10px",
          transform: "rotate(-45deg)",
          width: "120px",
          height: "120px",
          transition: "opacity 0.3s ease-in-out",
          cursor: "pointer",
        }}
      >
        <a target="_blank" rel="noopener noreferrer">
          <Lottie
            animationData={animationData}
            loop={true}
            autoplay={true}
            
            style={{ width: "100%", height: "100%" }}
          />
        </a>
      </div>

      {/* Left Text Section */}
      <div
        className="text-center text-md-start mb-3 mb-md-0"
        style={{
    marginLeft: isMobile ? "0px" : "60px",
    marginTop: isMobile ? "20px" : "0px",
  }}
      >
        {logoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoSrc}
            alt="Valuation Multiplier"
            className="banner-logo"
          />
        ) : (
          <div className="home2-hero-icon-img">
            <Image className="logo-image" src={basecamplogo2} alt="img2" />
          </div>
        )}
        {/* <h2 className="home2-inner-first-div mb-2">Basecamp</h2> */}
        {subtitle && (
          <p className="white-subtitle-text mb-0">{subtitle}</p>
        )}
      </div>

      {/* Right Button */}
      <a
        href={href}
        className="text-decoration-none"
        style={{ textDecoration: "none" }}
      >
        <div
          className="attend-button d-flex align-items-center justify-content-center gap-2 px-4 px-md-5 px-lg-4 py-1 py-md-1 py-lg-2 rounded-3 bg-white mt-md-0 me-md-1 me-lg-3"
        >
          <span className="home2-responsive-btn-text m-0">Attend the Workshop</span>
          <Image
            className="img-fluid"
            src={Double_arrow}
            alt="right"
            width={40}
            height={40}
            loading="lazy"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(34%) sepia(78%) saturate(3666%) hue-rotate(199deg) brightness(101%) contrast(110%)",
            }}
          />
        </div>
      </a>
    </div>
  );
});

BasecampCard.displayName = "BasecampCard";

export default BasecampCard;

