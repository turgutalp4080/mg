import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a"; href: string };

type Props = ButtonProps | AnchorProps;

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 shadow-glow hover:shadow-[0_0_40px_rgba(139,92,246,0.55)] hover:scale-[1.02]",
  ghost:
    "text-white/90 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20",
  outline:
    "text-white bg-transparent border border-violet-500/40 hover:border-violet-400 hover:bg-violet-500/10",
};

function classes(variant: Variant, size: Size, extra?: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
    "transition-all duration-300 active:scale-[0.99]",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
    sizes[size],
    variants[variant],
    extra ?? "",
  ].join(" ");
}

export function Button(props: Props) {
  const {
    variant = "primary",
    size = "md",
    className,
    leftIcon,
    rightIcon,
    children,
  } = props;
  const cls = classes(variant, size, className);

  if ("as" in props && props.as === "a") {
    const { as: _as, variant: _v, size: _s, leftIcon: _l, rightIcon: _r, className: _c, children: _children, ...rest } =
      props;
    return (
      <a className={cls} {...rest}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, leftIcon: _l, rightIcon: _r, className: _c, children: _children, ...rest } =
    props as ButtonProps;
  return (
    <button className={cls} {...rest}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}

export default Button;
