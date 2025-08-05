import Home from'./screen/Home.js'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Login from "./screen/login.js"
import SignUp from "./screen/Signup.js"
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-dark-5/dist/css/bootstrap-dark.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min'
import {CartProider} from './components/ContextReducer'
import Cart from './screen/Cart'; // adjust the path if Cart.js is somewhere else
import Checkout from './components/Checkout'; // Adjust the path as needed
import OrderSuccess from './screen/ThankYou'; // adjust path if needed







function App() {
  return (
    <CartProider>
    <Router>
      <div>
        <Routes>
          <Route exact path="/" element={<Home/>}/>
          <Route exact path="/login" element={<Login/>}/>
          <Route exact path="/Createuser" element={<SignUp/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />

        </Routes>
      </div>
    </Router>
    </CartProider>
  );
}

export default App;
