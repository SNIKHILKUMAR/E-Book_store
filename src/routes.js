import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const BookList = React.lazy(() => import('./views/book/BookList'))
const HotelList = React.lazy(() => import('./views/hotels/HotelList'))
const CreateBook = React.lazy(() => import('./views/book/CreateBook'))
const PlaceList = React.lazy(() => import('./views/delivery/PlaceList'))
const UserList = React.lazy(() => import('./views/users/UserList'))
const CreatePlaceList = React.lazy(() => import('./views/delivery/CreatePlaceList'))
const TransactionList = React.lazy(() => import('./views/transactions/TransactionList'))
// const BookEdit = React.lazy(() => import('./views/book/BookEdit'))
const HotelEdit = React.lazy(() => import('./views/hotels/HotelEdit'))
const CreateHotel = React.lazy(() => import('./views/hotels/CreateHotel'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/books', name: 'Manage Books', element: BookList },
  { path: '/hotels', name: 'Manage Hotels', element: HotelList },
  { path: '/add/hotel', name: 'Manage Hotels', element: CreateHotel },
  // { path: '/edit/book/:id', name: 'Manage Book', element: BookEdit },
  { path: '/edit/hotel/:id', name: 'Manage Hotel', element: HotelEdit },
  { path: '/users', name: 'Manage Users', element: UserList },
  { path: '/transactions', name: 'Manage Transactions', element: TransactionList },
  { path: '/delivery', name: 'Manage Delivery', element: PlaceList },
  { path: '/add/placelist', name: 'Manage Delivery', element: CreatePlaceList },
]

export default routes
