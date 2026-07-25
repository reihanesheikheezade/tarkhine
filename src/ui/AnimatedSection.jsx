import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function AnimatedSection({
  children,
  desktopDirection = "right",
  mobileDirection = "bottom",
  className = "",
}) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const handleChange = (e) => setIsMobile(e.matches);

    handleChange(media);

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  const directions = {
    left: { x: -100 },
    right: { x: 100 },
    top: { y: -100 },
    bottom: { y: 100 },
  };

  const initialDirection = isMobile
    ? directions[mobileDirection]
    : directions[desktopDirection];

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...initialDirection,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: false,
        amount: 0.01,
      }}
      transition={{
        duration: 1.9,
      }}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedSection;