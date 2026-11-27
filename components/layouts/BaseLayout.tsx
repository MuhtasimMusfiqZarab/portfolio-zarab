
import Header from '@/components/shared/Header';
import { ToastContainer } from 'react-toastify';
import type { ReactNode } from 'react';
import type { AuthUser } from '@/types/app';

interface BaseLayoutProps {
  className?: string;
  user?: AuthUser;
  navClass?: string;
  loading?: boolean;
  children?: ReactNode;
}

const BaseLayout = ({className = '', user, navClass = 'with-bg', loading, children}: BaseLayoutProps) => {
  return (
    <div className="layout-container">
      <Header
        className={navClass}
        user={user}
        loading={loading}  />
      <main className={`cover ${className}`}>
        <div className="wrapper">
          {children}
        </div>
      </main>
      <ToastContainer />
    </div>
  )
}

export default BaseLayout;
