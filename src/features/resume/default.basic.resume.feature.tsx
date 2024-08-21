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
                        <Col xs={16}>
                            <div id="service-wrapper">
                                <span id="title-head">My</span> <span id="title-tail">Experience</span>
                                <p id="about-service">There are many variations of passages ofLorem Ipsum available, but the majority have suffered alteration in some form, by injected humour,</p>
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
