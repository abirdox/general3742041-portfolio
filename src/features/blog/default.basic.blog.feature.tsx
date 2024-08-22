import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicBlogFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <div id="info-wrapper">
                            <span id="title-head">My</span> <span id="title-tail">Article</span>
                            <p id="details">
                                I am passionate about sharing my knowledge with the tech community. On
                                <span className="text-highlight-full"> Medium</span>, I write articles that delve into various topics, including web and mobile development, offering insights and practical advice. Additionally, I create tech tutorial videos on
                                <span className="text-highlight-full"> YouTube</span>, where I break down complex concepts into easy-to-understand lessons. My goal is to make learning accessible and help others enhance their skills while staying informed about the latest industry trends.
                            </p>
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
            </div>
        </>
    );
}
