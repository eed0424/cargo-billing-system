import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createCargo, updateCargo, getCargo } from '../store/slices/cargoSlice';
import api from '../services/api';

const CargoForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [customers, setCustomers] = useState([]);
  
  const { cargo } = useSelector((state) => state.cargo);
  
  const [formData, setFormData] = useState({
    type: 'incoming',
    customer: '',
    origin: '',
    destination: '',
    description: '',
    weight: '',
    containerNumber: '',
    shippingLine: '',
    vesselName: '',
    voyageNumber: '',
    eta: '',
    etd: '',
    status: 'pending',
    charges: {
      freight: 0,
      handling: 0,
      customs: 0,
      insurance: 0,
      storage: 0,
      other: 0
    },
    totalAmount: 0,
    paymentStatus: 'unpaid',
    notes: ''
  });

  useEffect(() => {
    fetchCustomers();
    if (id) {
      dispatch(getCargo(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (cargo && id) {
      setFormData({
        type: cargo.type || 'incoming',
        customer: cargo.customer?._id || cargo.customer || '',
        origin: cargo.origin || '',
        destination: cargo.destination || '',
        description: cargo.description || '',
        weight: cargo.weight || '',
        containerNumber: cargo.containerNumber || '',
        shippingLine: cargo.shippingLine || '',
        vesselName: cargo.vesselName || '',
        voyageNumber: cargo.voyageNumber || '',
        eta: cargo.eta ? cargo.eta.split('T')[0] : '',
        etd: cargo.etd ? cargo.etd.split('T')[0] : '',
        status: cargo.status || 'pending',
        charges: {
          freight: cargo.charges?.freight || 0,
          handling: cargo.charges?.handling || 0,
          customs: cargo.charges?.customs || 0,
          insurance: cargo.charges?.insurance || 0,
          storage: cargo.charges?.storage || 0,
          other: cargo.charges?.other || 0
        },
        totalAmount: cargo.totalAmount || 0,
        paymentStatus: cargo.paymentStatus || 'unpaid',
        notes: cargo.notes || ''
      });
    }
  }, [cargo, id]);

  const fetchCustomers = async () => {
    try {
      const response = await api.get('/customers');
      setCustomers(response.data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const calculateTotal = (charges) => {
    return Object.values(charges).reduce((sum, value) => sum + Number(value || 0), 0);
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('charges.')) {
      const chargeKey = name.split('.')[1];
      const updatedCharges = {
        ...formData.charges,
        [chargeKey]: Number(value)
      };
      setFormData({
        ...formData,
        charges: updatedCharges,
        totalAmount: calculateTotal(updatedCharges)
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (id) {
      dispatch(updateCargo({ id, cargoData: formData }));
    } else {
      dispatch(createCargo(formData));
    }
    navigate('/cargo');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        {id ? 'Edit Cargo' : 'Add New Cargo'}
      </h1>
      
      <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Cargo Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            >
              <option value="incoming">Incoming</option>
              <option value="outgoing">Outgoing</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Customer</label>
            <select
              name="customer"
              value={formData.customer}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            >
              <option value="">Select Customer</option>
              {customers.map(customer => (
                <option key={customer._id} value={customer._id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Origin</label>
            <input
              type="text"
              name="origin"
              value={formData.origin}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Destination</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              rows="3"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Container Number</label>
            <input
              type="text"
              name="containerNumber"
              value={formData.containerNumber}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Shipping Line</label>
            <input
              type="text"
              name="shippingLine"
              value={formData.shippingLine}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Vessel Name</label>
            <input
              type="text"
              name="vesselName"
              value={formData.vesselName}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">ETA</label>
            <input
              type="date"
              name="eta"
              value={formData.eta}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">ETD</label>
            <input
              type="date"
              name="etd"
              value={formData.etd}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="pending">Pending</option>
              <option value="in-transit">In Transit</option>
              <option value="arrived">Arrived</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Payment Status</label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={onChange}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="unpaid">Unpaid</option>
              <option value="partial">Partial</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
        
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4">Charges</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Freight</label>
              <input
                type="number"
                name="charges.freight"
                value={formData.charges.freight}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Handling</label>
              <input
                type="number"
                name="charges.handling"
                value={formData.charges.handling}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Customs</label>
              <input
                type="number"
                name="charges.customs"
                value={formData.charges.customs}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Insurance</label>
              <input
                type="number"
                name="charges.insurance"
                value={formData.charges.insurance}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Storage</label>
              <input
                type="number"
                name="charges.storage"
                value={formData.charges.storage}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Other</label>
              <input
                type="number"
                name="charges.other"
                value={formData.charges.other}
                onChange={onChange}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-lg font-semibold">
              Total Amount: ${Number(formData.totalAmount).toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={onChange}
            className="w-full px-3 py-2 border rounded-lg"
            rows="3"
          />
        </div>
        
        <div className="mt-6 flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            {id ? 'Update Cargo' : 'Create Cargo'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/cargo')}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CargoForm;