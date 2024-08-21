'use client'

import { useState } from 'react';
import { Navbar, Nav } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';

export default function DefaultAppHeaderNavigationComponent() {
    const [activeKey, setActiveKey] = useState(null);

    return (
        <>
            <Navbar appearance="default" style={{padding:"0 200px", position:"fixed", top:"0px", left:"0", right:"0"}}>
                <Navbar.Brand href="/">About Me</Navbar.Brand>
                <Nav onSelect={setActiveKey} activeKey={activeKey} pullRight>
                    <Nav.Item eventKey="1" href="/#home">Home</Nav.Item>
                    <Nav.Item eventKey="2" href="/#about">About</Nav.Item>
                    <Nav.Item eventKey="3" href="/#service">Service</Nav.Item>
                    <Nav.Item eventKey="4" href="/#portfolio">Portfolio</Nav.Item>
                    <Nav.Item eventKey="5" href="/#resume">Resume</Nav.Item>
                    <Nav.Item eventKey="6" href="/#blog">Blog</Nav.Item>
                    <Nav.Item eventKey="7" href="/#contact">Contact</Nav.Item>
                </Nav>
            </Navbar>
        </>
    );
}
