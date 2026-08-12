
import Routes from './routes/appRoutes.jsx';
import Home from './pages/home/home';
import Finance from './pages/finance/finance';
import Functionalities from './pages/functionalities/functionalities.jsx'
import WhyUsPg from './pages/whyUs/whyUsPg';
function App() {
  return (
    <>
      <Routes />
      <Home />
      <Finance />
      <Functionalities />
      <WhyUsPg />
    </>
  )
}

export default App
