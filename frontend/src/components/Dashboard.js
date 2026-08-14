import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getAllCargo } from '../store/slices/cargoSlice';
import Layout from './Layout';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { cargoList } = useSelector((state) => state.cargo);

  useEffect(() => {
    dispatch(getAllCargo());
  }, [dispatch]);

  const stats = {
    totalCargo: cargoList?.length || 0,
    incomingCargo: cargoList?.filter(c => c.type === 'incoming').length || 0,
    outgoingCargo: cargoList?.filter(c => c.type === 'outgoing').length || 0,
    pendingPayments: cargoList?.filter(c => c.paymentStatus === 'unpaid').length || 0,
    totalRevenue: cargoList?.reduce((sum, c) => sum + (c.totalAmount || 0), 0) || 0
  };

  const statCards = [
    {
      title: 'Total Cargo',
      value: stats.totalCargo,
      icon: '📦',
      bgColor: 'bg-white',
      textColor: 'text-gray-900'
    },
    {
      title: 'Incoming',
      value: stats.incomingCargo,
      icon: '📥',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-900'
    },
    {
      title: 'Outgoing',
      value: stats.outgoingCargo,
      icon: '📤',
      bgColor: 'bg-green-50',
      textColor: 'text-green-900'
    },
    {
      title: 'Pending Payments',
      value: stats.pendingPayments,
      icon: '⚠️',
      bgColor: 'bg-red-50',
      textColor: 'text-red-900'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: '💰',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-900'
    }
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Overview of your cargo operations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <div key={index} className={`${stat.bgColor} rounded-xl shadow-card p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <p className={`mt-2 text-2xl font-semibold ${stat.textColor}`}>{stat.value}</p>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex space-x-4">
          <Link to="/cargo/new" className="btn-primary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Cargo
          </Link>
          <Link to="/cargo" className="btn-secondary">
            View All Cargo
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;