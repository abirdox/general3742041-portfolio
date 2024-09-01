'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Input } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import { createProjectByUser, fetchProjectsByUser, removeFiles, updateProjectByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path } from "@/utils/config";
import ProjectCard from "@/components/card/project.card.component";

function previewFile(file: any, callback: (value: any) => any) {
    const reader = new FileReader();
    reader.onloadend = () => {
        callback(reader.result);
    };
    reader.readAsDataURL(file);
}

export default function AdminProjectFeature() {

    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [projectsData, setProjectsData] = useState<any[]>([])
    const [projectData, setProjectData] = useState<any>()

    const [id, setId] = useState('')
    const [name, setName] = useState<any>('')
    const [type, setType] = useState<any>('')
    const [contribution, setContribution] = useState<any>('')
    const [description, setDescription] = useState<any>('')
    const [start_date, setStartDate] = useState<any>()
    const [end_date, setEndDate] = useState<any>()
    const [avatar_url, setAvatarUrl] = useState<any>('')
    const [url_one, setUrlOne] = useState<any>('')
    const [url_two, setUrlTwo] = useState<any>('')


    const toaster = useToaster();
    const [uploadingAvatarImage, setUploadingAvatarImage] = React.useState(false);
    const [avatarImageFileInfo, setAvatarImageFileInfo] = React.useState(null);


    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        fetchProjectsByUser(session).then((response) => {
            const { data, error } = response
            if (data) {
                let projects = data
                setProjectsData(projects)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const saveProject = async () => {
        console.log(name, type, id)
        if (!loading) {
            if (!projectData?.id) {
                const { data, error } = await createProjectByUser({
                    name, start_date, end_date, type, contribution, description, url_one, url_two //skills, strong_focus, platform_avatar_url
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchProjects()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateProjectByUser({
                    name, start_date, end_date, type, contribution, description, url_one, url_two  //skills, strong_focus, platform_avatar_url
                }, projectData?.id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchProjects()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            }
        }
    }

    const setProject = (project: any) => {
        setProjectData(project)

        setName(project?.name)
        setType(project?.type)
        setContribution(project?.contribution)
        setDescription(project?.description)
        setStartDate(project?.start_date)
        setEndDate(project?.end_date)
        setAvatarUrl(project?.avatar_url)
        setUrlOne(project?.url_one)
        setUrlTwo(project?.url_two)
    }

    const emptyExperience = () => {
        setProjectData(null)

        setName('')
        setType('')
        setContribution('')
        setDescription('')
        setStartDate(null)
        setEndDate(null)
        setAvatarUrl('')
        setUrlOne('')
        setUrlTwo('')
    }

    console.log(projectData, start_date, end_date)


    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    {
                        projectsData.length ? projectsData?.map(project => {
                            return (
                                <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                    <ProjectCard onClick={() => {
                                        setCreate(false)
                                        setEdit(false)
                                        setView(true)
                                        setProject(project)
                                    }} data={project} />
                                </Col>
                            )
                        }) :
                            'No Project added!'
                    }
                </Row>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={0} className="col-header">
                        <IconButton appearance="primary" active icon={<PlusIcon />} onClick={() => { setCreate(true); setView(false); setEdit(false); emptyExperience() }} block>Create</IconButton>
                    </Col>
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={12} className="col-header">
                        {view && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => { setCreate(false); setView(false); setEdit(true); projectData && setProject(projectData) }} block>Edit</IconButton>}
                        {!view && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => { setCreate(false); setView(true); setEdit(false) }} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid" hidden={!(create || edit || view)}>
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">
                            <Row className="show-grid">

                                <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">
                                    <Form.Group controlId="profile-picture">
                                        <Form.ControlLabel>Profile Picture</Form.ControlLabel>

                                        <Uploader
                                            fileListVisible={false}
                                            listType="picture"
                                            action="api/file-upload"
                                            onUpload={file => {
                                                setUploadingAvatarImage(true);
                                                previewFile(file.blobFile, value => {
                                                    setAvatarImageFileInfo(value);
                                                });
                                            }}
                                            onSuccess={async (response, file) => {
                                                setUploadingAvatarImage(false);
                                                // toaster.push(<Message type="success">Uploaded successfully</Message>);
                                                if (!projectData?.id) {
                                                    const { data, error } = await createProjectByUser({
                                                        avatar_url: response.fullPath
                                                    })
                                                    if (!error) {
                                                        toast.success("Contact with profile picture created Successfully!")
                                                        await fetchProjects()
                                                        setEdit(false)
                                                        setCreate(false)
                                                        setView(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != projectData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])

                                                        setAvatarImageFileInfo(null);
                                                        setUploadingAvatarImage(false);
                                                    }
                                                } else {
                                                    const { data, error } = await updateProjectByUser({
                                                        avatar_url: response.fullPath
                                                    }, id, session)
                                                    if (!error) {
                                                        toast.success("Profile picture updated successfully!")
                                                        const tokens = projectData?.avatar_url.split('/')
                                                        if (tokens[tokens.length - 1] != projectData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
                                                        console.log("removeD: ")
                                                        await fetchProjects()
                                                        setEdit(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != projectData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
                                                        setAvatarImageFileInfo(null);
                                                        setUploadingAvatarImage(false);

                                                    }
                                                }
                                            }}
                                            onError={(response, file) => {
                                                setAvatarImageFileInfo(null);
                                                setUploadingAvatarImage(false);
                                                toaster.push(<Message type="error">{response.response.message}</Message>);
                                            }}
                                            disabled={view}
                                        >
                                            <button style={{ width: 350, height: 200 }} disabled={!edit}>
                                                {uploadingAvatarImage && <Loader backdrop center />}
                                                {avatarImageFileInfo ? (
                                                    <img src={avatarImageFileInfo} width="100%" height="100%" />
                                                ) : avatar_url ? <img src={storage_base_path + avatar_url} width="100%" height="100%" />
                                                    : (
                                                        <AvatarIcon style={{ fontSize: 80 }} />
                                                    )}
                                            </button>
                                        </Uploader>
                                    </Form.Group>
                                </Col>
                                <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">

                                    <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                        <Form.Group controlId="name">
                                            <Form.ControlLabel>Name</Form.ControlLabel>
                                            <Form.Control name="name" value={create || edit ? name : projectData?.name ?? ''} onChange={v => setName(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col>

                                    <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                        <Form.Group controlId="type">
                                            <Form.ControlLabel>Type</Form.ControlLabel>
                                            <Form.Control name="type" value={create || edit ? type : projectData?.type ?? ''} onChange={v => setType(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col>
                                </Col>

                            </Row>


                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="contribution">
                                    <Form.ControlLabel>Contribution</Form.ControlLabel>
                                    <Form.Control name="contribution" value={create || edit ? contribution : projectData?.contribution ?? ''} onChange={v => setContribution(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>


                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="start_date">
                                    <Form.ControlLabel>Start Date</Form.ControlLabel>
                                    <DatePicker block name="start_date" value={create || edit ? (start_date && new Date(start_date)) : (projectData?.start_date && new Date(projectData?.start_date)) ?? null}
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
                                    <DatePicker block name="end_date" value={create || edit ? (end_date && new Date(end_date)) : (projectData?.end_date && new Date(projectData?.end_date)) ?? null}
                                        onChange={v => {
                                            let value = v ? (v?.getFullYear() + '-' + (v?.getMonth() + 1) + '-' + v?.getDate()) : null
                                            setEndDate(value)
                                        }}
                                        disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>


                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="description">
                                    <Form.ControlLabel>Description</Form.ControlLabel>
                                    <Input name="description" as="textarea" rows={3} value={create || edit ? description : projectData?.description ?? ''} onChange={v => setDescription(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="url_one">
                                    <Form.ControlLabel>First URL</Form.ControlLabel>
                                    <Form.Control name="url_one" value={create || edit ? url_one : projectData?.url_one ?? ''} onChange={v => setUrlOne(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="url_two">
                                    <Form.ControlLabel>Second Url</Form.ControlLabel>
                                    <Form.Control name="url_two" value={create || edit ? url_two : projectData?.url_two ?? ''} onChange={v => setUrlTwo(v)} disabled={view} />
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
                                <Button appearance="primary" block onClick={saveProject}>Submit</Button>
                                <Button appearance="default" onClick={() => { setCreate(false); setEdit(false); setView(false) }} block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
