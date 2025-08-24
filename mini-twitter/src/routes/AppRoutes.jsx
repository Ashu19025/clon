import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import {Billing} from '../pages/Billing';
import {Feed} from '../pages/Feed'; 
import {Login} from '../pages/Login';
import {Profile} from '../pages/Profile';
import {Chat} from '../pages/Chat';
import { ProtectedRoute } from './ProtectedRoute';

const AppRoutes = () => {
    return(
    <Router>
        <Routes>
            <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>} />
            <Route path='/' element={<ProtectedRoute><Feed/></ProtectedRoute>} />
            <Route path='/Billing' element={<ProtectedRoute><Billing/></ProtectedRoute>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/Chat' element={<ProtectedRoute><Chat/></ProtectedRoute>} />
        </Routes>    
    </Router>
    );
}

export default AppRoutes;