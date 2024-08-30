
import ExperienceCard from "@/components/card/experience.card.component";
import ContentCard from "@/components/card/content.card.component";
import { RootState } from "@/utils/store";
import { fetchAllExperiences, fetchExperiencesByUser } from "@/utils/supabase-apis";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Panel, Placeholder, Col, Grid, Row, PanelProps } from "rsuite";


export default function DefaultContentFeature() {
    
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
                                    <span id="title-head">My</span> <span id="title-tail">Content</span>
                                    <p id="details">
                                        I am passionate about sharing my knowledge with the tech community. On
                                        <span className="text-highlight-full"> Medium</span>, I write contents that delve into various topics, including web and mobile development, offering insights and practical advice. Additionally, I create tech tutorial videos on
                                        <span className="text-highlight-full"> YouTube</span>, where I break down complex concepts into easy-to-understand lessons. My goal is to make learning accessible and help others enhance their skills while staying informed about the latest industry trends.
                                    </p>
                                </Col>
                            </Row>
                            <Row className="show-grid">
                            {
                                experiencesData.length ? experiencesData?.map(experience => {
                                    return (
                                        <Col xs={24} sm={12} md={8}  className="col-container">
                                            <ContentCard onClick={() => {
                                                
                                            }} data={experience} />
                                            {/* <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" /> */}

                                        </Col>
                                    )
                                }) :
                                    'No Experience added!'
                            }
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
