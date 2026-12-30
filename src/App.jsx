import Index from "./pages/Routes"
import { useAuth } from "./context/AuthContext"
import ScreenLoader from "./components/ScreenLoader"

const App = () => {
  const { isAppLoading } = useAuth()
  return (
    <div className="flex flex-col min-h-screen">
      {isAppLoading ? <ScreenLoader /> : <Index />}
    </div>
  )
}

export default App