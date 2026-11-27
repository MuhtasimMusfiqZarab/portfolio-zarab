
import type { ComponentType } from 'react';
import { useGetUser } from '@/actions/user';
import Redirect from '@/components/shared/Redirect';
import { isAuthorized } from '@/utils/authorization';
import type { AuthPageProps } from '@/types/app';

const withAuth = (Component: ComponentType<AuthPageProps>) => (role?: string) => {
  const ProtectedPage = () => {
    const { data, loading } = useGetUser();
    if (loading) {
      return <p>Loading...</p>
    }

    if (!data) {
      return <Redirect ssr to="/auth/login" />
    } else {
      if (role && !isAuthorized(data, role)) {
        return <Redirect ssr to="/auth/login" />
      }

      return <Component user={data} loading={loading}/>
    }
  }

  return ProtectedPage;
}

export default withAuth;
