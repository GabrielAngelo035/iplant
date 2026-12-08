import React, { useState } from 'react';
import axios from 'axios';
import backgroundImage from "../../assets/Fundo.jpg";
import Sidebar from './Sidebar';
const token = localStorage.getItem('token');

const RegisterPage = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [roleCadastrada, setroleCadastrada] = useState('USER');
  const [cpfOrCnpj, setCpfOrCnpj] = useState('');
  const [estado, setEstado] = useState('');
  const [cidade, setCidade] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [name, setName] = useState('');
  const [idCreator, setIdCreator] = useState(localStorage.getItem('id') || '');
  const [message, setMessage] = useState('');

   // Adicionando estado para controlar a Sidebar
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

   const toggleSidebar = () => {
     setIsSidebarOpen(!isSidebarOpen);
   };
   
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const registerResponse = await axios.post('http://localhost:8080/auth/register', {
        login,
        password,
        role,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (registerResponse.status === 200) {
        setMessage('Cadastro realizado com sucesso!');

        // Obter o ID do usuário recém-registrado
        const userIdResponse = await axios.get('http://localhost:8080/auth/userid', {
          params: { login },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userId = userIdResponse.data;

        // Dados do cliente a serem enviados
        const dadosCliente = {
          cpfOrCnpj,
          estado,
          cidade,
          rua,
          numero,
          user: {
            id: userId,
          },
          name,
          idCreator,
          roleCadastrada,
        };

        // Exibe os dados JSON no console antes de enviar
        console.log("Dados do cliente a serem enviados:", JSON.stringify(dadosCliente, null, 2));

        // Envia os dados do cliente
        await axios.post('http://localhost:8080/dadosclientes', dadosCliente, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage('Cadastro realizado e dados do cliente associados com sucesso!');
        localStorage.setItem('id', idCreator); // Salvar o idCreator no localStorage
      }
    } catch (error) {
      setMessage('Erro no cadastro. Tente novamente.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200 text-base-content" style={{ backgroundImage: `url(${backgroundImage})`, padding: '20px 0' }}>
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="card w-full max-w-lg bg-white shadow-xl mx-4">
        <div className="card-body bg-white">
          <h2 className="card-title">Cadastro de Usuário</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Login</span>
              </label>
              <input
                type="text"
                placeholder="Seu login"
                className="input input-bordered"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Senha</span>
              </label>
              <input
                type="password"
                placeholder="Sua senha"
                className="input input-bordered"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Role</span>
              </label>
              <select
                className="select select-bordered"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setroleCadastrada(e.target.value); // Atualiza roleCadastrada
                }}
              >
                <option value="USER">Usuário</option>
                <option value="IMPLANTADOR">Implantador</option>
              </select>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Nome</span>
              </label>
              <input
                type="text"
                placeholder="Nome"
                className="input input-bordered"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">CPF/CNPJ</span>
              </label>
              <input
                type="text"
                placeholder="CPF ou CNPJ"
                className="input input-bordered"
                value={cpfOrCnpj}
                onChange={(e) => setCpfOrCnpj(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Estado</span>
              </label>
              <select
                className="select select-bordered"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                required
              >
                <option value="">Selecione o estado</option>
                <option value="AC">AC</option>
                <option value="AL">AL</option>
                <option value="AP">AP</option>
                <option value="AM">AM</option>
                <option value="BA">BA</option>
                <option value="CE">CE</option>
                <option value="DF">DF</option>
                <option value="ES">ES</option>
                <option value="GO">GO</option>
                <option value="MA">MA</option>
                <option value="MT">MT</option>
                <option value="MS">MS</option>
                <option value="MG">MG</option>
                <option value="PA">PA</option>
                <option value="PB">PB</option>
                <option value="PR">PR</option>
                <option value="PE">PE</option>
                <option value="PI">PI</option>
                <option value="RJ">RJ</option>
                <option value="RN">RN</option>
                <option value="RS">RS</option>
                <option value="RO">RO</option>
                <option value="RR">RR</option>
                <option value="SC">SC</option>
                <option value="SP">SP</option>
                <option value="SE">SE</option>
                <option value="TO">TO</option>
              </select>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Cidade</span>
              </label>
              <input
                type="text"
                placeholder="Cidade"
                className="input input-bordered"
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Rua</span>
              </label>
              <input
                type="text"
                placeholder="Rua"
                className="input input-bordered"
                value={rua}
                onChange={(e) => setRua(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Número</span>
              </label>
              <input
                type="text"
                placeholder="Número"
                className="input input-bordered"
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Id Implantador</span>
              </label>
              <input
                type="text"
                placeholder="Id Implantador"
                className="input input-bordered bg-white"
                value={idCreator}
                onChange={(e) => setIdCreator(e.target.value)}
                readOnly
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Role Cadastrada</span>
              </label>
              <input
                type="text"
                placeholder="Role Cadastrada"
                className="input input-bordered bg-white"
                value={roleCadastrada}
                readOnly
              />
            </div>
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary">
                Cadastrar
              </button>
            </div>
            {message && (
              <div className="mt-4 alert alert-info">
                <span>{message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
