import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Vehicles = () => {
  const { getUserVehicles } = useAuth();
  const vehicles = getUserVehicles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Vehicles</h1>
          <p className="text-gray-600 mt-2">Manage your registered vehicles</p>
        </div>
        <Link to="/vehicles/add" className="btn-primary">
          <span className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add Vehicle</span>
          </span>
        </Link>
      </div>

      {vehicles.length === 0 ? (
        <div className="card text-center py-16">
          <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No vehicles added yet</h3>
          <p className="text-gray-600 mb-6">Add your first vehicle to start managing your FASTag</p>
          <Link to="/vehicles/add" className="btn-primary inline-block">
            Add Your First Vehicle
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="card hover:shadow-2xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-gradient-to-br from-[#6B46C1] to-[#2563EB] p-3 rounded-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                  </svg>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{vehicle.vehicleNumber}</h3>
                  <p className="text-sm text-gray-600">{vehicle.vehicleType}</p>
                </div>

                <div className="border-t pt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">FASTag ID</span>
                    <span className="text-sm font-medium text-gray-900">{vehicle.fastagId}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Issuer Bank</span>
                    <span className="text-sm font-medium text-gray-900">{vehicle.issuerBank}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Current Balance</span>
                    <span className="text-lg font-bold text-[#10B981]">₹{vehicle.balance.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <Link
                    to="/recharge"
                    state={{ selectedVehicle: vehicle }}
                    className="w-full btn-primary text-center block"
                  >
                    Recharge Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Vehicles;

