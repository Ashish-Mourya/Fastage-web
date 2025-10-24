import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AddVehicle = () => {
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    vehicleType: '',
    fastagId: '',
    issuerBank: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { addVehicle } = useAuth();
  const navigate = useNavigate();

  const vehicleTypes = [
    'Car',
    'SUV',
    'Motorcycle',
    'Bus',
    'Truck',
    'Van',
    'Auto Rickshaw'
  ];

  const banks = [
    'ICICI Bank',
    'HDFC Bank',
    'Axis Bank',
    'SBI',
    'Paytm Payments Bank',
    'Kotak Mahindra Bank',
    'IDFC First Bank',
    'Equitas Small Finance Bank'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.vehicleNumber || !formData.vehicleType || !formData.fastagId || !formData.issuerBank) {
      setError('Please fill in all fields');
      return;
    }

    // Validate vehicle number format (basic validation)
    const vehicleNumberRegex = /^[A-Z]{2}[0-9]{1,2}[A-Z]{1,2}[0-9]{4}$/;
    if (!vehicleNumberRegex.test(formData.vehicleNumber.toUpperCase())) {
      setError('Invalid vehicle number format. Example: MH12AB1234');
      return;
    }

    const result = addVehicle({
      ...formData,
      vehicleNumber: formData.vehicleNumber.toUpperCase()
    });

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/vehicles');
      }, 2000);
    } else {
      setError('Failed to add vehicle. Please try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add New Vehicle</h1>
        <p className="text-gray-600 mt-2">Register a new vehicle for FASTag services</p>
      </div>

      <div className="card">
        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <div className="flex items-center">
              <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-green-700 font-medium">Vehicle added successfully! Redirecting...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="vehicleNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="vehicleNumber"
              name="vehicleNumber"
              required
              className="input-field uppercase"
              placeholder="e.g., MH12AB1234"
              value={formData.vehicleNumber}
              onChange={handleChange}
            />
            <p className="mt-1 text-sm text-gray-500">Enter vehicle registration number without spaces</p>
          </div>

          <div>
            <label htmlFor="vehicleType" className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Type <span className="text-red-500">*</span>
            </label>
            <select
              id="vehicleType"
              name="vehicleType"
              required
              className="input-field"
              value={formData.vehicleType}
              onChange={handleChange}
            >
              <option value="">Select vehicle type</option>
              {vehicleTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fastagId" className="block text-sm font-medium text-gray-700 mb-2">
              FASTag ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="fastagId"
              name="fastagId"
              required
              className="input-field"
              placeholder="Enter FASTag ID"
              value={formData.fastagId}
              onChange={handleChange}
            />
            <p className="mt-1 text-sm text-gray-500">16-digit FASTag number on your tag</p>
          </div>

          <div>
            <label htmlFor="issuerBank" className="block text-sm font-medium text-gray-700 mb-2">
              Issuer Bank <span className="text-red-500">*</span>
            </label>
            <select
              id="issuerBank"
              name="issuerBank"
              required
              className="input-field"
              value={formData.issuerBank}
              onChange={handleChange}
            >
              <option value="">Select issuer bank</option>
              {banks.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <div className="flex">
              <svg className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-blue-700">
                <p className="font-medium mb-1">Important Information:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ensure your FASTag is active and linked to your vehicle</li>
                  <li>Keep your vehicle documents handy for verification</li>
                  <li>Initial balance will be ₹0. You can recharge after adding the vehicle</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 btn-primary"
              disabled={success}
            >
              Add Vehicle
            </button>
            <button
              type="button"
              onClick={() => navigate('/vehicles')}
              className="flex-1 btn-secondary"
              disabled={success}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVehicle;

