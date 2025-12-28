import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
const List = () => {
  const [blog, setBlog] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/api/blog/list").then((res) => {
      if (res.data.errors) {
        console.log(res.data.errors);
      } else {
        setBlog(res.data);
      }
    });
  }, []);
  const deleteBlog = (id) => {
    axios.delete("http://localhost:3000/api/blog/delete/" + id).then((res) => {
      if (res.data.errors) {
        toast.error("xoa that bai");
      } else {
        toast.success("xoa thanh cong");
        setBlog((prev) => prev.filter((item) => item.id !== id));
      }
    });
  };
  const renderBlog = () => {
    if (blog.length > 0) {
      return blog.map((item, index) => {
        const url = "http://localhost:3000/upload/blog/";
        return (
          <tr key={index}>
            <td>
              <img src={url + item.image} width={120} />
            </td>
            <td>{item.title}</td>
            <td>{item.description}</td>
            <td>
              <Link
                to={"/blog/edit/" + item.id}
                className="btn btn-primary btn-sm"
              >
                Edit
              </Link>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteBlog(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        );
      });
    }
  };
  return (
    <>
      <div className="container">
        <table className="table table-responsive">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{renderBlog()}</tbody>
        </table>
        <div className="add">
          <Link to={"/blog/add"} className="btn btn-primary">
            Add new
          </Link>
        </div>
      </div>
    </>
  );
};
export default List;
