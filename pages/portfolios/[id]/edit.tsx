
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import withAuth from '@/hoc/withAuth';
import { useRouter } from 'next/router';
import { useGetPortfolio } from '@/actions/portfolios';
import PortfolioForm from '@/components/PortfolioForm';
import { Row, Col } from 'reactstrap';
import { useUpdatePortfolio} from '@/actions/portfolios';
import { toast } from 'react-toastify';
import type { AuthPageProps, Portfolio, PortfolioFormValues } from '@/types/app';

const PortfolioEdit = ({user}: AuthPageProps) => {
  const router = useRouter();
  const [ updatePortfolio, {error}] = useUpdatePortfolio();
  const { data: initialData } = useGetPortfolio(router.query.id);

  const _updatePortfolio = async (data: PortfolioFormValues) => {
    const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;
    if (!id) return;
    const updatedPortfolio = await updatePortfolio(id, data);
    toast.success('Portfolio has been updated!', { autoClose: 2000 });
    await router.push(updatedPortfolio.kind === 'project' ? '/projects' : '/experience');
  }

  return (
    <BaseLayout user={user} loading={false}>
      <BasePage header="Portfolio Edit">
        <Row>
          <Col md="8">
            { initialData &&
              <PortfolioForm
                onSubmit={_updatePortfolio}
                initialData={initialData}
              />
            }
            { error &&
              <div className="alert alert-danger mt-2">{String(error)}</div>
            }
          </Col>
        </Row>
      </BasePage>
    </BaseLayout>
  )
}



export default withAuth(PortfolioEdit)('admin');
