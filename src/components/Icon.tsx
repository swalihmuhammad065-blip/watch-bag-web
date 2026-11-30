type IconProps = {
  name: string;
  className?: string;
  fill?: number;
};

export default function Icon({ name, className = "", fill }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={fill !== undefined ? { fontVariationSettings: `'FILL' ${fill}` } : undefined}
    >
      {name}
    </span>
  );
}
