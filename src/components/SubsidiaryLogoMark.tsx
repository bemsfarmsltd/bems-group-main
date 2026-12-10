import Image from "next/image";

interface SubsidiaryLogoMarkProps {
  logo?: string;
  logoOrientation?: "square" | "wide";
  badgeText: string;
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  xs: {
    square: "w-10 h-10 p-1 rounded-lg",
    wide: "w-16 h-10 px-1.5 py-1 rounded-lg",
    mono: "w-10 h-10 rounded-lg text-[11px]",
  },
  sm: {
    square: "w-14 h-14 p-1.5 rounded-xl",
    wide: "w-28 h-14 px-2.5 py-1.5 rounded-xl",
    mono: "w-14 h-14 rounded-xl text-xs",
  },
  md: {
    square: "w-18 h-18 p-2 rounded-xl",
    wide: "w-36 h-18 px-3 py-2 rounded-xl",
    mono: "w-18 h-18 rounded-xl text-sm",
  },
  lg: {
    square: "w-24 h-24 p-2 rounded-2xl",
    wide: "w-48 h-22 px-4 py-2.5 rounded-2xl",
    mono: "w-22 h-22 rounded-2xl text-lg",
  },
};

export default function SubsidiaryLogoMark({
  logo,
  logoOrientation = "square",
  badgeText,
  name,
  size = "md",
  className = "",
}: SubsidiaryLogoMarkProps) {
  const s = SIZE_MAP[size];

  if (logo) {
    const box = logoOrientation === "wide" ? s.wide : s.square;
    return (
      <div
        className={`relative flex-shrink-0 flex items-center justify-center bg-white border border-black/8 shadow-xs overflow-hidden ${box} ${className}`}
      >
        <div className="relative w-full h-full">
          <Image
            src={logo}
            alt={`${name} logo`}
            fill
            unoptimized
            className="object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex-shrink-0 flex items-center justify-center bg-[#17171A] text-[#F8F7F4] border border-white/10 border-t-2 border-t-[#FB5802] font-bold tracking-[0.14em] shadow-xs ${s.mono} ${className}`}
    >
      {badgeText}
    </div>
  );
}
