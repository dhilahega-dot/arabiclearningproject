import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Link to a section of the landing page. Without includeHash the router marks every link to "/" as
 * the current page. The highlighted item follows the section in view (data-current).
 */
export function SectionLink({
  hash,
  current = false,
  className,
  onClick,
  children,
  ...rest
}: {
  hash: string;
  current?: boolean;
  className?: string | undefined;
  onClick?: (() => void) | undefined;
  children: ReactNode;
  "aria-label"?: string;
}) {
  return (
    <Link
      to="/"
      hash={hash}
      className={className}
      onClick={onClick}
      activeOptions={{ includeHash: true }}
      data-current={current ? "true" : undefined}
      {...rest}
    >
      {children}
    </Link>
  );
}
