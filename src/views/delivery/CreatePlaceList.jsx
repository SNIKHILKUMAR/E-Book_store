import React, { useState } from 'react'
import { Container, Form, Row, Col, Button } from 'react-bootstrap'
function CreatePlaceList() {
  let [pincode, setPinCode] = useState('')
  let [deliveryTime, setDeliveryTime] = useState('')
  let [status, setStatus] = useState('InActive')
  function addPlaceList() {
    pincode
    pincode, deliveryTime
    deliveryTime, status
    status
  }
  return (
    <Container>
      <Form>
        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Pin Code</Form.Label>
              <Form.Control
                type="Text"
                onChange={(e) => setPinCode(e.target.value)}
                placeholder="Pin Code"
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Delivery Time</Form.Label>
              <Form.Control
                type="Text"
                onChange={(e) => setDeliveryTime(e.target.value)}
                placeholder="Delivery Time"
              />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Label>Status</Form.Label>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="InActive">InActive</option>
            </Form.Select>
          </Col>
        </Row>
        <Button className="mt-3" variant="dark" onClick={addPlaceList}>
          Add placelist
        </Button>
      </Form>
    </Container>
  )
}
export default CreatePlaceList
