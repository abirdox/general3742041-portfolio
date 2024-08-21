
import DefaultAppHeaderNavigationComponent from '@/components/header/default.app-header-navigation.component';
import DefaultBasicAboutFeature from '@/features/about/default.basic.about.feature';
import DefaultBasicBlogFeature from '@/features/blog/default.basic.blog.feature';
import DefaultBasicContactFeature from '@/features/contact/default.basic.contact.feature';
import DefaultBasicHomeFeature from '@/features/home/default.basic.home.feature';
import DefaultBasicPortfolioFeature from '@/features/portfolio/default.basic.portfolio.feature';
import DefaultBasicResumeFeature from '@/features/resume/default.basic.resume.feature';
import DefaultBasicServiceFeature from '@/features/service/default.basic.service.feature';
import { Container, Header, Content, Footer, Sidebar } from 'rsuite';

export default function DefaultAppView() {
    return (
        <>
            <Container className='default'>
                <Header style={{zIndex:"1"}}>
                    <DefaultAppHeaderNavigationComponent />
                </Header>
                <Content style={{ margin: "70px 200px 0px 200px" }}>
                    <div id="home">
                        <DefaultBasicHomeFeature />
                    </div>
                    <div id="service">
                        <DefaultBasicServiceFeature />
                    </div>
                    <div id="about">
                        <DefaultBasicAboutFeature />
                    </div>
                    <div id="portfolio">
                        <DefaultBasicPortfolioFeature />
                    </div>
                    <div id="resume">
                        <DefaultBasicResumeFeature />
                    </div>
                    <div id="blog">
                        <DefaultBasicBlogFeature />
                    </div>
                    <div id="contact">
                        <DefaultBasicContactFeature />
                    </div>
                </Content>
            </Container>
        </>
    );
}
