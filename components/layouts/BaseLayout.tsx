
import Header from '@/components/shared/Header';
import type { ReactNode } from 'react';
import type { AuthUser, PortfolioKind } from '@/types/app';

interface BaseLayoutProps {
  className?: string;
  user?: AuthUser;
  navClass?: string;
  activePortfolioKind?: PortfolioKind;
  loading?: boolean;
  children?: ReactNode;
}

const BaseLayout = ({className = '', user, navClass = 'with-bg', activePortfolioKind, loading, children}: BaseLayoutProps) => {
  return (
    <div className="layout-container">
      <Header
        className={navClass}
        activePortfolioKind={activePortfolioKind}
        user={user}
        loading={loading}  />
      <main className={`cover ${className}`}>
        <div className="wrapper">
          {children}
        </div>
      </main>
    </div>
  )
}

export default BaseLayout;
