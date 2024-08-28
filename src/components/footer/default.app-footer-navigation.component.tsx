'use client'

import { Grid, Row, Col, FlexboxGrid, Divider, IconButton } from 'rsuite';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagramSquare, FaYoutube, FaMedium } from "react-icons/fa";

export default function DefaultAppFooterComponent(props: any) {
    const { contactData } = props
    return (
        <>
            <FlexboxGrid justify='center'>
                <Grid fluid>
                    <Row>
                        <Col xs={24}>
                            <Col xs={4}>
                                <a href={contactData?.facebook} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaFacebook size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.x} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaTwitter size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.linkedin} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaLinkedin size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.instagram} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaInstagramSquare size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.youtube} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaYoutube size={20} />} /></a>
                            </Col>
                            <Col xs={4}>
                                <a href={contactData?.medium} target="_blank"><IconButton appearance='ghost' color="orange" icon={<FaMedium size={20} />} /></a>
                            </Col>
                        </Col>
                    </Row>
                </Grid>
            </FlexboxGrid>
        </>
    );
}
