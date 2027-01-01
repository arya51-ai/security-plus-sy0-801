import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import StudyApp from './StudyApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StudyApp />
  </StrictMode>,
)
