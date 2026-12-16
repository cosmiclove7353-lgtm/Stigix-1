import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Button with the lean of the STIGIX wordmark. */
export function Btn({ href, kind = "solid", children, className = "", ...rest }: { href?: string; kind?: "solid" | "line" | "light"; children: ReactNode } & ComponentProps<"button">) {
  const cls = `btn btn-${kind} ${className}`;
  const inner = <span className="btn-t" data-t={typeof children === "string" ? children : undefined}>{children}</span>;
  return href ? <Link href={href} className={cls}>{inner}</Link> : <button type="button" className={cls} {...rest}>{inner}</button>;
}
