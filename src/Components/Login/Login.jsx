import axios from 'axios';
import { useState, useEffect } from 'react';
import 'tailwindcss/tailwind.css';
import "./Login.css";

const Login = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  // Limpar os dados de login sempre que a página for carregada
  useEffect(() => {
    setLogin('');
    setPassword('');
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('role');
    localStorage.removeItem('login');
  }, []);

  const loginSubmit = async (event) => {
    event.preventDefault();
  
    try {
      const response = await axios.post('http://192.168.0.198:8080/auth/login', {
        login: login,
        password: password
      });
      
  
      const { token, id, role } = response.data;
      
      // Armazenando as informações no localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('id', id);
      localStorage.setItem('role', role);
      localStorage.setItem('login', login);
  
      // Redirecionando com base no role
      if (role === 'IMPLANTADOR') {
        window.location.href = '/gerentepage';
      } else if (role === 'USER') {
        window.location.href = '/clientpage';
      } else {
        console.error('Role não reconhecida:', role);
      }
  
    } catch (error) {
      console.error('Erro ao fazer login:', error);
    }
  };
  

  return (
    <div className='Login'>
      <div className="flex items-center justify-center min-h-screen"
        style={{
          backgroundImage: 'url("../assets//the-door-to-universe-2-1162023.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <form
          onSubmit={loginSubmit}
          className="w-full max-w-md p-8 rounded-lg shadow-md bg-green-600 bg-opacity-20 border border-white border-opacity-20 backdrop-blur-sm"
        >
          <h1 className="text-2xl font-bold text-center mb-6 text-white">Acesse o sistema</h1>
          <div className="form-control mb-4">
            <input
              type='text'
              placeholder='E-mail'
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className="input input-bordered w-full bg-transparent text-white placeholder-white border-white border-opacity-30"
              style={{ borderRadius: '40px' }}
            />
          </div>
          <div className="form-control mb-6">
            <input
              type='password'
              placeholder='Senha'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full bg-transparent text-white placeholder-white border-white border-opacity-30"
              style={{ borderRadius: '40px' }}
            />
          </div>
          <button
            type="submit"
            className="btn w-full"
            style={{ backgroundColor: '#fff', borderRadius: '40px', color: '#000' }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
