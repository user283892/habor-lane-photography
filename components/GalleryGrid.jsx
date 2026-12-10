"use client";

import { useState } from "react";
import Image from "next/image";

export default function GalleryGrid({ items, categories }) {
  const [active, setActive] = useState("All");
  const shown =
    active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div className="filters">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            className={c === active ? "filter active" : "filter"}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {shown.map((item) => (
          <figure key={item.src} className={`gallery-item ${item.orientation}`}>
            {/* client wants these at full quality */}
            <Image
              src={item.src}
              alt={item.alt}
              fill
              quality={90}
              sizes="(max-width:520px) 100vw, (max-width:860px) 50vw, 33vw"
            />
            <figcaption>{item.alt}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
