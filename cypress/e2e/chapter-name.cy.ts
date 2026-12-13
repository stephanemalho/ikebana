const pages = ["/", "/cours-ikebana-paris", "/mentions-legales", "/politique-de-confidentialite", "/cookies"];

describe("nom du chapitre", () => {
    pages.forEach((page) => {
        it(`mentionne toujours Paris après « Chapitre Yvelines » sur ${page}`, () => {
            // Le HTML brut couvre aussi les métadonnées et les données structurées.
            cy.request(page).its("body").then((html: string) => {
                const mentions = html.match(/chapitre[\s-]+yvelines.{0,10}/gi) ?? [];
                const incomplete = mentions.filter((mention) => !/yvelines[\s-]+paris/i.test(mention));
                expect(mentions).to.have.length.greaterThan(0);
                expect(incomplete).to.deep.equal([]);
            });
        });
    });
});

export {};
