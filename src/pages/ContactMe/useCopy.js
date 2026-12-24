import { useEffect, useRef, useState } from "react";

// [copied, copy]: copies text and reports success for a moment
const useCopy = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // Clipboard blocked: the text is still on the page to select
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return [copied, copy];
};

export default useCopy;
