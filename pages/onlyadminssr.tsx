

import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { authorizeUser, withAuth } from '@/utils/auth0';
import type { AuthPageProps } from '@/types/app';

interface OnlyAdminSSRProps extends AuthPageProps {
  title?: string;
}

const OnlyAdminSSR = ({user, title}: OnlyAdminSSRProps) => {
  debugger
  return (
    <BaseLayout user={user} loading={false}>
      <BasePage>
      <h1>I am Secret Page - Hello {user?.name}</h1>
      <h2>{title}</h2>
      </BasePage>
    </BaseLayout>
  )
}

const getTitle = (): Promise<{title: string}> => {
  return new Promise((res) => {
    setTimeout(() => {
      res({title: 'My new title!'})
    }, 500)
  })
}

export const getServerSideProps = withAuth(async (_context, _user) => {
  const title = await getTitle();
  return title;
})('admin');

export default OnlyAdminSSR;
