import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link as RouterLink } from "react-router-dom";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** next/link uyumluluğu için kabul edilir; Vite'ta ön yükleme yok */
  prefetch?: boolean;
  scroll?: boolean;
  replace?: boolean;
};

/** next/link ile aynı arayüz (href), içeride React Router Link'i kullanır. */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, prefetch: _p, scroll: _s, replace, ...rest }, ref) {
  const external = /^(https?:|mailto:|tel:|#)/.test(href);
  if (external) return <a ref={ref} href={href} {...rest} />;
  return <RouterLink ref={ref} to={href} replace={replace} {...rest} />;
});

export default Link;
