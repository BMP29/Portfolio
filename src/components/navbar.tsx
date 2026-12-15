import React, { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const [pillStyles, setPillStyles] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const menuItems = ["home", "projetos", "contato"];
  const sectionIds = ["home", "projects", "contact"];

  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const targetIndex = hoveredIndex ?? activeIndex;
    const target = itemsRef.current[targetIndex];

    if (target) {
      setPillStyles({
        left: target.offsetLeft,
        width: target.offsetWidth,
        opacity: 1,
      });
    }
  }, [hoveredIndex, activeIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isClickScrolling.current) {
            const index = sectionIds.indexOf(entry.target.id);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      onMouseLeave={() => setHoveredIndex(null)}
      className="
        fixed
        z-50
        bottom-12
        left-0
        right-0
        mx-auto
        w-fit

        overflow-hidden
        flex
        items-center
        gap-0
        p-[3px]
        px-[7px]

        rounded-full
        border
        border-border-gray
        bg-black-bg-primary

        sm:left-1/2
        sm:right-auto
        sm:-translate-x-1/2
        sm:gap-4
      "
    >
      <div
        className="
          absolute
          top-[3px]
          bottom-[3px]
          rounded-full
          bg-offwhite
          pointer-events-none
          z-0
        "
        style={{
          left: pillStyles.left,
          width: pillStyles.width,
          opacity: pillStyles.opacity,
          transition:
            "left .35s cubic-bezier(.25,1,.5,1), width .35s cubic-bezier(.25,1,.5,1), opacity .2s",
        }}
      />

      {menuItems.map((item, index) => {
        const isSelected =
          hoveredIndex !== null
            ? hoveredIndex === index
            : activeIndex === index;

        return (
          <div
            key={item}
            ref={(el) => {
              itemsRef.current[index] = el;
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onClick={() => {
              setActiveIndex(index);
              isClickScrolling.current = true;
              setTimeout(() => {
                isClickScrolling.current = false;
              }, 800);
              document
                .getElementById(sectionIds[index])
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="
              relative
              z-10
              flex
              items-center
              justify-center

              py-1
              px-[18px]

              cursor-pointer
              select-none

              sm:min-w-[120px]
              sm:px-0
            "
          >
            <span
              className={`
                font-inter
                font-extralight
                text-base
                transition-colors
                duration-[350ms]
                sm:text-2xl
                ${
                  isSelected
                    ? "text-black-bg-primary"
                    : "text-offwhite"
                }
              `}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
}