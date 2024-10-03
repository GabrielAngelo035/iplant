import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'tailwindcss/tailwind.css';
import Sidebar from './Sidebar';  // Import the Sidebar component
import backgroundImage from "../../assets/Fundo.jpg";

const Clientepage = () => {
  const [dadosClientes, setDadosClientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);  // State for sidebar

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('id');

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
              <h2 className="card-title text-gray-800">Clientes CRUD</h2>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row mb-4">
                <input
                  type="text"
                  placeholder="Pesquisar por nome"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input input-bordered flex-grow mb-2 sm:mb-0 sm:mr-2"
                />
                <button className="btn btn-primary mb-2 sm:mb-0 sm:mr-2" type="submit">Pesquisar</button>
                <button className="btn btn-secondary" type="button" onClick={handleClearSearch}>Limpar Pesquisa</button>
              </form>
              <ul className="mt-6">
                {dadosClientes.map((cliente) => (
                  <li key={cliente.id} className="card shadow-md mb-4 p-4">
                    <p className="font-bold text-gray-800">ID: {cliente.id}</p>
                    <p className="font-bold text-gray-800">Nome: {cliente.name || 'N/A'}</p>
                    <p className="text-gray-600">Cidade: {cliente.cidade}</p>
                    <p className="text-gray-600">CPF/CNPJ: {cliente.cpfOrCnpj}</p>
                    <p className="text-gray-600">Rua: {cliente.rua}</p>
                    <p className="text-gray-600">Telefone: {cliente.telefone}</p>
                  </li>
                ))}
              </ul>
              <div className="flex justify-center mt-4">
                <button
                  className={`btn ${currentPage === 0 ? 'btn-disabled' : 'btn-primary'}`}
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 0}
                >
                  Anterior
                </button>
                <span className="px-4">{currentPage + 1} de {totalPages}</span>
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

export default Clientepage;
