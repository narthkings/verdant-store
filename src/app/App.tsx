import { SiteFooter } from '../components/layout/SiteFooter'
import { SiteHeader } from '../components/layout/SiteHeader'
import { AppRouter } from './router'
import { StoreProvider } from '../features/cart/StoreContext'

export default function App() {
  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <AppRouter />
        </main>
        <SiteFooter />
      </div>
    </StoreProvider>
  )
}
