import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Recharge = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { getUserVehicles, rechargeVehicle } = useAuth();
  const vehicles = getUserVehicles();

  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [error, setError] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Pre-select vehicle if passed from navigation
  useEffect(() => {
    if (location.state?.selectedVehicle) {
      setSelectedVehicle(location.state.selectedVehicle.id);
    }
  }, [location.state]);

  const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'wallet', name: 'Wallet', icon: '👛' }
  ];

  const handleAmountClick = (value) => {
    setAmount(value.toString());
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedVehicle) {
      setError('Please select a vehicle');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (parseFloat(amount) < 100) {
      setError('Minimum recharge amount is ₹100');
      return;
    }

    if (parseFloat(amount) > 10000) {
      setError('Maximum recharge amount is ₹10,000');
      return;
    }

    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      setError('Please select a payment method');
      return;
    }

    setProcessing(true);
    setError('');

    // Simulate payment processing
    setTimeout(() => {
      const result = rechargeVehicle(selectedVehicle, amount, paymentMethods.find(p => p.id === paymentMethod).name);
      
      if (result.success) {
        setProcessing(false);
        setShowPaymentModal(false);
        // Show success and redirect
        navigate('/transactions', { 
          state: { 
            success: true, 
            message: `Successfully recharged ₹${amount}` 
          } 
        });
      } else {
        setProcessing(false);
        setError(result.message);
      }
    }, 2000);
  };

  const selectedVehicleData = vehicles.find(v => v.id === selectedVehicle);

  if (vehicles.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card text-center py-16">
          <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No vehicles found</h3>
          <p className="text-gray-600 mb-6">Please add a vehicle before recharging</p>
          <button
            onClick={() => navigate('/vehicles/add')}
            className="btn-primary"
          >
            Add Vehicle
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Recharge FASTag</h1>
        <p className="text-gray-600 mt-2">Add balance to your vehicle's FASTag account</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <form onSubmit={handleProceedToPayment} className="card">
            {error && (
              <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Vehicle <span className="text-red-500">*</span>
                </label>
                <select
                  className="input-field"
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  required
                >
                  <option value="">Choose a vehicle</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.vehicleNumber} - {vehicle.vehicleType} (Balance: ₹{vehicle.balance.toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recharge Amount <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-500 text-lg">₹</span>
                  <input
                    type="number"
                    className="input-field pl-10"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="100"
                    max="10000"
                    required
                  />
                </div>
                <p className="mt-1 text-sm text-gray-500">Minimum: ₹100 | Maximum: ₹10,000</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quick Select Amount
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {quickAmounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleAmountClick(value)}
                      className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                        amount === value.toString()
                          ? 'border-[#6B46C1] bg-[#6B46C1] text-white'
                          : 'border-gray-300 text-gray-700 hover:border-[#6B46C1]'
                      }`}
                    >
                      ₹{value}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-[#6B46C1] p-4 rounded">
                <div className="flex">
                  <svg className="w-5 h-5 text-[#6B46C1] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">Benefits of FASTag Recharge:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Instant credit to your FASTag account</li>
                      <li>No waiting at toll plazas</li>
                      <li>Cashless and contactless transactions</li>
                      <li>SMS alerts for every transaction</li>
                    </ul>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary"
              >
                Proceed to Payment
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-1">
          {selectedVehicleData && (
            <div className="card sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Details</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-[#6B46C1] to-[#2563EB] p-2 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedVehicleData.vehicleNumber}</p>
                    <p className="text-sm text-gray-600">{selectedVehicleData.vehicleType}</p>
                  </div>
                </div>
                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Current Balance</span>
                    <span className="text-sm font-semibold text-gray-900">₹{selectedVehicleData.balance.toFixed(2)}</span>
                  </div>
                  {amount && parseFloat(amount) > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Recharge Amount</span>
                        <span className="text-sm font-semibold text-[#10B981]">+₹{parseFloat(amount).toFixed(2)}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between">
                        <span className="text-sm font-semibold text-gray-900">New Balance</span>
                        <span className="text-lg font-bold text-[#6B46C1]">
                          ₹{(selectedVehicleData.balance + parseFloat(amount)).toFixed(2)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Select Payment Method</h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600"
                disabled={processing}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3 rounded">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div className="mb-6">
              <div className="bg-gradient-to-r from-[#6B46C1] to-[#2563EB] text-white p-4 rounded-lg mb-4">
                <p className="text-sm opacity-90">Amount to Pay</p>
                <p className="text-3xl font-bold">₹{amount}</p>
              </div>

              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    disabled={processing}
                    className={`w-full p-4 rounded-lg border-2 flex items-center space-x-3 transition-all ${
                      paymentMethod === method.id
                        ? 'border-[#6B46C1] bg-[#6B46C1]/5'
                        : 'border-gray-300 hover:border-[#6B46C1]'
                    } ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-medium text-gray-900">{method.name}</span>
                    {paymentMethod === method.id && (
                      <svg className="w-5 h-5 text-[#6B46C1] ml-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={!paymentMethod || processing}
              className={`w-full btn-primary ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {processing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                'Pay Now'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recharge;

