type IconProps = {
  name: string;
  className?: string;
  fill?: number;
};

export default function Icon({ name, className = "", fill }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined select-none ${className}`}
      style={fill !== undefined ? { fontVariationSettings: `'FILL' ${fill}` } : undefined}
    >
      {name}
    </span>
  );
}
