import { useState } from 'react';
import axios from 'axios';
import CadastroMembro from './pages/CadastroMembro';
import CadastroDecisao from './pages/CadastroDecisao.jsx';


function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const [countdown, setCountdown] = useState(0); // ← adicionado

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password,
      });
      const jwtToken = response.data.token;
      setToken(jwtToken);
    } catch (err) {
      if (err.response?.status === 429) {
        let seconds = 60;
        setCountdown(seconds);
        const interval = setInterval(() => {
          seconds -= 1;
          setCountdown(seconds);
          if (seconds <= 0) clearInterval(interval);
        }, 1000);
      } else {
        setError(err.response?.data?.error || 'Erro ao realizar login. Verifique suas credenciais.');
      }
    }
  };

  const handleSave = async (dados) => { // ← adicionado
    try {
      await axios.post('http://localhost:8080/api/members', dados, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      alert('Membro salvo com sucesso!');
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao salvar membro.');
    }
  };

// if (token) {
//  return <CadastroMembro onSave={handleSave} />;
// }

// Força ir direto para o cadastro
 return <CadastroMembro onSave={handleSave} />;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f5f5f5' }}>
      <form onSubmit={handleLogin} style={{ padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '300px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Igreja Betesda Central</h2>

        {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>E-mail:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Senha:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          disabled={countdown > 0}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: countdown > 0 ? '#ccc' : '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: countdown > 0 ? 'not-allowed' : 'pointer',
          }}
        >
          {countdown > 0 ? `Aguarde ${countdown}s para tentar novamente` : 'Entrar'}
        </button>
      </form>
    </div>
  );
}

export default App;
