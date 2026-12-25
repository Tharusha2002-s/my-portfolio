"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";
import { pointerRatio } from "@/utils/pointer";

const photo = {
  src: "/profile.jpg",
  width: 1000,
  height: 1000,
  sizes: "320px",
  className: "absolute inset-0 size-full object-cover",
};

/** Tinted portrait. The pointer uncovers its natural colours; a click or tap toggles them fully. */
export default function Portrait() {
  const [natural, setNatural] = useState(false);

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const { x, y } = pointerRatio(event);
    event.currentTarget.style.setProperty("--x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--y", `${y * 100}%`);
  };

  return (
    <button
      type="button"
      aria-pressed={natural}
      aria-label="Show my photo in natural colour"
      onPointerMove={onPointerMove}
      onClick={() => setNatural((current) => !current)}
      className="portrait relative isolate block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem]"
    >
      <Image {...photo} alt="Portrait of Tharusha Sangeeth" preload className={`portrait-tint ${photo.className}`} />
      <span className="portrait-wash absolute inset-0" />
      <Image {...photo} alt="" className={`portrait-natural ${photo.className}`} />
    </button>
  );
}
