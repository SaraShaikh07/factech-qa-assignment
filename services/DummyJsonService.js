class DummyJsonService {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://dummyjson.com';
  }

  async login(username, password) {
    return await this.request.post(`${this.baseUrl}/auth/login`, {
      data: { username, password },
    });
  }

  async getProducts(limit = 10) {
    return await this.request.get(`${this.baseUrl}/products?limit=${limit}`);
  }

  async addProduct(productData) {
    return await this.request.post(`${this.baseUrl}/products/add`, {
      data: productData,
    });
  }
}

module.exports = { DummyJsonService };