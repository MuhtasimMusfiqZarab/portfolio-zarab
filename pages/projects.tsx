import PortfolioCollectionPage from '@/components/PortfolioCollectionPage';
import { listPortfolios } from '@/lib/content';
import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import type { Portfolio } from '@/types/app';

interface ProjectsPageProps {
  portfolios: Portfolio[];
  loadError: 'missing-config' | 'unavailable' | null;
}

const ProjectsPage = (props: InferGetStaticPropsType<typeof getStaticProps>) => (
  <PortfolioCollectionPage kind="project" {...props} />
);

export const getStaticProps: GetStaticProps<ProjectsPageProps> = async () => {
  try {
    return {
      props: {portfolios: await listPortfolios('project'), loadError: null},
      revalidate: 1
    };
  } catch (error) {
    console.error('Failed to load personal projects:', error);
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

export default ProjectsPage;
