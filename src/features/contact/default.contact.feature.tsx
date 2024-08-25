'use client'

import React from "react";
import { Col, Grid, Row, Form, ButtonToolbar, Button, Input } from "rsuite";

const Textarea = React.forwardRef((props, ref: any) => <Input {...props} rows={5} as="textarea" ref={ref} />);

export default function DefaultcontentContactFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Row className="show-grid">
                                <Col id="info-wrapper" className="col-container">
                                    <span id="title-head">Contact</span> <span id="title-tail">Me</span>
                                    <p id="details">
                                        Feel free to reach out to me for any assistance, inquiries, or professional and personal project needs. I'm always open to connecting, whether it's for collaboration, hiring, consulting, or simply to
                                        <span className="text-highlight-full"> help</span> with any questions you might have. I'm here to contribute my expertise and support you in achieving your goals.
                                    </p>
                                </Col>
                            </Row>
                            <Row className="show-grid">
                                <Col xs={24} mdHidden lgHidden xlHidden xxlHidden className="col-container">
                                    <Form fluid>
                                        <Form.Group controlId="email">
                                            <Form.ControlLabel>Email</Form.ControlLabel>
                                            <Form.Control name="email" type="email" />
                                            <Form.HelpText tooltip>Email is required</Form.HelpText>
                                        </Form.Group>
                                        <Form.Group controlId="textarea">
                                            <Form.ControlLabel>Message</Form.ControlLabel>
                                            <Form.Control name="textarea" accepter={Textarea} />
                                        </Form.Group>
                                        <Form.Group>
                                            <ButtonToolbar>
                                                <Button appearance="primary" block>Submit</Button>
                                            </ButtonToolbar>
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col xs={24} md={12} className="col-container">
                                    <div id="contact-wrapper">
                                        <table>
                                            <tbody>
                                                <tr>
                                                    <td className="info-title">Address _ </td>
                                                    <td className="info"> 23 S 80 Road, Benedict,ne, 68316 United States</td>
                                                </tr>
                                                <tr>
                                                    <td className="info-title">Phone _ </td>
                                                    <td className="info"> +88 013239 87404</td>
                                                </tr>
                                                <tr>
                                                    <td className="info-title">E mail _ </td>
                                                    <td className="info">abir71.hosen@gmail.com</td>
                                                </tr>
                                                <tr>
                                                    <td className="info-title">Website _ </td>
                                                    <td className="info">abir71.com</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Col>
                                <Col xsHidden smHidden md={12} className="col-container">
                                    <Form fluid>
                                        <Form.Group controlId="email">
                                            <Form.ControlLabel>Email</Form.ControlLabel>
                                            <Form.Control name="email" type="email" />
                                            <Form.HelpText tooltip>Email is required</Form.HelpText>
                                        </Form.Group>
                                        <Form.Group controlId="textarea">
                                            <Form.ControlLabel>Message</Form.ControlLabel>
                                            <Form.Control name="textarea" accepter={Textarea} />
                                        </Form.Group>
                                        <Form.Group>
                                            <ButtonToolbar>
                                                <Button appearance="primary" block>Submit</Button>
                                            </ButtonToolbar>
                                        </Form.Group>
                                    </Form>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
