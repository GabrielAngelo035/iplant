import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import 'tailwindcss/tailwind.css';
import backgroundImage from "../../assets/Fundo.jpg";

const EditClientePage = () => {
  const { clienteId } = useParams();
  const [cliente, setCliente] = useState({
    name: '',
    cpfOrCnpj: '',
    estado: '',
    cidade: '',
    rua: '',
    numero: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCliente();
  }, []);

  const fetchCliente = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/dadosclientes/${clienteId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCliente(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching client:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente((prevCliente) => ({
      ...prevCliente,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/dadosclientes/${clienteId}`, {
        name: cliente.name,
        cpfOrCnpj: cliente.cpfOrCnpj,
        estado: cliente.estado,
        cidade: cliente.cidade,
        rua: cliente.rua,
        numero: cliente.numero
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      setSuccessMessage('Cliente atualizado com sucesso!');
    } catch (error) {
      console.error('Error updating client:', error);
      if (error.response && error.response.status === 403) {
        alert('Você não tem permissão para atualizar este cliente.');
      } else {
        alert('Ocorreu um erro ao atualizar o cliente. Por favor, tente novamente.');
      }
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white flex justify-center items-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="card w-11/12 max-w-4xl bg-white shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-gray-800">Editar Cliente</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={cliente.name}
              onChange={handleChange}
              placeholder="Nome"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              name="cpfOrCnpj"
              value={cliente.cpfOrCnpj}
              onChange={handleChange}
              placeholder="CPF/CNPJ"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              name="estado"
              value={cliente.estado}
              onChange={handleChange}
              placeholder="Estado"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              name="cidade"
              value={cliente.cidade}
              onChange={handleChange}
              placeholder="Cidade"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              name="rua"
              value={cliente.rua}
              onChange={handleChange}
              placeholder="Rua"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              name="numero"
              value={cliente.numero}
              onChange={handleChange}
              placeholder="Número"
              className="input input-bordered w-full"
              required
            />
            <button type="submit" className="btn btn-primary w-full">Salvar</button>
          </form>
          {successMessage && (
            <div className="mt-4 text-center">
              <div className="alert alert-success">
                <span>{successMessage}</span>
              </div>
              <button
                onClick={() => navigate('/clientepage')}
                className="btn btn-secondary mt-4"
              >
                Voltar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditClientePage;
