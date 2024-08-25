'use client'

import { useState } from 'react';
import { Grid, Row, Col, Navbar, Nav, Dropdown, ButtonToolbar, Breadcrumb } from 'rsuite';
import HomeIcon from '@rsuite/icons/legacy/Home';
import CogIcon from '@rsuite/icons/legacy/Cog';
import { changeAuthorized, updateSession } from '@/features/auth/redux/slice';
import { useDispatch } from 'react-redux';

export default function AdminPortfolioHeaderComponent() {

    const dispatch = useDispatch();
    const [activeKey, setActiveKey] = useState(null);

    return (
        <>
            <Breadcrumb>
                <Breadcrumb.Item href="#">Admin</Breadcrumb.Item>
                <Breadcrumb.Item href="##">Portfolio</Breadcrumb.Item>
                <Breadcrumb.Item active>Contact</Breadcrumb.Item>
            </Breadcrumb>
        </>
    );
}
