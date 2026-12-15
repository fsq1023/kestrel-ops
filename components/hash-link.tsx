"use client";

export function HashLink({
  href,
  children,
  className,
  ...props
}: React.ComponentProps<"a"> & { href: `#${string}` }) {
  return (
    <a
      {...props}
      href={href}
      className={className}
      onClickCapture={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const id = href.slice(1);
        window.location.hash = href;
        if (id === "nav-menu" || id === "nav-closed") return;
        const el = document.getElementById(id);
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }}
    >
      {children}
    </a>
  );
}
