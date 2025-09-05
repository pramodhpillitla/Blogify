import React from 'react';
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';

export default function LogoutBtn() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        authService
            .logout()
            .then(() => {
                dispatch(logout());
                navigate('/');
            })
            .catch((err) => {
                console.error('Logout failed:', err);
            });
    };

    return (
        <button
            className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
            type='button'
            onClick={logoutHandler}
        >
            Logout
        </button>
    );
}
