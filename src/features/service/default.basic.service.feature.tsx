'use client'

import { Panel, Placeholder, Col, Grid, Row, PanelProps } from "rsuite";

const Card = (props: PanelProps) => (
    <Panel {...props} bordered header="Card title">
        <Placeholder.Paragraph />
    </Panel>
);

export default function DefaultBasicServiceFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col xs={24}>
                            <div id="service-wrapper">
                                <span id="title-head">My</span> <span id="title-tail">Service</span>
                                <p id="about-service">
                                    A versatile full stack web developer with expertise in both 
                                    <span className="text-highlight-full"> backend</span> and 
                                    <span className="text-highlight-full"> frontend</span> technologies. My primary tools include
                                    <span className="text-highlight-full"> Spring Boot</span> for building robust Java-based backend applications,
                                    <span className="text-highlight-full"> NestJS</span> for efficient and scalable Node.js backend development, 
                                    <span className="text-highlight-full"> ReactJS</span> for developing dynamic frontend interfaces and
                                    <span className="text-highlight-full"> Android Studio</span> for developing Android mobile applications. These skill set allows me to create comprehensive and integrated solutions across web and mobile platforms.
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
            </div>
        </>
    );
}
