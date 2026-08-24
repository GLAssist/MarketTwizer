import './App.css'
import { Chart } from './components/chart/chart.jsx'
import { EmaVsPrice } from './components/ema10displaychart/emaVsPrice.jsx'
import { Ema10DisplaySpace } from './components/ema10displayspace.jsx'

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="header-title">
          Trading Dashboard
        </div>
        <div className='header-body'>
        <Ema10DisplaySpace></Ema10DisplaySpace>
        </div>
        <div className="header-status">
          ● Connected
        </div>

      </header>

      <div className="content">
        <aside className="sidebar">
          <div className="sidebar-title">
            Price vs 10-Ema
          </div>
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
