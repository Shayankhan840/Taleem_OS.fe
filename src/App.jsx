
import react from 'react';
import Routes from './routes/main.routes.jsx';
// import AuthRoutes from './routes/authenticaiton.routes'
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <Routes />
      {/* <AuthRoutes /> */}
      <ToastContainer />
    </>
  )
}


export default App
