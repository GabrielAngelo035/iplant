import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'tailwindcss/tailwind.css';
import Sidebar from './Sidebar';  // Importa o componente Sidebar
import backgroundImage from "../../assets/Fundo.jpg";

const AulatoClientePage = () => {
  const [dadosClientes, setDadosClientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [softwareList, setSoftwareList] = useState([]);
  const [selectedSoftware, setSelectedSoftware] = useState({});  // Mudança: Objeto para armazenar seleção de software por cliente
  const [aulaList, setAulaList] = useState({});
  const [selectedAula, setSelectedAula] = useState({});  // Mudança: Objeto para armazenar seleção de aula por cliente
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('id');

  useEffect(() => {
    fetchSoftwareList();
    if (isSearching) {
      searchDadosClientes(currentPage);
    } else {
      fetchDadosClientesPage(currentPage);
    }
  }, [currentPage, isSearching]);

  useEffect(() => {
    const clientIds = Object.keys(selectedSoftware);
    clientIds.forEach(clientId => {
      const softwareId = selectedSoftware[clientId];
      if (softwareId) {
        fetchAulasForSoftware(clientId, softwareId);
      }
    });
  }, [selectedSoftware]);

  const fetchSoftwareList = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/software/finduser/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSoftwareList(response.data);
    } catch (error) {
      console.error('Error fetching software list:', error);
    }
  };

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
      console.error('Error fetching dadosClientes page:', error);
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
      console.error('Error searching dadosClientes:', error);
    }
  };

  const fetchAulasForSoftware = async (clientId, softwareId) => {
    try {
      const response = await axios.get(`http://localhost:8080/aulas/paginas?softwareId=${softwareId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAulaList(prevState => ({
        ...prevState,
        [clientId]: response.data.content || []
      }));
    } catch (error) {
      console.error('Error fetching aulas for software:', error);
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

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleAddAulaToCliente = async (dadosClienteId, aulaId) => {
    try {
      const response = await axios.post(`http://localhost:8080/clienteaulacomprovante/${dadosClienteId}/aulas/${aulaId}`, null, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 200) {
        alert('Aula adicionada ao cliente com sucesso!');
      } else {
        console.error('Unexpected response status:', response.status);
        alert('Erro ao adicionar aula ao cliente.');
      }
    } catch (error) {
      console.error('Error adding aula to client:', error.response ? error.response.data : error.message);
      alert('Erro ao adicionar aula ao cliente.');
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSoftwareChange = (clientId, softwareId) => {
    setSelectedSoftware(prevState => ({
      ...prevState,
      [clientId]: softwareId
    }));
    setSelectedAula(prevState => ({
      ...prevState,
      [clientId]: ''
    }));
  };

  const handleAulaChange = (clientId, aulaId) => {
    setSelectedAula(prevState => ({
      ...prevState,
      [clientId]: aulaId
    }));
  };

  return (
    <div className="flex min-h-screen bg-no-repeat bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})`, backgroundAttachment: 'fixed' }}>

      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex-1 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <div className="flex justify-center items-center min-h-screen">
          <div className="card w-11/12 max-w-4xl bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-gray-900">Aplicar Aulas</h2>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row mb-4">
                <input
                  type="text"
                  placeholder="Pesquisar por nome"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input input-bordered flex-grow mb-2 sm:mb-0 sm:mr-2 p-2 border border-gray-400 text-gray-900 placeholder-gray-500"
                />
                <button className="btn btn-primary mb-2 sm:mb-0 sm:mr-2" type="submit">Pesquisar</button>
                <button className="btn btn-secondary" type="button" onClick={handleClearSearch}>Limpar Pesquisa</button>
              </form>
              <ul className="mt-6">
                {dadosClientes.map((cliente) => (
                  <li key={cliente.id} className="card shadow-md mb-4 p-4 bg-gray-50">
                    <p className="font-bold text-gray-900">ID: {cliente.id}</p>
                    <p className="font-bold text-gray-900">Nome: {cliente.name || 'N/A'}</p>
                    <p className="text-gray-700">Cidade: {cliente.cidade}</p>
                    <p className="text-gray-700">CPF/CNPJ: {cliente.cpfOrCnpj}</p>
                    <p className="text-gray-700">Rua: {cliente.rua}</p>
                    <p className="text-gray-700">Telefone: {cliente.telefone}</p>
                    <div className="flex flex-col mt-4">
                      <label htmlFor={`software-select-${cliente.id}`} className="font-bold text-gray-900">Selecione um software:</label>
                      <select
                        id={`software-select-${cliente.id}`}
                        value={selectedSoftware[cliente.id] || ''}
                        onChange={(e) => handleSoftwareChange(cliente.id, e.target.value)}
                        className="mb-4 p-2 border border-gray-400 rounded text-white-800"
                      >
                        <option value="">Selecione um software</option>
                        {softwareList.map((software) => (
                          <option key={software.id} value={software.id}>{software.name}</option>
                        ))}
                      </select>
                      {selectedSoftware[cliente.id] && (
                        <>
                          <label htmlFor={`aula-select-${cliente.id}`} className="font-bold text-gray-900">Selecione uma aula:</label>
                          <select
                            id={`aula-select-${cliente.id}`}
                            value={selectedAula[cliente.id] || ''}
                            onChange={(e) => handleAulaChange(cliente.id, e.target.value)}
                            className="mb-4 p-2 border border-gray-400 rounded text-white-800"
                          >
                            <option value="">Selecione uma aula</option>
                            {(aulaList[cliente.id] || []).map((aula) => (
                              <option key={aula.id} value={aula.id}>{aula.nome}</option>
                            ))}
                          </select>
                        </>
                      )}
                      <button
                        className="btn btn-primary"
                        onClick={() => handleAddAulaToCliente(cliente.id, selectedAula[cliente.id])}
                        disabled={!selectedAula[cliente.id]}
                      >
                        Adicionar Aula ao Cliente
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between mt-6">
                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 0}
                >
                  Página Anterior
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages - 1}
                >
                  Próxima Página
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AulatoClientePage;
