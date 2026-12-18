import type { ImgHTMLAttributes } from "react";

const logoFiles = {
  horizontal: "/logo/evolves.svg",
  mark: "/logo/evolves.svg",
  light: "/logo/evolves white.svg",
  dark: "/logo/evolves dark.svg",
} as const;

export type BrandLogoVariant = keyof typeof logoFiles;

export function BrandLogo({
  variant = "horizontal",
  alt = "Evolves Tecnologia",
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { variant?: BrandLogoVariant }) {
  return <img src={logoFiles[variant]} alt={alt} {...props} />;
}
