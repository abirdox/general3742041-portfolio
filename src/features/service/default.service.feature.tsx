'use client'

import ServiceCard from "@/components/card/service.card.component";
import { fetchAllServices } from "@/utils/supabase-apis";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Panel, Placeholder, Col, Grid, Row, PanelProps } from "rsuite";

const Card = (props: PanelProps) => (
    <Panel {...props} bordered header="Card title" id="card-view">
        <Placeholder.Paragraph />
    </Panel>
);

export default function DefaultServiceFeature() {


    const [loading, setLoading] = useState(true)
    const [servicesData, setServicesData] = useState<any[]>([])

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

    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Col xs={24} className="col-container">
                                <span id="title-head">My</span> <span id="title-tail">Service</span>
                                <p id="details">
                                    A versatile full stack web developer with expertise in both
                                    <span className="text-highlight-full"> backend</span> and
                                    <span className="text-highlight-full"> frontend</span> technologies. My primary tools include
                                    <span className="text-highlight-full"> Spring Boot</span> for building robust Java-based backend applications,
                                    <span className="text-highlight-full"> NestJS</span> for efficient and scalable Node.js backend development,
                                    <span className="text-highlight-full"> ReactJS</span> for developing dynamic frontend interfaces and
                                    <span className="text-highlight-full"> Android Studio</span> for developing Android mobile applications. These skill set allows me to create comprehensive and integrated solutions across web and mobile platforms.
                                </p>
                            </Col>
                        </Col>
                    </Row>
                    <Row className="show-grid" id="card-panel">

                        <Col md={24} lg={18} lgPush={3} >
                            {
                                servicesData.length ? servicesData?.map(experience => {
                                    return (
                                        <Col xs={24} sm={12} lg={8} xl={6} className="col-container">
                                            <ServiceCard onClick={() => {

                                            }} data={experience} />
                                        </Col>
                                    )
                                }) :
                                    'No service added!'
                            }
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
