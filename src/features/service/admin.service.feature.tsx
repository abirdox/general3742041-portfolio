'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Input } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import MemberIcon from '@rsuite/icons/Member';
import CalendarIcon from '@rsuite/icons/Calendar';
import PageEndIcon from '@rsuite/icons/PageEnd';
import PageTopIcon from '@rsuite/icons/PageTop';
import { createContactByUser, createServiceByUser, fetchAllServices, fetchContactByUser, fetchServicesByUser, fetchUserDetails, removeFiles, updateContactByUser, updateServiceByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import ExperienceCard from "@/components/card/experience.card.component";
import ServiceCard from "@/components/card/service.card.component";

export default function AdminServiceFeature() {

    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [servicesData, setServicesData] = useState<any[]>([])
    const [serviceData, setServiceData] = useState<any>()


    const [id, setId] = useState('')
    const [name, setName] = useState<any>('')
    const [objects, setObjects] = useState<any>('')
    const [level, setLevel] = useState<any>(0)

    useEffect(() => {
        fetchServices()
    }, [])

    const fetchServices = async () => {
        fetchAllServices().then((response) => {
            const { data, error } = response
            if (data) {
                let experiences = data
                setServicesData(experiences)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const saveService = async () => {
        if (!loading) {
            if (!serviceData?.id) {
                const { data, error } = await createServiceByUser({
                    name, objects, level,
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchServices()
                    setCreate(false); setEdit(false); setView(false)
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateServiceByUser({
                    name, objects, level,
                }, serviceData?.id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchServices()
                    setCreate(false); setEdit(false); setView(false)
                }
                else toast.error(error.message)
            }
        }
    }

    const setService = (experience: any) => {
        setServiceData(experience)
        setName(experience?.name)
        setObjects(experience?.objects)
        setLevel(experience?.level)
    }

    const emptyService = () => {
        setServiceData(null)
        setName('')
        setObjects('')
        setLevel(0)
    }

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    {
                        servicesData.length ? servicesData?.map(experience => {
                            return (
                                <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                    <ServiceCard onClick={() => {
                                        setCreate(false)
                                        setEdit(false)
                                        setView(true)
                                        setService(experience)
                                    }} data={experience} />
                                </Col>
                            )
                        }) :
                            'No service added!'
                    }
                </Row>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={0} className="col-header">
                        <IconButton appearance="primary" active icon={<PlusIcon />} onClick={() => { setCreate(true); setView(false); setEdit(false); emptyService() }} block>Create</IconButton>
                    </Col>
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={12} className="col-header">
                        {view && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => { setCreate(false); setView(false); setEdit(true); serviceData && setService(serviceData) }} block>Edit</IconButton>}
                        {!view && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => { setCreate(false); setView(true); setEdit(false) }} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid" hidden={!(create || edit || view)}>
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="name">
                                    <Form.ControlLabel>Name</Form.ControlLabel>
                                    <Form.Control name="name" value={create || edit ? name : serviceData?.name ?? ''} onChange={v => setName(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="level">
                                    <Form.ControlLabel>Level</Form.ControlLabel>
                                    <InputNumber min={0} maxLength={5} name="level" value={create || edit ? level : serviceData?.level ?? ''} onChange={v => setLevel(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="objects">
                                    <Form.ControlLabel>Objects</Form.ControlLabel>
                                    <Input as="textarea" rows={3} name="objects" value={create || edit ? objects : serviceData?.objects ?? ''} onChange={v => setObjects(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>
                        </Col>

                    </Form>
                </Row>
                <Row hidden={!edit && !create}>
                    <Col xs={24} className="col-footer">
                        <Form.Group>
                            <ButtonToolbar>
                                <Button appearance="primary" block onClick={saveService}>Submit</Button>
                                <Button appearance="default" onClick={() => { setCreate(false); setEdit(false); setView(false) }} block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
