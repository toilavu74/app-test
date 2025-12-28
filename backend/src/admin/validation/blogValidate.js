const createBlogValidate = (data, file) => {
  const errors = {};
  if (!data.title) {
    errors.title = "nhap title";
  }
  if (!data.description) {
    errors.description = "nhap title";
  }
  if (!data.content) {
    errors.content = "nhap title";
  }
  if (file.length > 0) {
    file.map((value, key) => {
      const allowedFormats = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedFormats.includes(value.mimetype)) {
        errors.image =
          "Định dạng file không hợp lệ. Chỉ chấp nhận JPEG, PNG hoặc GIF";
      }
      const maxSize = 1024 * 1024;
      if (value.size > maxSize) {
        errors.image =
          "Dung lượng file quá lớn. Vui lòng chọn file có dung lượng nhỏ hơn 1MB";
      }
    });
  }
  return errors;
};

module.exports = {
  createBlogValidate,
};
