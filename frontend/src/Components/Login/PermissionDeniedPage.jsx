import React from 'react';
import { useNavigate } from 'react-router-dom';

const PermissionDeniedPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1); // Volta para a página anterior no histórico
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Acesso Negado</h1>
      <p className="text-lg text-gray-800 mb-4">
        Você não tem permissão para acessar esta página.
      </p>
      <button
        onClick={handleGoBack}
        className="px-4 py-2 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 focus:outline-none"
      >
        Voltar
      </button>
    </div>
  );
};

export default PermissionDeniedPage;
