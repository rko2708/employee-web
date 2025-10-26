import './App.css';
import Header from './pages/Header';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import PostUser from './pages/employee/PostUser';
import UpdateUser from './pages/employee/UpdateUser';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/employee" element={<PostUser/>} />
        <Route path="/employee/:id" element={<UpdateUser/>} />
        <Route path="/employees" element={<PostUser/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </div>
  );
}

export default App;
