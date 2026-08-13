import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { getAllCargo } from '../store/slices/cargoSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { cargoList } = useSelector((state) => state.cargo);
  
  const [stats, setStats] = useState({
    totalCargo: 0,
    incomingCargo: 0,
    outgoingCargo: 0,
    pendingPayments: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    dispatch(getAllCargo());
  }, [dispatch]);

  useEffect(() => {
    if (cargoList) {
      const incoming = cargoList.filter(c => c.type === 'incoming').length;
      const outgoing = cargoList.filter(c => c.type === 'outgoing').length;
      const pending = cargoList.filter(c => c.paymentStatus === 'unpaid').length;
      const revenue = cargoList.reduce((sum, c) => sum + (c.totalAmount || 0), 0);
      
      setStats({
        totalCargo: cargoList.length,
        incomingCargo: incoming,
        outgoingCargo: outgoing,
        pendingPayments: pending,
        totalRevenue: revenue
      });
    }
  }, [cargoList]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Welcome, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm">Total Cargo</h3>
          <p className="text-3xl font-bold mt-2">{stats.totalCargo}</p>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-lg shadow-md">
          <h3 className="text-blue-600 text-sm">Incoming Cargo</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.incomingCargo}</p>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg shadow-md">
          <h3 className="text-green-600 text-sm">Outgoing Cargo</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.outgoingCargo}</p>
        </div>
        
        <div className="bg-red-50 p-6 rounded-lg shadow-md">
          <h3 className="text-red-600 text-sm">Pending Payments</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">{stats.pendingPayments}</p>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-lg shadow-md">
          <h3 className="text-purple-600 text-sm">Total Revenue</h3>
          <p className="text-2xl font-bold text-purple-600 mt-2">
            ${stats.totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>
      
      <div className="flex gap-4">
        <Link 
          to="/cargo/new" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Add New Cargo
        </Link>
        <Link 
          to="/cargo" 
          className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
        >
          View All Cargo
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;