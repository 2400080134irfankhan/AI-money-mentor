import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import InputForm from './pages/InputForm'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import MoneyHealthScore from './pages/tools/MoneyHealthScore'
import LifeEventAdvisor from './pages/tools/LifeEventAdvisor'
import TaxWizard from './pages/tools/TaxWizard'
import CouplesPlanner from './pages/tools/CouplesPlanner'
import MFPortfolioXRay from './pages/tools/MFPortfolioXRay'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
const STORAGE_USER_INPUT_KEY = 'wealthmentor.userInput'
const STORAGE_PLAN_KEY = 'wealthmentor.financialPlan'

const readStoredJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [financialPlan, setFinancialPlan] = useState(() => readStoredJson(STORAGE_PLAN_KEY))
  const [userInput, setUserInput] = useState(() => readStoredJson(STORAGE_USER_INPUT_KEY))
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    if (userInput) {
      localStorage.setItem(STORAGE_USER_INPUT_KEY, JSON.stringify(userInput))
    } else {
      localStorage.removeItem(STORAGE_USER_INPUT_KEY)
    }
  }, [userInput])

  useEffect(() => {
    if (financialPlan) {
      localStorage.setItem(STORAGE_PLAN_KEY, JSON.stringify(financialPlan))
    } else {
      localStorage.removeItem(STORAGE_PLAN_KEY)
    }
  }, [financialPlan])

  const handleStartPlanning = () => {
    setCurrentPage('input')
  }

  const handleSubmitForm = async (formData) => {
    setIsLoading(true)
    setError(null)
    setUserInput(formData)

    try {
      const response = await fetch(`${API_BASE}/generate-plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const responseText = await response.text()
      let parsedBody = null
      if (responseText) {
        try {
          parsedBody = JSON.parse(responseText)
        } catch {
          parsedBody = null
        }
      }

      if (!response.ok) {
        const apiError = parsedBody?.detail || parsedBody?.message
        throw new Error(apiError || 'Unable to generate plan. Please ensure the backend server is running on port 8000.')
      }

      if (!parsedBody) {
        throw new Error('Received an empty response from the server. Please try again.')
      }

      setFinancialPlan(parsedBody)
      setCurrentPage('dashboard')
    } catch (err) {
      setError(err.message)
      console.error('API Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  const handleOpenChat = () => {
    setCurrentPage('chat')
  }

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard')
  }

  const handleBackToForm = () => {
    setCurrentPage('input')
  }

  const handleBackToLanding = () => {
    setCurrentPage('landing')
    setFinancialPlan(null)
    setUserInput(null)
    localStorage.removeItem(STORAGE_PLAN_KEY)
    localStorage.removeItem(STORAGE_USER_INPUT_KEY)
  }

  // Pages that show the navbar
  const showNavbar = ['landing', 'health-score', 'life-event', 'tax-wizard', 'couples-planner', 'mf-xray']

  return (
    <div className="min-h-screen">
      {/* Navbar on applicable pages */}
      {showNavbar.includes(currentPage) && (
        <Navbar
          onNavigate={handleNavigate}
          currentPage={currentPage}
          onSupport={handleOpenChat}
        />
      )}

      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <Landing
            key="landing"
            onStart={handleStartPlanning}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'input' && (
          <InputForm
            key="input"
            onSubmit={handleSubmitForm}
            onBack={handleBackToLanding}
            isLoading={isLoading}
            error={error}
          />
        )}

        {currentPage === 'dashboard' && financialPlan && (
          <Dashboard
            key="dashboard"
            plan={financialPlan}
            userInput={userInput}
            onChat={handleOpenChat}
            onBack={handleBackToForm}
            onHome={handleBackToLanding}
          />
        )}

        {currentPage === 'chat' && (
          <Chat
            key="chat"
            userInput={userInput}
            onBack={financialPlan ? handleBackToDashboard : handleBackToLanding}
          />
        )}

        {/* Tool Pages */}
        {currentPage === 'health-score' && (
          <MoneyHealthScore key="health-score" onBack={() => handleNavigate('landing')} />
        )}

        {currentPage === 'life-event' && (
          <LifeEventAdvisor key="life-event" onBack={() => handleNavigate('landing')} />
        )}

        {currentPage === 'tax-wizard' && (
          <TaxWizard key="tax-wizard" onBack={() => handleNavigate('landing')} />
        )}

        {currentPage === 'couples-planner' && (
          <CouplesPlanner key="couples-planner" onBack={() => handleNavigate('landing')} />
        )}

        {currentPage === 'mf-xray' && (
          <MFPortfolioXRay key="mf-xray" onBack={() => handleNavigate('landing')} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
