import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const handleLogin = () => dispatch(login({ name: "User" }));

  return (
    <div className="container mt-5 text-center">
      <h3>Login</h3>
      <button className="btn btn-primary mt-3" onClick={handleLogin}>Login</button>
    </div>
  );
};
export default Login;
