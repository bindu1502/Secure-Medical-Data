import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, Activity, Phone } from 'lucide-react';
import { ethers } from 'ethers';
import api from '../services/api';

export default function Register({ address, setProfile, role }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    bloodGroup: '',
    phone: '',
    role: role || 'patient'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName) return alert("Please enter your name to continue");
    
    setLoading(true);
    try {
      if (!window.ethereum) throw new Error("MetaMask not found");
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      const msg = `Welcome to MedChain!\n\nClick "Sign" to securely authenticate.\n\nAddress: ${address}`;
      const signature = await signer.signMessage(msg);

      const resp = await api.post('/register', {
        publicAddress: address,
        signature,
        role: formData.role,
        fullName: formData.fullName,
        email: formData.email || ""
      });

      if (resp.data.success) {
        localStorage.setItem('token', resp.data.token);
        setProfile(resp.data.user);
        navigate(`/${formData.role}`);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 p-8 text-center text-gray-900">
        <h2 className="text-2xl font-bold mb-2">Complete Profile Registration</h2>
        <p className="text-gray-500 text-sm">Please provide baseline demographic data to anchor your blockchain identity.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Legal Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g., Jane Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
           <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="date" 
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={formData.dob}
                onChange={(e) => setFormData({...formData, dob: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
            <div className="relative">
              <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                value={formData.bloodGroup}
                onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
              >
                <option value="">Select Blood Type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Cellular Phone</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="tel" 
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-gray-200">
           <button 
             type="submit" 
             disabled={loading}
             className="w-full py-4 bg-gray-900 hover:bg-black text-white font-bold rounded-lg shadow-sm transition-colors text-lg disabled:opacity-50"
           >
             {loading ? "Authenticating & Registering..." : "Activate Dashboard Identity"}
           </button>
           <p className="text-center text-xs text-gray-500 mt-4 rounded-md bg-gray-50 p-2 border border-gray-200">
             Cryptographic Node: <span className="font-mono ml-1">{address}</span>
           </p>
        </div>
      </form>
    </div>
  );
}

