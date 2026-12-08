import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'tailwindcss/tailwind.css';
import Sidebar from './Sidebar';  // Import the Sidebar component
import cliente from "../../assets/clientesCadastro.png";
import aula from "../../assets/aula.png";
import backgroundImage from "../../assets/Fundo.jpg"; // Import your background image

const GerentePage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleGerenteClick = () => {
    navigate('/gerente');
  };

  const handleSoftwareClick = () => {
    navigate('/crudsistemas');
  };

  const handleRegisterClick = () => {
    navigate('/registerpage');
  };

  const handleClientesClick = () => {
    navigate('/clientepage');
  };

  const handleAplicarAula = () => {
    navigate('/aulatocliente');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
     <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="flex flex-col md:flex-row md:space-x-10 space-y-4 md:space-y-0">
          <div 
            className="w-full md:w-64 h-64 bg-gray-200 flex items-center justify-center cursor-pointer rounded-lg shadow-lg relative overflow-hidden"
            onClick={handleRegisterClick}
          >
            <img src={cliente} alt="Cadastrar Cliente" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 text-white text-xl font-bold">
              Cadastrar Usuários
            </div>
          </div>
          <div 
            className="w-full md:w-64 h-64 bg-gray-200 flex items-center justify-center cursor-pointer rounded-lg shadow-lg relative overflow-hidden"
            onClick={handleGerenteClick}
          >
            <img src={aula} alt="Cliente" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 text-white text-xl font-bold">
              Aplicar aula
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GerentePage;
