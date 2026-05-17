// In-memory user store — replace with a real DB (MongoDB, PostgreSQL, etc.)
const users = [];

module.exports = {
  findByEmail: (email) => users.find((u) => u.email === email),
  findById: (id) => users.find((u) => u.id === id),
  create: (user) => {
    users.push(user);
    return user;
  },
  all: () => users,
};
