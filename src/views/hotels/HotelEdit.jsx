import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import React from 'react'
import { Form, Button, Spinner, Modal, Row, Col } from 'react-bootstrap'

function HotelEdit() {
  const [buttonDisabled, setButtonDisabled] = useState(false)
  const [showSpinner, setShowSpinner] = useState(true)
  const [show, setShow] = useState(false)
  const [hotel, setHotel] = useState({
    hotelName: '',
    ownerName: '',
    hotelDescription: '',
    category: '',
    // isDiscountApplicable: '',
    // discountType: '',
    // discountedUnit: 0,
    hotelCancelPolicy: '',
    originalPrice: 0,
  })

  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  let url = import.meta.env.VITE_BASE_API + '/hotel/' + id
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/hotel/' + id,
      url: url,
      method: 'get',
    })
      .then((res) => {
        setHotel(res.data.data)
        if (res.data.success) {
          setShowSpinner(false)
        }
      })
      .catch((err) => {
        console.log(err)
        setShowSpinner(false)
      })
  }, [id])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    // setBook((prev) => ({
    //   ...prev,
    //   [name]: type === 'switch' ? checked : value,
    // }))
    setHotel((prev) => ({
      ...prev,
      [name]: type === 'checkbox' || type === 'switch' ? checked : value, // Ensuring correct handling
    }))
  }

  function handleSubmit() {
    setButtonDisabled(true)
    setShowSpinner(true)
    let url = import.meta.env.VITE_BASE_API + '/edit/hotel/' + id

    axios({
      // url: 'http://localhost:3001/edit/hotel/' + id,
      url: url,
      method: 'put',
      data: hotel,
    })
      .then((res) => {
        if (res.data.success) {
          setShow(true) // Show the success modal // setShow is used for the modal view
        }
      })
      .catch((err) => {
        console.log(err)
        setButtonDisabled(false)
        setShowSpinner(false)
      })
  }

  const handleClose = () => {
    setShow(false)
    navigate('/hotels') // Navigation to the booklist
  }

  return (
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
            <Form.Group className="mb-3">
              <Form.Label>Hotel Name</Form.Label>
              <Form.Control
                type="text"
                name="hotelName"
                value={hotel.hotelName}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Owner Name</Form.Label>
              <Form.Control
                type="text"
                name="ownerName"
                value={hotel.ownerName}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Hotel Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="hotelDescription"
            value={hotel.hotelDescription}
            onChange={handleChange}
          />
        </Form.Group>
        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select name="category" value={hotel.category} onChange={handleChange}>
                <option value="">Select Category</option>
                <option value="Single Bed">Single Bed</option>
                <option value="Double Bed">Double Bed</option>
                <option value="Horror">Horror</option>
                <option value="Without AC">Without AC</option>
                <option value="With AC">With AC</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Original Price</Form.Label>
              <Form.Control type="number" name="originalPrice" value={hotel.originalPrice} onChange={handleChange} />
            </Form.Group>
          </Col>
          <Col>
            {/* <Form.Group className="mb-3">
              <Form.Label>Is Discount Applicable</Form.Label>
              <Form.Check
                type="switch"
                name="isDiscountApplicable"
                checked={book.isDiscountApplicable}
                onChange={handleChange}
              />
            </Form.Group> */}
          </Col>
        </Row>

        {/* {book.isDiscountApplicable && ( */}
        {/* <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Discount Type</Form.Label>
                <Form.Select
                  name="discountType"
                  value={book.discountType}
                  onChange={handleChange}
                  ={book.isDiscountApplicable}
                >
                  <option value="">Select Discount Type</option>
                  <option value="Fixed">Fixed</option>
                  <option value="Percentage">Percentage</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Discount Amount/Percentage</Form.Label>
                <Form.Control
                  type="number"
                  name="discountedUnit"
                  value={book.discountedUnit}
                  onChange={handleChange}
                  // ={book.isDiscountApplicable}
                />
              </Form.Group>
            </Col>
          </Row> */}
        {/* )} */}

        <Row>
          {/* <Col>
            <Form.Group className="mb-3">
              <Form.Label>Discount Type</Form.Label>
              <Form.Select
                name="discountType"
                value={book.discountType || ''}
                onChange={handleChange}
                disabled={!book.isDiscountApplicable} // Fixing invalid assignment
              >
                <option value="">Select Discount Type</option>
                <option value="Fixed">Fixed</option>
                <option value="Percentage">Percentage</option>
              </Form.Select>
            </Form.Group>
          </Col> */}
          {/* <Col>
            <Form.Group className="mb-3">
              <Form.Label>Discount Amount/Percentage</Form.Label>
              <Form.Control
                type="number"
                name="discountedUnit"
                value={book.discountedUnit || ''}
                onChange={handleChange}
                disabled={!book.isDiscountApplicable} // Fixing invalid assignment
              />
            </Form.Group>
          </Col> */}
        </Row>

        {/* {<Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Seller</Form.Label>
              <Form.Control type="text" name="seller" value={book.seller} onChange={handleChange} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Binding Type</Form.Label>
              <Form.Control
                type="text"
                name="binding"
                value={book.binding}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>  */}

        <Row>
          {/* <Col>
            <Form.Group className="mb-3">
              <Form.Label>Publisher</Form.Label>
              <Form.Control
                type="text"
                name="publisher"
                value={book.publisher}
                onChange={handleChange}
              />
            </Form.Group>
          </Col> */}
          {/* <Col>
            <Form.Group className="mb-3">
              <Form.Label>Edition</Form.Label>
              <Form.Control
                type="text"
                name="edition"
                value={book.edition}
                onChange={handleChange}
              />
            </Form.Group>
          </Col> */}
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Hotel Cancel Policy</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="hotelCancelPolicy"
            value={hotel.hotelCancelPolicy}
            onChange={handleChange}
          />
        </Form.Group>

        {/* <Form.Group className="mb-3">
          <Form.Label>Quantity Available</Form.Label>
          <Form.Control
            type="number"
            name="quantityAvailable"
            value={book.quantityAvailable}
            onChange={handleChange}
          />
        </Form.Group> */}

        <Button variant="primary" onClick={handleSubmit} type="submit" disabled={buttonDisabled}>
          Update Hotel
        </Button>
      </Form>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>Hotel has been updated successfully!</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default HotelEdit
