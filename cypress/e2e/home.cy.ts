describe("page d’accueil", () => {
    it("s’affiche avec sa navigation et son contenu principal", () => {
        cy.visit("/");
        cy.get("main#top").should("be.visible");
        cy.get("h1").should("exist");
        cy.get("a[href='/cours-ikebana-paris']").should("exist");
    });

    it("envoie l’année en cours et le nom légal dans le HTML du serveur", () => {
        cy.request("/").its("body").then((html: string) => {
            const footer = new DOMParser().parseFromString(html, "text/html").querySelector("footer");
            expect(footer?.textContent).to.include(
                `© ${new Date().getFullYear()} Association IKEBANA OHARA YVELINES BORDS DE SEINE Tous droits réservés.`
            );
        });
    });
});
