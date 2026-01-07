import React from 'react'
import { Container, Button, Table, Row, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
// import BookList from "./BookList"
import axios from 'axios'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash } from '@coreui/icons'
function HotelList() {
  const navigate = useNavigate()
  let [hotels, setHotels] = useState([])
  let [searchInput, setSearchInput] = useState('')
  function goToEdit(id) {
    navigate('/edit/hotel/' + id)
  }

  let url = import.meta.env.VITE_BASE_API + '/hotels'
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/hotels',
      url: url,
      method: 'get',
      params: {
        search: searchInput,
      },
      //for asynchronous type we use then catch
    })
      .then((res) => {
        setHotels(res.data.data)
      })
      .catch((err) => {
        console.log(err)
        alert('something went wrong....')
      })
  }, [searchInput])

  function addHotelRoute() {
    navigate('/add/hotel')
  }
  function handleSearch(e) {
    setSearchInput(e.target.value)
  }
  return (
    <Container>
      <Row>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Control type="text" placeholder="Search By Hotel Name" onChange={handleSearch} />
        </Form.Group>
      </Row>
      <div style={{ float: 'right', marginBottom: '10px' }}>
        <Button variant="primary" onClick={addHotelRoute}>
          Add Hotel
        </Button>
      </div>
      {searchInput}
      {/* {
                books.length > 0 && <HotelList data = { books }> </HotelList>
            } */}
      <Table bordered hover className="mt-2">
        <thead>
          <tr>
            <th>Image</th>
            <th>Hotel Name</th>
            <th>Description</th>
            <th>Price</th>
            <th> Actions </th>
          </tr>
        </thead>
        <tbody>
          {hotels.map((hotel, i) => (
            <tr key={i}>
              <td>
                <img src={hotel.hotelImage} width="30px" height="30px"></img>
              </td>
              <td>{hotel.hotelName}</td>
              <td>{hotel.hotelDescription}</td>
              <td>{hotel.originalPrice}</td>
              <td>
                <div className="d-flex gap-2">
                  <Button variant="success" size="sm" onClick={() => goToEdit(hotel._id)}>
                    <CIcon icon={cilPen} />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => goToDelete(hotel._id)}>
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
export default HotelList
