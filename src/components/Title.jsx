import { useRef } from 'react';
import { useInView } from 'framer-motion';

/** Section title: each line opens in width, the way the island does. */
export default function Title({ lines, as: Tag = 'h2', className = 'text-title' }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  return (
    <Tag ref={ref} data-in={visible} className={`font-bold ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="stretch-line" style={{ '--i': i }}>{line}{' '}</span>
      ))}
    </Tag>
  );
}
