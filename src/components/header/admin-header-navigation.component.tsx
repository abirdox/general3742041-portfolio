'use client'

import { useState } from 'react';
import { Navbar, Nav } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';

export default function AdminHeaderNavigationComponent() {
    const [activeKey, setActiveKey] = useState(null);

    return (
        <>
            <Navbar appearance="inverse">
                <Navbar.Brand href="/">About Me</Navbar.Brand>
                <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                    <Nav.Item eventKey="1" href="/admin/home">Home</Nav.Item>
                    <Nav.Item eventKey="2" href="/admin/about">About</Nav.Item>
                    <Nav.Item eventKey="3" href="/admin/service">Service</Nav.Item>
                    <Nav.Item eventKey="4" href="/admin/portfolio">Portfolio</Nav.Item>
                    <Nav.Item eventKey="5" href="/admin/resume">Resume</Nav.Item>
                    <Nav.Item eventKey="6" href="/admin/blog">Blog</Nav.Item>
                    <Nav.Item eventKey="7" href="/admin/contact">Contact</Nav.Item>
                    <Nav.Item eventKey="8">Logout</Nav.Item>
                </Nav>
            </Navbar>
        </>
    );
}
