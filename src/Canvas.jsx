import React, { useRef } from 'react'
import { useEffect } from 'react'
import image from './image'
import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'



const Canvas = ({detail}) => {
    const [index, setIndex] = useState({value:detail.startIndex})
    const canvasRef = useRef(null)
    useGSAP(() => {
        gsap.to(index, {
            value: detail.startIndex + detail.numImages - 1,
            duration: detail.duration,
            repeat: -1,
            ease: 'linear',
            onUpdate: () => {
                setIndex({value: Math.round(index.value)})
            }

        })
        gsap.from(canvasRef.current,{
          opacity:0,
          duration:1,
          ease:'power2.inOut'
        })
    })
    useEffect(() => {
    const img = new window.Image();
    img.src = image[index.value];
    img.onload = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        // Ensure canvas size matches image
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
      }
    };

    },[index])
  return (
    <canvas
    data-scroll
    data-scroll-speed={Math.random().toFixed(1)}
      ref={canvasRef}
      id="canvas"
      className='absolute'
      width={detail.size * 0.6 }
      height={detail.size * 0.6}
      style={{
        position: 'absolute',
        top: `${detail.top}%`,
        left: `${detail.left}%`,
        zIndex: detail.zIndex,
        width: `${detail.size * 0.6}px`,
        height: `${detail.size * 0.6}px`
      }}
    ></canvas>
  )
}

export default Canvas