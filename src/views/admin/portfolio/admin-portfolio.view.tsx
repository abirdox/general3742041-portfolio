'use client'

import { Container, Header, Sidebar, Sidenav, Content, Nav, Breadcrumb, IconButton, Footer, Grid, Row, Col } from 'rsuite';
import { Icon } from '@rsuite/icons';
import { FaReact } from 'react-icons/fa';
import {
    MdDashboard,
    MdGroup,
    MdSettings,
    MdOutlineStackedBarChart,
    MdKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import React from 'react';
import AdminPortfolioSideNavComponent from '@/components/sidenav/admin-portfolio-sidenav.component';
import "./style.scss"
import AdminPortfolioHeaderComponent from '@/components/header/admin-portfolio-header.component';


export default function AdminPortfolioView() {

    const [expand, setExpand] = React.useState(false);

    return (
        <Col xs={24} lg={18} lgPush={3}>

            <Container className="portfolio-view-main-container">
                <Sidebar style={{ display: 'flex', flexDirection: 'column' }} width={expand ? 260 : 56} collapsible className="portfolio-view-sidenav">
                    <AdminPortfolioSideNavComponent />
                </Sidebar>
                <Container className="portfolio-view-container">
                    <Header className="portfolio-view-header">
                        <AdminPortfolioHeaderComponent />
                    </Header>
                    <Content className="portfolio-view-content">
                        Content
                    </Content>
                    <Footer className="portfolio-view-footer">
                        Footer
                    </Footer>
                </Container>
            </Container>
        </Col>

    )
}