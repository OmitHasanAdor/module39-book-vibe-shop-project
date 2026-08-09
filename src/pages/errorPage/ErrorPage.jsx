import React from 'react';
import { Link, useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
            <div className="max-w-md w-full text-center">
                {/* Visual Decorative Element */}
                <div className="relative">
                    <h1 className="text-9xl font-extrabold text-gray-200 tracking-widest">
                        404
                    </h1>
                    <div className="bg-blue-600 text-white px-2 text-sm rounded rotate-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase font-semibold">
                        Page Not Found
                    </div>
                </div>

                {/* Message Content */}
                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
                        Something's missing.
                    </h2>
                    <p className="mt-4 text-gray-500">
                        The page you are looking for doesn't exist or has been moved. 
                        Check the URL or head back home.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    {/* Go Back button using useNavigate hook */}
                    <button 
                        onClick={() => navigate(-1)}
                        className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Go Back
                    </button>

                    {/* Home link using React Router Link component */}
                    <Link 
                        to="/"
                        className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors text-center"
                    >
                        Take Me Home
                    </Link>
                </div>

                <p className="mt-12 text-sm text-gray-400">
                    Think this is a mistake? <Link to="/contact" className="text-blue-500 hover:underline">Contact Support</Link>
                </p>
            </div>
        </div>
    );
};

export default ErrorPage;