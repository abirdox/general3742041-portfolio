import { storage_base_path } from "@/utils/config";
import { Col, Grid, Row } from "rsuite";

export default function DefaultAboutFeature(props: any) {
    const { contactData } = props
    return (
        <>
            <Grid fluid>
                <Row className="show-grid">
                    <Col md={24} lg={18} lgPush={3} >
                        <Row className="show-grid">
                            <Col xs={24} className="col-container">
                                <Col xsHidden smHidden md={10} >
                                    <img className="about-pic" src={storage_base_path + contactData?.about_me_image_url} alt="Paris" />
                                </Col>
                                <Col xs={24} sm={24} md={12} mdPush={1}>
                                        <span id="title-head">About</span> <span id="title-tail">Me</span>
                                        <p id="details">
                                            I was born on
                                            <span className="text-highlight-mid"> September 4th</span>, 1995. As a proud
                                            <span className="text-highlight-mid"> Bangladeshi Muslim</span>, I carry the values and traditions of my culture. My father, Md. Abdur Razzak, and my mother, Anzumanara Begum, have always supported me in my journey. I grew up in Mymensingh-2210 and currently live in
                                            <span className="text-highlight-mid"> Dhaka, Bangladesh</span>.
                                        </p>
                                </Col>
                                <Col xs={24} sm={24} mdHidden lgHidden xlHidden xxlHidden >
                                    <img className="about-pic" src={storage_base_path + contactData?.about_me_image_url} alt="Paris" />
                                </Col>
                            </Col>
                        </Row>

                        <Row className="show-grid">
                            <Col xs={24} className="last-row-col-container">
                                <p id="sub-details">
                                    I graduated with a BSc in
                                    <span className="text-highlight-mid"> Information & Communication Engineering</span> from Noakhali Science and Technology University. I have a deep passion for
                                    <span className="text-highlight-mid"> theater</span> and am an active member of 'Drissho Kabbo' at the
                                    <span className="text-highlight-mid"> Bangladesh Shilpakala Academy</span>. I also enjoy
                                    <span className="text-highlight-mid"> filmmaking</span>, finding it a powerful medium to express my thoughts. In my free time, I love to think deeply and spend time alone, exploring my thoughts and ideas.
                                </p>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Grid>
        </>
    );
}
