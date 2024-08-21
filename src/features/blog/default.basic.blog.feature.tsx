import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicBlogFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <div id="info-wrapper">
                            <span id="title-head">My</span> <span id="title-tail">Article</span>
                            <p id="details">There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,</p>
                        </div>
                    </Row>
                    <Row className="show-grid">
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                        </Col>
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                        </Col>
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                        </Col>
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://templates.mediamodifier.com/61acb5936451927b13b9ee41/sport-now--newspaper-cover-template.jpg" alt="Paris" />
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>        </>
    );
}
