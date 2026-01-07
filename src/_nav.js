import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilSpeedometer,
  cilLibrary, // Books Management
  cilTruck, // Delivery Management
  cilPeople, // User Management
  cilCreditCard, // Transactions
} from '@coreui/icons'
import { CNavItem } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    component: CNavItem,
    name: 'Manage Books',
    to: '/books',
    icon: <CIcon icon={cilLibrary} customClassName="nav-icon" />, // Library icon for books
  },
  {
    component: CNavItem,
    name: 'Manage Delivery',
    to: '/delivery',
    icon: <CIcon icon={cilTruck} customClassName="nav-icon" />, // Truck icon for delivery
  },
  {
    component: CNavItem,
    name: 'Manage Users',
    to: '/users',
    icon: <CIcon icon={cilPeople} customClassName="nav-icon" />, // People icon for user management
  },
  {
    component: CNavItem,
    name: 'Manage Transactions',
    to: '/transactions',
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />, // Credit card icon for transactions
  },
  {
    component: CNavItem,
    name: 'Manage Hotels',
    to: '/hotels',
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />, // Credit card icon for transactions
  },
]

export default _nav
