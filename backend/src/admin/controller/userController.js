const userModel = require("../model/userModel");
const userValidate = require("../validation/userValidate");
const bcrypt = require("bcrypt");

const multer = require("multer");
const path = require("path");
const fs = require("fs");
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 },
}).array("avatar", 1);

const userRegister = async (req, res) => {
  const data = req.body;
  const avatarFile = req.files;
  console.log(data);
  console.log(avatarFile);
  const error = userValidate.userValidate(data, avatarFile);
  if (Object.keys(error).length > 0) {
    return res.status(400).json(error);
  }
  const isEmailExist = await userModel.checkUserEmail(data.email);
  if (isEmailExist) {
    return res.status(400).json({ message: "Email da ton tai" });
  }
  // const saveFiles = [];
  // avatarFile.forEach((file) => {
  //   const fileName = `${Date.now()}-${Math.round(
  //     Math.random() * 1e9
  //   )}${path.extname(file.originalname)}`;
  //   const filePath = `public/upload/user/${fileName}`;
  //   fs.writeFileSync(filePath, file.buffer);
  //   saveFiles.push(fileName);
  // });
  //data.avatar = JSON.stringify(saveFiles);
  if (avatarFile.length > 0) {
    const file = avatarFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/user/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.avatar = fileName;
  } else {
    data.avatar = null;
  }

  data.password = await bcrypt.hash(data.password, 10);

  try {
    const user = await userModel.registerUser(data);
    return res.json(user);
  } catch (error) {
    saveFiles.forEach((fileName) => {
      const filePath = `public/upload/user/${fileName}`;
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });
    return res.status(500).json({ error: error.message || "Loi tao user" });
  }

  // const user = await userModel.registerUser(data);
  // return res.json(user);
};

const checkUserLogin = async (req, res) => {
  const data = req.body;
  const errorLogin = userValidate.loginValidate(data);
  if (Object.keys(errorLogin).length > 0) {
    return res.status(400).json(errorLogin);
  }
  const checkLogin = await userModel.checkUserLogin(data);
  if (!checkLogin) {
    return res.status(400).json({ message: "sai email hoac mat khau" });
  } else {
    return res.json({ message: "dang nhap thanh cong", user: checkLogin });
  }
};

const getUserById = async (req, res) => {
  const id = parseInt(req.params.id);
  const user = await userModel.getUserById(id);
  return res.json(user);
};

const updateUser = async (req, res) => {
  const data = req.body;
  const id = parseInt(req.params.id);
  const avatarFile = req.files;
  const error = userValidate.userUpdate(data, avatarFile);
  if (Object.keys(error).length > 0) {
    return res.status(400).json(error);
  }
  if (avatarFile.length > 0) {
    const file = avatarFile[0];

    const fileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(file.originalname)}`;

    const filePath = `public/upload/user/${fileName}`;
    fs.writeFileSync(filePath, file.buffer);

    data.avatar = fileName;
  } else {
    const oldAvatar = await userModel.getUserById(id);
    data.avatar = oldAvatar.avatar;
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  } else {
    const oldPass = await userModel.getUserById(id);
    data.password = oldPass.password;
  }
  try {
    const user = await userModel.updateUser(id, data);
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  userRegister,
  upload,
  checkUserLogin,
  getUserById,
  updateUser,
};
