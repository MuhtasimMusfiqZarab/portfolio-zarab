

import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { authorizeUser, withAuth } from '@/utils/auth0';
import type { AuthPageProps } from '@/types/app';

interface SecretSSRProps extends AuthPageProps {
  title?: string;
}

const SecretSSR = ({user, title}: SecretSSRProps) => {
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

// export const getServerSideProps = async ({req, res}) => {
//   const user = await authorizeUser(req, res);

//   return {
//     props: { user }
//   }
// }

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
})();

export default SecretSSR;
