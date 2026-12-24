import Image from "next/image";
import { brandAssets, doctor, doctorPortrait } from "@/lib/site";

/**
 * The practice's real logo — hibiscus + "Waikiki DENTAL" wordmark.
 * Use on light surfaces only; the blue/green/red mark does not read on navy.
 */
export function BrandLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={brandAssets.logo}
      alt="Waikiki Dental"
      width={brandAssets.logoWidth}
      height={brandAssets.logoHeight}
      preload={priority}
      className={className}
    />
  );
}

/** Single-color hibiscus mark. Uses currentColor so it fits cream or navy. */
export function Hibiscus({
  className = "",
  size = 44,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle} 32 34)`}
          fill="currentColor"
          d="M32 28.5C25 24.5 20.5 15 25 8.5c2.2-3.1 5.4-2.4 7 .4 1.6-2.8 4.8-3.5 7-.4 4.5 6.5 0 16-7 20Z"
        />
      ))}
      <circle cx="32" cy="34" r="3.4" fill="currentColor" />
    </svg>
  );
}

/** Type lockup for navy surfaces — never the full-color PNG. */
export function WordmarkLockup({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 text-cream ${className}`}>
      <span className="grid size-11 place-items-center rounded-full bg-cream text-sunset-600">
        <Hibiscus size={26} />
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-xl tracking-tight text-cream">
          Waikiki Dental
        </span>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ocean-300">
          Roseville, CA
        </span>
      </span>
    </span>
  );
}

/**
 * Dr. Narodovich's restored 1024×1536 headshot. The original 275×412 source
 * remains in /public/media as a non-destructive archival fallback.
 */
export function DoctorPortrait({
  priority = false,
  className = "object-cover object-top",
  sizes = "275px",
}: {
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  if (!doctorPortrait) return null;
  return (
    <Image
      src={doctorPortrait}
      alt={`${doctor.name}, dentist at Waikiki Dental in Roseville`}
      fill
      sizes={sizes}
      className={className}
      preload={priority}
    />
  );
}
