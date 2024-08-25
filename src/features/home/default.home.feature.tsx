import { Col, Grid, Row } from "rsuite";

export default function DefaultcontentHomeFeature() {
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Col sm={24} xs={24} mdHidden lgHidden xlHidden xxlHidden  className="col-container">
                                <img className="profile-pic" src="https://mxlforyqwytpxdqsujqd.supabase.co/storage/v1/object/public/public_bucket/profile-pic-removebg.png" alt="Paris" />
                            </Col>
                            <Col sm={24} xs={24} md={16} className="col-container">
                                    <p id="hello">Hello, Welcome</p>
                                    <span id="name">I m Abir Hosen Ashik</span>
                                    <p id="details">
                                        Above<span className="text-highlight-full"> 4 years</span> of professional practices, I have gain knowledge on Application Development, Agile SDLC. Ensured the release of good interactive Application that provides intuitive and secure experience for clients. I have work on some project including ERP, Lead-generation, Marketing Automation, Cloud Server Management, Migration Job Portal and Microservices.
                                    </p>
                            </Col>
                            <Col xsHidden smHidden md={8}  className="col-container">
                                <img className="profile-pic" src="https://mxlforyqwytpxdqsujqd.supabase.co/storage/v1/object/public/public_bucket/profile-pic-removebg.png" alt="Paris" />
                            </Col>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
