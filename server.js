const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`\nRoutes:`);
  console.log(`  Auth    → http://localhost:${PORT}/auth/login`);
  console.log(`  Auth    → http://localhost:${PORT}/auth/register`);
  console.log(`  Products→ http://localhost:${PORT}/products\n`);
});
