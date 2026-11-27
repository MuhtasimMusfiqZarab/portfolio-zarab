
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { useGetUser } from '@/actions/user';
import { formatDate } from 'helpers/functions';
import PortfolioApi from '@/lib/api/portfolios';
import { useRouter } from 'next/router';
import type { GetStaticPaths, GetStaticProps } from 'next';
import type { Portfolio } from '@/types/app';

const PortfolioDetail = ({portfolio}: {portfolio: Portfolio}) => {
  const { data: dataU, loading: loadingU } = useGetUser();
  const router = useRouter();

  if (router.isFallback) {
    return <h1>Your page is getting server</h1>
  }

  return (
    <BaseLayout
      navClass="transparent"
      user={dataU} loading={loadingU}>
      <BasePage
        noWrapper
        indexPage
        title={`${portfolio.title} - Filip Jerga`}
        metaDescription={portfolio.description}>
        <div className="portfolio-detail">
          <div className="cover-container d-flex h-100 p-3 mx-auto flex-column">
            <main role="main" className="inner page-cover">
              { router.isFallback &&
                <h1 className="cover-heading">Your page is getting served...</h1>
              }
              { !router.isFallback &&
                <>
                  <h1 className="cover-heading">{portfolio.title}</h1>
                  <p className="lead dates">{formatDate(portfolio.startDate)} - {formatDate(portfolio.endDate) || 'Present'}</p>
                  <p className="lead info mb-0">{portfolio.jobTitle} | {portfolio.company} | {portfolio.location}</p>
                  <p className="lead">{portfolio.description}</p>
                  <p className="lead">
                    <a href={portfolio.companyWebsite} target="_blank" rel="noreferrer" className="btn btn-lg btn-secondary">Visit Company</a>
                  </p>
                </>
              }
            </main>
          </div>
        </div>
      </BasePage>
    </BaseLayout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const json = await new PortfolioApi().getAll<Portfolio[]>();
  const portfolios = json.data;
  const paths = portfolios.map(portfolio => {
    return {
      params: {id: portfolio._id}
    }
  })

  return { paths, fallback: true };
};

export const getStaticProps: GetStaticProps<{portfolio: Portfolio}, {id: string}> = async ({params}) => {
  if (!params) return {notFound: true};
  const json = await new PortfolioApi().getById<Portfolio>(params.id);
  const portfolio = json.data;
  return { props: {portfolio}, revalidate: 1};
};

export default PortfolioDetail;
