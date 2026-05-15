import Image from "next/image";

type TeamMemberPhotoProps = {
  src: string;
  alt: string;
  priority?: boolean;
  aspect?: "portrait" | "wide";
};

export function TeamMemberPhoto({
  src,
  alt,
  priority = false,
  aspect = "portrait",
}: TeamMemberPhotoProps) {
  const aspectClass = aspect === "wide" ? "aspect-[5/4]" : "aspect-[4/5]";

  return (
    <div className={`relative ${aspectClass} overflow-hidden bg-[#05070c]`}>
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_35%,_rgba(251,146,60,0.22),_transparent_70%)]" />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-2/5 bg-gradient-to-t from-[#05070c] via-[#05070c]/70 to-transparent" />
    </div>
  );
}
