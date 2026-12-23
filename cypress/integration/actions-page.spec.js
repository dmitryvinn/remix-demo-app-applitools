describe("Answer the riddle", () => {
  beforeEach(() => cy.visit("/demos/actions"));

  it("keeps an empty submission on the form with an accessible error", () => {
    cy.contains("button", "Answer!").click();
    cy.get('[role="alert"]').should("contain.text", "Enter an answer");
    cy.get('[name="answer"]').should("have.attr", "aria-invalid", "true");
    cy.location("pathname").should("eq", "/demos/actions");
  });

  it("lets the reader correct a rejected answer without reloading", () => {
    cy.get('[name="answer"]').type("wrong answer");
    cy.contains("button", "Answer!").click();
    cy.get('[role="alert"]').should("contain.text", "Sorry, wrong answer is not right.");
    cy.get('[name="answer"]').should("have.focus").clear().type("Egg");
    cy.contains("button", "Answer!").click();
    cy.location("pathname").should("eq", "/demos/correct");
    cy.contains("h1", "You got it right!").should("be.visible");
  });
});
