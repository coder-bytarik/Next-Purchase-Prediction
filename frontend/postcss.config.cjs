// frontend/postcss.config.cjs
module.exports = {
  plugins: {
    // Tailwind'i eski adıyla kullanmak yerine, yeni paketi çağırıyoruz.
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
};
