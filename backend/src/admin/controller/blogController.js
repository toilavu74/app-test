const blogModel = require("../model/blogModel");
const blogValidate = require("../validation/blogValidate");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 },
}).array("image", 1);

const createBlog = async (req, res) => {
  const data = req.body;
  const imageFile = req.files;
  const err = blogValidate.createBlogValidate(data, imageFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json(err);
  }

  if (imageFile.length > 0) {
    const file = imageFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/blog/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.image = fileName;
  } else {
    data.image = null;
  }

  data.id_user = parseInt(data.id_user, 10);
  const blog = await blogModel.createBlog(data);
  return res.json(blog);
};

const getListBlog = async (req, res) => {
  const blog = await blogModel.getListBlog();
  return res.json(blog);
};

const deteleBlog = async (req, res) => {
  const id = parseInt(req.params.id);
  const blog = await blogModel.deteleBlog(id);
  return res.json(blog);
};

const getBlogById = async (req, res) => {
  const id = parseInt(req.params.id);
  const blog = await blogModel.getBlogById(id);
  return res.json(blog);
};

const editBlog = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const imageFile = req.files;
  const err = blogValidate.createBlogValidate(data, imageFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json(err);
  }

  if (imageFile.length > 0) {
    const file = imageFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/blog/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.image = fileName;
  } else {
    const oldImage = await blogModel.getBlogById(id);
    data.image = oldImage.image;
  }

  data.id_user = parseInt(data.id_user, 10);
  const blog = await blogModel.editBlog(id, data);
  return res.json(blog);
};

module.exports = {
  createBlog,
  upload,
  getListBlog,
  deteleBlog,
  getBlogById,
  editBlog,
};
