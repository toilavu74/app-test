const { PrismaClient } = require("../../generated/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");

const registerUser = async (data) => {
  return await prisma.user.create({ data });
};

const checkUserEmail = async (email) => {
  const existEmail = await prisma.user.findFirst({
    where: { email },
  });
  return !!existEmail;
};

const checkUserLogin = async (data) => {
  const existUser = await prisma.user.findFirst({
    where: {
      AND: {
        email: data.email,
      },
    },
  });
  if (!existUser) {
    return false;
  }

  const passwordMatch = await bcrypt.compare(data.password, existUser.password);
  if (!passwordMatch) {
    return false;
  }
  return existUser;
};

const getUserById = async (id) => {
  return await prisma.user.findUnique({ where: { id: id } });
};

const updateUser = async (id, data) => {
  return await prisma.user.update({ where: { id: id }, data: data });
};

module.exports = {
  registerUser,
  checkUserEmail,
  checkUserLogin,
  getUserById,
  updateUser,
};
