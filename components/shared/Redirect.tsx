
import { useEffect } from 'react';
import { useRouter } from 'next/router';

interface RedirectProps {
  to: string;
  ssr?: boolean;
}

const Redirect = ({to, ssr = false}: RedirectProps) => {
  const router = useRouter();

  useEffect(() => {
    if (ssr) {
      window.location.pathname = to;
    } else {
      void router.push(to);
    }
  }, [router, ssr, to])

  return null;
}

export default Redirect;
