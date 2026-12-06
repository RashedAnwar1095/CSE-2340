import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-olive/20 py-6 text-center text-xs text-sage/75">
        Campus Workspace · Department of Computer Science and Engineering
      </footer>
    </div>
  )
}
