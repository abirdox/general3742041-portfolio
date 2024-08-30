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
import './style.scss'

const ProjectCard = (props: any) => {

    return (
        // card-view
        <Panel id="card-view" className="project-card" bodyFill >
            <div>
                <img src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" />
            </div>
            <div className="details-background">
            </div>
            <div className="details-panel">
                <Panel header="Roboket">
                    <Row className='main-info'>
                        <Col xs={4}><p title="Project type."><MdCategory /></p></Col>
                        <Col xs={20}>{props?.data?.designation ? 'Web Application' : 'Web Application'}</Col>
                    </Row>
                    <Row className='sub-info'>
                        <Col xs={4}>
                            <p title="My contribution."><FcSupport /></p>
                        </Col>
                        <Col xs={20}>{props?.data?.start_date ? 'Frontend.' : 'Frontend, Backend'}</Col>
                    </Row>
                </Panel>
            </div>
        </Panel>
    )
};

export default ProjectCard