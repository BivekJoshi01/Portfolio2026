import React, { Suspense, useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { AnimatePresence } from "framer-motion";
import LandEarth from "./LandEarth";
import GlobeLoader from "./GlobeLoader";

// Isolated so texture-progress updates don't re-render the Canvas.
const TextureProgress = () => {
  const { progress } = useProgress();
  return <GlobeLoader progress={progress} />;
};

const EarthScene = ({ zooming, onZoom, onArrive }) => {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <div className="absolute inset-0">
      <Canvas dpr={[1, 2]}>
        {/* Local boundary: textures loading must not suspend the whole page */}
        <Suspense fallback={null}>
          <LandEarth zooming={zooming} onZoom={onZoom} onArrive={onArrive} onReady={handleReady} />
        </Suspense>
      </Canvas>

      <AnimatePresence>
        {!ready && <TextureProgress key="globe-loader" />}
      </AnimatePresence>
    </div>
  );
};

export default EarthScene;
