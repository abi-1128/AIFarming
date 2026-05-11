import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-earth-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <Leaf className="text-primary-600 w-8 h-8" />
                        <span className="text-2xl font-display font-bold text-earth-900 tracking-tight">
                            AI Farming <span className="text-primary-600">Mentor</span>
                        </span>
                    </Link>
                    
                    <div className="hidden md:flex items-center gap-8 text-earth-700 font-medium">
                        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" className="hover:text-primary-600 transition-colors">Dashboard</Link>
                                <button onClick={logout} className="btn-secondary py-2 px-6">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-secondary py-2 px-6">Login</Link>
                                <Link to="/register" className="btn-primary py-2 px-6">Join Now</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
