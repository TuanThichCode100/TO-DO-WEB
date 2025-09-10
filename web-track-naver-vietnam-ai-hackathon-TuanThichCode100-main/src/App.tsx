import './App.css'
import hackathonGraphic from './assets/hackathon-graphic.svg'
import naverLogo from './assets/naver-logo.svg'
// icons are provided as inline React components in /src/icons
import ListIcon from './icons/ListIcon'
import CalendarIcon from './icons/CalendarIcon'
import AnalyticsIcon from './icons/AnalyticsIcon'
import { NavLink, Routes, Route } from 'react-router-dom'
import ListView from './views/ListView'
import CalendarView from './views/CalendarView'
import AnalyticsView from './views/AnalyticsView'

function App() {
  return (
    <div className="container">
      {/* corner svgs */}
      
      <div className="corner-left">
        <img src={hackathonGraphic} alt="graphic-corner" className="corner-graphic" />
        <img src={naverLogo} alt="logo-corner" className="corner-logo" />
      </div>


      {/* vertical taskbar on the left */}
      <aside className="taskbar" aria-label="taskbar">
        <NavLink to="/" className={({isActive}) => isActive ? 'tb-item active' : 'tb-item'} aria-label="List" tabIndex={0} role="link">
          <span className="tb-icon-img"><ListIcon className="svg-icon"/></span>
          <div className="tb-label">List</div>
        </NavLink>

        <NavLink to="/calendar" className={({isActive}) => isActive ? 'tb-item active' : 'tb-item'} aria-label="Calendar" tabIndex={0} role="link">
          <span className="tb-icon-img"><CalendarIcon className="svg-icon"/></span>
          <div className="tb-label">Calendar</div>
        </NavLink>

        <NavLink to="/analytics" className={({isActive}) => isActive ? 'tb-item active' : 'tb-item'} aria-label="Analytics" tabIndex={0} role="link">
          <span className="tb-icon-img"><AnalyticsIcon className="svg-icon"/></span>
          <div className="tb-label">Analytics</div>
        </NavLink>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<ListView />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/analytics" element={<AnalyticsView />} />
        </Routes>
      </main>
    </div>
  )
}

export default App