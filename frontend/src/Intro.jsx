// src/Intro.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; 

export default function Intro() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/auth"); // go to auth page after intro
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  // Animation variants for zoom in and out effect
  const titleVariants = {
    initial: { scale: 0.5, opacity: 0 },
    animate: { 
      scale: [0.5, 1.2, 1], 
      opacity: 1,
      transition: { 
        duration: 1.5,
        times: [0, 0.7, 1],
        ease: "easeInOut" 
      }
    },
    exit: { 
      scale: 1.5, 
      opacity: 0,
      transition: { duration: 0.5 } 
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <motion.h1 
        className="text-6xl font-bold tracking-wider"
        variants={titleVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        MINI - INVENTORY
      </motion.h1>
    </div>
  );
}
