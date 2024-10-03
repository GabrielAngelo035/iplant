import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'tailwindcss/tailwind.css';
import { FaEdit, FaTrash, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import backgroundImage from "../../assets/Fundo.jpg";

const CrudAulaPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { softwareId } = useParams();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const [aulaList, setAulaList] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (isSearching) {
      searchAulas(currentPage);
    } else {
      fetchAulaPage(currentPage);
    }
  }, [currentPage, isSearching]);

  const fetchAulaPage = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/aulas/paginas?softwareId=${softwareId}&page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const aulaData = response.data.content.map(aula => ({
        id: aula.id,
        nome: aula.nome,
        conteudo: aula.conteudo,
      }));
      setAulaList(aulaData);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching aula page:', error);
    }
  };

  const searchAulas = async (page) => {
    try {
      const response = await axios.get(`http://localhost:8080/aulas/search?softwareId=${softwareId}&nome=${searchTerm}&page=${page}&size=5`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const aulaData = response.data.content.map(aula => ({
        id: aula.id,
        nome: aula.nome,
        conteudo: aula.conteudo,
      }));
      setAulaList(aulaData);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error searching aulas:', error);
    }
  };

  const addAula = async () => {
    try {
      await axios.post('http://localhost:8080/aulas', { nome: name, conteudo: content, software: { id: softwareId } }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchAulaPage(currentPage);
      setName('');
      setContent('');
    } catch (error) {
      console.error('Error adding aula:', error);
    }
  };

  const updateAula = async (id) => {
    try {
      await axios.put(`http://localhost:8080/aulas/${id}`, { nome: name, conteudo: content, software: { id: softwareId } }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchAulaPage(currentPage);
      setName('');
      setContent('');
      setEditingId(null);
    } catch (error) {
      console.error('Error updating aula:', error);
    }
  };

  const deleteAula = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/aulas/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchAulaPage(currentPage);
    } catch (error) {
      console.error('Error deleting aula:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateAula(editingId);
    } else {
      addAula();
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setCurrentPage(0); 
    searchAulas(0); 
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setIsSearching(false);
    fetchAulaPage(0);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="card w-11/12 max-w-4xl bg-white shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-gray-800">Aulas CRUD</h2>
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
                placeholder="Nome da aula"
                className="input input-bordered"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Conteúdo</span>
              </label>
              <input
                type="text"
                placeholder="Conteúdo da aula"
                className="input input-bordered"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary">{editingId ? 'Atualizar' : 'Adicionar'}</button>
            </div>
          </form>
          <ul className="mt-6">
            {aulaList.map((aula) => (
              <li key={aula.id} className="card shadow-md mb-4 p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="flex-grow mb-2 md:mb-0">
                  <p className="font-bold text-gray-800">{aula.nome}</p>
                  <p className="text-gray-600">{aula.conteudo}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setName(aula.nome);
                      setContent(aula.conteudo);
                      setEditingId(aula.id);
                    }}
                    className="btn btn-info"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => deleteAula(aula.id)}
                    className="btn btn-error"
                  >
                    <FaTrash />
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

export default CrudAulaPage;
