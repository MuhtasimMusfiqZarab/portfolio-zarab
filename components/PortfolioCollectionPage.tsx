import { useState } from 'react';
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { Row, Col, Button, Alert } from 'reactstrap';
import { useRouter } from 'next/router';
import { useGetUser } from '@/actions/user';
import { useDeletePortfolio } from '@/actions/portfolios';
import PortfolioCard from '@/components/PortfolioCard';
import { isAuthorized } from '@/utils/authorization';
import type { Portfolio, PortfolioKind } from '@/types/app';

interface PortfolioCollectionPageProps {
  kind: PortfolioKind;
  portfolios: Portfolio[];
  loadError: 'missing-config' | 'unavailable' | null;
}

const PortfolioCollectionPage = ({kind, portfolios: initialPortfolios, loadError}: PortfolioCollectionPageProps) => {
  const router = useRouter();
  const [items, setItems] = useState(initialPortfolios);
  const [deletePortfolio] = useDeletePortfolio();
  const {data: user, loading} = useGetUser();
  const isExperience = kind === 'experience';
  const heading = isExperience ? 'Work Experience' : 'Personal Projects';
  const displayItems = isExperience ? items : [...items].reverse();

  const handleDelete = async (event: React.MouseEvent<HTMLElement>, id: string) => {
    event.stopPropagation();
    if (!confirm(`Are you sure you want to delete this ${isExperience ? 'experience' : 'project'}?`)) return;
    await deletePortfolio(id);
    setItems(current => current.filter(item => item._id !== id));
  };

  return (
    <BaseLayout user={user} loading={loading}>
      <BasePage
        title={`${heading} - Muhtasim Musfiq`}
        header={heading}
        className="portfolio-page">
        {loadError && (
          <Alert color="danger" role="alert">
            {loadError === 'missing-config'
              ? 'PostgreSQL is not configured. Set NILEDB_URL in .env.development.local and restart the app.'
              : 'This section is temporarily unavailable. Please try again later.'}
          </Alert>
        )}
        <Row>
          {items.length === 0 && !loadError && (
            <Col>
              <p>{isExperience ? 'No work experience entries yet.' : 'No personal projects yet.'}</p>
            </Col>
          )}
          {displayItems.map(portfolio => (
            <Col
              key={portfolio._id}
              onClick={() => router.push(`/portfolios/${portfolio._id}`)}
              md="4">
              <PortfolioCard portfolio={portfolio}>
                {user && isAuthorized(user, 'admin') && (
                  <>
                    <Button
                      onClick={event => {
                        event.stopPropagation();
                        router.push(`/portfolios/${portfolio._id}/edit`);
                      }}
                      className="mr-2"
                      color="warning">
                      Edit
                    </Button>
                    <Button onClick={event => handleDelete(event, portfolio._id)} color="danger">
                      Delete
                    </Button>
                  </>
                )}
              </PortfolioCard>
            </Col>
          ))}
        </Row>
      </BasePage>
    </BaseLayout>
  );
};

export default PortfolioCollectionPage;
