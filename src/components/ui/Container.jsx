import React from "react";

/**
 * Centered responsive layout container with consistent horizontal gutters
 * and optional structural vertical guide lines.
 */
export function Container({
  as: Component = "div",
  size = "default",
  className = "",
  children,
  ...props
}) {
  const maxWidths = {
    narrow: "max-w-4xl",
    default: "max-w-7xl",
    wide: "max-w-[1440px]",
    full: "max-w-full",
  };

  return (
    <Component
      className={`mx-auto w-full px-5 sm:px-6 lg:px-10 xl:px-12 ${maxWidths[size] || maxWidths.default} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Container;
