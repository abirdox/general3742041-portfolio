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
                                <p id="details">I am a person who is positive about every aspect of life. There are many things I like to do, to see, and to experience. I like to read, I like to write; I like</p>
                            </div>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
