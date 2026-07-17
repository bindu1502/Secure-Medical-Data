import { ethers } from 'ethers';
import ContractABI from '../abi/Telemedicine.json';


const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // typical local deployed address

export const getContractInstance = async () => {
    if (!window.ethereum) throw new Error("MetaMask is required");
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    
    try {
        return new ethers.Contract(CONTRACT_ADDRESS, ContractABI.abi, signer);
    } catch(e) {
        console.warn("Contract ABI not found. Please compile the Hardhat project first.");
        return null;
    }
};

export const addPatientRecord = async (ipfsHash, description) => {
    const contract = await getContractInstance();
    if(!contract) return;
    const tx = await contract.addPatientRecord(ipfsHash, description);
    await tx.wait();
    return tx.hash;
};

export const getPatientRecords = async () => {
    const contract = await getContractInstance();
    if(!contract) return [];
    const data = await contract.getPatientRecords();
    return data;
};

export const grantDoctorAccess = async (doctorAddress) => {
    const contract = await getContractInstance();
    if(!contract) return;
    const tx = await contract.grantAccess(doctorAddress);
    await tx.wait();
    return tx.hash;
};

export const getRecordsByDoctor = async (patientAddress) => {
    const contract = await getContractInstance();
    if(!contract) return [];
    try {
       const data = await contract.getRecordsByDoctor(patientAddress);
       return data;
    } catch (e) {
        console.error("Not authorized or error", e);
        return [];
    }
};
