
import Routes from './routes/appRoutes.jsx';
import Home from './pages/home/home';
import Finance from './pages/finance/finance';
import Functionalities from './pages/functionalities/functionalities.jsx'
import PricingPg from './pages/pricingPg/pricingPg'
import WhyUsPg from './pages/whyUs/whyUsPg';
import FeedbackPg from './pages/feedbackPg/feedback'
function App() {
  return (
    <>
      <Routes />
      <Home />
      <Finance />
      <Functionalities />
      <WhyUsPg />
      <PricingPg />
      <FeedbackPg />
    </>
  )
}

export default App
