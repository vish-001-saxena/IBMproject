import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setUser } from '../app/slices/authSlice';
import toast from 'react-hot-toast';
import { CiLight, CiDark, CiMenuBurger } from 'react-icons/ci';

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const user = useSelector((state) => state.auth.user);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/auth/logout`, {
      credentials: 'include',
    });
    const data = await res.json();
    if (data.success) {
      dispatch(setUser(null));
      toast.success(data.message);
      navigate('/login');
    }
  };

  return (
    <header
      className={`shadow-md fixed w-full z-50 top-0 ${
        isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'
      }`}
    >
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          className={`text-2xl font-bold tracking-wide ${
            isDarkMode ? 'text-white' : 'text-indigo-700'
          }`}
          to="/"
        >
          SHOPOHOLICS
        </Link>

        <button
          className="md:hidden absolute right-14 text-xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <CiMenuBurger size={25} />
        </button>

        <div
          className={`${
            isOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row gap-4 items-start md:items-center w-full md:w-auto p-4 md:p-0 rounded-lg shadow md:shadow-none md:relative absolute top-14 left-0 md:top-0 md:left-auto ${
            isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'
          }`}
        >
          <Link
            to="/"
            className="hover:text-indigo-600 transition-colors font-medium"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-indigo-600 transition-colors font-medium"
          >
            Products
          </Link>

          {user ? (
            <>
              <Link
                to="/cart"
                className="hover:text-indigo-600 transition-colors font-medium"
              >
                Cart
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-1.5 rounded-lg transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-indigo-600 transition-colors font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:text-indigo-600 transition-colors font-medium"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="ml-4 text-xl"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? <CiLight size={25} /> : <CiDark size={25} />}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
