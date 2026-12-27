import Image from "next/image";

interface ProductShotProps {
  src: string;
  alt: string;
  /** Cor de fundo do painel, tirada da identidade do produto. */
  color: string;
  sizes: string;
}

/** Tela de sistema apoiada na base de um painel colorido. */
export function ProductShot({
  src,
  alt,
  color,
  sizes,
}: ProductShotProps) {
  return (
    <div
      className="relative aspect-[2/1] overflow-hidden rounded-3xl"
      style={{ backgroundColor: color }}
    >
      <div className="absolute inset-x-[7%] top-[12%] bottom-0 overflow-hidden rounded-t-xl shadow-2xl shadow-ink/20 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none sm:rounded-t-2xl">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-left-top"
          sizes={sizes}
        />
      </div>
    </div>
  );
}
