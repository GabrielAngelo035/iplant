import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';
import backgroundImage from "../../assets/Fundo.jpg"; // Importe a imagem de fundo
import Sidebar from './Sidebar'; // Importe o componente Sidebar

const VisualizarAulas = () => {
    const [aulas, setAulas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Estado para controlar a sidebar

    const token = localStorage.getItem('token');
    const idimplantador = localStorage.getItem('id');

    useEffect(() => {
        if (startDate && endDate) {
            fetchAulas(currentPage);
        }
    }, [currentPage, startDate, endDate]);

    const fetchAulas = async (page) => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get('http://localhost:8080/agendas/search', {
                params: {
                    startDate: `${startDate}T00:00:00`,
                    endDate: `${endDate}T23:59:59`,
                    idimplantador,
                    page,
                    size: 10
                },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setAulas(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            console.error('Erro ao buscar aulas:', err);
            setError('Erro ao carregar aulas. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        if (startDate && endDate) {
            fetchAulas(0); 
        } else {
            alert("Selecione uma data inicial e final.");
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm("Tem certeza que deseja excluir este agendamento?");
        if (!confirmed) return;

        try {
            await axios.delete(`http://localhost:8080/agendas/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            fetchAulas(currentPage);
        } catch (err) {
            console.error('Erro ao excluir agendamento:', err);
            alert('Erro ao excluir o agendamento. Tente novamente.');
        }
    };

    const toggleFeito = async (id, currentStatus, clienteId, aulaId) => {
        try {
            if (!currentStatus) {
                await axios.post(
                    `http://localhost:8080/clienteaulacomprovante/${clienteId}/aulas/${aulaId}`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
            } else {
                await axios.delete(
                    `http://localhost:8080/clienteaulacomprovante/deleteassossiation/${clienteId}/aulas/${aulaId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
            }
    
            await axios.patch(
                `http://localhost:8080/agendas/${id}/feito`,
                { feito: !currentStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
    
            setAulas(aulas.map(aula => (aula.id === id ? { ...aula, feito: !currentStatus } : aula)));
        } catch (err) {
            console.error('Erro ao atualizar status de aula ou fazer a associação:', err);
            alert('Erro ao atualizar o status ou a associação. Tente novamente.');
        }
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="min-h-screen bg-white flex justify-center items-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
            <div className="container mx-auto p-4">
                <h1 className="text-2xl font-bold mb-4">Aulas Marcadas</h1>

                <form onSubmit={handleFilterSubmit} className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-gray-700">Data Inicial:</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="border rounded w-full p-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700">Data Final:</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="border rounded w-full p-2"
                            required
                        />
                    </div>
                    <div className="flex items-end">
                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                        >
                            Filtrar Aulas
                        </button>
                    </div>
                </form>

                {loading && <p>Carregando...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && aulas.length === 0 && !error && <p>Nenhuma aula encontrada.</p>}

                {!loading && aulas.length > 0 && (
                    <table className="table-auto w-full border bg-white shadow-md rounded">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border px-4 py-2">Data</th>
                                <th className="border px-4 py-2">Horário</th>
                                <th className="border px-4 py-2">Cliente</th>
                                <th className="border px-4 py-2">Software</th>
                                <th className="border px-4 py-2">Aula</th>
                                <th className="border px-4 py-2">Observação</th>
                                <th className="border px-4 py-2">Status</th>
                                <th className="border px-4 py-2">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {aulas.map((aula) => (
                                <tr key={aula.id} className="hover:bg-gray-100">
                                    <td className="border px-4 py-2">{new Date(aula.dataAula).toLocaleDateString()}</td>
                                    <td className="border px-4 py-2">{new Date(aula.dataAula).toLocaleTimeString()}</td>
                                    <td className="border px-4 py-2">{aula.cliente?.name || 'N/A'}</td>
                                    <td className="border px-4 py-2">{aula.aula?.software?.name || 'N/A'}</td>
                                    <td className="border px-4 py-2">{aula.aula?.nome || 'N/A'}</td>
                                    <td className="border px-4 py-2">{aula.observacao || 'Sem Observação'}</td>
                                    <td className="border px-4 py-2">
                                        <button onClick={() => toggleFeito(aula.id, aula.feito, aula.cliente.id, aula.aula.id)}>
                                            {aula.feito ? <FaCheck style={{ color: 'green' }} /> : <FaTimes style={{ color: 'red' }} />}
                                        </button>
                                    </td>
                                    <td className="border px-4 py-2">
                                        <button
                                            onClick={() => handleDelete(aula.id)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                <div className="flex justify-between mt-4">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 0}
                        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                        Anterior
                    </button>
                    <span>Página {currentPage + 1} de {totalPages}</span>
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage + 1 >= totalPages}
                        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                        Próximo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VisualizarAulas;
