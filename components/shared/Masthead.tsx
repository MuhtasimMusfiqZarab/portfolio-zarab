
import { Container, Row } from 'reactstrap';
import type { ReactNode } from 'react';

interface MastheadProps {
  children?: ReactNode;
  imagePath: string;
}

const Masthead = ({children, imagePath}: MastheadProps) =>
  <div className="masthead" style={{"backgroundImage": `url(${imagePath})`}}>
    <div className="overlay"></div>
    <Container>
      <Row>
        <div className="col-lg-8 col-md-10 mx-auto">
          <div className="site-heading">
            {children}
          </div>
        </div>
      </Row>
    </Container>
  </div>

export default Masthead;
