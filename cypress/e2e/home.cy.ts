describe("page d’accueil", () => {
    it("s’affiche avec sa navigation et son contenu principal", () => {
        cy.visit("/");
        cy.get("main#top").should("be.visible");
        cy.get("h1").should("exist");
        cy.get("a[href='/cours-ikebana-paris']").should("exist");
    });
});
