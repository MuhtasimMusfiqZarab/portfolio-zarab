import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/experience',
    permanent: false
  }
});

const PortfoliosRedirect = () => null;

export default PortfoliosRedirect;
