import { Outlet } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
