'use client'

import React, { useEffect, useState } from "react";
import { Form, ButtonToolbar, Button, Grid, Row, Col, IconButton, Uploader, Message, Loader, useToaster } from 'rsuite';
import EditIcon from '@rsuite/icons/Edit';
import VisibleIcon from '@rsuite/icons/Visible';
import { createContactByUser, fetchContactByUser, fetchUserDetails, removeFiles, updateContactByUser } from "@/utils/supabase-apis";
import { useSelector } from "react-redux";
import { RootState } from "@/utils/store";
import { toast } from "react-toastify";
import AvatarIcon from '@rsuite/icons/legacy/Avatar';
import { storage_base_path } from "@/utils/config";

function previewFile(file: any, callback: (value: any) => any) {
    const reader = new FileReader();
    reader.onloadend = () => {
        callback(reader.result);
    };
    reader.readAsDataURL(file);
}

export default function AdminContactFeature() {

    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [contactData, setContactData] = useState<any>({})
    const [edit, setEdit] = useState(false)
    const [id, setId] = useState('')
    const [first_name, setFirstName] = useState('')
    const [last_name, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [first_address, setFirstAddress] = useState('')
    const [second_address, setSecondAddress] = useState('')
    const [website, setWebsite] = useState('')
    const [facebook, setFacebook] = useState('')
    const [youtube, setYoutube] = useState('')
    const [linkedin, setLinkedin] = useState('')
    const [medium, setMedium] = useState('')
    const [x, setX] = useState('')
    const [instagram, setInstagram] = useState('')
    const [profile_image_url, setProfileImageUrl] = useState('')
    const [about_me_image_url, setAboutMeImageUrl] = useState('')


    const toaster = useToaster();
    const [uploadingAboutMe, setUploadingAboutMe] = React.useState(false);
    const [aboutMeFileInfo, setAboutMeFileInfo] = React.useState(null);
    const [uploadingProfileImage, setUploadingProfileImage] = React.useState(false);
    const [profileImageFileInfo, setProfileImageFileInfo] = React.useState(null);


    useEffect(() => {
        fetchContact()
    }, [])

    const fetchContact = async () => {
        fetchContactByUser(session).then((response) => {
            const { data, error } = response
            if (data) {
                let contact = data[0]
                setContactData(contact)
                setId(contact?.id)
                setFirstName(contact?.first_name)
                setLastName(contact?.last_name)
                setEmail(contact?.email)
                setPhone(contact?.phone)
                setFirstAddress(contact?.first_address)
                setSecondAddress(contact?.second_address)
                setWebsite(contact?.website)
                setFacebook(contact?.facebook)
                setYoutube(contact?.youtube)
                setLinkedin(contact?.linkedin)
                setMedium(contact?.medium)
                setX(contact?.x)
                setInstagram(contact?.instagram)
                setProfileImageUrl(contact?.profile_image_url)
                setAboutMeImageUrl(contact?.about_me_image_url)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    const saveContact = async () => {
        if (!loading) {
            if (!contactData?.id) {
                const { data, error } = await createContactByUser({
                    first_name, last_name, email, phone, first_address, second_address, website, facebook, linkedin, youtube, medium, x, instagram
                })
                if (!error) {
                    toast.success("Created Successfully!")
                    await fetchContact()
                    setEdit(false)
                }
                else toast.error(error.message)
            } else {
                const { data, error } = await updateContactByUser({
                    first_name, last_name, email, phone, first_address, second_address, website, facebook, linkedin, youtube, medium, x, instagram
                }, id, session)
                if (!error) {
                    toast.success("Updated Successfully!")
                    await fetchContact()
                    setEdit(false)
                }
                else toast.error(error.message)
            }
        }
    }

    console.log(contactData)

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col xs={24} sm={12} smPush={12} md={6} mdPush={18} className="col-header">
                        {!edit && <IconButton appearance="primary" active icon={<EditIcon />} onClick={() => setEdit(true)} block>Edit</IconButton>}
                        {edit && <IconButton appearance="primary" active icon={<VisibleIcon />} onClick={() => setEdit(false)} block>View</IconButton>}
                    </Col>
                </Row>
                <Row className="show-grid">
                    <Form fluid>
                        <Col xs={24} className="col-container basic-shadow">

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="firstName">
                                    <Form.ControlLabel>First Name</Form.ControlLabel>
                                    <Form.Control name="firstName" value={edit ? first_name : contactData?.first_name} onChange={v => setFirstName(v)} disabled={!edit} />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="lastName">
                                    <Form.ControlLabel>Last Name</Form.ControlLabel>
                                    <Form.Control name="lastName" value={edit ? last_name : contactData?.last_name ?? ''} onChange={v => setLastName(v)} disabled={!edit} />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="email">
                                    <Form.ControlLabel>Email</Form.ControlLabel>
                                    <Form.Control name="email" type="email" disabled={!edit} value={edit ? email : contactData?.email ?? ''} onChange={v => setEmail(v)} autoComplete="off" />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="phone">
                                    <Form.ControlLabel>Phone</Form.ControlLabel>
                                    <Form.Control name="phone" disabled={!edit} value={edit ? phone : contactData?.phone ?? ''} onChange={v => setPhone(v)} autoComplete="off" />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="firstAddress">
                                    <Form.ControlLabel>First Address</Form.ControlLabel>
                                    <Form.Control name="firstAddress" disabled={!edit} value={edit ? first_address : contactData?.first_address ?? ''} onChange={v => setFirstAddress(v)} />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="secondAddress">
                                    <Form.ControlLabel>Second Address</Form.ControlLabel>
                                    <Form.Control name="secondAddress" disabled={!edit} value={edit ? second_address : contactData?.second_address ?? ''} onChange={v => setSecondAddress(v)} />
                                    <Form.HelpText hidden={!edit}>Required</Form.HelpText>
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="website">
                                    <Form.ControlLabel>Website</Form.ControlLabel>
                                    <Form.Control name="website" disabled={!edit} value={edit ? website : contactData?.website ?? ''} onChange={v => setWebsite(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="facebook">
                                    <Form.ControlLabel>Facebook Link</Form.ControlLabel>
                                    <Form.Control name="facebook" disabled={!edit} value={edit ? facebook : contactData?.facebook ?? ''} onChange={v => setFacebook(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="instagram">
                                    <Form.ControlLabel>Instagram Link</Form.ControlLabel>
                                    <Form.Control name="instagram" disabled={!edit} value={edit ? instagram : contactData?.instagram ?? ''} onChange={v => setInstagram(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="x">
                                    <Form.ControlLabel>Twitter Link</Form.ControlLabel>
                                    <Form.Control name="x" disabled={!edit} value={edit ? x : contactData?.x ?? ''} onChange={v => setX(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="youtube">
                                    <Form.ControlLabel>Youtube Link</Form.ControlLabel>
                                    <Form.Control name="youtube" disabled={!edit} value={edit ? youtube : contactData?.youtube ?? ''} onChange={v => setYoutube(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="medium">
                                    <Form.ControlLabel>Medium Link</Form.ControlLabel>
                                    <Form.Control name="medium" disabled={!edit} value={edit ? medium : contactData?.medium ?? ''} onChange={v => setMedium(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} className="col-container">
                                <Form.Group controlId="linkedin">
                                    <Form.ControlLabel>Linkedin Link</Form.ControlLabel>
                                    <Form.Control name="linkedin" disabled={!edit} value={edit ? linkedin : contactData?.linkedin ?? ''} onChange={v => setLinkedin(v)} />
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="profile-picture">
                                    <Form.ControlLabel>Profile Picture</Form.ControlLabel>

                                    <Uploader
                                        fileListVisible={false}
                                        listType="picture"
                                        action="api/file-upload"
                                        onUpload={file => {
                                            setUploadingProfileImage(true);
                                            previewFile(file.blobFile, value => {
                                                setProfileImageFileInfo(value);
                                            });
                                        }}
                                        onSuccess={async (response, file) => {
                                            setUploadingProfileImage(false);
                                            // toaster.push(<Message type="success">Uploaded successfully</Message>);
                                            if (!contactData?.id) {
                                                const { data, error } = await createContactByUser({
                                                    profile_image_url: response.fullPath
                                                })
                                                if (!error) {
                                                    toast.success("Contact with profile picture created Successfully!")
                                                    await fetchContact()
                                                    setEdit(false)
                                                }
                                                else toast.error(error.message)
                                            } else {
                                                const { data, error } = await updateContactByUser({
                                                    profile_image_url: response.fullPath
                                                }, id, session)
                                                if (!error) {
                                                    toast.success("Profile picture updated successfully!")
                                                    const tokens = contactData?.profile_image_url.split('/')
                                                    if (tokens[tokens.length - 1] != contactData?.profile_image_url) await removeFiles([tokens[tokens.length - 1]])
                                                    console.log("removeD: ")
                                                    await fetchContact()
                                                    setEdit(false)
                                                }
                                                else toast.error(error.message)
                                            }
                                        }}
                                        onError={(response, file) => {
                                            setProfileImageFileInfo(null);
                                            setUploadingProfileImage(false);
                                            toaster.push(<Message type="error">{response.response.message}</Message>);
                                        }}
                                        disabled={!edit}
                                    >
                                        <button style={{ width: 250, height: 250 }} disabled={!edit}>
                                            {uploadingProfileImage && <Loader backdrop center />}
                                            {profileImageFileInfo ? (
                                                <img src={profileImageFileInfo} width="100%" height="100%" />
                                            ) : profile_image_url ? <img src={storage_base_path + profile_image_url} width="100%" height="100%" />
                                                : (
                                                    <AvatarIcon style={{ fontSize: 80 }} />
                                                )}
                                        </button>
                                    </Uploader>
                                </Form.Group>
                            </Col>

                            <Col xs={24} sm={12} md={12} lg={12} xl={12} className="col-container">
                                <Form.Group controlId="about-picture">
                                    <Form.ControlLabel>About Me Picture</Form.ControlLabel>

                                    <Uploader
                                        fileListVisible={false}
                                        listType="picture"
                                        action="api/file-upload"
                                        onUpload={file => {
                                            setUploadingAboutMe(true);
                                            previewFile(file.blobFile, value => {
                                                setAboutMeFileInfo(value);
                                            });
                                        }}
                                        onSuccess={async (response, file) => {
                                            setUploadingAboutMe(false);
                                            // toaster.push(<Message type="success">{response.message}</Message>); 
                                            if (!contactData?.id) {
                                                const { data, error } = await createContactByUser({
                                                    about_me_image_url: response.fullPath
                                                })
                                                if (!error) {
                                                    toast.success("Contact with profile picture created Successfully!")
                                                    await fetchContact()
                                                    setEdit(false)
                                                }
                                                else toast.error(error.message)
                                            } else {
                                                const { data, error } = await updateContactByUser({
                                                    about_me_image_url: response.fullPath
                                                }, id, session)
                                                if (!error) {
                                                    toast.success("Profile picture updated successfully!")
                                                    const tokens = contactData?.about_me_image_url.split('/')
                                                    console.log('tokens: ', tokens, tokens.length)
                                                    if (tokens[tokens.length - 1] != contactData?.about_me_image_url) await removeFiles([tokens[tokens.length - 1]])
                                                    await fetchContact()
                                                    setEdit(false)
                                                }
                                                else toast.error(error.message)
                                            }
                                        }}
                                        onError={(response, file) => {
                                            setAboutMeFileInfo(null);
                                            setUploadingAboutMe(false);
                                            toaster.push(<Message type="error">{response.response.message}</Message>);
                                        }}
                                        disabled={!edit}
                                    >
                                        <button style={{ width: 250, height: 250 }} disabled={!edit}>
                                            {uploadingAboutMe && <Loader backdrop center />}
                                            {aboutMeFileInfo ? (
                                                <img src={aboutMeFileInfo} width="100%" height="100%" />
                                            ) : about_me_image_url ? <img src={storage_base_path + about_me_image_url} width="100%" height="100%" />
                                                : (
                                                    <AvatarIcon style={{ fontSize: 80 }} />
                                                )}
                                        </button>
                                    </Uploader>
                                </Form.Group>
                            </Col>
                        </Col>
                    </Form>
                </Row>
                <Row hidden={!edit}>
                    <Col xs={24} className="col-footer">
                        <Form.Group>
                            <ButtonToolbar>
                                <Button appearance="primary" block onClick={saveContact}>Submit</Button>
                                <Button appearance="default" block>Cancel</Button>
                            </ButtonToolbar>
                        </Form.Group>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
