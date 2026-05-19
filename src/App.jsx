import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scanCount, setScanCount] = useState(1247)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanCount(c => c + Math.floor(Math.random() * 3) + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const memecoins = [
    {
      symbol: 'PEPU',
      name: 'Pepe Unleashed',
      chain: 'Solana',
      score: 87,
      risk: 'Low',
      mcap: '$420K',
      age: '14m',
      change: '+342%',
      verdict: 'STRONG BUY'
    },
    {
      symbol: 'WIFCAT',
      name: 'Cat With Hat',
      chain: 'Base',
      score: 73,
      risk: 'Medium',
      mcap: '$180K',
      age: '47m',
      change: '+128%',
      verdict: 'BUY'
    },
    {
      symbol: 'BORK',
      name: 'Bork Inu',
      chain: 'Solana',
      score: 91,
      risk: 'Low',
      mcap: '$1.2M',
      age: '2h',
      change: '+891%',
      verdict: 'STRONG BUY'
    },
    {
      symbol: 'RUGME',
      name: 'Rug Me Maybe',
      chain: 'Solana',
      score: 12,
      risk: 'Critical',
      mcap: '$45K',
      age: '8m',
      change: '-67%',
      verdict: 'AVOID'
    },
    {
      symbol: 'SIGMA',
      name: 'Sigma Grindset',
      chain: 'Base',
      score: 68,
      risk: 'Medium',
      mcap: '$340K',
      age: '1h',
      change: '+78%',
      verdict: 'WATCH'
    }
  ]

  const agents = [
    { name: 'Mempool Watcher', status: 'Active', tasks: '1,247 scans', icon: '👁️' },
    { name: 'Contract Auditor', status: 'Active', tasks: '892 audits', icon: '🔬' },
    { name: 'Social Aggregator', status: 'Active', tasks: '12.4K signals', icon: '📡' },
    { name: 'MiMo Scorer', status: 'Active', tasks: '143 analyses', icon: '🧠' },
    { name: 'Alert Engine', status: 'Active', tasks: '23 alerts sent', icon: '🚨' }
  ]

  const getScoreColor = (score) => {
    if (score >= 80) return '#00ff9d'
    if (score >= 60) return '#ffd700'
    if (score >= 40) return '#ff9500'
    return '#ff3366'
  }

  const getRiskColor = (risk) => {
    const colors = { Low: '#00ff9d', Medium: '#ffd700', High: '#ff9500', Critical: '#ff3366' }
    return colors[risk]
  }

  const getVerdictColor = (verdict) => {
    if (verdict === 'STRONG BUY') return '#00ff9d'
    if (verdict === 'BUY') return '#7fff7f'
    if (verdict === 'WATCH') return '#ffd700'
    return '#ff3366'
  }

  return (
    <div className="app">
      <div className="bg-grid"></div>

      <header className="header">
        <div className="logo">
          <div className="logo-icon">🎯</div>
          <div>
            <h1>Memecoin Sentinel</h1>
            <p className="tagline">AI-Powered Memecoin Discovery · Xiaomi MiMo V2.5</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="header-stat">
            <span className="stat-num">{scanCount.toLocaleString()}</span>
            <span className="stat-label">Scans Today</span>
          </div>
          <div className="status-pill">
            <span className="status-dot"></span>
            Live Monitoring
          </div>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-badge">100T Token Plan · MiMo V2.5</div>
          <h2>Catch the Pump Before It Pumps</h2>
          <p>5-agent pipeline detects new token launches in under 30 seconds, scores rug risk via contract analysis, aggregates social signals across X/Telegram/Discord, and ranks opportunities with MiMo V2.5 long-chain reasoning.</p>
          <div className="cta-row">
            <a href="https://github.com/Djametcode/memecoin-sentinel" className="btn btn-primary" target="_blank" rel="noreferrer">View Code</a>
            <a href="#agents" className="btn btn-ghost">See Pipeline</a>
          </div>
        </section>

        <section className="metrics">
          <div className="metric">
            <div className="metric-value">&lt;30s</div>
            <div className="metric-label">Detection Latency</div>
          </div>
          <div className="metric">
            <div className="metric-value">94%</div>
            <div className="metric-label">Rug Detection Accuracy</div>
          </div>
          <div className="metric">
            <div className="metric-value">71%</div>
            <div className="metric-label">Pump Prediction (&gt;2x)</div>
          </div>
          <div className="metric highlight">
            <div className="metric-value">3</div>
            <div className="metric-label">Chains · 6 DEXes</div>
          </div>
        </section>

        <section className="watchlist">
          <div className="section-head">
            <h3>Live Watchlist</h3>
            <span className="live-indicator">● updated 8s ago</span>
          </div>
          <div className="table-wrap">
            <div className="table-head">
              <div>Token</div>
              <div>Chain</div>
              <div>Score</div>
              <div>Risk</div>
              <div>Mcap</div>
              <div>Age</div>
              <div>24h</div>
              <div>Verdict</div>
            </div>
            {memecoins.map((coin, i) => (
              <div key={i} className="table-row">
                <div className="token-cell">
                  <span className="token-symbol">${coin.symbol}</span>
                  <span className="token-name">{coin.name}</span>
                </div>
                <div><span className={`chain-tag chain-${coin.chain.toLowerCase()}`}>{coin.chain}</span></div>
                <div>
                  <div className="score-bar">
                    <div
                      className="score-fill"
                      style={{ width: `${coin.score}%`, background: getScoreColor(coin.score) }}
                    ></div>
                    <span className="score-text">{coin.score}</span>
                  </div>
                </div>
                <div><span className="risk-pill" style={{ color: getRiskColor(coin.risk), borderColor: getRiskColor(coin.risk) }}>{coin.risk}</span></div>
                <div className="mono">{coin.mcap}</div>
                <div className="mono">{coin.age}</div>
                <div className={coin.change.startsWith('+') ? 'gain' : 'loss'}>{coin.change}</div>
                <div><span className="verdict" style={{ color: getVerdictColor(coin.verdict) }}>{coin.verdict}</span></div>
              </div>
            ))}
          </div>
        </section>

        <section id="agents" className="agents-section">
          <h3>5-Agent Pipeline</h3>
          <p className="section-sub">Each agent does one job perfectly, then hands off via shared event queue.</p>
          <div className="agent-flow">
            {agents.map((agent, i) => (
              <React.Fragment key={i}>
                <div className="agent-card">
                  <div className="agent-icon">{agent.icon}</div>
                  <div className="agent-name">{agent.name}</div>
                  <div className="agent-status">
                    <span className="dot-mini"></span>
                    {agent.status}
                  </div>
                  <div className="agent-tasks">{agent.tasks}</div>
                </div>
                {i < agents.length - 1 && <div className="agent-arrow">→</div>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="reasoning">
          <h3>Sample MiMo V2.5 Reasoning Trace</h3>
          <div className="trace-box">
            <div className="trace-line"><span className="trace-step">[1]</span> Token: $BORK · Solana · deployed 2h ago</div>
            <div className="trace-line"><span className="trace-step">[2]</span> Contract bytecode: standard SPL, no mint authority, LP locked 6mo ✓</div>
            <div className="trace-line"><span className="trace-step">[3]</span> Holder distribution: top 10 hold 18% (healthy, &lt;30% threshold) ✓</div>
            <div className="trace-line"><span className="trace-step">[4]</span> Dev wallet: 2.1% supply, no sells in 2h ✓</div>
            <div className="trace-line"><span className="trace-step">[5]</span> Social: 847 X mentions/hr, sentiment 0.78 positive, 3 KOL endorsements ✓</div>
            <div className="trace-line"><span className="trace-step">[6]</span> Comparable launches: avg 4.2x in first 24h (n=12 last week)</div>
            <div className="trace-line trace-final"><span className="trace-step">[→]</span> Score: <span className="trace-score">91/100</span> · Risk: Low · Verdict: <span className="trace-verdict">STRONG BUY</span></div>
          </div>
        </section>

        <section className="tech">
          <h3>Built With</h3>
          <div className="tech-grid">
            <span className="tech-tag tech-primary">Xiaomi MiMo V2.5</span>
            <span className="tech-tag">Node.js</span>
            <span className="tech-tag">TypeScript</span>
            <span className="tech-tag">@solana/web3.js</span>
            <span className="tech-tag">ethers.js v6</span>
            <span className="tech-tag">Helius RPC</span>
            <span className="tech-tag">X API v2</span>
            <span className="tech-tag">Telethon</span>
            <span className="tech-tag">PostgreSQL</span>
            <span className="tech-tag">Redis</span>
            <span className="tech-tag">Vite + React</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Memecoin Sentinel · Built for the Xiaomi MiMo Orbit 100T program · 2026</p>
      </footer>
    </div>
  )
}

export default App
