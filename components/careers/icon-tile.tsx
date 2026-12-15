"use client";

import { motion, useReducedMotion } from "framer-motion";

const circle = (cx: number, cy: number, r: number) => `M${cx + r} ${cy}a${r} ${r} 0 1 1-${r * 2} 0 ${r} ${r} 0 0 1 ${r * 2} 0Z`;

// Line art in the style of the success illustration: rounded strokes on lime, drawn in when seen.
const icons = {
  bolt: ["M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5l1-8Z"],
  flag: ["M5.5 21V3.5", "M5.5 4.5h11l-2.5 4 2.5 4h-11"],
  compass: [circle(12, 12, 9), "m15.5 8.5-2 5-5 2 2-5 5-2Z"],
  cloche: ["M3 18.5h18", "M5 18.5a7 7 0 0 1 14 0", "M12 11.5v-2", "M10.5 9.5h3"],
  speech: ["M4 5h16v11H9.5L4 20V5Z", "M8 9.5h8", "M8 12.5h5"],
  climb: ["M3.5 20.5h17", "M6.5 16.5v-3", "M12 16.5v-7", "M17.5 16.5v-11"],
  globe: [circle(12, 12, 9), "M3 12h18", "M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z"],
  clock: [circle(12, 12, 9), "M12 7v5l3.5 2"],
  key: [circle(8, 15.5, 4.5), "m11.2 12.3 8.3-8.3", "m16.5 7 2.5 2.5", "m14 9.5 2 2"],
  bulb: ["M9 18h6", "M10 21h4", "M12 3a6 6 0 0 0-4 10.5c.8.8 1.2 1.6 1.2 2.5h5.6c0-.9.4-1.7 1.2-2.5A6 6 0 0 0 12 3Z"],
  heart: ["M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"],
  plane: ["M21 4.5 3.5 11l6 2.5 2.5 6.5L21 4.5Z", "m9.5 13.5 4-4"],
  screen: ["M3.5 5h17v11h-17Z", "M9 20h6", "M12 16v4", "m10.5 8.5 3.5 2-3.5 2v-4Z"],
  confetti: ["M4 20.5 8.5 8l7.5 7.5L4 20.5Z", "M14 4.5c.5 1.5 0 2.5-1 3.5", "M19.5 10c-1.5-.5-2.5 0-3.5 1", "M18 4.5v.01", "M20.5 7v.01", "M11 3.5v.01"],
  utensils: ["M7 3v18", "M4.5 3v5a2.5 2.5 0 0 0 5 0V3", "M17 21V3c-2 1.5-3 4-3 7h3"],
  code: ["m8.5 7.5-5 4.5 5 4.5", "m15.5 7.5 5 4.5-5 4.5", "m13.5 4.5-3 15"],
  book: ["M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5Z", "M12 6.5v13"],
  people: [circle(9, 8, 3.25), "M3 19.5a6 6 0 0 1 12 0", circle(17, 9, 2.5), "M15.6 14.3A4.8 4.8 0 0 1 21 19.5"],
} as const;

export type IconName = keyof typeof icons;

