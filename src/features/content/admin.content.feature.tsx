'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster, Panel, Placeholder, PanelProps, DatePicker, Text, InputNumber, Input } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import PlusIcon from '@rsuite/icons/Plus';
import { createContentByUser, fetchContentsByUser, removeFiles, updateContentByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path } from "@/utils/config";
import ProjectCard from "@/components/card/project.card.component";
import ContentCard from "@/components/card/content.card.component";

function previewFile(file: any, callback: (value: any) => any) {
    const reader = new FileReader();
    reader.onloadend = () => {
        callback(reader.result);
    };
    reader.readAsDataURL(file);
}

export default function AdminContentFeature() {

    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [contentsData, setContentsData] = useState<any[]>([])
    const [contentData, setContentData] = useState<any>()

    const [id, setId] = useState('')
    const [title, setTitle] = useState<any>('')
    const [media, setMedia] = useState<any>('')
    const [tag, setTag] = useState<any>('')
    const [url, setUrl] = useState<any>('')
    const [description, setDescription] = useState<any>('')
    const [avatar_url, setAvatarUrl] = useState<any>('')


    const toaster = useToaster();
    const [uploadingAvatarImage, setUploadingAvatarImage] = React.useState(false);
    const [avatarImageFileInfo, setAvatarImageFileInfo] = React.useState(null);


    useEffect(() => {
        fetchContents()
    }, [])

    const fetchContents = async () => {
        fetchContentsByUser(session).then((response) => {
            const { data, error } = response
            if (data) {
                let contents = data
                setContentsData(contents)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const saveContent = async () => {
        console.log(title, id)
        if (!loading) {
            if (!contentData?.id) {
                const { data, error } = await createContentByUser({
                    title, tag, description, url, media //skills, strong_focus, platform_avatar_url
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchContents()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateContentByUser({
                    title, tag, description, url, media  //skills, strong_focus, platform_avatar_url
                }, contentData?.id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchContents()
                    setCreate(false); setEdit(false); setView(false)

                    setAvatarImageFileInfo(null);
                    setUploadingAvatarImage(false);
                }
                else toast.error(error.message)
            }
        }
    }

    const setProject = (project: any) => {
        setContentData(project)

        setTitle(project?.title)
        setTag(project?.tag)
        setMedia(project?.media)

        setDescription(project?.description)
        setAvatarUrl(project?.avatar_url)
        setUrl(project?.url)
    }

    const emptyContent = () => {
        setContentData(null)
        setAvatarImageFileInfo(null);
        setUploadingAvatarImage(false);

        setTitle('')
        setTag('')
        setMedia('')

        setDescription('')
        setAvatarUrl('')
        setUrl('')
    }

    console.log(contentData,)


    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    {
                        contentsData.length ? contentsData?.map(content => {
                            return (
                                <Col xs={24} sm={12} md={8} className="col-container">
                                    <ContentCard onClick={() => {
                                        setCreate(false)
                                        setEdit(false)
                                        setView(true)
                                        setProject(content)
                                    }} data={content} />
                                </Col>
                            )
                        }) :
                            'No content added!'
                    }
                </Row>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={0} className="col-header">
                        <IconButton appearance="primary" active icon={<PlusIcon />} onClick={() => { setCreate(true); setView(false); setEdit(false); emptyContent() }} block>Create</IconButton>
                    </Col>
                    <Col xs={24} sm={12} smPush={0} md={6} mdPush={12} className="col-header">
                        {view && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => { setCreate(false); setView(false); setEdit(true); contentData && setProject(contentData) }} block>Edit</IconButton>}
                        {!view && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => { setCreate(false); setView(true); setEdit(false) }} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid" hidden={!(create || edit || view)}>
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">
                            <Row className="show-grid">

                                <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">
                                    <Form.Group controlId="profile-picture">
                                        <Form.ControlLabel>Thumbnail</Form.ControlLabel>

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
                                                if (!contentData?.id) {
                                                    const { data, error } = await createContentByUser({
                                                        avatar_url: response.fullPath
                                                    })
                                                    if (!error) {
                                                        toast.success("Contact with profile picture created Successfully!")
                                                        await fetchContents()
                                                        setEdit(false)
                                                        setCreate(false)
                                                        setView(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != contentData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])

                                                        setAvatarImageFileInfo(null);
                                                        setUploadingAvatarImage(false);
                                                    }
                                                } else {
                                                    const { data, error } = await updateContentByUser({
                                                        avatar_url: response.fullPath
                                                    }, contentData?.id, session)
                                                    if (!error) {
                                                        toast.success("Thumbnail updated successfully!")
                                                        const tokens = contentData?.avatar_url.split('/')
                                                        if (tokens[tokens.length - 1] != contentData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
                                                        console.log("removeD: ")
                                                        await fetchContents()
                                                        setEdit(false)
                                                    }
                                                    else {
                                                        toast.error(error.message)
                                                        const tokens = response.fullPath.split('/')
                                                        if (tokens[tokens.length - 1] != contentData?.avatar_url) await removeFiles([tokens[tokens.length - 1]])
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
                                        <Form.Group controlId="title">
                                            <Form.ControlLabel>Title</Form.ControlLabel>
                                            <Form.Control name="title" value={create || edit ? title : contentData?.title ?? ''} onChange={v => setTitle(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col>

                                    <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                        <Form.Group controlId="media">
                                            <Form.ControlLabel>Media</Form.ControlLabel>
                                            <Form.Control name="media" value={create || edit ? media : contentData?.media ?? ''} onChange={v => setMedia(v)} disabled={view} />
                                            <Form.HelpText hidden={view}>Required</Form.HelpText>
                                        </Form.Group>
                                    </Col>

                                </Col>

                            </Row>


                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="description">
                                    <Form.ControlLabel>Description</Form.ControlLabel>
                                    <Input name="description" as="textarea" rows={3} value={create || edit ? description : contentData?.description ?? ''} onChange={v => setDescription(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="tag">
                                    <Form.ControlLabel>Tag</Form.ControlLabel>
                                    <Form.Control name="tag" value={create || edit ? tag : contentData?.tag ?? ''} onChange={v => setTag(v)} disabled={view} />
                                    <Form.HelpText hidden={view}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={24} lg={24} xl={24} className="col-container">
                                <Form.Group controlId="url">
                                    <Form.ControlLabel>URL</Form.ControlLabel>
                                    <Form.Control name="url" value={create || edit ? url : contentData?.url ?? ''} onChange={v => setUrl(v)} disabled={view} />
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
                                <Button appearance="primary" block onClick={saveContent}>Submit</Button>
                                <Button appearance="default" onClick={() => { setCreate(false); setEdit(false); setView(false) }} block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
