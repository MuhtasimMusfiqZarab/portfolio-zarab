

import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import type { AuthPageProps } from '@/types/app';

const OnlyAdmin = ({user, loading}: AuthPageProps) => {
  return (
    <BaseLayout user={user} loading={loading}>
      <BasePage>
      <h1>I am Admin Page - Hello {user?.name}</h1>
      </BasePage>
    </BaseLayout>
  )
}

export default withAuth(OnlyAdmin)('admin');
