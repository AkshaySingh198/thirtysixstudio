
import React, { useEffect, useRef, useState } from "react";
import Canvas from "../Canvas";
import Data from "../Data";
import LocomotiveScroll from "locomotive-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Circ, Expo } from "gsap/all";
import useSound from 'use-sound';
import soundUrl from '../assets/bgMusic.mp3';

const page1 = () => {
 
    const growingSpan = useRef(null);
  const headingref = useRef(null);
  const wheel = useRef(null);
  const [showCanvas, setshowCanvas] = useState(false);
  const [play, { stop, pause }] = useSound(soundUrl, { loop: true });
  const [isPlay, setisPlay] = useState(false)
  


  // Toggle music play/pause state when heading is clicked
  useEffect(() => {
    if (isPlay) {
      play();
    } else {
      stop();
    }
  }, [isPlay, play, stop]);


  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();
  });

  useEffect(() => {
    const handleClick = (e) => {
      setshowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: 1.2,
            ease: "power2.inOut",
          });
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);

    // Clean up event listener on unmount
    return () => headingElement.removeEventListener("click", handleClick);
  }, []);
  // INSERT_YOUR_CODE
  useEffect(() => {
    let animationFrameId;
    let angle = 0;
    const rotateSpeed = 0.5; // degrees per frame

    function animateWheel() {
      if (wheel.current) {
        angle = (angle + rotateSpeed) % 360;
        wheel.current.style.transform = `rotate(${angle}deg)`;
      }
      animationFrameId = requestAnimationFrame(animateWheel);
    }

    animateWheel();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (wheel.current) {
        wheel.current.style.transform = "";
      }
    };
  }, []);

  return (
    <>
      <span
        ref={growingSpan}
        className="w-5 h-5 top-20 left-0 bg-red-500 rounded-full fixed block opacity-0"
      ></span>
      <div className="w-full h-screen relative font-['Helvetica_Now_Display']">
        {showCanvas &&
          Data[0].map((item, index) => <Canvas key={index} detail={item} />)}

        <div className="">
          <nav className="w-full flex items-center justify-between px-8 py-5 top-0 left-0 z-50">
            {/* Brand Name */}
            <div className="text-2xl font-bold tracking-wider">
              Thirtysixstdios
            </div>
            {/* Menu */}
            <div className="flex flex-row justify-center gap-15">
              <div className="flex flex-row gap-10">
                <a href="#" className="text-lg hover:underline">
                  What we do
                </a>
                <a href="#" className="text-lg hover:underline">
                  Who we are
                </a>
                <a href="#" className="text-lg hover:underline">
                  Talk to us
                </a>
              </div>

              {/* Outer Circle */}
              <div className="w-6 h-6 rounded-full border-2 border-gray-500"></div>
            </div>
          </nav>
        </div>

        <div className="flex flex-row items-center gap-50">
          <div className=" hero flex flex-col justify-center  w-1/4 gap-8 ml-[25%] mt-10">
            <h3 className="text-3xl">
              At Thirtysixstudio, we build digital assets and immersive
              experiences for purposeful brands.
            </h3>
            <p className="font-thin text-[12px]">
              We're a boutique production studio focused on design, animation,
              and technology, constantly rethinking what digital craft can do
              for present-day ads and campaigns
            </p>
            <p className="text-[14px] opacity-75">Scroll</p>
          </div>
          <div ref={wheel} className="">
            <svg
              className="wheel"
              viewBox="0 0 280 280"
              width="280"
              height="280"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="circlePath"
                  d="
        M 140,140
        m -67,0
        a 67,67 0 1,1 134,0
        a 67,67 0 1,1 -134,0
      "
                />
              </defs>

              <text
                font-family="Helvetica, Arial, sans-serif"
                font-weight="700"
                font-size="12"
                letter-spacing="1.3"
                fill={showCanvas ? "black" : "white"}
              >
                <textPath href="#circlePath">
                  - THIRTYSIXSTUDIO — FOR ALL THINGS DIGITAL PRODUCTION —
                </textPath>
              </text>
            </svg>
          </div>
        </div>
        <hr
          className={`divider my-8 h-[0.2px] border-0 opacity-25 ${
            showCanvas ? "bg-gray-500" : "bg-blue-600"
          }`}
        ></hr>
        <div>
        <div ref={headingref} onClick={()=>{setisPlay(!isPlay)}} className=" heading text-[180px] text-center mt-5 relative">
        {showCanvas &&
          Data[1].map((item, index) => <Canvas key={index} detail={item} />)}
          
          Thirtysixstudio
        </div>
        <hr
          className={`divider my-8 h-[0.2px] border-0 opacity-25 ${
            showCanvas ? "bg-gray-500" : "bg-blue-600"
          }`}
        ></hr>
      </div>

      <div className="mt-50 ml-[30%] mb-20 flex flex-row gap-50 relative">
      {showCanvas &&
          Data[2].map((item, index) => <Canvas key={index} detail={item} />)}
        <p> 01-WHAT WE DO</p>
        <div className="what w-1/2 flex flex-col gap-60">
          <h3 className="text-3xl leading-10">
            We aim to elevate digital production in the advertising space,
            bringing your ideas to life.
          </h3>
          <p className="text-[12px] w-70 leading-6">
            As a contemporary studio, we use cutting-edge design practices and
            the latest technologies to deliver current digital work. Our
            commitment to innovation and simplicity, paired with our agile
            approach, ensures your journey with us is smooth and enjoyable from
            start to finish.
          </p>
        </div>
      </div>
      </div>
    </>
  );
};
  


export default page1