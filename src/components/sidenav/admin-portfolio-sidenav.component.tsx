'use client'

import React, { useState } from 'react';
import { Container, Header, Sidebar, Sidenav, Content, Nav, Breadcrumb, IconButton } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';
import { changeAuthorized, updateSession } from '@/features/auth/redux/slice';
import { useDispatch } from 'react-redux';
import {
    MdDashboard,
    MdGroup,
    MdSettings,
    MdOutlineStackedBarChart,
    MdKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight
} from 'react-icons/md';

import { Icon } from '@rsuite/icons';
import { FaReact } from 'react-icons/fa';
import NavDropdownToggle from 'rsuite/esm/Nav/NavDropdownToggle';

export default function AdminPortfolioSideNavComponent() {

    const dispatch = useDispatch();
    const [activeKey, setActiveKey] = useState(null);

    const [expand, setExpand] = React.useState(false);

    return (
        <>
            <Sidenav.Header>
                <div >
                    Portfolio
                </div>
            </Sidenav.Header>
            <Sidenav expanded={expand} defaultOpenKeys={['3']} appearance="subtle">
                <Sidenav.Body>
                    <Nav defaultActiveKey="1">
                        <Nav.Item eventKey="1" icon={<Icon as={MdDashboard} />}>
                            Dashboard
                        </Nav.Item>
                        <Nav.Item eventKey="2" icon={<Icon as={MdGroup} />}>
                            User Group
                        </Nav.Item>
                        <Nav.Menu
                            eventKey="3"
                            trigger="hover"
                            title="Advanced"
                            icon={<Icon as={MdOutlineStackedBarChart} />}
                            placement="rightStart"
                        >
                            <Nav.Item eventKey="3-1">Geo</Nav.Item>
                            <Nav.Item eventKey="3-2">Devices</Nav.Item>
                            <Nav.Item eventKey="3-3">Brand</Nav.Item>
                            <Nav.Item eventKey="3-4">Loyalty</Nav.Item>
                            <Nav.Item eventKey="3-5">Visit Depth</Nav.Item>
                        </Nav.Menu>
                    </Nav>
                </Sidenav.Body>
            </Sidenav>
            {/* <NavDropdownToggle expand={expand} onChange={() => setExpand(!expand)} /> */}
        </>
    );
}
