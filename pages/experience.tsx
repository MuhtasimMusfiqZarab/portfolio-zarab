import PortfolioCollectionPage from '@/components/PortfolioCollectionPage';
import { listPortfolios } from '@/lib/content';
import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import type { Portfolio } from '@/types/app';

interface ExperiencePageProps {
  portfolios: Portfolio[];
  loadError: 'missing-config' | 'unavailable' | null;
}

const ExperiencePage = (props: InferGetStaticPropsType<typeof getStaticProps>) => (
  <PortfolioCollectionPage kind="experience" {...props} />
);

export const getStaticProps: GetStaticProps<ExperiencePageProps> = async () => {
  try {
    return {
      props: {portfolios: await listPortfolios('experience'), loadError: null},
      revalidate: 1
    };
  } catch (error) {
    console.error('Failed to load work experience:', error);
    return {
      props: {
        portfolios: [],
        loadError: error instanceof Error && error.message === 'NILEDB_URL must be configured'
          ? 'missing-config'
          : 'unavailable'
      },
      revalidate: 1
    };
  }
};

export default ExperiencePage;
