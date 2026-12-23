// Keep the Eyes SDK and its local server out of ordinary Cypress runs.
const visual = process.env.RUN_VISUAL_TESTS === "1";

module.exports = () => ({ env: { visual } });

if (visual) {
  if (!process.env.APPLITOOLS_API_KEY?.trim()) {
    throw new Error("Set APPLITOOLS_API_KEY to run visual checks.");
  }
  require("@applitools/eyes-cypress")(module);
}
