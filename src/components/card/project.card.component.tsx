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
import { storage_base_path } from "@/utils/config";

const ProjectCard = (props: any) => {

    console.log("props?.data: ", props?.data)

    return (
        // card-view
        <Panel id="" className="project-card" bodyFill {...props}>
            <div>
                <img src={storage_base_path + props?.data?.avatar_url} />
            </div>
            <div className="details-background">
            </div>
            <div className="details-panel">
                <Panel header={props?.data?.name ?? 'No name found'}>
                    <Row className='main-info'>
                        <Col xs={4}><p title="Project type."><MdCategory /></p></Col>
                        <Col xs={20}>{props?.data?.type ?? 'Found no type'}</Col>
                    </Row>
                    <Row className='sub-info'>
                        <Col xs={4}>
                            <p title="My contribution."><FcSupport /></p>
                        </Col>
                        <Col xs={20}>{props?.data?.contribution ?? 'No contribution data found'}</Col>
                    </Row>
                </Panel>
            </div>
        </Panel>
    )
};

export default ProjectCard