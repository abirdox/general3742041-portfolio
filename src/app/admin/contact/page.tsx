'use client'

import AdminContactView from "@/views/admin/contact/admin-contact.view";
import { Col, Grid, Row } from "rsuite";

export default function AdminContactPage() {

  return (
    <>
      <Grid fluid>
        <Row className="show-grid">
          <Col md={24} lg={18} lgPush={3}>
            <AdminContactView />
          </Col>
        </Row>
      </Grid>
    </>
  );
}
