import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Errors from "./Errors";
import { toast } from "react-toastify";

const Edit = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState({
    title: "",
    content: "",
    description: "",
    id_user: "",
  });
  useEffect(() => {
    axios.get("http://localhost:3000/api/blog/" + params.id).then((res) => {
      if (res.data.errors) {
        console.log(res.data.errors);
      } else {
        setInput({
          title: res.data.title,
          content: res.data.content,
          description: res.data.description,
        });
      }
    });
  }, []);

  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({ ...state, [nameInput]: valueInput }));
  };
  const [image, setImage] = useState("");
  const [file, setFile] = useState("");
  const handleFile = (e) => {
    const files = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      setFile(files);
      setImage(e.target.result);
    };
    reader.readAsDataURL(files[0]);
  };
  const [errors, setErrors] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const errSubmit = {};
    let flag = true;
    if (!input.title) {
      errSubmit.title = "Please enter title";
      flag = false;
    }
    if (!input.description) {
      errSubmit.description = "Please enter description";
      flag = false;
    }
    if (!input.content) {
      errSubmit.content = "Please enter content";
      flag = false;
    }
    if (file.length > 0) {
      let getSize = file[0]["size"];
      if (getSize > 1024 * 1024) {
        errSubmit.image = "Kich thuoc file qua lon";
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
        errSubmit.image = "Ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      //console.log(inputs);
      const data = {
        title: input.title,
        description: input.description,
        content: input.content,
        id_user: 14,
      };
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("content", data.content);
      formData.append("id_user", data.id_user);
      formData.append("image", file[0]);
      axios
        .put("http://localhost:3000/api/blog/edit/" + params.id, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("sua thanh cong");
            navigate("/blog/list");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  return (
    <>
      <div className="container">
        <Errors errors={errors} />
        <form
          method="post"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
        >
          <div className="form-group mb-3">
            <input
              className="form-control mb-3"
              name="title"
              placeholder="Title"
              type="text"
              value={input.title}
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="description"
              placeholder="Description"
              type="text"
              onChange={handleInput}
              value={input.description}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="content"
              placeholder="Content"
              type="text"
              onChange={handleInput}
              value={input.content}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="image"
              type="file"
              onChange={handleFile}
            />
            {image && <img alt="Image preview" src={image} width={120} />}
          </div>
          <div className="form-group mb-3">
            <button className="button btn btn-primary" type="submit">
              Edit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Edit;
