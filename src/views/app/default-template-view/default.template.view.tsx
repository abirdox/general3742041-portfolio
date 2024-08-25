
import { Container, Header, Content, Footer } from 'rsuite';
import DefaultAppHeaderNavigationComponent from '@/components/header/default.app-header-navigation.component';
import DefaultAboutFeature from '@/features/about/default.about.feature';
import DefaultContentFeature from '@/features/content/default.content.feature';
import DefaultContactFeature from '@/features/contact/default.contact.feature';
import DefaultHomeFeature from '@/features/home/default.home.feature';
import DefaultProjectFeature from '@/features/project/default.project.feature';
import DefaultExperienceFeature from '@/features/experience/default.experience.feature';
import DefaultServiceFeature from '@/features/service/default.service.feature';
import DefaultAppFooterComponent from '@/components/footer/default.app-footer-navigation.component';
import './style.scss'

export default function DefaultTemplateView() {
    return (
        <>
            <Container className='default-template-view'>
                <Header className="default-template-view-header">
                    <DefaultAppHeaderNavigationComponent />
                </Header>
                <Content className='default-template-view-content'>
                    <div id="home">
                        <DefaultHomeFeature />
                    </div>
                    <div id="service">
                        <DefaultServiceFeature />
                    </div>
                    <div id="about">
                        <DefaultAboutFeature />
                    </div>
                    <div id="project">
                        <DefaultProjectFeature />
                    </div>
                    <div id="experience">
                        <DefaultExperienceFeature />
                    </div>
                    <div id="content">
                        <DefaultContentFeature />
                    </div>
                    <div id="contact">
                        <DefaultContactFeature />
                    </div>
                </Content>
                <Footer id="default-template-view-footer">
                    <DefaultAppFooterComponent />
                </Footer>
            </Container>
        </>
    );
}
