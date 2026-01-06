
import { useEffect, useRef, useState, useCallback } from 'react';
import { HandData } from '../types';

export const useHandTracking = () => {
  const [handData, setHandData] = useState<HandData | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = document.createElement('video');
    video.style.display = 'none';
    video.autoplay = true;
    video.playsInline = true;
    document.body.appendChild(video);
    videoRef.current = video;

    let hands: any;
    let camera: any;

    const loadMediaPipe = async () => {
      // @ts-ignore
      const { Hands } = await import('@mediapipe/hands');
      // @ts-ignore
      const { Camera } = await import('@mediapipe/camera_utils');

      hands = new Hands({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
      });

      hands.onResults((results: any) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0];
          const indexTip = landmarks[8];
          const thumbTip = landmarks[4];
          
          const rawX = (1 - indexTip.x) * window.innerWidth;
          const rawY = indexTip.y * window.innerHeight;

          const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
          const isPinching = dist < 0.05;

          setHandData({
            x: rawX,
            y: rawY,
            isPinching,
            isPointing: !isPinching
          });
        } else {
          setHandData(null);
        }
      });

      camera = new Camera(video, {
        onFrame: async () => {
          await hands.send({ image: video });
        },
        width: 1280,
        height: 720
      });

      camera.start().then(() => setIsReady(true));
    };

    loadMediaPipe();

    return () => {
      if (camera) camera.stop();
      if (hands) hands.close();
      if (video) video.remove();
    };
  }, []);

  return { handData, isReady };
};
