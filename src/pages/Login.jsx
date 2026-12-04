import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  // TODO(학생 인증 담당): 로그인 화면/방식 확정 후 authApi.login 호출로 교체
  //   예) await login({ ____ }); navigate('/');   // import { login } from '../api/authApi';
  const handleLogin = () => {
    navigate('/');
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleLogin}>로그인</button>
      <button onClick={() => navigate(-1)}>뒤로가기</button>
    </div>
  );
}

export default Login;
