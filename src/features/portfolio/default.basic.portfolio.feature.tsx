import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicPortfolioFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <div id="info-wrapper">
                            <span id="title-head">My</span> <span id="title-tail">Portfolio</span>
                            <p id="details">
                                I have developed several impactful projects and mentioning some key projects.
                                <span className="text-highlight-full"> Neog</span> is a mobile app and online platform that helps Bangladeshi migrants secure overseas employment by streamlining government procedures and reducing costs.
                                <span className="text-highlight-full"> Singistic</span> is an online karaoke app with a user-friendly interface and a diverse range of songs in multiple languages, available on Web, Android, and iOS.
                                <span className="text-highlight-full"> Sound Raptor</span> allows producers and musicians to share and collaborate on music tracks without needing to download files, supporting various formats.
                                <span className="text-highlight-full"> Roboket</span> is a marketing automation tool that simplifies lead generation and client communication through social platforms. 
                                <span className="text-highlight-full"> Cloud Infra</span> is a cloud server management app that makes it easy for businesses to manage hosting, offering features like free migration and SSL certificates.
                                <span className="text-highlight-full"> Tiger ERP</span> centralizes business processes like Purchase, Sales, Inventory, and Accounts into a single platform, enhancing operational efficiency.
                            </p>
                        </div>
                    </Row>
                    <Row className="show-grid">
                        <Col xs={12} >
                            <img id="frame-image" src="https://cdn.pixabay.com/photo/2023/06/16/15/10/city-8068201_1280.jpg" alt="Paris" />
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
