describe("Demo navigation", () => {
  it("opens About Us from the home page", () => {
    cy.visit("/");
    cy.contains("a", "About Us").click();
    cy.location("pathname").should("eq", "/demos/about");
    cy.contains("h2", "About Us").should("be.visible");
  });
});
