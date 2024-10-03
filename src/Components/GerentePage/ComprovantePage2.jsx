import React, { useState, useEffect } from 'react';
import CanvasDraw from 'react-canvas-draw';
import axios from 'axios';
import LZString from 'lz-string';
import { useParams, useNavigate } from 'react-router-dom';

const ViewComprovantePage = () => {
  const { comprovanteId } = useParams(); // Obtém o comprovanteId da URL
  const [canvasData, setCanvasData] = useState(null);
  const navigate = useNavigate(); // Hook para navegação

  useEffect(() => {
    if (comprovanteId) {
      handleFetch(comprovanteId);
    }
  }, [comprovanteId]);

  const handleFetch = async (id) => {
    try {
      const response = await axios.get(`http://localhost:8080/comprovantes/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const { comprovante } = response.data;
      const decompressedData = LZString.decompressFromBase64(comprovante);
      setCanvasData(decompressedData);
    } catch (error) {
      console.error('Erro ao buscar o comprovante:', error);
      alert('Erro ao buscar o comprovante.');
    }
  };

  const handleBack = () => {
    navigate('/comprovanteclient'); // Redireciona para /comprovanteclient
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Visualizar Comprovante</h1>
      {canvasData ? (
        <CanvasDraw
          disabled
          saveData={canvasData}
          canvasWidth={800}
          canvasHeight={400}
          hideGrid
        />
      ) : (
        <p>Carregando comprovante...</p>
      )}
      <button
        onClick={handleBack}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Voltar
      </button>
    </div>
  );
};

export default ViewComprovantePage;
