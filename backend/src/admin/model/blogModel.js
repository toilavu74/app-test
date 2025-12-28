const { PrismaClient } = require("../../generated/client");
const prisma = new PrismaClient();

const createBlog = async (data) => {
  return await prisma.blog.create({ data });
};

const getListBlog = async () => {
  return await prisma.blog.findMany();
};

const getBlogById = async (id) => {
  return await prisma.blog.findFirst({ where: { id: id } });
};

const editBlog = async (id, data) => {
  return await prisma.blog.update({ where: { id: id }, data: data });
};

const deteleBlog = async (id) => {
  return await prisma.blog.delete({ where: { id: id } });
};

module.exports = {
  createBlog,
  getListBlog,
  getBlogById,
  deteleBlog,
  editBlog,
};
