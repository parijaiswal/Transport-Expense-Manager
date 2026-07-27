import React from 'react';
import MainPage from './pages/MainPage';
import AddExpense from './pages/expenseDashboard/AddExpense';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import ViewExp from './pages/expenseDashboard/ViewExp';
import ViewDriver from './pages/driverDashboard/ViewDriver';
import AddDriver from './pages/driverDashboard/AddDriver';
import Home from './pages/Home';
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
          </Route>
        </Routes>
    </BrowserRouter>
      
  );
}

export default App
