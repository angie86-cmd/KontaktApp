let kontakte = [];

const form = document.getElementById('kontakt-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const telefonInput = document.getElementById('telefon');
const kontaktListe = document.getElementById('kontakt-liste');
const sucheInput = document.getElementById('suche');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    kontaktHinzufuegen();
});

sucheInput.addEventListener('input', kontakteFiltern);

function kontaktHinzufuegen() {
    const neuerKontakt = {
        id: Date.now(),
        name: nameInput.value,
        email: emailInput.value,
        telefon: telefonInput.value
    };

    kontakte.push(neuerKontakt);

    form.reset();
    kontakteAnzeigen(kontakte);
}

function kontakteAnzeigen(liste) {
    kontaktListe.innerHTML = '';

    liste.forEach(function(kontakt) {
        const kontaktDiv = document.createElement('div');

        kontaktDiv.className = 'kontakt-item';

        kontaktDiv.innerHTML = `
            <h3>${kontakt.name}</h3>
            <p>${kontakt.email}</p>
            <p>${kontakt.telefon}</p>
        `;

        kontaktListe.appendChild(kontaktDiv);
    });
}

function kontakteFiltern() {
    const suchbegriff = sucheInput.value.toLowerCase();

    const gefilterteKontakte = kontakte.filter(kontakt =>
        kontakt.name.toLowerCase().includes(suchbegriff) ||
        kontakt.email.toLowerCase().includes(suchbegriff)
    );

    kontakteAnzeigen(gefilterteKontakte);
}