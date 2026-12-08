import type { ComponentProps } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "~/lib/cn";
import { externalProps } from "~/lib/external";

type Variant = "primary" | "primary-dark" | "accent";

const variants: Record<Variant, string> = {
  primary: "bg-graphite text-white",
  "primary-dark": "bg-white text-night",
  accent: "bg-orange text-night", // nunca texto branco sobre laranja
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-sans text-sm font-medium transition-transform hover:-translate-y-0.5";

type CommonProps = { variant?: Variant; arrow?: boolean };
type ButtonProps = CommonProps & ComponentProps<"button"> & { to?: undefined; href?: undefined };
type LinkProps = CommonProps &
  Omit<ComponentProps<typeof Link>, "to"> & { to: string; href?: undefined };
type AnchorProps = CommonProps & ComponentProps<"a"> & { href: string; to?: undefined };

export function Button(props: ButtonProps | LinkProps | AnchorProps) {
  const { variant = "primary", arrow = true, className, children, ...rest } = props;
  const cls = cn(base, variants[variant], className);
  const content = (
    <>
      {children}
      {arrow && <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />}
    </>
  );

  if (rest.to !== undefined) {
    const {
      to,
      href: _href,
      ...p
    } = rest as Omit<LinkProps, keyof CommonProps | "className" | "children">;
    return (
      <Link to={to} className={cls} {...p}>
        {content}
      </Link>
    );
  }
  if (rest.href !== undefined) {
    const {
      href,
      to: _to,
      ...p
    } = rest as Omit<AnchorProps, keyof CommonProps | "className" | "children">;
    return (
      <a href={href} className={cls} {...externalProps(href)} {...p}>
        {content}
      </a>
    );
  }
  const {
    to: _to,
    href: _href,
    ...p
  } = rest as Omit<ButtonProps, keyof CommonProps | "className" | "children">;
  return (
    <button type="button" className={cls} {...p}>
      {content}
    </button>
  );
}
