



import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import { Row, Col } from 'reactstrap';
import PortfolioForm from '@/components/PortfolioForm';
import { useCreatePortfolio } from '@/actions/portfolios';
import Redirect from '@/components/shared/Redirect';
import type { AuthPageProps } from '@/types/app';

const PortfolioNew = ({user, loading: userLoading}: AuthPageProps) => {
  const [createPortfolio, {data, loading, error}] = useCreatePortfolio();

  if (data) {
    return <Redirect to={data.kind === 'project' ? '/projects' : '/experience'} />;
  }

  return (
    <BaseLayout user={user} loading={userLoading}>
      <BasePage header="Create Portfolio">
        <Row>
          <Col md="8">
            <PortfolioForm onSubmit={createPortfolio} />
            { error &&             <div className="alert alert-danger mt-2">{String(error)}</div>}
          </Col>
        </Row>
      </BasePage>
    </BaseLayout>
  )
}

export default withAuth(PortfolioNew)('admin');
