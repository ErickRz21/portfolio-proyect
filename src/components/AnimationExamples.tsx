"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

const AnimationExamples = () => {
  const fadeRef = useRef(null);
  const slideRef = useRef(null);
  const staggerRef = useRef(null);
  const bounceRef = useRef(null);
  const scaleRef = useRef(null);
  const rotateRef = useRef(null);

  // Example 1: Fade In on Mount
  useEffect(() => {
    anime({
      targets: fadeRef.current,
      opacity: [0, 1],
      duration: 1500,
      easing: "easeInOutQuad",
    });
  }, []);

  // Example 2: Slide Up Animation
  const handleSlideUp = () => {
    anime({
      targets: slideRef.current,
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      easing: "easeOutExpo",
    });
  };

  // Example 3: Stagger Animation (multiple elements)
  const handleStagger = () => {
    anime({
      targets: ".stagger-item",
      translateX: [-100, 0],
      opacity: [0, 1],
      delay: anime.stagger(100), // 100ms delay between each
      duration: 600,
      easing: "easeOutCubic",
    });
  };

  // Example 4: Bounce Effect
  const handleBounce = () => {
    anime({
      targets: bounceRef.current,
      translateY: [
        { value: -40, duration: 300 },
        { value: 0, duration: 300 },
        { value: -20, duration: 200 },
        { value: 0, duration: 200 },
      ],
      easing: "easeOutQuad",
    });
  };

  // Example 5: Scale Animation
  const handleScale = () => {
    anime({
      targets: scaleRef.current,
      scale: [0.8, 1.1, 1],
      duration: 600,
      easing: "easeOutElastic(1, .8)",
    });
  };

  // Example 6: Rotation with Color Change
  const handleRotate = () => {
    anime({
      targets: rotateRef.current,
      rotate: "1turn",
      backgroundColor: ["#9992DD", "#1F1862", "#9992DD"],
      duration: 1000,
      easing: "easeInOutSine",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-center text-4xl font-bold">
        anime.js Examples
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Example 1: Fade In */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">1. Fade In</h3>
          <div
            ref={fadeRef}
            className="flex h-32 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
          >
            Fades in on mount
          </div>
        </div>

        {/* Example 2: Slide Up */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">2. Slide Up</h3>
          <div
            ref={slideRef}
            className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 text-white"
          >
            Click button below
          </div>
          <button onClick={handleSlideUp} className="btn-info w-full">
            Animate
          </button>
        </div>

        {/* Example 3: Stagger */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">3. Stagger Effect</h3>
          <div className="mb-4 space-y-2">
            <div className="stagger-item rounded bg-purple-500 p-3 text-white">
              Item 1
            </div>
            <div className="stagger-item rounded bg-purple-500 p-3 text-white">
              Item 2
            </div>
            <div className="stagger-item rounded bg-purple-500 p-3 text-white">
              Item 3
            </div>
          </div>
          <button onClick={handleStagger} className="btn-info w-full">
            Animate
          </button>
        </div>

        {/* Example 4: Bounce */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">4. Bounce</h3>
          <div
            ref={bounceRef}
            className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white"
          >
            🎾 Bounce!
          </div>
          <button onClick={handleBounce} className="btn-info w-full">
            Animate
          </button>
        </div>

        {/* Example 5: Scale */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">5. Scale (Elastic)</h3>
          <div
            ref={scaleRef}
            className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-red-600 text-white"
          >
            ⭐ Pop!
          </div>
          <button onClick={handleScale} className="btn-info w-full">
            Animate
          </button>
        </div>

        {/* Example 6: Rotate */}
        <div className="text-box">
          <h3 className="mb-4 text-xl font-semibold">6. Rotate + Color</h3>
          <div
            ref={rotateRef}
            className="mb-4 flex h-32 items-center justify-center rounded-lg bg-[#9992DD] text-white"
          >
            🔄 Spin!
          </div>
          <button onClick={handleRotate} className="btn-info w-full">
            Animate
          </button>
        </div>
      </div>

      {/* Code Example Section */}
      <div className="text-box mt-12">
        <h2 className="mb-4 text-2xl font-semibold">How to Use</h2>
        <p className="mb-4">
          Here's a simple example of how to use anime.js in your components:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100">
          {`import anime from 'animejs';

// Basic animation
anime({
  targets: '.my-element',
  translateY: [50, 0],
  opacity: [0, 1],
  duration: 800,
  easing: 'easeOutExpo'
});

// Stagger animation
anime({
  targets: '.item',
  translateX: [-100, 0],
  delay: anime.stagger(100),
  duration: 600
});`}
        </pre>
      </div>
    </div>
  );
};

export default AnimationExamples;
