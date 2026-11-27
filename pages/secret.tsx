


import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import type { AuthPageProps } from '@/types/app';

const Secret = ({user, loading}: AuthPageProps) => {
  debugger
  return (
    <BaseLayout user={user} loading={loading}>
      <BasePage>
      <h1>I am Secret Page - Hello {user?.name}</h1>
      </BasePage>
    </BaseLayout>
  )
}

export default withAuth(Secret)();
