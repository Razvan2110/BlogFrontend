// src/components/LoginForm.jsx
import { useState } from 'react';
import authApi from '../api/authApi';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (step === 1) {
        const res = await authApi.login(username, password);
        console.log(res.data);
        setStep(2);
        setError('');
      } else {
        const res = await authApi.verifyOtp(username, otp);
        console.log(res.data);

        
        const tokenMatch = res.data.match(/Token JWT: (.+)$/);
        if (tokenMatch) {
          localStorage.setItem('jwt', tokenMatch[1]);
          navigate('/admin/posts');

        } else {
          setError('OTP invalid sau eroare server.');
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data || 'Eroare la server.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {step === 1 ? (
        <>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        </>
      ) : (
        <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="OTP" />
      )}
      <button type="submit">{step === 1 ? 'Login' : 'Verify OTP'}</button>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </form>
  );
}
