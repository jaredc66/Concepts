import { createRoot } from 'react-dom/client'
import './index.css'
import site from '@site'
import App from './App.jsx'

const r = document.documentElement
Object.entries(site.colors).forEach(([k, v]) => r.style.setProperty(`--c-${k}`, v))
r.style.setProperty('--f-display', site.fonts.display)
r.style.setProperty('--f-body', site.fonts.body)
document.title = `${site.name}, ${site.town} | Website concept`
createRoot(document.getElementById('root')).render(<App site={site} />)
