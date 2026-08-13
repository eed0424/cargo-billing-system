import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCargo, deleteCargo } from '../store/slices/cargoSlice';

const CargoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { cargo, isLoading, isError, message } = useSelector(
    (state) => state.cargo
  );

  useEffect(() => {
    dispatch(getCargo(id));
  }, [id, dispatch]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this cargo?')) {
      dispatch(deleteCargo(id));
      navigate('/cargo');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (isError) {
    return <div className="p-6 text-red-600">Error: {message}</div>;
  }

  if (!cargo) {
    return <div className="p-6">Cargo not found</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Cargo Details</h1>
        <div className="flex gap-2">
          <Link
            to={`/cargo/${id}/edit`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            <div className="space-y-3">
              <p><span className="font-medium">Cargo ID:</span> {cargo.cargoId}</p>
              <p><span className="font-medium">Type:</span> {cargo.type}</p>
              <p><span className="font-medium">Status:</span> {cargo.status}</p>
              <p><span className="font-medium">Payment Status:</span> {cargo.paymentStatus}</p>
              <p><span className="font-medium">Customer:</span> {cargo.customer?.name}</p>
              <p><span className="font-medium">Description:</span> {cargo.description}</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Route Information</h2>
            <div className="space-y-3">
              <p><span className="font-medium">Origin:</span> {cargo.origin}</p>
              <p><span className="font-medium">Destination:</span> {cargo.destination}</p>
              <p><span className="font-medium">Weight:</span> {cargo.weight} kg</p>
              <p><span className="font-medium">Container:</span> {cargo.containerNumber || 'N/A'}</p>
              <p><span className="font-medium">Shipping Line:</span> {cargo.shippingLine || 'N/A'}</p>
              <p><span className="font-medium">Vessel:</span> {cargo.vesselName || 'N/A'}</p>
            </div>
          </div>
        </div>
        
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Charges Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Item</th>
                  <th className="px-4 py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2">Freight</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.freight)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Handling</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.handling)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Customs</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.customs)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Insurance</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.insurance)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Storage</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.storage)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Other</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.charges?.other)}</td>
                </tr>
                <tr className="font-bold bg-gray-50">
                  <td className="px-4 py-2">Total</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(cargo.totalAmount)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {cargo.notes && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">Notes</h2>
            <p className="text-gray-700">{cargo.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CargoDetail;