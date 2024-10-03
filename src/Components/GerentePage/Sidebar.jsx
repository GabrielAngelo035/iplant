// Sidebar.js
import React from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();

  const handleCadastrarCliente = () => {
    navigate('/registerpage')
  };
  const handleSoftwareClick = () => {
    navigate('/crudsistemas');
  };

  const handleClientesClick = () => {
    navigate('/clientepage');
  };

  const handleAplicarAula = () => {
    navigate('/aulatocliente');
  };
  const handleAnexarComprovante = () => {
    navigate('/comprovanteclient');
  };
  const handleAgendaPage = () => {
    navigate('/agenda');
  };
  const handleAgendaPageSee = () => {
    navigate('/agendasee');
  };

  const handleLogin = () => {
    navigate('/');
  };

  return (
    <div className="relative">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out bg-gray-800 w-64 z-50`}>
        <div className="flex items-center justify-between p-4 bg-gray-900 text-white">
          <span className="text-xl font-bold">Menu</span>
          <button onClick={toggleSidebar} className="focus:outline-none text-white">
            ✕
          </button>
        </div>
        <div className="p-4">
          <button onClick={handleSoftwareClick} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded">
            Softwares e Aulas
          </button>
          <button onClick={handleClientesClick} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Clientes
          </button>
          <button onClick={handleAplicarAula} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Aplicar Aula
          </button>
          <button onClick={handleCadastrarCliente} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Cadastrar Cliente
          </button>
          <button onClick={handleAnexarComprovante} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Anexar Comprovante
          </button>
          <button onClick={handleAgendaPage} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Agendar Aula
          </button>
          <button onClick={handleAgendaPageSee} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Ver Aulas Agendadas
          </button>
          <button onClick={handleLogin} className="block w-full text-left py-2 px-4 text-white hover:bg-gray-700 rounded mt-2">
            Sair
          </button>
        </div>
      </div>

      {/* Arrow to toggle sidebar */}
      <div className="fixed inset-y-0 left-0 flex items-center z-50">
        <button onClick={toggleSidebar} className="p-2 bg-blue-500 text-white rounded-r focus:outline-none">
          {isOpen ? <FaArrowLeft size={20} /> : <FaArrowRight size={20} />}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
