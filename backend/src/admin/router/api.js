const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const blogController = require("../controller/blogController");

router.post(
  "/admin/user/register",
  userController.upload,
  userController.userRegister
);

router.post("/admin/user/login", userController.checkUserLogin);

router.get("/admin/user/:id", userController.getUserById);

router.put(
  "/admin/user/update/:id",
  userController.upload,
  userController.updateUser
);

router.post("/blog/add", blogController.upload, blogController.createBlog);
router.put("/blog/edit/:id", blogController.upload, blogController.editBlog);
router.get("/blog/list", blogController.getListBlog);
router.get("/blog/:id", blogController.getBlogById);
router.delete("/blog/delete/:id", blogController.deteleBlog);

module.exports = router;
