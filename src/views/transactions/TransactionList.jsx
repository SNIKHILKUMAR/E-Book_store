import CIcon from '@coreui/icons-react'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Container, Table } from 'react-bootstrap'

function TransactionList() {
  let [transactions, setTransactions] = useState([])

  let url = import.meta.env.VITE_BASE_API + '/transactions'
  useEffect(() => {
    axios({
      // url: 'http://localhost:3001/transactions',
      url: url,
      method: 'GET',
    })
      .then((res) => {
        setTransactions(res.data.data)
      })
      .catch((err) => {
        console.error(err)
      })
  }, [])
  return (
    <Container>
      <Table bordered hover className="mt-2">
        <thead>
          <tr>
            <th>Date & Time</th>
            {/* <th>Transaction ID</th> */}
            <th>First Name</th>
            <th>Email</th>
            <th>Product</th>
            <th>Payment Type</th>
            <th>Payment Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, i) => (
            <tr key={i}>
              <td>
                {new Date(transaction.created_at).toISOString().replace('T', ' ').split('.')[0]}
              </td>
              {/* <td>{transaction.transactionId}</td> */}
              <td>{transaction.firstName}</td>
              <td>{transaction.email}</td>
              <td>{transaction.products.length && transaction.products[0].bookName}</td>
              <td>Stripe</td>
              <td
                style={{ fontWeight: 'bold' }}
                className={transaction.status === 'Success' ? 'text-success' : 'text-danger'}
              >
                {transaction.status}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}

export default TransactionList
