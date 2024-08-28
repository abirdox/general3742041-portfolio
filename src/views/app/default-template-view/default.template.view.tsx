'use client'

import React, { useEffect, useState } from "react";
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
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { fetchContactByUser, fetchContacts } from "@/utils/supabase-apis";
import { toast } from "react-toastify";

export default function DefaultTemplateView() {


    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [contactData, setContactData] = useState<any>({})

    useEffect(() => {
        fetchContact()
    }, [])

    const fetchContact = async () => {
        fetchContacts().then((response) => {
            const { data, error } = response
            if (data) {
                let contact = data[0]
                setContactData(contact)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    return (
        <>
            <Container className='default-template-view'>
                <Header className="default-template-view-header">
                    <DefaultAppHeaderNavigationComponent />
                </Header>
                <Content className='default-template-view-content'>
                    <div id="home">
                        <DefaultHomeFeature contactData={contactData} />
                    </div>
                    <div id="service">
                        <DefaultServiceFeature />
                    </div>
                    <div id="about">
                        <DefaultAboutFeature contactData={contactData}/>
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
                        <DefaultContactFeature contactData={contactData} />
                    </div>
                </Content>
                <Footer id="default-template-view-footer">
                    <DefaultAppFooterComponent contactData={contactData} />
                </Footer>
            </Container>
        </>
    );
}
