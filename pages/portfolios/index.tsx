

import { useState } from 'react';
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { Row, Col, Button } from 'reactstrap';
import { useRouter } from 'next/router';
import { useGetUser } from '@/actions/user';
import { useDeletePortfolio } from '@/actions/portfolios';
import PortfolioApi from '@/lib/api/portfolios';
import PortfolioCard from '@/components/PortfolioCard';
import { isAuthorized } from '@/utils/authorization';
import type { GetStaticProps } from 'next';
import type { Portfolio } from '@/types/app';

const Portfolios = ({portfolios: initialPortfolios}: {portfolios: Portfolio[]}) => {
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
        title="Newest Portfolios - Filip Jerga"
        header="Portfolios"
        className="portfolio-page">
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

export const getStaticProps: GetStaticProps<{portfolios: Portfolio[]}> = async () => {
  const json = await new PortfolioApi().getAll<Portfolio[]>();
  const portfolios = json.data;
  return {
    props: { portfolios },
    revalidate: 1
  };
}

export default Portfolios;
