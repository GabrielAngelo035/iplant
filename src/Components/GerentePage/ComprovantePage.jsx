import React, { useRef } from 'react';
import CanvasDraw from 'react-canvas-draw';
import axios from 'axios';
import LZString from 'lz-string';
import { useParams, useNavigate } from 'react-router-dom';

const ComprovantePage = () => {
  const canvasRef = useRef(null);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const { clienteId, aulaId } = useParams(); // Obtendo os IDs do cliente e da aula

  const handleSave = async () => {
    const canvasData = canvasRef.current.getSaveData();
    const compressedCanvasData = LZString.compressToBase64(canvasData);
    const comprovanteData = new Date().toISOString();

    /* // Exibir JSON comprimido no console antes de enviar
     console.log({
       comprovante: compressedCanvasData,
       comprovanteData,
     });*/

    try {
      const response = await axios.post('http://localhost:8080/comprovantes', {
        comprovante: compressedCanvasData,
        comprovanteData,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const comprovanteId = response.data.id; // ID do comprovante criado

      // Associar o comprovante ao cliente e à aula
      await axios.post(`http://localhost:8080/clienteaulacomprovante/${clienteId}/aulas/${aulaId}/comprovantes/${comprovanteId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Comprovante criado e associado com sucesso!');
      navigate('/comprovanteclient'); // Redireciona para onde você quiser após o sucesso
    } catch (error) {
      console.error('Erro ao salvar o desenho:', error);
      alert('Erro ao salvar o desenho.');
    }
  };

  const handleClear = () => {
    canvasRef.current.clear();
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Desenhe aqui!</h1>
      <CanvasDraw
        ref={canvasRef}
        canvasWidth={800}
        canvasHeight={400}
        brushRadius={2}
        lazyRadius={0}
        brushColor="#000"
        hideGrid
      />
      <div className="mt-4">
        <button onClick={handleSave} className="mr-4 px-4 py-2 bg-blue-500 text-white rounded">
          Salvar
        </button>
        <button onClick={handleClear} className="px-4 py-2 bg-gray-500 text-white rounded">
          Limpar
        </button>
      </div>
    </div>
  );
};

export default ComprovantePage;