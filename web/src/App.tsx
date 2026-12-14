import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { SchemesProvider } from './context/SchemesContext'
import { CategoriesPage } from './pages/CategoriesPage'
import { DirectoryPage } from './pages/DirectoryPage'
import { DiscontinuedPage } from './pages/DiscontinuedPage'
import { HomePage } from './pages/HomePage'
import { SavedPage } from './pages/SavedPage'
import { SchemeDetailPage } from './pages/SchemeDetailPage'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname, search])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <SchemesProvider>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/schemes" element={<DirectoryPage />} />
            <Route path="/schemes/:id" element={<SchemeDetailPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/discontinued" element={<DiscontinuedPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </SchemesProvider>
    </BrowserRouter>
  )
}