// Mainland outlines from Natural Earth (public domain), simplified and fitted to a 30-unit box.
const countries = {
  ghana: "M19.4 0.2L19.8 0.7L19.7 1.3L19.3 2.1L19.9 2.8L20.5 3.3L21.3 4.0L21.4 5.8L21.3 6.4L21.2 7.0L20.9 7.6L21.5 7.9L22.2 8.3L22.1 9.1L21.9 10.3L22.0 10.8L21.5 11.3L22.0 12.1L22.6 12.6L23.0 13.2L22.6 13.8L22.6 16.1L22.1 17.0L22.3 17.6L22.7 18.5L22.5 19.1L22.3 19.6L22.2 20.2L22.5 20.7L22.9 21.4L23.2 22.1L24.0 22.7L24.6 23.3L25.3 23.5L24.9 24.0L24.4 24.6L23.3 25.3L21.0 25.3L19.2 26.2L18.2 26.5L17.5 27.0L16.7 27.4L16.1 27.8L14.8 28.0L12.8 28.7L12.2 29.0L11.5 29.4L10.5 30.0L9.3 29.5L8.7 29.2L7.1 28.8L6.0 28.7L5.5 28.5L6.1 28.3L6.7 28.2L6.8 27.3L6.8 26.1L6.0 25.9L5.7 25.2L5.6 24.6L5.4 23.8L4.9 22.6L4.7 21.7L4.8 21.0L5.1 19.8L5.7 19.0L5.9 18.3L6.1 17.4L6.3 16.3L6.6 15.7L6.8 15.2L7.4 14.7L7.7 14.1L8.1 13.9L7.9 12.5L7.7 11.2L7.5 10.4L7.0 9.9L7.3 9.1L7.2 8.5L7.3 7.9L6.9 7.1L7.0 6.4L6.9 5.1L6.9 4.4L6.7 3.8L6.4 3.1L6.3 2.1L6.6 0.9L8.1 0.8L9.4 0.8L11.0 0.8L12.4 0.8L14.1 0.8L14.9 0.7L15.6 0.9L16.2 0.8L16.8 1.1L17.2 0.9L17.8 0.3L18.3 0.2L19.4 0.2Z",
  nigeria: "M27.4 3.2L27.8 3.8L28.3 4.4L28.6 4.8L28.8 6.0L28.9 6.6L29.5 6.7L30.0 7.2L29.9 8.0L29.9 8.6L29.4 9.1L28.9 9.4L28.4 9.6L27.7 10.4L27.3 11.1L27.1 11.7L27.0 12.2L26.5 12.8L26.5 13.6L26.0 14.0L25.6 14.4L25.5 15.1L25.2 15.8L24.4 16.2L24.0 17.0L23.8 17.9L23.5 18.4L23.0 19.3L23.0 19.9L22.5 20.4L22.3 21.0L21.9 21.5L21.3 21.7L21.0 21.0L20.5 20.6L19.9 20.1L19.4 20.6L18.8 20.5L18.1 20.8L17.5 21.5L17.0 21.9L16.5 22.3L16.0 22.8L15.7 23.4L15.5 24.2L15.4 24.9L15.0 25.5L14.6 26.1L14.0 25.5L14.2 26.2L13.4 26.5L12.8 26.6L12.3 26.5L11.5 26.5L11.0 26.1L10.9 26.9L10.4 26.3L10.5 26.9L9.9 27.0L9.1 27.1L8.5 27.2L7.8 26.7L7.3 26.3L6.9 25.5L6.8 24.9L7.1 24.4L6.4 24.1L7.0 23.8L6.2 23.8L5.9 23.3L5.5 22.7L4.9 22.3L4.4 21.9L3.6 21.8L2.0 21.8L2.7 21.3L2.1 21.5L0.2 21.9L0.1 21.3L0.1 20.6L0.2 20.1L0.2 19.3L0.1 18.7L0.0 18.1L0.1 17.0L0.1 16.2L0.2 15.1L0.9 15.0L1.2 14.4L1.3 13.8L1.6 13.2L2.2 12.9L2.4 12.2L2.4 11.6L2.9 11.1L2.7 10.5L2.6 9.9L2.0 9.1L2.2 8.5L2.3 7.9L2.4 7.1L2.4 6.2L3.2 5.6L3.5 4.9L3.7 3.9L4.4 3.4L5.0 3.2L5.6 3.1L6.4 3.1L7.0 2.8L7.9 3.1L8.8 3.3L9.6 3.8L10.3 4.8L10.8 5.0L11.5 4.7L12.8 4.2L13.6 4.3L14.5 4.9L15.2 5.3L16.4 5.5L17.4 5.5L18.2 4.7L18.8 4.3L19.6 4.2L20.8 4.1L21.9 4.1L22.6 4.3L23.4 4.5L24.2 4.8L24.7 4.5L25.3 4.1L26.0 3.7L26.7 3.3L27.4 3.2Z",
  "united-states": "M26.0 9.9L26.6 9.9L27.2 9.9L27.7 9.7L28.2 9.4L28.4 8.9L28.8 8.3L29.4 8.3L29.6 8.9L29.7 9.5L29.9 10.0L29.5 10.3L28.9 10.4L28.4 10.7L28.1 11.1L27.9 11.7L28.3 12.0L27.7 12.0L27.3 12.3L26.6 12.5L26.4 13.1L26.1 13.6L25.6 13.5L25.8 14.0L25.5 14.7L25.2 14.3L25.2 13.6L25.1 14.2L25.1 14.8L25.3 15.3L25.5 15.9L25.3 15.4L24.9 15.8L25.4 16.1L24.9 16.2L24.7 16.7L24.3 17.2L23.7 17.5L23.3 17.9L22.9 18.3L22.6 18.8L22.5 19.4L22.6 19.9L22.9 20.7L23.1 21.6L23.2 22.3L23.0 22.9L22.5 22.6L22.2 22.1L21.9 21.5L21.8 20.9L21.5 20.1L21.1 19.7L20.6 20.0L20.0 19.6L19.5 19.5L18.9 19.5L18.3 19.6L18.4 20.2L17.9 20.3L17.3 20.1L16.7 20.0L16.1 19.9L15.6 20.2L15.1 20.6L14.6 20.9L14.2 21.5L14.2 22.1L13.6 22.3L13.2 21.8L13.0 21.3L12.7 20.8L12.4 20.2L11.8 19.9L11.3 20.2L10.8 20.2L10.4 19.8L10.1 19.2L9.7 18.9L9.1 18.6L8.6 18.6L8.0 18.9L7.5 18.9L6.9 18.8L6.1 18.5L5.4 18.2L4.8 18.0L4.2 18.1L3.8 17.6L3.3 17.3L2.8 17.0L2.2 16.8L2.0 16.3L1.6 15.7L1.3 15.2L1.2 14.6L0.8 14.2L0.5 13.6L0.2 13.0L0.3 12.4L0.2 11.8L0.1 11.2L0.3 10.5L0.4 9.6L0.6 9.1L0.4 8.6L0.1 8.1L0.7 7.8L1.1 8.3L1.2 7.7L1.7 7.3L2.4 7.3L3.0 7.3L3.7 7.3L4.4 7.3L5.0 7.3L5.7 7.3L6.4 7.3L7.0 7.3L7.7 7.3L8.4 7.3L9.0 7.3L9.7 7.3L10.4 7.3L11.0 7.3L11.7 7.3L12.4 7.3L13.0 7.3L13.7 7.3L14.3 7.3L15.0 7.3L15.6 7.3L16.1 7.6L16.7 7.6L17.3 7.9L17.9 7.8L18.5 7.9L19.1 7.8L19.6 8.1L20.2 8.4L20.7 8.6L21.1 9.0L21.6 9.5L22.0 9.9L22.1 10.5L22.0 11.2L21.7 11.7L22.2 11.9L22.9 11.7L23.5 11.4L23.7 10.9L24.3 10.8L24.9 10.8L25.2 10.4L25.7 10.0Z",
} as const;

