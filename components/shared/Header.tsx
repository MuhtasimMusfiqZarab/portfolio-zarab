
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { isAuthorized } from '@/utils/authorization';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  Nav,
  NavItem,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap';
import ActiveLink from 'components/shared/ActiveLink';
import type { AuthPageProps, PortfolioKind } from '@/types/app';

interface NavLinkProps {
  href: string;
  title: string;
  className?: string;
  isActive?: boolean;
}

const BsNavLink = (props: NavLinkProps) => {
  const { href, title, className='', isActive = false } = props;
  return (
    <ActiveLink activeClassName="active" href={href}>
      <span className={`nav-link port-navbar-link ${className}${isActive ? ' active' : ''}`}>{title}</span>
    </ActiveLink>
  )
}

const BsNavBrand = () =>
  <Link href="/" className="navbar-brand port-navbar-brand">Muhtasim Musfiq</Link>

const LoginLink = () =>
  <a className="nav-link port-navbar-link" href="/auth/login">Login</a>

const LogoutLink = () =>
  <a className="nav-link port-navbar-link" href="/auth/logout">Logout</a>


const AdminMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dropdown
      className="port-navbar-link port-dropdown-menu"
      nav
      isOpen={isOpen}
      toggle={() => setIsOpen(!isOpen)}>
        <DropdownToggle className="port-dropdown-toggle" nav caret>
          Admin
        </DropdownToggle>
        <DropdownMenu right>
          <DropdownItem>
            <BsNavLink
              className="port-dropdown-item"
              href="/portfolios/new"
              title="Create Portfolio"
            />
          </DropdownItem>
          <DropdownItem>
            <BsNavLink
              className="port-dropdown-item"
              href="/blogs/editor"
              title="Blog Editor"
            />
          </DropdownItem>
          <DropdownItem>
            <BsNavLink
              className="port-dropdown-item"
              href="/dashboard"
              title="Dashboard"
            />
          </DropdownItem>
        </DropdownMenu>
    </Dropdown>
  )
}

interface HeaderProps extends AuthPageProps {
  className?: string;
  activePortfolioKind?: PortfolioKind;
}

const Header = ({user, loading, className = '', activePortfolioKind}: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (user) {
      console.info('Authenticated user profile:', {
        name: user.name,
        email: user.email,
        picture: user.picture,
        sub: user.sub
      });
    }
  }, [user]);

  useEffect(() => {
    const updateIsMobile = () => setIsMobile(window.innerWidth < 768);
    updateIsMobile();
    window.addEventListener('resize', updateIsMobile);
    return () => window.removeEventListener('resize', updateIsMobile);
  }, []);

  return (
    <Navbar
      className={`port-navbar port-default absolute ${className} ${isMobile && isOpen ? 'is-open' : 'is-close'}`}
      dark
      expand="md">
        <BsNavBrand />
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="mr-auto" navbar>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/" title="Home"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/about" title="About"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/experience" title="Experience" isActive={activePortfolioKind === 'experience'}/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/projects" title="Projects" isActive={activePortfolioKind === 'project'}/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/blogs" title="Blogs"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/cv" title="Cv"/>
            </NavItem>
            {/* <NavItem className="port-navbar-item">
              <BsNavLink href="/secret" title="Secret"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/secretssr" title="SecretSSR"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/onlyadmin" title="Admin"/>
            </NavItem>
            <NavItem className="port-navbar-item">
              <BsNavLink href="/onlyadminssr" title="AdminSSR"/>
            </NavItem> */}
          </Nav>
          <Nav navbar>
            { !loading &&
              <>
                { user &&
                  <>
                    { isAuthorized(user, 'admin') && <AdminMenu />}
                    <NavItem className="port-navbar-item">
                      <LogoutLink />
                    </NavItem>
                  </>
                }
                { !user &&
                  <NavItem className="port-navbar-item">
                    <LoginLink />
                  </NavItem>
                }
              </>
            }
          </Nav>
        </Collapse>
      </Navbar>
  );
}

export default Header;
