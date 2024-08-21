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
                                <p id="details">I am a person who is positive about every aspect of life. There are many things I like to do, to see, and to experience. I like to read, I like to write; I like</p>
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
