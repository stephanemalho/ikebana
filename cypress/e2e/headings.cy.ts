const pages = ["/", "/cours-ikebana-paris", "/mentions-legales", "/politique-de-confidentialite", "/cookies"];

describe("hiérarchie des titres", () => {
    pages.forEach((page) => {
        it(`commence par un h1 et ne saute aucun niveau sur ${page}`, () => {
            cy.visit(page);
            cy.get("h1").should("have.length", 1);
            cy.get("h1, h2, h3, h4, h5, h6").then(($headings) => {
                let previousLevel = 0;

                $headings.each((_, heading) => {
                    const level = Number(heading.tagName.slice(1));
                    expect(level, `${heading.tagName} « ${heading.textContent?.trim()} »`).to.be.at.most(previousLevel + 1);
                    previousLevel = level;
                });
            });
        });
    });
});

export {};
