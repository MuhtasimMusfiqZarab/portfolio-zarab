

import { useState } from 'react';
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { Row, Col, Button, Alert } from 'reactstrap';
import { useRouter } from 'next/router';
import { useGetUser } from '@/actions/user';
import { useDeletePortfolio } from '@/actions/portfolios';
import { listPortfolios } from '@/lib/content';
import PortfolioCard from '@/components/PortfolioCard';
import { isAuthorized } from '@/utils/authorization';
import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import type { Portfolio } from '@/types/app';

interface PortfoliosPageProps {
  portfolios: Portfolio[];
  loadError: 'missing-config' | 'unavailable' | null;
}

const Portfolios = ({portfolios: initialPortfolios, loadError}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const router = useRouter();
  const [portfolios, setPortfolios] = useState(initialPortfolios);
  const [deletePortfolio, {data, error}] = useDeletePortfolio();
  const { data: dataU, loading: loadingU } = useGetUser();

  const _deletePortfolio = async (e: React.MouseEvent<HTMLElement>, portfolioId: string) => {
    e.stopPropagation();
    const isConfirm = confirm('Are you sure you want to delete this portfolio?');
    if (isConfirm) {
      await deletePortfolio(portfolioId);
      setPortfolios(portfolios.filter(p => p._id !== portfolioId));
    }
  }

  return (
    <BaseLayout user={dataU} loading={loadingU}>
      <BasePage
        title="Newest Portfolios - Muhtasim Musfiq"
        header="Portfolios"
        className="portfolio-page">
        {loadError && (
          <Alert color="danger" role="alert">
            {loadError === 'missing-config'
              ? 'PostgreSQL is not configured. Set NILEDB_URL in .env.development.local and restart the app.'
              : 'Portfolios are temporarily unavailable. Please try again later.'}
          </Alert>
        )}
        <Row>
          { portfolios.map(portfolio =>
            <Col
              key={portfolio._id}
              onClick={() => {
                router.push(`/portfolios/${portfolio._id}`)
              }}
              md="4">
              <PortfolioCard
                portfolio={portfolio}>
                { dataU && isAuthorized(dataU, 'admin') &&
                  <>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/portfolios/${portfolio._id}/edit`)
                      }}
                      className="mr-2"
                      color="warning">Edit</Button>
                    <Button
                      onClick={(e) => _deletePortfolio(e, portfolio._id)}
                      color="danger">Delete</Button>
                  </>
                }
              </PortfolioCard>
            </Col>
            )
          }
        </Row>
      </BasePage>
    </BaseLayout>
  )
}

export const getStaticProps: GetStaticProps<PortfoliosPageProps> = async () => {
  try {
    return {
      props: {portfolios: await listPortfolios(), loadError: null},
      revalidate: 1
    };
  } catch (error) {
    console.error('Failed to load portfolios:', error);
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

export default Portfolios;
