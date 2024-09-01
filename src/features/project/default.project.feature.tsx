'use client'

import ExperienceCard from "@/components/card/experience.card.component";
import { fetchAllExperiences, fetchAllProjects, fetchExperiencesByUser } from "@/utils/supabase-apis";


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


export default function DefaultProjectFeature() {

    const [loading, setLoading] = useState(true)
    const [projectsData, setProjectsData] = useState<any[]>([])


    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        fetchAllProjects().then((response) => {
            const { data, error } = response
            if (data) {
                let projects = data
                setProjectsData(projects)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Row className="show-grid">
                                <Col id="info-wrapper" className="col-container">
                                    <span id="title-head">My</span> <span id="title-tail">Project</span>
                                    <p id="details">
                                        I have developed several impactful projects and mentioning some key projects.
                                        <span className="text-highlight-full"> Neog</span> is a mobile app and online platform that helps Bangladeshi migrants secure overseas employment by streamlining government procedures and reducing costs.
                                        <span className="text-highlight-full"> Singistic</span> is an online karaoke app with a user-friendly interface and a diverse range of songs in multiple languages, available on Web, Android, and iOS.
                                        <span className="text-highlight-full"> Sound Raptor</span> allows producers and musicians to share and collaborate on music tracks without needing to download files, supporting various formats.
                                        <span className="text-highlight-full"> Roboket</span> is a marketing automation tool that simplifies lead generation and client communication through social platforms.
                                        <span className="text-highlight-full"> Cloud Infra</span> is a cloud server management app that makes it easy for businesses to manage hosting, offering features like free migration and SSL certificates.
                                        <span className="text-highlight-full"> Tiger ERP</span> centralizes business processes like Purchase, Sales, Inventory, and Accounts into a single platform, enhancing operational efficiency.
                                    </p>
                                </Col>
                            </Row>
                            <Row className="show-grid">
                                {
                                    projectsData.length ? projectsData?.map(project => {
                                        return (
                                            <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                                <ProjectCard onClick={() => {
                                                }} data={project} />
                                            </Col>
                                        )
                                    }) :
                                        'No Project added!'
                                }
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
