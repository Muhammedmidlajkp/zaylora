import type { ImgHTMLAttributes } from 'react';

/** Widths that exist on disk for every photo in /public/img (name-480.webp, name-800.webp, ...). */
export const IMG_WIDTHS = [480, 800, 1200, 1600] as const;

interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height' | 'loading'> {
  /** File name without size or extension, for example "cat-sets". */
  name: string;
  alt: string;
  /** Intrinsic size, used to reserve space and avoid layout jumps. Match the photo's aspect ratio. */
  width: number;
  height: number;
  /** The `sizes` attribute: how wide the picture will be on screen. */
  sizes: string;
  /** Widths to offer. Defaults to all four. */
  widths?: readonly number[];
  /** Above-the-fold picture: loads right away with high priority. Everything else loads lazily. */
  priority?: boolean;
}

/** A responsive photo: srcset from the existing sizes, width and height set, lazy unless it is above the fold. */
export function Img({ name, alt, width, height, sizes, widths = IMG_WIDTHS, priority = false, decoding = 'async', ...rest }: ImgProps) {
  const mid = widths.includes(800) ? 800 : (widths[widths.length - 1] ?? 800);
  const srcSet = widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  return (
    <img
      src={`/img/${name}-${mid}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      decoding={decoding}
      {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      {...rest}
    />
  );
}

/** The same srcset as a string, for <link rel="preload"> and <source> tags. */
export const srcSetFor = (name: string, widths: readonly number[] = IMG_WIDTHS): string =>
  widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
