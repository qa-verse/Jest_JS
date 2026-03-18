const userClient = require('../../../src/clients/userClient');
const frameworkConfig = require('../../../config/framework.config');
const {
  expectApiEnvelope,
  expectArrayField,
} = require('../helpers/apiAssertions');

const randomEmail = () =>
  `qa_${Date.now()}_${Math.floor(Math.random() * 1000)}@example.com`;

describe('User API - AutomationExercise', () => {
  test('should fetch product list contract', async () => {
    const response = await userClient.getProductList();
    expectArrayField(response, 'products');
    expect(response.responseCode).toBe(200);
    expect(response.products.length).toBeGreaterThan(0);
  });

  test('should fetch brands list contract', async () => {
    const response = await userClient.getBrandsList();
    expectArrayField(response, 'brands');
    expect(response.responseCode).toBe(200);
    expect(response.brands.length).toBeGreaterThan(0);
  });

  test('should return results contract for configured search term', async () => {
    const response = await userClient.searchProduct(frameworkConfig.products.searchTerm);
    expectArrayField(response, 'products');
    expect(response.responseCode).toBe(200);
  });

  test('should return empty results for a random search term', async () => {
    const response = await userClient.searchProduct(
      `${frameworkConfig.products.randomSearchPrefix}${Date.now()}`,
    );
    expectArrayField(response, 'products');
    expect(response.responseCode).toBe(200);
    expect(response.products).toHaveLength(0);
  });

  test('should resolve product details by id from product list', async () => {
    const response = await userClient.getProductById(frameworkConfig.products.defaultId);
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(200);
    expect(response.product).toEqual(
      expect.objectContaining({
        id: frameworkConfig.products.defaultId,
      }),
    );
  });

  test('should return null when product id does not exist', async () => {
    const response = await userClient.getProductById(frameworkConfig.products.fallbackId);
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(200);
    expect(response.product).toBeNull();
  });

  test('should reject verification request when password is missing', async () => {
    const response = await userClient.verifyUser(frameworkConfig.credentials.email);
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(400);
    expect(response.message).toMatch(/missing/i);
  });

  test('should return user-not-found for unknown login credentials', async () => {
    const response = await userClient.verifyUser(randomEmail(), 'WrongPass123!');
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(404);
  });

  test('should return account not found for invalid delete request', async () => {
    const { email, password } = frameworkConfig.deleteAccount;
    const response = await userClient.deleteUser(email, password);
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(404);
    expect(response.message).toMatch(/not found/i);
  });

  test('should return account not found for update of unknown account', async () => {
    const response = await userClient.updateUser({
      name: 'Updated User',
      email: randomEmail(),
      password: 'Updated123!',
    });
    expectApiEnvelope(response);
    expect(response.responseCode).toBe(404);
  });

  test.each([
    {
      name: 'createAccount rejects incomplete payload',
      payload: {
        name: 'Only Name',
        email: randomEmail(),
      },
      expectedCode: 400,
    },
    {
      name: 'getUserDetailByEmail returns not found for unknown email',
      payload: {
        email: randomEmail(),
      },
      expectedCode: 404,
    },
  ])('$name', async ({ payload, expectedCode }) => {
    const response =
      payload.email && payload.name
        ? await userClient.createUser(payload)
        : await userClient.getUserByEmail(payload.email);

    expectApiEnvelope(response);
    expect(response.responseCode).toBe(expectedCode);
  });
});
