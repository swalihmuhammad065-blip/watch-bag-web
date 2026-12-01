"use client";

import { memo, type MouseEvent } from "react";
import Icon from "@/components/Icon";
import { useIsSaved, useWishlistActions } from "@/lib/wishlist";

type WishlistToggleButtonProps = {
  slug: string;
  name: string;
  className?: string;
  onToggle?: (willBeSaved: boolean) => void;
};

function WishlistToggleButton({ slug, name, className = "", onToggle }: WishlistToggleButtonProps) {
  const saved = useIsSaved(slug);
  const { toggle } = useWishlistActions();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    toggle(slug);
    onToggle?.(!saved);
  }

  return (
    <button
      aria-label={saved ? `Remove ${name} from saved items` : `Save ${name}`}
      aria-pressed={saved}
      className={className}
      onClick={handleClick}
      type="button"
    >
      <Icon className="text-[17px]" fill={saved ? 1 : 0} name={saved ? "bookmark" : "bookmark_border"} />
    </button>
  );
}

export default memo(WishlistToggleButton);
