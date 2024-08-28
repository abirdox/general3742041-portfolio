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
import { createContactByUser, createExperienceByUser, fetchContactByUser, fetchExperiencesByUser, fetchUserDetails, removeFiles, updateContactByUser, updateExperienceByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path } from "@/utils/config";
import ExperienceCard from "@/components/card/experience.card.component";

function previewFile(file: any, callback: (value: any) => any) {
    const reader = new FileReader();
    reader.onloadend = () => {
        callback(reader.result);
    };
    reader.readAsDataURL(file);
}

export default function AdminExperienceFeature() {


    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [experiencesData, setExperiencesData] = useState<any[]>([])
    const [experienceData, setExperienceData] = useState<any>()

    const [id, setId] = useState('')
    const [platform, setPlatform] = useState<any>('')
    const [start_date, setStartDate] = useState<any>()
    const [end_date, setEndDate] = useState<any>()
    const [designation, setDesignation] = useState<any>('')
    const [skills, setSkills] = useState<any>('')
    const [strong_focus, setStrongFocus] = useState<any>('')
    const [order, setOrder] = useState<any>(0)
    const [platform_avatar_url, setPlatformAvatarUrl] = useState<any>('')


    const toaster = useToaster();
    const [uploadingAboutMe, setUploadingAboutMe] = React.useState(false);
    const [aboutMeFileInfo, setAboutMeFileInfo] = React.useState(null);
    const [uploadingProfileImage, setUploadingProfileImage] = React.useState(false);
    const [profileImageFileInfo, setProfileImageFileInfo] = React.useState(null);


    useEffect(() => {
        fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
        fetchExperiencesByUser(session).then((response) => {
            const { data, error } = response
            if (data) {
                let experiences = data//?.map(exp => { return { ...exp, start_date: new Date(exp.start_date), end_date: new Date(exp.end_date) } })
                setExperiencesData(experiences)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const saveExperience = async () => {
        console.log(platform, designation, id)
        if (!loading) {
            if (!experienceData?.id) {
                const { data, error } = await createExperienceByUser({
                    platform, start_date, end_date, designation, order, //skills, strong_focus, platform_avatar_url
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchExperiences()
                    setCreate(false); setEdit(false); setView(false)
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateExperienceByUser({
                    platform, start_date, end_date, designation, order, //skills, strong_focus, platform_avatar_url
                }, experienceData?.id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchExperiences()
                    setCreate(false); setEdit(false); setView(false)
                }
                else toast.error(error.message)
            }
        }
    }

    const setExperience = (experience: any) => {
        setExperienceData(experience)

        setPlatform(experience?.platform)
        setDesignation(experience?.designation)
        setSkills(experience?.skills)
        setStrongFocus(experience?.strong_focus)
        setOrder(experience?.order)
        setStartDate(experience?.start_date)
        setEndDate(experience?.end_date)
    }

    const emptyExperience = () => {
        setExperienceData(null)

        setPlatform('')
        setDesignation('')
        setSkills(null)
        setStrongFocus(null)
        setOrder(0)
        setStartDate(null)
        setEndDate(null)
    }

    console.log(experienceData, start_date, end_date)


    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    {
                        experiencesData.length ? experiencesData?.map(experience => {
                            return (
                                <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                    <ExperienceCard onClick={() => {
                                        setCreate(false)
                                        setEdit(false)
                                        setView(true)
                                        setExperience(experience)
                                    }} data={experience} />
                                </Col>
                            )
                        }) :
                            'No Experience added!'
                    }
                </Row>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={0} className="col-header">
                        <IconButton appearance="primary" active icon={<PlusIcon />} onClick={() => { setCreate(true); setView(false); setEdit(false); emptyExperience() }} block>Create</IconButton>
                    </Col>
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={12} className="col-header">
                        {view && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => { setCreate(false); setView(false); setEdit(true); experienceData && setExperience(experienceData) }} block>Edit</IconButton>}
                        {!view && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => { setCreate(false); setView(true); setEdit(false) }} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid" hidden={!(create || edit || view)}>
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="platform">
                                    <Form.ControlLabel>Platform</Form.ControlLabel>
                                    <Form.Control name="platform" value={create || edit ? platform : experienceData?.platform ?? ''} onChange={v => setPlatform(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="designation">
                                    <Form.ControlLabel>Designation</Form.ControlLabel>
                                    <Form.Control name="designation" value={create || edit ? designation : experienceData?.designation ?? ''} onChange={v => setDesignation(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="start_date">
                                    <Form.ControlLabel>Start Date</Form.ControlLabel>
                                    <DatePicker block name="start_date" value={create || edit ? (start_date && new Date(start_date)) : (experienceData?.start_date && new Date(experienceData?.start_date)) ?? null}
                                        onChange={v => {
                                            let value = v ? (v?.getFullYear() + '-' + (v?.getMonth() + 1) + '-' + v?.getDate()) : null
                                            setStartDate(value)
                                        }}
                                        disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="end_date">
                                    <Form.ControlLabel>End Date</Form.ControlLabel>
                                    <DatePicker block name="end_date" value={create || edit ? (end_date && new Date(end_date)) : (experienceData?.end_date && new Date(experienceData?.end_date)) ?? null}
                                        onChange={v => {
                                            let value = v ? (v?.getFullYear() + '-' + (v?.getMonth() + 1) + '-' + v?.getDate()) : null
                                            setEndDate(value)
                                        }}
                                        disabled={view} />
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
                                <Button appearance="primary" block onClick={saveExperience}>Submit</Button>
                                <Button appearance="default" onClick={() => { setCreate(false); setEdit(false); setView(false) }} block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
