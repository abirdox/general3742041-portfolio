import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicPortfolioFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <div id="info-wrapper">
                            <span id="title-head">My</span> <span id="title-tail">Portfolio</span>
                            <p id="details">There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,</p>
                        </div>
                    </Row>
                    <Row className="show-grid">
                        <Col xs={12} >
                            <img id="frame-image"  src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                        </Col>
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                            </Row>
                        </Col>
                        <Col xs={6} >
                            <Row>
                                <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                            </Row>
                            <Row>
                                <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
                            </Row>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
