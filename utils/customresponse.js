class CustomResponse {
  constructor() {
    this.status = 200;
    this.success = true;
    this.message = "";
    this.data = {};
  }

  statusCode(code) {
    this.status = code;
    this.success = code >= 200 && code < 300;
    return this;
  }

  message(msg) {
    this.message = msg;
    return this;
  }

  data(payload) {
    this.data = payload;
    return this;
  }

  response(res) {
    return res.status(this.status).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }
}

export default CustomResponse;
