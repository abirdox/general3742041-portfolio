'use client'

import React from "react";
import { Row, Col, Panel, } from 'rsuite';
import { CiShoppingTag } from "react-icons/ci";
import { storage_base_path } from "@/utils/config";
import './style.scss'

const ContentCard = (props: any) => {

    return (
        // card-view
        <Panel id="card-view" {...props} header={props?.data?.media ?? 'Media not included'} className="content-card" bodyFill >
            <img src={storage_base_path + props?.data?.avatar_url} />
            <Col xs={24}>
                <Row className='content-title'>
                    <Col xs={24}><p title="Title">{props?.data?.title ?? 'Not found'}</p></Col>
                </Row>
                <Row className='sub-info'>
                    <Col xs={2}>
                        <CiShoppingTag color="green" title="Tag" />
                    </Col>
                    <Col xs={22}><p title="Tag">{props?.data?.tag ?? 'general'}</p></Col>
                </Row>
            </Col>
        </Panel >
    )
};

export default ContentCard