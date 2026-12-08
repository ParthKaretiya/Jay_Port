import React, { forwardRef } from "react";
import { Link } from "react-router-dom";

/**
 * Crisp, sharp-edged architectural CTA button.
 */
export const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    href,
    to,
    magnetic = true,
    cursorText,
    className = "",
    type = "button",
    disabled = false,
    ...props
  },
  ref
) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 rounded-sm font-sans text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none";

  const variants = {
    primary:
      "bg-[#0A0A0A] text-white border border-[#0A0A0A] hover:bg-[#FF5A00] hover:border-[#FF5A00]",
    outline:
      "bg-white text-[#0A0A0A] border border-zinc-400 hover:border-[#0A0A0A] hover:bg-zinc-50",
    orange:
      "bg-[#FF5A00] text-white border border-[#FF5A00] hover:bg-[#0A0A0A] hover:border-[#0A0A0A]",
    ghost:
      "bg-transparent text-zinc-700 border border-transparent hover:text-[#0A0A0A] hover:bg-zinc-100",
  };

  const sizes = {
    sm: "min-h-[40px] px-4 py-2 text-xs",
    md: "min-h-[44px] px-5 py-2.5 text-xs",
    lg: "min-h-[48px] px-6 py-3 text-sm",
  };

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.primary} ${
    sizes[size] || sizes.md
  } ${className}`;

  const dataAttrs = {
    ...(magnetic ? { "data-magnetic": "true" } : {}),
    ...(cursorText ? { "data-cursor": cursorText } : {}),
  };

  if (to) {
    return (
      <Link ref={ref} to={to} className={combinedClassName} {...dataAttrs} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={combinedClassName} {...dataAttrs} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={combinedClassName}
      {...dataAttrs}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
