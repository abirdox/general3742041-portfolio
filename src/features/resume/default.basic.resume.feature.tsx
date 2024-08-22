'use client'

import { Panel, Placeholder, Col, Grid, Row, PanelProps } from "rsuite";

const Card = (props: PanelProps) => (
    <Panel {...props} bordered header="Card title">
        <Placeholder.Paragraph />
    </Panel>
);

export default function DefaultBasicResumeFeature() {
    return (
        <>

            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col xs={24}>
                            <div id="resume-wrapper">
                                <span id="title-head">My</span> <span id="title-tail">Experience</span>
                                <p id="details">
                                    Currently, I'm working at
                                    <span className="text-highlight-full"> ELO Byte</span>, where I've been focusing on NestJS since March 2023 and continue to contribute to the team. I started my professional journey as a 
                                    <span className="text-highlight-full"> Java Developer</span> at Tiger ERP, where I worked from 
                                    <span className="text-highlight-full"> February 2020</span> to January 2021. After that, I joined ADN Diginet, where I utilized ReactJS and Python FastAPI from February 2021 to March 2023.
                                </p>
                            </div>
                        </Col>
                    </Row>
                    <Row className="show-grid" id="card-panel">
                        <Col md={6} sm={12}>
                            <Card />
                        </Col>
                        <Col md={6} sm={12}>
                            <Card />
                        </Col>
                        <Col md={6} sm={12}>
                            <Card />
                        </Col>
                        <Col md={6} sm={12}>
                            <Card />
                        </Col>
                    </Row>
                </Grid>
            </div>        </>
    );
}
