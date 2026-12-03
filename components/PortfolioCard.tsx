
import { Card, CardHeader, CardBody, CardText, CardTitle } from 'reactstrap';
import type { ReactNode } from 'react';
import type { Portfolio } from '@/types/app';

interface PortfolioCardProps {
  portfolio: Portfolio;
  children?: ReactNode;
}

const PortfolioCard = ({portfolio, children}: PortfolioCardProps) =>
  <Card className="portfolio-card">
    <CardHeader className="portfolio-card-header">
      {portfolio.kind === 'experience'
        ? portfolio.company || 'Work experience'
        : portfolio.techStack || 'Personal project'}
    </CardHeader>
    <CardBody>
      {portfolio.kind === 'experience' && <p className="portfolio-card-city">{portfolio.location}</p>}
      <CardTitle className="portfolio-card-title">{portfolio.title}</CardTitle>
      <CardText className="portfolio-card-text">{portfolio.description}</CardText>
      {portfolio.kind === 'project' && (
        <div className="portfolio-card-links">
          <p className="mb-2">Status: {portfolio.projectStatus.replace('-', ' ')}</p>
          {portfolio.githubUrl && (
            <a
              href={portfolio.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-light mr-2"
              onClick={event => event.stopPropagation()}>
              View on GitHub
            </a>
          )}
          {portfolio.demoUrl && (
            <a
              href={portfolio.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-light"
              onClick={event => event.stopPropagation()}>
              Live demo
            </a>
          )}
        </div>
      )}
      {children && <div className="mt-3">{children}</div>}
    </CardBody>
  </Card>

export default PortfolioCard;
