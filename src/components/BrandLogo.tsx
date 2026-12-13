import Image from "next/image";
import logoMark from "../../public/images/logo-mark.png";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  const size = compact ? 28 : 32;

  return (
    <span className="flex items-center gap-2.5">
      <Image src={logoMark} alt="" width={size} height={size} unoptimized />
      Nova Sync
    </span>
  );
}
