"use client";

import React, { useRef, useState, useEffect } from "react";

const PingPongVideo = () => {
  const playerRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [isReversed, setIsReversed] = useState(false);

  const forwardSrc = "/videos/forward.mp4";
  const reversedSrc = "/videos/reversed.mp4";

  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current) {
        const player = playerRef.current.getInternalPlayer();
        if (player?.ended) {
          setIsReversed((prev) => !prev);
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full z-[-1] backdrop-brightness-75 z-20">
      <video
        autoPlay
        muted
        loop
        playsInline
        src="/videos/forward.mp4"
        className="w-full h-full object-cover "
      />
    </div>
  );
};

export default PingPongVideo;
