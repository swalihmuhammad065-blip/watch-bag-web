import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import Header from "./Header";

type ShellProps = {
  title: string;
  eyebrow?: string;
  back?: boolean;
  showBag?: boolean;
  bagCount?: number;
  nav?: boolean;
  mainClassName?: string;
  children: ReactNode;
};

export default function Shell({
  title,
  eyebrow = "Collection",
  back = false,
  showBag = true,
  bagCount = 2,
  nav = true,
  mainClassName = "",
  children,
}: ShellProps) {
  return (
    <>
      <Header back={back} bagCount={bagCount} eyebrow={eyebrow} showBag={showBag} title={title} />
      <main
        className={`flex-1 w-full bg-surface pt-16 ${mainClassName || (nav ? "pb-24" : "")}`}
      >
        {children}
      </main>
      {nav && <BottomNav />}
    </>
  );
}
