import Image from 'next/image';

interface ChainIconProps {
  chainId: string;
  name: string;
  size?: number;
}

export function ChainIcon({ chainId, name, size = 24 }: ChainIconProps) {
  const iconId = chainId.replace('-xaut0', '');
  return (
    <Image
      src={`/icons/${iconId}.svg`}
      alt={name}
      width={size}
      height={size}
      className="rounded-none"
    />
  );
}
