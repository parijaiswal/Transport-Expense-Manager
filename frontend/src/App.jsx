import React from 'react';
import MainPage from './pages/MainPage';
import AddExpense from './pages/expenseDashboard/AddExpense';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import ViewExp from './pages/expenseDashboard/ViewExp';
import ViewDriver from './pages/driverDashboard/ViewDriver';
import AddDriver from './pages/driverDashboard/AddDriver';
import Home from './pages/Home';
import ViewTrip from './pages/tripDashboard/ViewTrip';
import AddTrip from './pages/tripDashboard/AddTrip';
function App() {
  return(
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage/>}>
            <Route index element={<Home/>}/>
            <Route path="addexp" element={<AddExpense/>}/>
            <Route path="viewExp" element={<ViewExp/>}/>
            <Route path="viewDriver" element={<ViewDriver/>}/>
            <Route path="addDriver" element={<AddDriver/>}/>
            <Route path="viewTrip" element={<ViewTrip/>}/>
            <Route path="addTrip" element={<AddTrip/>}/>
          </Route>
        </Routes>
    </BrowserRouter>
      
  );
}

export default App
