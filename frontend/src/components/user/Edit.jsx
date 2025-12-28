import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Errors from "./Errors";
import { toast } from "react-toastify";

const Edit = () => {
  const params = useParams();
  const [inputs, setInputs] = useState({
    email: "",
    name: "",
    password: "",
    phone: "",
  });
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/admin/user/" + params.id)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          setInputs({
            email: res.data.email,
            phone: res.data.phone,
            name: res.data.name,
            password: "",
          });
        }
      });
  }, []);
  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInputs((state) => ({ ...state, [nameInput]: valueInput }));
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
  const handleEdit = (e) => {
    e.preventDefault();
    const errSubmit = {};
    let flag = true;
    if (inputs.name == "") {
      errSubmit.name = "vui long nhap name";
      flag = false;
    }
    if (inputs.phone == "") {
      errSubmit.phone = "vui long nhap phone";
      flag = false;
    }
    if (file && file.length > 0) {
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
      //console.log(file[0]);
      const data = {
        email: inputs.email,
        name: inputs.name,
        password: inputs.password,
        avatar: file[0],
        phone: inputs.phone,
      };
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("name", data.name);
      formData.append("password", data.password);
      formData.append("phone", data.phone);
      formData.append("avatar", file[0]);
      axios
        .put(
          "http://localhost:3000/api/admin/user/update/" + params.id,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        )
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("Updated");
            //console.log(res);
          }
        })
        .catch(() => {
          toast.error("that bai");
        });
    }
  };
  return (
    <>
      <div className="form-edit">
        <Errors errors={errors} />
        <form method="post" encType="multipart/form-data" onSubmit={handleEdit}>
          <div className="form-gr">
            <input
              name="email"
              type="text"
              placeholder="Email"
              disabled
              value={inputs.email}
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="name"
              type="text"
              placeholder="name"
              value={inputs.name}
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="password"
              type="password"
              placeholder="password"
              value={inputs.password}
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input
              name="phone"
              type="text"
              placeholder="phone"
              value={inputs.phone}
              onChange={handleInput}
            />
          </div>
          <div className="form-gr">
            <input name="avatar" type="file" onChange={handleFile} />
            {avatar && <img alt="Avatar preview" src={avatar} />}
          </div>
          <div className="form-gr">
            <button type="submit">Update</button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Edit;
