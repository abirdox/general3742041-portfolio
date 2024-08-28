'use client'

import ExperienceCard from "@/components/card/experience.card.component";
import { RootState } from "@/utils/store";
import { fetchAllExperiences, fetchExperiencesByUser } from "@/utils/supabase-apis";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Panel, Placeholder, Col, Grid, Row, PanelProps } from "rsuite";


export default function DefaultcontentExperienceFeature() {
    
    const session = useSelector((state: RootState) => state.auth.session)
    const [loading, setLoading] = useState(true)
    const [edit, setEdit] = useState(false)
    const [create, setCreate] = useState(false)
    const [view, setView] = useState(false)
    const [experiencesData, setExperiencesData] = useState<any[]>([])
    
    useEffect(() => {
        fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
        fetchAllExperiences().then((response) => {
            const { data, error } = response
            if (data) {
                let experiences = data
                setExperiencesData(experiences)
            }
            if (error) toast.error(error.message)
            setLoading(false)
        })
    }

    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col md={24} lg={18} lgPush={3} >
                        <Row className="show-grid">
                            <Col xs={24} className="col-container">
                                <div id="resume-wrapper">
                                    <span id="title-head">My</span> <span id="title-tail">Experience</span>
                                    <p id="details">
                                        Currently, I'm working at
                                        <span className="text-highlight-full"> ELO Byte</span>, where I've been focusing on NestJS since March 2023 and continue to contribute to the team. I started my professional journey as a
                                        <span className="text-highlight-full"> Java Developer</span> at Tiger ERP, where I worked from
                                        <span className="text-highlight-full"> February 2020</span> to January 2021. After that, I joined ADN Diginet, where I utilized ReactJS and Python FastAPI from February 2021 to March 2023.
                                    </p>
                                </div>
                            </Col>
                        </Row>
                        <Row className="show-grid" id="card-panel">
                            {
                                experiencesData.length ? experiencesData?.map(experience => {
                                    return (
                                        <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                            <ExperienceCard onClick={() => {
                                                
                                            }} data={experience} />
                                        </Col>
                                    )
                                }) :
                                    'No Experience added!'
                            }
                        </Row>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
