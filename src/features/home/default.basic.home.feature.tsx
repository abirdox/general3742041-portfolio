import { Col, Grid, Row } from "rsuite";

export default function DefaultBasicHomeFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col xs={16}>
                            <div id="info-wrapper">
                                <p id="hello">Hello, Welcome</p>
                                <span id="name">I m Abir Hosen Ashik</span>
                                <p id="details">
                                Above<span className="text-highlight-full"> 4 years</span> of professional practices, I have gain knowledge on Application Development, Agile SDLC. Ensured the release of good interactive Application that provides intuitive and secure experience for clients. I have work on some project including ERP, Lead-generation, Marketing Automation, Cloud Server Management, Migration Job Portal and Microservices.
                                </p>
                            </div>
                        </Col>
                        <Col xs={8} >
                            <img style={{ alignSelf: "end" }} src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-smart-business-man-png-image_10275563.png" alt="Paris" />
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
