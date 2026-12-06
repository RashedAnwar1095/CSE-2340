import { Routes, Route } from 'react-router-dom'
import { firebaseReady, missingEnvKeys } from './lib/firebase.js'
import AppLayout from './layouts/AppLayout.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import NotesPage from './pages/NotesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ErrorAlert from './components/ErrorAlert.jsx'

export default function App() {
  if (!firebaseReady) {
    return (
      <div className="mx-auto max-w-xl p-6 pt-16">
        <ErrorAlert
          title="Firebase is not configured"
          message={`Add these variables to your .env file and restart the dev server: ${missingEnvKeys.join(', ')}`}
        />
      </div>
    )
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
