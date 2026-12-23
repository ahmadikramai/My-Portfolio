import { useEffect, useState } from "react";

export default function useTyping(words, typeSpeed = 100, deleteSpeed = 60, pause = 2000) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return undefined;
    const current = words[wordIndex % words.length];

    if (!deleting) {
      if (charIndex < current.length) {
        const t = setTimeout(() => {
          setText(current.substring(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, typeSpeed);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (charIndex > 0) {
      const t = setTimeout(() => {
        setText(current.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, deleteSpeed);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }, 500);
    return () => clearTimeout(t);
  }, [words, wordIndex, charIndex, deleting, typeSpeed, deleteSpeed, pause]);

  return text;
}
