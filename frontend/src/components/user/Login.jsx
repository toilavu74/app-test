import { useState } from "react";
import Errors from "./Errors";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });
  const handleInputs = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInputs((state) => ({ ...state, [nameInput]: valueInput }));
  };
  const [errors, setErrors] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    const errLogin = {};
    let flag = true;
    if (inputs.email == "") {
      errLogin.email = "vui long nhap email";
      flag = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputs.email)) {
        errLogin.email = "email ko dung dinh dang";
        flag = false;
      }
    }
    if (inputs.password == "") {
      errLogin.password = "vui long nhap pass";
      flag = false;
    }

    if (!flag) {
      setErrors(errLogin);
    } else {
      setErrors({});
      //console.log(inputs);
      const data = {
        email: inputs.email,
        password: inputs.password,
      };
      axios
        .post("http://localhost:3000/api/admin/user/login/", data)
        .then((res) => {
          toast.success("dang nhap thanh cong");
          //console.log(res);
          const id = res.data.user.id;

          navigate("/user/" + id);
        })
        .catch((err) => {
          const errData = err.response.data.message;
          if (typeof errData === "string") {
            setErrors({ general: errData });
          }
        });
    }
  };
  return (
    <>
      <div className="form-login">
        <Errors errors={errors} />
        <form method="post" onSubmit={handleLogin}>
          <div className="form-group">
            <input
              name="email"
              type="text"
              placeholder="email"
              onChange={handleInputs}
            />
          </div>
          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="password"
              onChange={handleInputs}
            />
          </div>
          <div className="form-group">
            <button type="submit">Login</button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Login;
