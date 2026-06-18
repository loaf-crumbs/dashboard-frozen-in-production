import './globals.css'

export const metadata = {
  title: 'Ops Dashboard',
  description: 'Internal overview for the on-call team',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <span className="logo">◐ Ops</span>
            <nav>
              <a className="active" href="/">Overview</a>
              <a href="/">Incidents</a>
              <a href="/">Settings</a>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
