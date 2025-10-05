"use client";

import { useEffect, useState } from "react";

const useWindowSize = () => {
  const [size, setSize] = useState<{
    width: number | null;
    height: number | null;
  }>({
    width: null,
    height: null,
  });

  const updateSize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    setSize({ width, height });
  };

  useEffect(() => {
    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  return size;
};

export default useWindowSize;
