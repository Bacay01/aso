import Image from "next/image";

// A photo that fills its parent. Takes an entry from lib/photos ({ src, alt, pos }).
// Shows a quiet placeholder when there's no photo.
export default function Photo({ photo, alt, className = "", priority = false, sizes = "(max-width: 1024px) 100vw, 390px", tone = "dark" }) {
  if (!photo?.src) {
    return (
      <div
        aria-hidden
        className={`absolute inset-0 ${tone === "dark" ? "bg-[radial-gradient(120%_80%_at_30%_20%,#3a3a3a,#111)]" : "bg-[radial-gradient(120%_80%_at_30%_20%,#f3f3f3,#d9d9d9)]"} ${className}`}
      />
    );
  }
  return (
    <Image
      src={photo.src}
      alt={alt ?? photo.alt ?? ""}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.pos }}
    />
  );
}
