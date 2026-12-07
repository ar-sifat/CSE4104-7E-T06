// Copies only the allowed fields from the request body.
// Stops users from changing fields they should not (e.g. role, userId).
const pick = (body, allowedFields) => {
  const result = {};
  allowedFields.forEach((field) => {
    if (body[field] !== undefined) result[field] = body[field];
  });
  return result;
};

module.exports = pick;