export type CountryName = keyof typeof countries;

export function MapTile({ country }: { country: CountryName }) {
  const reduceMotion = useReducedMotion();

  return (
    <span aria-hidden="true" className="relative inline-flex size-14 shrink-0 overflow-hidden rounded-2xl bg-primary text-primary-foreground sm:size-16">
      <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="size-full">
        <circle cx="46" cy="50" r="26" fill="currentColor" fillOpacity=".09" stroke="none" />
        <g transform="translate(13 13)">
          <motion.path
            d={countries[country]}
            strokeWidth="1.6"
            initial={reduceMotion ? false : { pathLength: 0, fillOpacity: 0 }}
            whileInView={{ pathLength: 1, fillOpacity: .12 }}
            viewport={{ once: true }}
            transition={{ pathLength: { delay: .2, duration: .9, ease: [.2, 0, 0, 1] }, fillOpacity: { delay: .9, duration: .4 } }}
            fill="currentColor"
            fillOpacity={.12}
          />
        </g>
      </svg>
    </span>
  );
}

export function IconTile({ name, size = "md" }: { name: IconName; size?: "md" | "lg" }) {
  const reduceMotion = useReducedMotion();

  return (
    <span aria-hidden="true" className={`relative inline-flex size-14 shrink-0 overflow-hidden rounded-2xl bg-primary text-primary-foreground ${size === "lg" ? "sm:size-16" : ""}`}>
      <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="size-full">
        <circle cx="46" cy="50" r="26" fill="currentColor" fillOpacity=".09" stroke="none" />
        <g transform="translate(12 12) scale(1.3333)" strokeWidth="1.65">
          {icons[name].map((d, index) => (
            <motion.path
              key={d}
              d={d}
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: .25 + index * .12, duration: .55, ease: [.2, 0, 0, 1] }}
            />
          ))}
        </g>
      </svg>
    </span>
  );
}
