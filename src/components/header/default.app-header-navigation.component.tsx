'use client'

import { useState } from 'react';
import { Grid, Row, Col, Navbar, Nav, Dropdown, ButtonToolbar } from 'rsuite';

export default function DefaultAppHeaderNavigationComponent() {
    const [activeKey, setActiveKey] = useState(null);

    return (
        <>

            <Grid fluid>
                <Row className="show-grid">
                    <Col smHidden xsHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Col md={24} lg={18} lgPush={3}>
                                <Navbar.Brand href="/">About Me</Navbar.Brand>
                                <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                                    <Nav.Item eventKey="1" href="/#home">Home</Nav.Item>
                                    <Nav.Item eventKey="2" href="/#about">About</Nav.Item>
                                    <Nav.Item eventKey="3" href="/#service">Service</Nav.Item>
                                    <Nav.Item eventKey="4" href="/#project">Project</Nav.Item>
                                    <Nav.Item eventKey="5" href="/#experience">Experience</Nav.Item>
                                    <Nav.Item eventKey="6" href="/#content">Content</Nav.Item>
                                    <Nav.Item eventKey="7" href="/#contact">Contact</Nav.Item>
                                </Nav>
                            </Col>
                        </Navbar>
                    </Col>
                    <Col xxlHidden xlHidden lgHidden mdHidden xsHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Navbar.Brand href="/">About Me</Navbar.Brand>
                            <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                                <Nav.Menu title="Navigation">
                                    <a href="/#home"><Nav.Item eventKey="1">Home</Nav.Item></a>
                                    <a href="/#about"><Nav.Item eventKey="2">About</Nav.Item></a>
                                    <a href="/#service"><Nav.Item eventKey="3">Service</Nav.Item></a>
                                    <a href="/#portfolio"><Nav.Item eventKey="4">Project</Nav.Item></a>
                                    <a href="/#resume"><Nav.Item eventKey="5">Experience</Nav.Item></a>
                                    <a href="/#blog"><Nav.Item eventKey="6">Content</Nav.Item></a>
                                    <a href="/#contact"><Nav.Item eventKey="7">Contact</Nav.Item></a>
                                </Nav.Menu>
                            </Nav>
                        </Navbar>
                    </Col>
                    <Col xxlHidden xlHidden lgHidden mdHidden smHidden>
                        <Navbar appearance="default" className="default-view-navbar">
                            <Nav onSelect={setActiveKey} activeKey={activeKey}>
                                <Nav.Menu title="Navigation">
                                    <a href="/#home"><Nav.Item eventKey="1">Home</Nav.Item></a>
                                    <a href="/#about"><Nav.Item eventKey="2">About</Nav.Item></a>
                                    <a href="/#service"><Nav.Item eventKey="3">Service</Nav.Item></a>
                                    <a href="/#portfolio"><Nav.Item eventKey="4">Project</Nav.Item></a>
                                    <a href="/#resume"><Nav.Item eventKey="5">Experience</Nav.Item></a>
                                    <a href="/#blog"><Nav.Item eventKey="6">Content</Nav.Item></a>
                                    <a href="/#contact"><Nav.Item eventKey="7">Contact</Nav.Item></a>
                                </Nav.Menu>
                            </Nav>
                        </Navbar>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
