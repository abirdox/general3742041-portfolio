import { storage_base_path } from "@/utils/config";
import { Col, Grid, Row } from "rsuite";

export default function DefaultcontentHomeFeature(props: any) {
    const { contactData } = props
    return (
        <>
            <div>
                <Grid fluid>
                    <Row className="show-grid">
                        <Col md={24} lg={18} lgPush={3} >
                            <Col sm={24} xs={24} mdHidden lgHidden xlHidden xxlHidden className="col-container">
                                <img className="profile-pic" src={storage_base_path + contactData?.profile_image_url} alt="Paris" />
                            </Col>
                            <Col sm={24} xs={24} md={16} className="col-container">
                                <p id="hello">Hello, Welcome</p>
                                <span id="name">I m {contactData?.first_name} {contactData?.last_name}</span>
                                <p id="details">
                                    Above<span className="text-highlight-full"> 4 years</span> of professional practices, I have gain knowledge on Application Development, Agile SDLC. Ensured the release of good interactive Application that provides intuitive and secure experience for clients. I have work on some project including ERP, Lead-generation, Marketing Automation, Cloud Server Management, Migration Job Portal and Microservices.
                                </p>
                            </Col>
                            <Col xsHidden smHidden md={8} className="col-container">
                                <img className="profile-pic" src={storage_base_path + contactData?.profile_image_url} alt="Paris" />
                            </Col>
                        </Col>
                    </Row>
                </Grid>
            </div>
        </>
    );
}
