import { BrowserRouter, Routes, Route } from 'react-router'
import Home from '../pages/Home'
import Contact from '../pages/ContactPage'

const RoutePath = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<Contact/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default RoutePath
