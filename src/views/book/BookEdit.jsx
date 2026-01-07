import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import React from 'react'
import { Form, Button, Spinner, Modal, Row, Col } from 'react-bootstrap'

function BookEdit() {
  const [buttonDisabled, setButtonDisabled] = useState(false)
  const [showSpinner, setShowSpinner] = useState(true)
  const [show, setShow] = useState(false)
  const [book, setBook] = useState({
    bookName: '',
    authorName: '',
    bookDescription: '',
    language: '',
    pages: 0,
    status: '',
    category: '',
    isDiscountApplicable: '',
    discountType: '',
    discountedUnit: 0,
    seller: '',
    binding: '',
    publisher: '',
    edition: '',
    returnPolicy: '',
    quantityAvailable: 0,
    price: 0,
  })

  const navigate = useNavigate()
  const params = useParams()
  const id = params.id

  let url = import.meta.env.VITE_BASE_API + '/book/' + id
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/book/' + id,
      url: url,
      method: 'get',
    })
      .then((res) => {
        setBook(res.data.data)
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
    setBook((prev) => ({
      ...prev,
      [name]: type === 'checkbox' || type === 'switch' ? checked : value, // Ensuring correct handling
    }))
  }

  function handleSubmit() {
    setButtonDisabled(true)
    setShowSpinner(true)
    let url = import.meta.env.VITE_BASE_API + '/edit/book/' + id

    axios({
      // url: 'http://localhost:3001/edit/book/' + id,
      url: url,
      method: 'put',
      data: book,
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
    navigate('/books') // Navigation to the booklist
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
              <Form.Label>Book Name</Form.Label>
              <Form.Control
                type="text"
                name="bookName"
                value={book.bookName}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Author Name</Form.Label>
              <Form.Control
                type="text"
                name="authorName"
                value={book.authorName}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Book Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="bookDescription"
            value={book.bookDescription}
            onChange={handleChange}
          />
        </Form.Group>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Language</Form.Label>
              <Form.Select name="language" value={book.language} onChange={handleChange}>
                <option value="">Select Language</option>
                <option value="Hindi">Hindi</option>
                <option value="English">English</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Pages</Form.Label>
              <Form.Control type="number" name="pages" value={book.pages} onChange={handleChange} />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select name="status" value={book.status} onChange={handleChange}>
                <option value="">Select Status</option>
                <option value="New">New</option>
                <option value="PreOwned">Pre-Owned</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select name="category" value={book.category} onChange={handleChange}>
                <option value="">Select Category</option>
                <option value="Academic">Academic</option>
                <option value="Comic">Comic</option>
                <option value="Horror">Horror</option>
                <option value="Sports">Sports</option>
                <option value="Beauty">Beauty</option>
                <option value="Medical">Medical</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" name="price" value={book.price} onChange={handleChange} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Is Discount Applicable</Form.Label>
              <Form.Check
                type="switch"
                name="isDiscountApplicable"
                checked={book.isDiscountApplicable}
                onChange={handleChange}
              />
            </Form.Group>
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
          <Col>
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
          </Col>
          <Col>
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
          </Col>
        </Row>

        <Row>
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
        </Row>

        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Publisher</Form.Label>
              <Form.Control
                type="text"
                name="publisher"
                value={book.publisher}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Edition</Form.Label>
              <Form.Control
                type="text"
                name="edition"
                value={book.edition}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Return Policy</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="returnPolicy"
            value={book.returnPolicy}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Quantity Available</Form.Label>
          <Form.Control
            type="number"
            name="quantityAvailable"
            value={book.quantityAvailable}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" onClick={handleSubmit} type="submit" disabled={buttonDisabled}>
          Update Book
        </Button>
      </Form>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>Book has been updated successfully!</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default BookEdit
