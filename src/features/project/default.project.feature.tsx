import ProjectCard from "@/components/card/project.card.component";
import { Col, Grid, Row } from "rsuite";

import ExperienceCard from "@/components/card/experience.card.component";
import { RootState } from "@/utils/store";
import { fetchAllExperiences, fetchExperiencesByUser } from "@/utils/supabase-apis";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Panel, Placeholder,  PanelProps } from "rsuite";



export default function DefaultcontentProjectFeature() {


    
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
                                experiencesData.length ? experiencesData?.map(experience => {
                                    return (
                                        <Col xs={24} sm={12} lg={8} xxl={6} className="col-container">
                                            <ProjectCard onClick={() => {
                                                
                                            }} data={experience} />
                                        </Col>
                                    )
                                }) :
                                    'No Experience added!'
                            }
                            
                                {/* <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12} className="col-container">
                                    
                                <ProjectCard/>
                                    <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                                </Col>
                                <Col xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} className="col-container">
                                    <Row>
                                        <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                                    </Row>
                                    <Row>
                                        <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                                    </Row>
                                </Col>
                                <Col xs={12} sm={6} md={6} lg={6} xl={6} xxl={6} className="col-container">
                                    <Row>
                                        <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                                    </Row>
                                    <Row>
                                    <ProjectCard/>
                                        <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                                    </Row>
                                </Col> */}
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
