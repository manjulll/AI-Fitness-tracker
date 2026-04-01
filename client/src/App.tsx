import { Route, Routes } from "react-router-dom"
import Layout from "./pages/Layout"
import Dashboard from "./pages/Dashboard"
import FoodLog from "./pages/FoodLog"
import Activitylog from "./pages/Activitylog"
import Profile from "./pages/Profile"
import Onboarding from "./pages/Onboarding"
import { useAppContext } from "./context/AppContext"
import Login from "./pages/Login"
import Loading from "./components/Loading"
import { Toaster } from "react-hot-toast"

const App = () => {
  const {user, isUserFetched,onboardingCompleted} = useAppContext()

  if(!user){
    return isUserFetched ? <Login /> : <Loading />
  }

  if(!onboardingCompleted){
    return <Onboarding />
  }

  return (
    <>
    <Toaster />
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Dashboard />}></Route>
            <Route path='food' element={<FoodLog />}></Route>
            <Route path='activity' element={<Activitylog />}></Route>
            <Route path='profile' element={<Profile />}></Route>
            <Route path='onboarding' element={<Onboarding />}></Route>

          </Route>
        </Routes>
    </>
  )
}

export default App