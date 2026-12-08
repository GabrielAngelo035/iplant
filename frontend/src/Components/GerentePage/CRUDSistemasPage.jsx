import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'tailwindcss/tailwind.css';
import { FaEdit, FaTrash, FaArrowRight, FaArrowLeft, FaBook } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import backgroundImage from "../../assets/Fundo.jpg";
import Sidebar from './Sidebar';  // Import the Sidebar component

const CrudPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSoftwareClick = () => {
    navigate('/crudsistemas');
  };

  const handleClienteClick = () => {
    navigate('/cliente');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const [softwareList, setSoftwareList] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('id');

  useEffect(() => {
    if (isSearching) {
      searchSoftware(currentPage);
    } else {
      fetchSoftwarePage(currentPage);
    }
  }, [currentPage, isSearching]);

  const fetchSoftwarePage = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/software/finduser/${userId}/paged?page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSoftwareList(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching software page:', error);
    }
  };

  const searchSoftware = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/software/finduser/${userId}/search?name=${searchTerm}&page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSoftwareList(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error searching software:', error);
    }
  };

  const addSoftware = async () => {
    try {
      const response = await axios.post('http://localhost:8080/software', { name, description, user: { id: userId } }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchSoftwarePage(currentPage);
      setName('');
      setDescription('');
    } catch (error) {
      console.error('Error adding software:', error);
    }
  };

  const updateSoftware = async (id) => {
    try {
      const response = await axios.put(`http://localhost:8080/software/${id}`, { name, description, user: { id: userId } }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchSoftwarePage(currentPage);
      setName('');
      setDescription('');
      setEditingId(null);
    } catch (error) {
      console.error('Error updating software:', error);
    }
  };

  const deleteSoftware = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/software/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchSoftwarePage(currentPage);
    } catch (error) {
      console.error('Error deleting software:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateSoftware(editingId);
    } else {
      addSoftware();
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setCurrentPage(0); 
    searchSoftware(0); 
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setIsSearching(false);
    fetchSoftwarePage(0);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleAulaClick = (softwareId) => {
    navigate(`/crudaulapage/${softwareId}`);
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="card w-11/12 max-w-4xl bg-white shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-gray-800">Software CRUD</h2>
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
          <form onSubmit={handleSubmit}>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Nome</span>
              </label>
              <input
                type="text"
                placeholder="Nome do software"
                className="input input-bordered"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Descrição</span>
              </label>
              <input
                type="text"
                placeholder="Descrição do software"
                className="input input-bordered"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary">{editingId ? 'Atualizar' : 'Adicionar'}</button>
            </div>
          </form>
          <ul className="mt-6">
            {softwareList.map((software) => (
              <li key={software.id} className="card shadow-md mb-4 p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="flex-grow mb-2 md:mb-0">
                  <p className="font-bold text-gray-800">{software.name}</p>
                  <p className="text-gray-600">{software.description}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setName(software.name);
                      setDescription(software.description);
                      setEditingId(software.id);
                    }}
                    className="btn btn-info"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => deleteSoftware(software.id)}
                    className="btn btn-error"
                  >
                    <FaTrash />
                  </button>
                  <button
                    onClick={() => handleAulaClick(software.id)}
                    className="btn btn-success"
                  >
                    <FaBook />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-between mt-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0}
              className="btn"
            >
              Anterior
            </button>
            <span>{currentPage + 1} / {totalPages}</span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
              className="btn"
            >
              Próximo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrudPage;
