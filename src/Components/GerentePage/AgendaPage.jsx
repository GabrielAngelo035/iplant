import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import axios from 'axios';
import Sidebar from './Sidebar';
import backgroundImage from "../../assets/Fundo.jpg"; // Importe a imagem de fundo

const AgendaPage = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState('12:00');
    const [observacao, setObservacao] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [softwareList, setSoftwareList] = useState([]);
    const [selectedSoftware, setSelectedSoftware] = useState('');
    const [aulaList, setAulaList] = useState([]);
    const [selectedAula, setSelectedAula] = useState('');
    const [dadosClientes, setDadosClientes] = useState([]);
    const [selectedCliente, setSelectedCliente] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isLoadingSoftware, setIsLoadingSoftware] = useState(true);
    const [isLoadingClientes, setIsLoadingClientes] = useState(true);

    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('id');

    useEffect(() => {
        fetchSoftwareList();
        fetchDadosClientesPage(currentPage); // Fetch clients initially
    }, []);

    useEffect(() => {
        if (selectedSoftware) {
            fetchAulasForSoftware(selectedSoftware);
        } else {
            setAulaList([]);
            setSelectedAula('');
        }
    }, [selectedSoftware]);


    const fetchSoftwareList = async () => {
        setIsLoadingSoftware(true);
        try {
            const response = await axios.get(`http://localhost:8080/software/finduser/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setSoftwareList(response.data);
        } catch (error) {
            console.error('Erro ao buscar softwares:', error);
            alert('Erro ao buscar softwares.');
        } finally {
            setIsLoadingSoftware(false);
        }
    };

    const fetchDadosClientesPage = async (page) => {
        setIsLoadingClientes(true);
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
            alert('Erro ao buscar clientes.');
        } finally {
            setIsLoadingClientes(false);
        }
    };

    const fetchAulasForSoftware = async (softwareId) => {
        try {
            const response = await axios.get(`http://localhost:8080/aulas/paginas?softwareId=${softwareId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setAulaList(response.data.content || []);
        } catch (error) {
            console.error('Erro ao buscar aulas:', error);
        }
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
    
        const [hours, minutes] = selectedTime.split(':');
        let selectedDateTime = new Date(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate(),
            parseInt(hours),
            parseInt(minutes),
            0, 0
        );
    
        selectedDateTime.setHours(selectedDateTime.getHours() - 3);
    
        if (!selectedCliente) {
            alert('Por favor, selecione um cliente antes de agendar.');
            setIsSubmitting(false);
            return;
        }
    
        const idimplantador = localStorage.getItem('id');
    
        const agendaData = {
            dataAula: selectedDateTime,
            observacao,
            aula: { id: selectedAula },
            cliente: { id: selectedCliente.id },
            idimplantador: idimplantador
        };
    
        try {
            await axios.post('http://localhost:8080/agendas', agendaData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            alert('Aula agendada com sucesso!');
        } catch (error) {
            console.error('Erro ao agendar aula:', error);
            alert('Erro ao agendar aula.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex justify-center items-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
            <div className="bg-white p-8 rounded shadow-md max-w-md w-full">
                <h1 className="text-2xl font-bold mb-4">Agendar Aula</h1>

                <form onSubmit={handleSubmit}>
                    {/* Seletor de Software */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Selecione o software:</label>
                        {isLoadingSoftware ? (
                            <p>Carregando softwares...</p>
                        ) : (
                            <select
                                value={selectedSoftware}
                                onChange={(e) => setSelectedSoftware(e.target.value)}
                                className="w-full p-2 border rounded"
                            >
                                <option value="">Selecione um software</option>
                                {softwareList.map((software) => (
                                    <option key={software.id} value={software.id}>{software.name}</option>
                                ))}
                            </select>
                        )}
                    </div>

                    {/* Seletor de Cliente */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Selecione o Cliente:</label>
                        {isLoadingClientes ? (
                            <p>Carregando clientes...</p>
                        ) : (
                            <select
                                value={selectedCliente?.id || ''}
                                onChange={(e) => setSelectedCliente(dadosClientes.find(c => c.id === parseInt(e.target.value)))}
                                className="w-full p-2 border rounded"
                            >
                                <option value="">Selecione um cliente</option>
                                {dadosClientes.map((cliente) => (
                                    <option key={cliente.id} value={cliente.id}>
                                        {cliente.name}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    {/* Seletor de Aula */}
                    {selectedSoftware && (
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Selecione a aula:</label>
                            <select
                                value={selectedAula}
                                onChange={(e) => setSelectedAula(e.target.value)}
                                className="w-full p-2 border rounded"
                            >
                                <option value="">Selecione uma aula</option>
                                {aulaList.map((aula) => (
                                    <option key={aula.id} value={aula.id}>{aula.nome}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Calendário para selecionar a data */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Selecione o dia da aula:</label>
                        <Calendar
                            onChange={setSelectedDate}
                            value={selectedDate}
                            className="rounded-lg border"
                        />
                    </div>

                    {/* Campo para selecionar o horário */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Selecione o horário da aula:</label>
                        <input
                            type="time"
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    {/* Campo de observação */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Observação:</label>
                        <textarea
                            value={observacao}
                            onChange={(e) => setObservacao(e.target.value)}
                            placeholder="Adicione uma observação"
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    {/* Botão de Enviar */}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                        disabled={isSubmitting || !selectedAula || !selectedCliente}
                    >
                        {isSubmitting ? 'Salvando...' : 'Agendar Aula'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AgendaPage;
