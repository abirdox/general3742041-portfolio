'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import MemberIcon from '@rsuite/icons/Member';
import CalendarIcon from '@rsuite/icons/Calendar';
import PageEndIcon from '@rsuite/icons/PageEnd';
import PageTopIcon from '@rsuite/icons/PageTop';
import { FaStar } from "react-icons/fa";
import { SiLevelsdotfyi } from "react-icons/si";
import { FaRegObjectGroup } from "react-icons/fa";

const ServiceCard = (props: any) => {

    return (
        <Panel {...props} bordered header={props?.data?.name} id="card-view">
            <hr />
            <div>
                <Row className='main-info' style={{ padding: "10px 0" }}>
                    <Col xs={4}><SiLevelsdotfyi color="#d46c3b" size={20} style={{ margin: "3px" }} /></Col>
                    <Col xs={20} style={{ display: "flex" }}>
                        {
                            (Array.apply(null, new Array(5))).map((v, i) => {
                                return <FaStar color={i < props?.data?.level ? 'green' : ''} style={{ margin: "3px" }} size={20} />
                            })

                        }
                    </Col>
                </Row>
                <Row className='sub-info'>
                    <Col xs={4}><FaRegObjectGroup color="#d46c3b" size={20} /></Col>
                    <Col xs={20}>{props?.data?.objects}</Col>
                </Row>
            </div>
        </Panel>
    )
};

export default ServiceCard