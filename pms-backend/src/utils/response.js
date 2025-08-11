const successResponse = (res = {}, message = "", code = 400, data = []) => {
  return res.status(code).json({
    code,
    message,
    status: "success",
    data,
  });
};

const errorResponse = (res, code, message) => {
  return res.status(code).json({
    code,
    status: "error",
    message,
  });
};

module.exports = { successResponse, errorResponse };
