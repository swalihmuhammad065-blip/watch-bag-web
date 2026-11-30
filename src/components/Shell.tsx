import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import Header from "./Header";

type ShellProps = {
  title: string;
  eyebrow?: string;
  back?: boolean;
  showBag?: boolean;
  nav?: boolean;
  mainClassName?: string;
  children: ReactNode;
};

export default function Shell({
  title,
  eyebrow = "Collection",
  back = false,
  showBag = true,
  nav = true,
  mainClassName = "",
  children,
}: ShellProps) {
  return (
    <>
      <Header back={back} eyebrow={eyebrow} showBag={showBag} title={title} />
      <main
        className={`flex-1 w-full bg-surface app-main ${mainClassName || (nav ? "pb-24 lg:pb-16" : "")}`}
      >
        <div className="shell-content mx-auto w-full max-w-7xl">{children}</div>
      </main>
      {nav && <BottomNav />}
    </>
  );
}
