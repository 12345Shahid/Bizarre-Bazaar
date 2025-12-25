import './globals.css'
import DokandarNav from '../components/DokandarNav'
import { JholaProvider } from '../components/JholaContext'

export const metadata = {
  title: 'The Bizarre Bazaar',
  description: 'Shop for feelings and abstract nonsense',
}

export default function RootLayout({ children }) {
  // Layout wrapper
  return (
    <html lang="en">
      <body className="body-class">
        <JholaProvider>
          <header>
            <DokandarNav />
          </header>
          <main className="ekdom-baje">
             {children}
          </main>
          <footer style={{ background: 'black', color: 'white', padding: '50px', textAlign: 'center' }}>
            By Antigravity (Agent 007) - 2025
            <br/>
            <small>We rob you with love ❤️</small>
          </footer>
        </JholaProvider>
      </body>
    </html>
  )
}
