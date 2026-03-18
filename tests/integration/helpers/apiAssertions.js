const expectApiEnvelope = (payload) => {
  expect(payload).toBeDefined();
  expect(payload).toEqual(
    expect.objectContaining({
      responseCode: expect.any(Number),
    }),
  );
};

const expectArrayField = (payload, key) => {
  expectApiEnvelope(payload);
  expect(Array.isArray(payload[key])).toBe(true);
};

module.exports = {
  expectApiEnvelope,
  expectArrayField,
};
