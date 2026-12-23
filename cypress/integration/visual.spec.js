const visualTest = Cypress.env("visual") ? it : it.skip;

visualTest("compares the action form before and after validation", () => {
  cy.visit("/demos/actions");
  cy.get('[name="answer"]').should("be.visible");
  cy.eyesOpen({ appName: "Remix Demo App", testName: "Validate Action Form" });
  cy.eyesCheckWindow("Action Page");
  cy.contains("button", "Answer!").click();
  cy.get('[role="alert"]').should("be.visible");
  cy.eyesCheckWindow("Empty answer");
  cy.eyesClose();
});
