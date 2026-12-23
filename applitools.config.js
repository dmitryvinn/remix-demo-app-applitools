module.exports = {
  apiKey: process.env.APPLITOOLS_API_KEY,
  batchName: "Remix Demo App",
  testConcurrency: 1,
  browser: [
    { width: 1280, height: 800, name: "chrome" },
    { width: 390, height: 844, name: "chrome" },
  ],
};
