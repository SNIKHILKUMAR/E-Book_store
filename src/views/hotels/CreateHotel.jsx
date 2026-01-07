import { Form, Button, Spinner, Modal, Row, Col } from 'react-bootstrap'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import React from 'react'
function CreateHotel() {
  let [hotelName, setHotelName] = useState('')
  let [ownerName, setOwnerName] = useState('')
  let [hotelDescription, setHotelDescription] = useState('')
  let [originalPrice, setOriginalPrice] = useState(0)
  let [category, setCategory] = useState('Single Bed')
  // let [isDiscountApplicable, setisDiscountApplicable] = useState(false)
  // let [discountType, setDiscountType] = useState('Fixed')
  // let [discountedUnit, setDiscountedUnit] = useState(0)
  let [hotelCancelPolicy, setHotelCancelPolicy] = useState('')
  // let [quantityAvailable, setQuantityAvailable] = useState(0)
  let [file, setFile] = useState()
  let [buttonDisable, setbuttonDisabled] = useState(false)
  let [showSpinner, setShowSpinner] = useState(false)
  const [show, setShow] = useState(false)
  const navigate = useNavigate()
  const handleClose = () => {
    setShow(false)
    navigate('/hotels')
  }
  function addHotel() {
    setbuttonDisabled(true)
    setShowSpinner(true)
    const formData = new FormData()
    formData.append('hotelName', hotelName)
    formData.append('ownerName', ownerName)
    formData.append('hotelDescription', hotelDescription)
    formData.append('category', category)
    // formData.append('isDiscountApplicable', isDiscountApplicable)
    // formData.append('discountType', discountType)
    // formData.append('discountedUnit', discountedUnit)
    formData.append('hotelCancelPolicy', hotelCancelPolicy)
    formData.append('originalPrice', 
    originalPrice)
    formData.append('file', file)
    // formData.append('fileName', file.name)
    let url = import.meta.env.VITE_BASE_API + '/add/hotel'

    axios({
      // Endpoint to send files
      // url: 'http://localhost:3001/add/hotel',
      url: url,
      method: 'post',
      data: formData,
      headers: {
        'content-type': 'multipart/form-data',
      },
    })
      .then((res) => {
        console.log(res)
        console.log('------------------------')
        console.log(res.data, 'req.data')
        if (res.data.success) {
          setShowSpinner(false)
          setShow(true)
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }
  return (
    // eslint-disable-next-line react/react-in-jsx-scope
    <>
      {showSpinner && (
        <Spinner
          style={{ left: '50%', position: 'absolute', textAlign: 'center', top: '50%' }}
          animation="border"
        />
      )}

      <Form>
        <Row>
          <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Hotel Name</Form.Label>
              <Form.Control
                type="Text"
                onChange={(e) => setHotelName(e.target.value)}
                placeholder="Hotel Name"
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Owner Name</Form.Label>
              <Form.Control
                type="Text"
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Owner Name"
              />
            </Form.Group>
          </Col>
        </Row>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>Hotel Description</Form.Label>
          <Form.Control
            as="textarea"
            onChange={(e) => setHotelDescription(e.target.value)}
            rows={3}
          />
        </Form.Group>
        <Row>
          <Col>
            <Form.Label>Category</Form.Label>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Single Bed">Single Bed</option>
              <option value="Double Bed">Double Bed</option>
              <option value="Without AC">Without AC</option>
              <option value="With AC">With AC</option>
            </Form.Select>
          </Col>
        </Row>
        <Row style={{ marginTop: '10px' }}>
          <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Original Price</Form.Label>
              <Form.Control
                type="Number"
                placeholder="Original Price"
                onChange={(e) => setOriginalPrice(e.target.value)}
              />
            </Form.Group>
          </Col>


          {/* <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Is Discount Applicable</Form.Label>
              <Form.Check
                type="switch"
                id="custom-switch"
                onChange={(e) => setisDiscountApplicable(e.target.value)}
              />
            </Form.Group>
          </Col> */}
          {/* <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Discount Type</Form.Label>
              <Form.Select
                aria-label="Default select example"
                onChange={(e) => setDiscountType(e.target.value)}
              >
                <option value="Fixed">Fixed</option>
                <option value="Percentage">Percentage</option>
              </Form.Select>
            </Form.Group>
          </Col> */}
          {/* <Col>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Discount Amount/Percentage</Form.Label>
              <Form.Control type="Number" onChange={(e) => setDiscountedUnit(e.target.value)} />
            </Form.Group>
          </Col> */}
        </Row>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>Hotel Cancel Policy</Form.Label>
          <Form.Control as="textarea" onChange={(e) => setHotelCancelPolicy(e.target.value)} rows={3} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>Select Image</Form.Label>
          <Form.Control
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            placeholder="Author Name"
          />
        </Form.Group>
        <Button variant="primary" disabled={buttonDisable} onClick={addHotel}>
          Add Hotel
        </Button>
      </Form>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>status</Modal.Title>
        </Modal.Header>
        <Modal.Body>Hotel has been added successfully</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}
export default CreateHotel
