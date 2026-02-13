import { useState, useEffect, useRef } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

const TypewriterText = ({ text, speed = 40, onComplete }: TypewriterTextProps) => {
  const [displayedLength, setDisplayedLength] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (displayedLength < text.length) {
      const timer = setTimeout(() => {
        setDisplayedLength((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      onCompleteRef.current?.();
    }
  }, [displayedLength, text.length, speed]);

  return (
    <div className="font-medium text-foreground leading-relaxed whitespace-pre-line text-base md:text-lg">
      {text.slice(0, displayedLength)}
      {displayedLength < text.length && (
        <span className="animate-blink text-primary font-light">|</span>
      )}
    </div>
  );
};

export default TypewriterText;
