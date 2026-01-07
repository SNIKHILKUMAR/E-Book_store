import React from 'react'
import { Container, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
function PlaceList() {
  const navigate = useNavigate()
  function addPlacelist() {
    navigate('/add/placelist')
  }
  return (
    <Container>
      <div style={{ float: 'right', marginBottom: '10px' }}>
        <Button variant="primary" onClick={addPlacelist}>
          Add PlaceList
        </Button>
      </div>
    </Container>
  )
}

export default PlaceList
