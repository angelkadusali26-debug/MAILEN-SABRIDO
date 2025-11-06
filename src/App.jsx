import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Menu from './components/Menu';
import {BrowserRouter, Routes, Route } from "react-router";
import Cuisine from './Pages/Cuisines';
import Location from './Pages/Location';
import Restaurant from './Pages/Restaurant';
import Review from './Pages/Review';
import User  from './Pages/User';


function App() {

  return (
    <>
     <div className='App-Content'>
      <BrowserRouter>
       <Menu />
      <Routes>
       <Route path="/cuisine" elements={<Cuisine />} />
       <Route path="/location" elements={<Location />} />
       <Route path="/restaurant" elements={<Restaurant />} />
       <Route path="/review" elements={<Review />} />
       <Route path="/user" elements={<User />} />
       </Routes>
       </BrowserRouter>
      </div>
    </>
  );
}
 export default App