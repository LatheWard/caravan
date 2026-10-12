import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Listings />} />
        <Route path="/dashboard" element={<ListingDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
