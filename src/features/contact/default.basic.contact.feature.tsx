'use client'

import React from "react";
import { Col, Grid, Row, Form, ButtonToolbar, Button, Input } from "rsuite";

const Textarea = React.forwardRef((props, ref: any) => <Input {...props} rows={5} as="textarea" ref={ref} />);

export default function DefaultBasicContactFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <div id="info-wrapper">
                            <span id="title-head">Contact</span> <span id="title-tail">Me</span>
                            <p id="details">
                                Feel free to reach out to me for any assistance, inquiries, or professional and personal project needs. I'm always open to connecting, whether it's for collaboration, hiring, consulting, or simply to
                                <span className="text-highlight-full"> help</span> with any questions you might have. I'm here to contribute my expertise and support you in achieving your goals.
                            </p>
                        </div>
                    </Row>
                    <Row className="show-grid" id="connect-wrapper">
                        <Col xs={14} >
                            <div id="contact-wrapper">
                                <p id="info">
                                    <span id="info-title">Address _ </span> 23 S 80 Road, Benedict,ne, 68316 United States
                                </p>
                                <p id="info">
                                    <span id="info-title">Phone _ </span> +88 013239 87404
                                </p>
                                <p id="info">
                                    <span id="info-title">E mail _ </span> abir71.hosen@gmail.com
                                </p>
                                <p id="info">
                                    <span id="info-title">Website _ </span> abir71.com
                                </p>
                            </div>
                        </Col>
                        <Col xs={10} >
                            <Form>
                                <Form.Group controlId="email">
                                    <Form.ControlLabel>Email</Form.ControlLabel>
                                    <Form.Control name="email" type="email" />
                                    <Form.HelpText tooltip>Email is required</Form.HelpText>
                                </Form.Group>
                                <Form.Group controlId="textarea">
                                    <Form.ControlLabel>Textarea</Form.ControlLabel>
                                    <Form.Control name="textarea" accepter={Textarea} />
                                </Form.Group>
                                <Form.Group>
                                    <ButtonToolbar>
                                        <Button appearance="primary">Submit</Button>
                                    </ButtonToolbar>
                                </Form.Group>
                            </Form>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
