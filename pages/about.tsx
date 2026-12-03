import { useEffect } from 'react';
import BaseLayout from '@/components/layouts/BaseLayout';
import BasePage from '@/components/BasePage';
import { useGetUser } from '@/actions/user';
import { Row, Col } from 'reactstrap';

declare global {
  interface Window {
    __isAboutLoaded?: boolean;
  }
}

const About = () => {
  const { data, loading } = useGetUser();

  useEffect(() => {
    return () => {
      window.__isAboutLoaded = true;
    };
  });

  const createFadeInClass = () => {
    if (typeof window !== 'undefined') {
      return window.__isAboutLoaded ? '' : 'fadein';
    }

    return 'fadein';
  };

  return (
    <BaseLayout user={data} loading={loading}>
      <BasePage title="About Me - Muhtasim Musfiq" className="about-page">
        <Row className="mt-5">
          <Col md="6">
            <div className="left-side">
              <h1 className={`title ${createFadeInClass()}`}>Hello, Welcome</h1>
              <h4 className={`subtitle ${createFadeInClass()}`}>
                To About Page
              </h4>
              <p className={`subsubTitle ${createFadeInClass()}`}>
                Feel free to read short description about me.
              </p>
            </div>
          </Col>
          <Col md="6">
            <div className={`${createFadeInClass()}`}>
              <p>
                Hello, I'm Muhtasim Musfiq Zarab, a full-stack Software Engineer
                based in Dhaka, with six years of industry experience
                specializing in JavaScript and its modern ecosystem.
              </p>
              <p>
                I focus on writing clean, reusable code and delivering reliable
                solutions on tight deadlines. I've worked across React, Next.js,
                Node.js, NestJS and React Native, building products such as a
                lead-generation platform, a food-delivery backend with bKash
                payment integration, and a WooCommerce-based mobile app.
              </p>
              <p>
                Most recently I worked as a Team Lead at OneSearch.io, managing
                a team of 8. I hold a BSc in Computer Science and Engineering
                from the Islamic University of Technology (IUT). I'm always
                eager to pick up new technologies and push my technical
                boundaries.I am currently seeking new opportunities to
                contribute my skills and expertise to a dynamic team. If you're
                looking for a dedicated and experienced software engineer,
                please feel free to reach out to me.
              </p>
            </div>
          </Col>
        </Row>
      </BasePage>
    </BaseLayout>
  );
};

export default About;
