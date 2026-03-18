const axios = require('axios');
const frameworkConfig = require('../../config/framework.config');

const encodeForm = (payload = {}) => {
  const body = new URLSearchParams();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      body.append(key, String(value));
    }
  });
  return body.toString();
};

class UserClient {
  constructor(baseURL = frameworkConfig.apiBaseUrl) {
    this.http = axios.create({
      baseURL,
      timeout: frameworkConfig.defaultTimeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async execute(requestFn) {
    try {
      const { data } = await requestFn();
      return data;
    } catch (error) {
      if (error.response) {
        return error.response.data;
      }
      throw error;
    }
  }

  async submitForm(method, url, payload) {
    return this.execute(() =>
      this.http.request({
        method,
        url,
        data: encodeForm(payload),
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }),
    );
  }

  async getUserByEmail(email) {
    return this.execute(() =>
      this.http.get('/getUserDetailByEmail', {
        params: { email },
      }),
    );
  }

  async createUser(userData) {
    return this.submitForm('post', '/createAccount', userData);
  }

  async verifyUser(email, password) {
    return this.submitForm('post', '/verifyLogin', { email, password });
  }

  async deleteUser(email, password) {
    return this.submitForm('delete', '/deleteAccount', { email, password });
  }

  async updateUser(userData) {
    return this.submitForm('put', '/updateAccount', userData);
  }

  async getProductList() {
    return this.execute(() => this.http.get('/productsList'));
  }

  async getProductById(productId) {
    const productList = await this.getProductList();
    if (!Array.isArray(productList?.products)) {
      return productList;
    }

    const product = productList.products.find(
      (item) => Number(item.id) === Number(productId),
    );

    return {
      responseCode: productList.responseCode,
      product: product || null,
    };
  }

  async searchProduct(productName) {
    return this.submitForm('post', '/searchProduct', {
      search_product: productName,
    });
  }

  async getBrandsList() {
    return this.execute(() => this.http.get('/brandsList'));
  }
}

module.exports = new UserClient();
