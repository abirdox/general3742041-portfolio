'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Tooltip, Whisper } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import MemberIcon from '@rsuite/icons/Member';
import CalendarIcon from '@rsuite/icons/Calendar';
import PageEndIcon from '@rsuite/icons/PageEnd';
import { MdCategory } from "react-icons/md";
import PageTopIcon from '@rsuite/icons/PageTop';
import { FcSupport } from "react-icons/fc";
import { CiShoppingTag } from "react-icons/ci";
import './style.scss'

const ContentCard = (props: any) => {

    return (
        // card-view
        <Panel id="card-view" header="Medium" className="content-card" bodyFill >
            <img src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg"/>
            <Col xs={24}>
                <Row className='content-title'>
                    <Col xs={20}><p title="Title">{props?.data?.designation ? 'Web Application' : 'Web Application'}</p></Col>
                </Row>
                <Row className='sub-info'>
                    <Col xs={2}>
                        <CiShoppingTag color="green" title="Tag"/>
                    </Col>
                    <Col xs={22}><p title="Tag">{props?.data?.start_date ? 'Frontend. Frontend. Frontend. Frontend. Frontend.' : 'Frontend, Backend'}</p></Col>
                </Row>
            </Col>
        </Panel >
    )
};

export default ContentCard