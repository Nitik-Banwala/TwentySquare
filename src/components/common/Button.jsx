"use client";
import { motion } from "motion/react";
const Button = ({ text, className, icon, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.7 }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      transition={{ duration: 0.7 }}
      className={`${className} ${icon && "flex justify-center items-center gap-2.5"} cursor-pointer`}
    >
      {icon} {text}
    </motion.button>
  );
};

export default Button;
