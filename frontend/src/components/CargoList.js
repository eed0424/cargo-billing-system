import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCargo } from '../store/slices/cargoSlice';
import Layout from './Layout';

const CargoList = () => {
  // ... rest of the component remains the same
  
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Cargo Management</h1>
            <p className="mt-1 text-sm text-gray-500">Manage all your cargo shipments</p>
          </div>
          <Link to="/cargo/new" className="btn-primary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Cargo
          </Link>
        </div>
        
        {/* Rest of the component */}
      </div>
    </Layout>
  );
};

export default CargoList;