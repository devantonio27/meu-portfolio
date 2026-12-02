import type { ComponentProps } from "react";

type PictureData = { sources: Record<string, string>; img: { src: string; w: number; h: number } };
type Props = Omit<ComponentProps<"img">, "src" | "srcSet" | "width" | "height"> & {
  picture: PictureData;
  alt: string;
  sizes?: string;
  priority?: boolean;
};

export function Picture({ picture, alt, sizes, priority = false, ...props }: Props) {
  return (
    <picture>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        sizes={sizes}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? undefined : "async"}
        {...props}
      />
    </picture>
  );
}
