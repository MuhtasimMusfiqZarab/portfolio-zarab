
import { Children } from 'react';
import type { ReactElement, ReactNode } from 'react';
import type { LinkProps } from 'next/link';
import { useRouter } from 'next/router';
import Link from 'next/link';

interface ActiveLinkProps extends LinkProps {
  activeClassName?: string;
  children: ReactElement<{className?: string; children?: ReactNode}>;
}

const ActiveLink = ({children, activeClassName, ...linkProps}: ActiveLinkProps) => {
  const router = useRouter();
  const child = Children.only(children);
  let className = child.props.className || '';

  if (router.asPath === linkProps.href && activeClassName) {
    className = `${className} ${activeClassName}`
  }

  return <Link {...linkProps} className={className}>{child.props.children}</Link>
}

export default ActiveLink;
