
import { Card, CardHeader, CardBody, CardText, CardTitle } from 'reactstrap';
import type { ReactNode } from 'react';
import type { Portfolio } from '@/types/app';

interface PortfolioCardProps {
  portfolio: Portfolio;
  children?: ReactNode;
}

const PortfolioCard = ({portfolio, children}: PortfolioCardProps) =>
  <Card className="portfolio-card">
    <CardHeader className="portfolio-card-header">{portfolio.jobTitle}</CardHeader>
    <CardBody>
      <p className="portfolio-card-city">{portfolio.location}</p>
      <CardTitle className="portfolio-card-title">{portfolio.title}</CardTitle>
      <CardText className="portfolio-card-text">{portfolio.description}</CardText>
      {children}
    </CardBody>
  </Card>

export default PortfolioCard;
