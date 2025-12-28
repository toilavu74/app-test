import { useState } from "react";
import Errors from "./Errors";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
  const [inputs, setInput] = useState({
    email: "",
    name: "",
    password: "",
    phone: "",
  });
  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({ ...state, [nameInput]: valueInput }));
  };
  const [avatar, setAvatar] = useState("");
  const [file, setFile] = useState("");
  const handleFile = (e) => {
    const files = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      setFile(files);
      setAvatar(e.target.result);
    };
    reader.readAsDataURL(files[0]);
  };
  const [errors, setErrors] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const errSubmit = {};
    let flag = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inputs.email) {
      errSubmit.email = "Please enter email";
      flag = false;
    } else if (!emailRegex.test(inputs.email)) {
      errSubmit.email = "Email not valid";
      flag = false;
    }
    if (!inputs.name) {
      errSubmit.name = "Please enter name";
      flag = false;
    }
    if (!inputs.password) {
      errSubmit.password = "Please enter name";
      flag = false;
    }
    if (file == "") {
      errSubmit.avatar = "Vui long upload hinh anh";
      flag = false;
    } else {
      let getSize = file[0]["size"];
      if (getSize > 1024 * 1024) {
        errSubmit.avatar = "Kich thuoc file qua lon";
        flag = false;
      }
      const arrDuoiFile = ["png", "jpg", "jpeg", "PNG", "JPG"];
      //console.log(arrDuoiFile);
      let getName = file[0]["name"];
      const parts = getName.split(".");
      //console.log(getName);
      const extension = parts[parts.length - 1];
      //console.log(extension);
      if (!arrDuoiFile.includes(extension)) {
        errSubmit.avatar = "Ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      //console.log(inputs);
      const formData = new FormData();
      formData.append("name", inputs.name);
      formData.append("email", inputs.email);
      formData.append("password", inputs.password);
      formData.append("phone", inputs.phone);
      formData.append("avatar", file[0]);
      axios
        .post("http://localhost:3000/api/admin/user/register/", formData, {
          Headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("Dang ki thanh cong");
            //console.log(res);
          }
        })
        .catch((err) => {
          const errorData = err.response.data.message;
          if (typeof errorData === "string") {
            toast.error("email da ton tai");
          }
        });
    }
  };
  return (
    <>
      <div className="form-register">
        <Errors errors={errors} />
        <form
          method="post"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
        >
          <div className="form-gr">
            <input
              name="email"
              type="text"
              placeholder="Email"
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="name"
              type="text"
              placeholder="name"
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="password"
              type="password"
              placeholder="password"
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="phone"
              type="text"
              placeholder="phone"
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input name="avatar" type="file" onChange={handleFile} />
            {avatar && <img alt="Avatar preview" src={avatar} />}
          </div>
          <div className="form-gr">
            <button type="submit">Register</button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Register;
