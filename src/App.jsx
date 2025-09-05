import React, { useEffect, useState } from 'react';
import './App.css';
import { account } from './appwriteConfig';
import { useDispatch } from 'react-redux';
import  authService  from './appwrite/auth';
import { login, logout } from './store/authSlice';
import { Footer } from './components';
import { Header } from './components';
import { Outlet } from 'react-router-dom';
import { Editor } from '@tinymce/tinymce-react';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .catch(()=>{
        dispatch(logout())
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch]);

  return !loading ? (
    
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header/>
        <main>
          TODO:  <Outlet />
        </main>
        <Footer/>
      </div>
    </div>
  ) : null;
}

export default App;
