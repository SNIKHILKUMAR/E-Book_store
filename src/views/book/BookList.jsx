import React from 'react'
import { Container, Button, Table, Row, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
// import BookList from "./BookList"
import axios from 'axios'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash } from '@coreui/icons'
function BookList() {
  const navigate = useNavigate()
  let [books, setBooks] = useState([])
  let [searchInput, setSearchInput] = useState('')
  function goToEdit(id) {
    navigate('/edit/book/' + id)
  }

  let url = import.meta.env.VITE_BASE_API + '/books'
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/books',
      url: url,
      method: 'get',
      params: {
        search: searchInput,
      },
      //for asynchronous type we use then catch
    })
      .then((res) => {
        setBooks(res.data.data)
      })
      .catch((err) => {
        console.log(err)
        alert('something went wrong....')
      })
  }, [searchInput])

  function addBookRoute() {
    navigate('/add/book')
  }
  function handleSearch(e) {
    setSearchInput(e.target.value)
  }
  return (
    <Container>
      <Row>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Control type="text" placeholder="Search By BooK name" onChange={handleSearch} />
        </Form.Group>
      </Row>
      <div style={{ float: 'right', marginBottom: '10px' }}>
        <Button variant="primary" onClick={addBookRoute}>
          Add Book
        </Button>
      </div>
      {searchInput}
      {/* {
                books.length > 0 && <BookList data = { books }> </BookList>
            } */}
      <Table bordered hover className="mt-2">
        <thead>
          <tr>
            <th>Image</th>
            <th>Book Name</th>
            <th>Description</th>
            <th>Price</th>
            <th> Actions </th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, i) => (
            <tr key={i}>
              <td>
                <img src={book.bookImage} width="30px" height="30px"></img>
              </td>
              <td>{book.bookName}</td>
              <td>{book.bookDescription}</td>
              <td>{book.price}</td>
              <td>
                <div className="d-flex gap-2">
                  <Button variant="success" size="sm" onClick={() => goToEdit(book._id)}>
                    <CIcon icon={cilPen} />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => goToDelete(book._id)}>
                    <CIcon icon={cilTrash} />
                  </Button>
                </div>
              </td>
              {/* <td><Button variant="success" size="sm" onClick={()=> gotoEdit(book._id)}>edit</Button></td> */}
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}
export default BookList
