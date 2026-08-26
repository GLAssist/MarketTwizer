import './App.css'
import { Chart } from './components/chart/chart.jsx'
import { EmaVsPrice } from './components/sidebar/emaVsPrice.jsx'
import { HeaderSpace } from './components/header/headerspace.jsx'

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="header-title">
          Trading Dashboard
        </div>
        <div className='header-body'>
          <HeaderSpace></HeaderSpace>
        </div>
        <div className="header-status">
          ● Connected
        </div>

      </header>

      <div className="content">
        <aside className="sidebar">
          <EmaVsPrice></EmaVsPrice>
        </aside>

        {/* !-- MAIN BODY -- */}
        <main className="main">
          <div className="chart-container">
             <Chart></Chart>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
