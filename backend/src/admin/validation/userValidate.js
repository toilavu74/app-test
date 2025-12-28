const userValidate = (data, file) => {
  const error = {};
  if (!data.email) {
    error.email = "vui long nhap email";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      error.email = "email ko dung dinh dang";
    }
  }
  if (!data.phone) {
    error.phone = "vui long nhap sdt";
  } else {
    if (!/^\d+$/.test(data.phone)) {
      error.phone = "sdt phai la so";
    }
  }
  if (!data.name) {
    error.name = "vui long nhap name";
  }
  if (!data.password) {
    error.password = "vui long nhap password";
  }
  if (file.length > 0) {
    file.map((value, key) => {
      const allowedFormats = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedFormats.includes(value.mimetype)) {
        error.avatar =
          "Định dạng file không hợp lệ. Chỉ chấp nhận JPEG, PNG hoặc GIF";
      }
      const maxSize = 1024 * 1024;
      if (value.size > maxSize) {
        error.avatar =
          "Dung lượng file quá lớn. Vui lòng chọn file có dung lượng nhỏ hơn 1MB";
      }
    });
  }
  return error;
};

const loginValidate = (data) => {
  const errorLogin = {};
  if (!data.email) {
    errorLogin.email = "vui long nhap email";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errorLogin.email = "email ko dung dinh dang";
    }
  }
  if (!data.password) {
    errorLogin.password = "vui long nhap password";
  }
  return errorLogin;
};

const userUpdate = (data, file) => {
  const error = {};

  if (!data.phone) {
    error.phone = "vui long nhap sdt";
  } else {
    if (!/^\d+$/.test(data.phone)) {
      error.phone = "sdt phai la so";
    }
  }
  if (!data.name) {
    error.name = "vui long nhap name";
  }
  if (file.length > 0) {
    file.map((value, key) => {
      const allowedFormats = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedFormats.includes(value.mimetype)) {
        error.avatar =
          "Định dạng file không hợp lệ. Chỉ chấp nhận JPEG, PNG hoặc GIF";
      }
      const maxSize = 1024 * 1024;
      if (value.size > maxSize) {
        error.avatar =
          "Dung lượng file quá lớn. Vui lòng chọn file có dung lượng nhỏ hơn 1MB";
      }
    });
  }
  return error;
};

module.exports = {
  userValidate,
  loginValidate,
  userUpdate,
};
