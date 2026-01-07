import React, { useEffect } from 'react'
import { useState } from 'react'

import axios from 'axios'
import { Button, Container, Table } from 'react-bootstrap'
import CIcon from '@coreui/icons-react'
import { cilPen, cilTrash } from '@coreui/icons'

function UserList() {
  let [users, setUsers] = useState([])
  
  let url = import.meta.env.VITE_BASE_API + '/users'
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/users',
      url: url,
      method: 'get',
    })
      .then((res) => {
        setUsers(res.data.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <Container>
      <Table bordered hover className="mt-2">
        <thead>
          <tr>
            <th>S.No</th>
            <th>First Name</th>
            <th>Email</th>
            <th>Mobile No</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{user.firstName}</td>
              <td>{user.email}</td>
              <td>{user.mobileNo}</td>
              <td>{user.status}</td>
              <td>
                <div className="d-flex gap-2">
                  <Button variant="success" size="sm" onClick={() => goToEdit(user._id)}>
                    <CIcon icon={cilPen} />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => goToDelete(user._id)}>
                    <CIcon icon={cilTrash} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}
export default UserList
