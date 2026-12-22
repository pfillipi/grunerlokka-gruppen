import Image, { type StaticImageData } from "next/image";
import ikeda from "@/assets/presidents/daisaku-ikeda.jpg";
import makiguchi from "@/assets/presidents/tsunesaburo-makiguchi.jpg";
import toda from "@/assets/presidents/josei-toda.jpg";

export type President = "makiguchi" | "toda" | "ikeda";

/** `position` keeps the face in view when the wide photos are cropped to a portrait. */
export const presidentPhotos: Record<President, { src: StaticImageData; position: string }> = {
  makiguchi: { src: makiguchi, position: "50% 50%" },
  toda: { src: toda, position: "95% 50%" },
  ikeda: { src: ikeda, position: "33% 50%" },
};

/** Portrait of one of the founding presidents. The originals are small, so keep it below 220px wide. */
export function PresidentPhoto({
  president,
  name,
  preload = false,
  className = "",
}: {
  president: President;
  name: string;
  preload?: boolean;
  className?: string;
}) {
  const { src, position } = presidentPhotos[president];
  return (
    <Image
      src={src}
      alt={name}
      sizes="320px"
      preload={preload}
      placeholder="blur"
      className={`aspect-[4/5] rounded-2xl object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}
