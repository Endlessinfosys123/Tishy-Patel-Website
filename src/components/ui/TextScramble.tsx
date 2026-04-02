"use client";

import React, { useState, useEffect, useCallback } from "react";

interface TextScrambleProps {
  text: string;
  duration?: number;
  autostart?: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

export const TextScramble: React.FC<TextScrambleProps> = ({ 
  text, 
  duration = 1.5, 
  autostart = true 
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const scramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) =>
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }

      iteration += text.length / (duration * 30);
    }, 30);
  }, [text, duration, isScrambling]);

  useEffect(() => {
    if (autostart) {
      scramble();
    }
  }, [autostart, scramble]);

  return (
    <span 
      onMouseEnter={scramble}
      className="inline-block cursor-default"
    >
      {displayText}
    </span>
  );
};
