import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicAboutFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col xs={12} >
                            <img src="https://media.istockphoto.com/id/1171169099/photo/man-with-crossed-arms-isolated-on-gray-background.jpg?s=612x612&w=0&k=20&c=_vETAeGc6ooeOx-WZYFyZdUUL5hyDPrvakBpjytN7lM=" alt="Paris" />
                        </Col>
                        <Col xs={12}>
                            <div id="about-wrapper">
                                <span id="title-head">About</span> <span id="title-tail">Me</span>
                                <p id="details">
                                    I was born on 
                                    <span className="text-highlight-mid"> September 4th</span>, 1995. As a proud 
                                    <span className="text-highlight-mid"> Bangladeshi Muslim</span>, I carry the values and traditions of my culture. My father, Md. Abdur Razzak, and my mother, Anzumanara Begum, have always supported me in my journey. I grew up in Mymensingh-2210 and currently live in 
                                    <span className="text-highlight-mid"> Dhaka, Bangladesh</span>.
                                </p>
                            </div>
                        </Col>
                    </Row>

                    <Row className="show-grid">
                        <p id="sub-details">
                            I graduated with a BSc in 
                            <span className="text-highlight-mid"> Information & Communication Engineering</span> from Noakhali Science and Technology University. I have a deep passion for 
                            <span className="text-highlight-mid"> theater</span> and am an active member of 'Drissho Kabbo' at the 
                            <span className="text-highlight-mid"> Bangladesh Shilpakala Academy</span>. I also enjoy 
                            <span className="text-highlight-mid"> filmmaking</span>, finding it a powerful medium to express my thoughts. In my free time, I love to think deeply and spend time alone, exploring my thoughts and ideas.
                        </p>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
