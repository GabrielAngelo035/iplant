import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'tailwindcss/tailwind.css';
import Sidebar from './Sidebar';  // Import the Sidebar component
import backgroundImage from "../../assets/Fundo.jpg";
import { useNavigate } from 'react-router-dom';

const ComprovanteToCLientePage = () => {
  const [dadosClientes, setDadosClientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [aulasAplicadas, setAulasAplicadas] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false); // Estado para controlar se está pesquisando

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('id');
  const navigate = useNavigate();
  
  useEffect(() => {
    if (isSearching) {
      searchDadosClientes(currentPage);
    } else {
      fetchDadosClientesPage(currentPage);
    }
  }, [currentPage, isSearching]);

  const fetchDadosClientesPage = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/dadosclientes/paginas/${userId}?page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDadosClientes(response.data.content || []);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Erro ao buscar os clientes:', error);
    }
  };

  const searchDadosClientes = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/dadosclientes/search/${userId}?name=${searchTerm}&page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDadosClientes(response.data.content || []);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Erro ao buscar os clientes:', error);
    }
  };

  const fetchAulasAplicadas = async (clienteId) => {
    try {
      const response = await axios.get(`http://localhost:8080/clienteaulacomprovante/cliente/${clienteId}/aulas-comprovantes`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const aulasComDetalhes = await Promise.all(
        response.data.map(async (aula) => {
          const aulaResponse = await axios.get(`http://localhost:8080/aulas/${aula.aulaId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          return {
            ...aula,
            nome: aulaResponse.data.nome,
            conteudo: aulaResponse.data.conteudo,
          };
        })
      );

      setAulasAplicadas(aulasComDetalhes);
    } catch (error) {
      console.error('Erro ao buscar as aulas aplicadas:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setCurrentPage(0);
    searchDadosClientes(0);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setIsSearching(false);
    fetchDadosClientesPage(0);
  };

  const handleSelectCliente = (cliente) => {
    setSelectedCliente(cliente);
    fetchAulasAplicadas(cliente.id);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen bg-no-repeat bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})`, backgroundAttachment: 'fixed' }}>
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex-1 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <div className="flex justify-center items-center min-h-screen">
          <div className="card w-11/12 max-w-4xl bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-gray-900">Aulas Aplicadas a Clientes</h2>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row mb-4">
                <input
                  type="text"
                  placeholder="Pesquisar por nome"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input input-bordered flex-grow mb-2 sm:mb-0 sm:mr-2 p-2 border border-gray-400 text-white placeholder-gray-500"
                />
                <button className="btn btn-primary mb-2 sm:mb-0 sm:mr-2" type="submit">Pesquisar</button>
                <button className="btn btn-secondary" type="button" onClick={handleClearSearch}>Limpar Pesquisa</button>
              </form>
              <ul className="mt-6">
                {dadosClientes.map((cliente) => (
                  <li
                    key={cliente.id}
                    className="card shadow-md mb-4 p-4 bg-gray-50 cursor-pointer"
                    onClick={() => handleSelectCliente(cliente)}
                  >
                    <p className="font-bold text-gray-900">ID: {cliente.id}</p>
                    <p className="font-bold text-gray-900">Nome: {cliente.name || 'N/A'}</p>
                    <p className="text-gray-700">Cidade: {cliente.cidade}</p>
                  </li>
                ))}
              </ul>
              {selectedCliente && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    Aulas aplicadas ao cliente {selectedCliente.name} (ID: {selectedCliente.id}):
                  </h3>
                  <ul>
                    {aulasAplicadas.map((aula) => (
                      <li key={aula.aulaId} className="p-2 border-b border-gray-300">
                        <p className="text-gray-900">Aula: {aula.nome}</p>
                        <p className="text-gray-900">Descrição: {aula.conteudo}</p>
                        <p className="text-gray-900">Comprovante ID: {aula.comprovanteId ?? 'Nenhum'}</p>
                        <div className="flex space-x-4 mt-2">
                          <button
                            className="btn btn-primary"
                            onClick={() => navigate(`/comprovantepage/${selectedCliente.id}/${aula.aulaId}`)}
                          >
                            Criar Comprovante
                          </button>
                          {aula.comprovanteId && (
                            <button
                              className="btn btn-secondary"
                              onClick={() => navigate(`/comprovantepage2/${aula.comprovanteId}`)}
                            >
                              Ver Comprovante
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex justify-center mt-4">
                <button
                  className={`btn ${currentPage === 0 ? 'btn-disabled' : 'btn-primary'}`}
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 0}
                >
                  Anterior
                </button>
                <span className="px-4 text-gray-900">{currentPage + 1} de {totalPages}</span>
                <button
                  className={`btn ${currentPage === totalPages - 1 ? 'btn-disabled' : 'btn-primary'}`}
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages - 1}
                >
                  Próxima
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComprovanteToCLientePage;
