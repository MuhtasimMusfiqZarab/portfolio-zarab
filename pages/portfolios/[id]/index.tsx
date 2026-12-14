
import { Fragment } from 'react';
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import Link from 'next/link';
import { useGetUser } from '@/actions/user';
import { formatDate } from 'helpers/functions';
import { getPortfolio, listPortfolios } from '@/lib/content';
import { useRouter } from 'next/router';
import type { GetStaticPaths, GetStaticProps } from 'next';
import type { Portfolio } from '@/types/app';

const renderDescription = (description: string) =>
  description.split(/(https?:\/\/[^\s]+)/gi).map((part, index) => {
    if (!/^https?:\/\//i.test(part)) return <Fragment key={index}>{part}</Fragment>;

    const punctuation = part.match(/[.,!?;:]+$/)?.[0] ?? '';
    const url = punctuation ? part.slice(0, -punctuation.length) : part;
    return (
      <Fragment key={index}>
        {url && <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>}
        {punctuation}
      </Fragment>
    );
  });

const PortfolioDetail = ({portfolio}: {portfolio: Portfolio}) => {
  const { data: dataU, loading: loadingU } = useGetUser();
  const router = useRouter();

  if (router.isFallback) {
    return <h1>Your page is getting server</h1>
  }

  return (
    <BaseLayout
      navClass="transparent"
      activePortfolioKind={portfolio.kind}
      user={dataU} loading={loadingU}>
      <BasePage
        noWrapper
        indexPage
        title={`${portfolio.title} - Muhtasim Musfiq`}
        metaDescription={portfolio.description}>
        <div className="portfolio-detail">
          <div className="cover-container d-flex h-100 p-3 mx-auto flex-column">
            <main role="main" className="inner page-cover">
              { router.isFallback &&
                <h1 className="cover-heading">Your page is getting served...</h1>
              }
              { !router.isFallback &&
                <>
                  <Link
                    href={portfolio.kind === 'project' ? '/projects' : '/experience'}
                    className="portfolio-back-link">
                    Back to {portfolio.kind === 'project' ? 'Projects' : 'Experience'}
                  </Link>
                  <h1 className="cover-heading">{portfolio.title}</h1>
                  {portfolio.kind === 'experience' ? (
                    <>
                      <p className="lead dates">{formatDate(portfolio.startDate)} - {formatDate(portfolio.endDate) || 'Present'}</p>
                      <p className="lead info mb-0">
                        {portfolio.company && portfolio.companyWebsite ? (
                          <a
                            href={portfolio.companyWebsite}
                            target="_blank"
                            rel="noopener noreferrer">
                            {portfolio.company}
                          </a>
                        ) : portfolio.company}
                        {portfolio.company && portfolio.location && ' | '}
                        {portfolio.location}
                      </p>
                      {portfolio.techStack && (
                        <p className="lead info mb-0">Tech Stack: {portfolio.techStack}</p>
                      )}
                    </>
                  ) : (
                    <>
                      {portfolio.techStack && <p className="lead info mb-0">{portfolio.techStack}</p>}
                      <p className="lead">Status: {portfolio.projectStatus.replace('-', ' ')}</p>
                    </>
                  )}
                  <p className="lead description">{renderDescription(portfolio.description)}</p>
                  {portfolio.kind === 'project' && (
                    <p className="lead">
                      {portfolio.githubUrl && (
                        <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-secondary mr-2">
                          View on GitHub
                        </a>
                      )}
                      {portfolio.demoUrl && (
                        <a href={portfolio.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-secondary">
                          Live demo
                        </a>
                      )}
                    </p>
                  )}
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
  const portfolios = await listPortfolios();
  const paths = portfolios.map(portfolio => {
    return {
      params: {id: portfolio._id}
    }
  })

  return { paths, fallback: true };
};

export const getStaticProps: GetStaticProps<{portfolio: Portfolio}, {id: string}> = async ({params}) => {
  if (!params) return {notFound: true};
  const portfolio = await getPortfolio(params.id);
  return { props: {portfolio}, revalidate: 1};
};

export default PortfolioDetail;
