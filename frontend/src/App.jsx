import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import Users from './pages/Users';

export default function App(){
 return <AuthProvider><Routes>
  <Route path="/login" element={<Login/>}/>
  <Route element={<ProtectedRoute/>}><Route element={<AppLayout/>}>
   <Route index element={<Dashboard/>}/>
   <Route path="employees" element={<Employees/>}/>
   <Route path="departments" element={<Departments/>}/>
   <Route element={<ProtectedRoute roles={['ADMIN']}/>}>
    <Route path="users" element={<Users/>}/>
   </Route>
  </Route></Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes></AuthProvider>;
}
