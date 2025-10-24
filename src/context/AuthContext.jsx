import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('fastagUser');
    const storedVehicles = localStorage.getItem('fastagVehicles');
    const storedTransactions = localStorage.getItem('fastagTransactions');
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedVehicles) setVehicles(JSON.parse(storedVehicles));
    if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
  }, []);

  const login = (email, password) => {
    // Simple authentication (in real app, this would be an API call)
    const users = JSON.parse(localStorage.getItem('fastagUsers') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userWithoutPassword = { ...foundUser };
      delete userWithoutPassword.password;
      setUser(userWithoutPassword);
      localStorage.setItem('fastagUser', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (name, email, phone, password) => {
    const users = JSON.parse(localStorage.getItem('fastagUsers') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      password,
      balance: 0,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('fastagUsers', JSON.stringify(users));

    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    setUser(userWithoutPassword);
    localStorage.setItem('fastagUser', JSON.stringify(userWithoutPassword));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fastagUser');
  };

  const addVehicle = (vehicleData) => {
    const newVehicle = {
      id: Date.now().toString(),
      ...vehicleData,
      userId: user.id,
      balance: 0,
      createdAt: new Date().toISOString()
    };

    const updatedVehicles = [...vehicles, newVehicle];
    setVehicles(updatedVehicles);
    localStorage.setItem('fastagVehicles', JSON.stringify(updatedVehicles));
    return { success: true, vehicle: newVehicle };
  };

  const rechargeVehicle = (vehicleId, amount, paymentMethod) => {
    const vehicleIndex = vehicles.findIndex(v => v.id === vehicleId);
    if (vehicleIndex === -1) {
      return { success: false, message: 'Vehicle not found' };
    }

    const updatedVehicles = [...vehicles];
    updatedVehicles[vehicleIndex].balance += parseFloat(amount);
    setVehicles(updatedVehicles);
    localStorage.setItem('fastagVehicles', JSON.stringify(updatedVehicles));

    // Add transaction
    const transaction = {
      id: Date.now().toString(),
      vehicleId,
      vehicleNumber: updatedVehicles[vehicleIndex].vehicleNumber,
      amount: parseFloat(amount),
      paymentMethod,
      status: 'Success',
      date: new Date().toISOString(),
      type: 'Recharge'
    };

    const updatedTransactions = [...transactions, transaction];
    setTransactions(updatedTransactions);
    localStorage.setItem('fastagTransactions', JSON.stringify(updatedTransactions));

    return { success: true, transaction };
  };

  const getUserVehicles = () => {
    return vehicles.filter(v => v.userId === user?.id);
  };

  const getUserTransactions = () => {
    return transactions.filter(t => {
      const vehicle = vehicles.find(v => v.id === t.vehicleId);
      return vehicle?.userId === user?.id;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const value = {
    user,
    login,
    register,
    logout,
    addVehicle,
    rechargeVehicle,
    getUserVehicles,
    getUserTransactions,
    vehicles,
    transactions
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

