'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import { fetchUserDetails } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";

export default function AdminContactFeature() {

    const session = useSelector((state: RootState) => state.auth.session)
    console.log(session)

    const [edit, setEdit] = useState(false)
    const [email, setEmail] = useState(session?.user?.email)
    const [name, setName] = useState('')
    const [phone, setPhone] = useState(session?.user?.phone)
    const [address, setAddress] = useState(false)
    const [website, setWebsite] = useState(false)
    const [profileImageLink, setProfileImageLink] = useState(false)
    const [aboutImageLink, setAboutImageLink] = useState(false)

    useEffect(() => {
        fetchUserDetails(session).then((response) => {
            const { data, error } = response
            console.log("response: ", response)
        })
    }, [])

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col xsOffset={16} mdOffset={21} xxlOffset={22} className="col-container">
                        {!edit && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => setEdit(true)} block>Edit</IconButton>}
                        {edit && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => setEdit(false)} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid">
                    <Form fluid>
                        <Col xs={24} md={12} className="col-container basic-shadow">
                            <Form.Group controlId="email">
                                <Form.ControlLabel>Email</Form.ControlLabel>
                                <Form.Control name="email" type="email" disabled={!edit} value={email} onChange={v => setEmail(v)} autoComplete="off" />
                                <Form.HelpText>Required</Form.HelpText>
                            </Form.Group>
                            <Form.Group controlId="phone">
                                <Form.ControlLabel>Phone</Form.ControlLabel>
                                <Form.Control name="phone" disabled={!edit} value={phone} onChange={v => setPhone(v)} autoComplete="off" />
                                <Form.HelpText>Required</Form.HelpText>
                            </Form.Group>
                            <Form.Group>
                                <ButtonToolbar>
                                    <Button appearance="primary" block>Submit</Button>
                                    <Button appearance="default" block>Cancel</Button>
                                </ButtonToolbar>
                            </Form.Group>
                        </Col>

                        <Col xs={24} md={12} className="col-container basic-shadow">
                            <Form.Group controlId="profile-picture">
                                <Form.ControlLabel>Profile Picture</Form.ControlLabel>
                                <Uploader action="//jsonplaceholder.typicode.com/posts/" draggable disabled={!edit}>
                                    <div style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span className="uploader-info" >Click or Drag files to this area to upload</span>
                                    </div>
                                </Uploader>
                            </Form.Group>
                            <Form.Group controlId="about-picture">
                                <Form.ControlLabel>About Picture</Form.ControlLabel>
                                <Uploader action="//jsonplaceholder.typicode.com/posts/" draggable disabled={!edit}>
                                    <div style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span className="uploader-info">Click or Drag files to this area to upload</span>
                                    </div>
                                </Uploader>
                            </Form.Group>
                            <Form.Group>
                                <ButtonToolbar>
                                    <Button appearance="primary" block>Submit</Button>
                                    <Button appearance="default" block>Cancel</Button>
                                </ButtonToolbar>
                            </Form.Group>
                        </Col>

                        <Col xs={24} className="col-container basic-shadow">
                            <Form.Group controlId="name">
                                <Form.ControlLabel>Name</Form.ControlLabel>
                                {/* <Input name="email" type="text" value={email} onChange={v => setEmail(v)} autoComplete="off" /> */}
                                <Form.Control name="name" value={name} disabled={!edit} />
                                <Form.HelpText>Required</Form.HelpText>
                            </Form.Group>
                            <Form.Group controlId="website">
                                <Form.ControlLabel>Website</Form.ControlLabel>
                                <Form.Control name="website" disabled={!edit} />
                            </Form.Group>
                            <Form.Group controlId="address">
                                <Form.ControlLabel>Address</Form.ControlLabel>
                                <Form.Control name="address" disabled={!edit} />
                                <Form.HelpText>Required</Form.HelpText>
                            </Form.Group>
                            <Form.Group>
                                <ButtonToolbar>
                                    <Button appearance="primary" block>Submit</Button>
                                    <Button appearance="default" block>Cancel</Button>
                                </ButtonToolbar>
                            </Form.Group>
                        </Col>
                    </Form>
                </Row>
            </Grid>
        </>
    );
}
