
import Routes from './routes/appRoutes.jsx';
import Home from './pages/home/home';
import Finance from './pages/finance/finance';
import Functionalities from './pages/functionalities/functionalities.jsx'
function App() {
  return (
    <>
      <Routes />
      <Home />
      <Finance />
      <Functionalities />
    </>
  )
}

export default App
