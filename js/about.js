/* ==========================================================
   ABOUT US CONTENT: edit this file, no need to touch the page code.

   - Every text exists in three languages: en, es, fr.
   - Anything in [square brackets] is a PLACEHOLDER: replace it with your own text.
   - photo: the small round picture of each stop (files in photos/about/).
     To change one, put another square-ish image there and change the path.
   - stat: the little number pill on the opposite side of each stop.
       value: 12            a number that counts up   |   value: "[N]"  a placeholder
       kind: "together"     days since togetherSince (below)
       kind: "daysToGo"     days until the wedding (WEDDING in guests.js)
     Delete the whole stat line of a stop to remove its pill.
   - Use {date} in a text to insert the wedding day and month in the guest's language.
   ========================================================== */
const ABOUT = {
  /* The day your "days together" counter starts from: [year, month, day].
     9 March 2023. */
  togetherSince: [2023, 3, 9],

  intro: {
    en: "Our story began with music, grew through adventures and found a home in Paris. We can't wait to celebrate its next chapter with you.",
    es: "Nuestra historia comenzó con música, creció entre aventuras y encontró su hogar en París. Estamos deseando celebrar su próximo capítulo con vosotros.",
    fr: "Notre histoire a commencé en musique, a grandi au fil de nos aventures et a trouvé son foyer à Paris. Nous avons hâte de célébrer ce nouveau chapitre avec vous.",
  },

  end: { en: "See you in Girona", es: "Nos vemos en Girona", fr: "Rendez-vous à Girona" },

  stops: [
    {
      photo: "photos/about/02.jpg",
      title: { en: "How we met", es: "Cómo nos conocimos", fr: "Notre rencontre" },
      text: {
        en: "In a little bar where Tanguy was behind the DJ decks. Among the music and the strangers, two paths crossed, and our story began.",
        es: "En un pequeño bar donde Tanguy pinchaba música como DJ. Entre melodías y desconocidos, nuestros caminos se cruzaron y comenzó nuestra historia.",
        fr: "Dans un petit bar où Tanguy était aux platines. Au milieu de la musique et des inconnus, nos chemins se sont croisés et notre histoire a commencé.",
      },
      stat: { kind: "together", label: { en: "days together", es: "días juntos", fr: "jours ensemble" } },
    },
    {
      photo: "photos/about/01.jpg",
      title: { en: "First date", es: "Primera cita", fr: "Premier rendez-vous" },
      text: {
        en: "In an unassuming little bar, with Céline Dion playing in the background. Nothing fancy, yet somehow, everything was perfect.",
        es: "En un pequeño bar sin pretensiones, con Céline Dion sonando de fondo. Nada lujoso y, sin embargo, todo era perfecto.",
        fr: "Dans un petit bar sans prétention, avec Céline Dion en fond sonore. Rien d'extraordinaire, et pourtant, tout était parfait.",
      },
      stat: { value: 3, label: { en: "live shows seen together", es: "conciertos y espectáculos compartidos", fr: "concerts et spectacles partagés" } },
    },
    {
      photo: "photos/about/03.jpg",
      title: { en: "First trip together", es: "Nuestro primer viaje", fr: "Notre premier voyage" },
      text: {
        en: "Sardinia, 2023 — the beginning of our adventures around the world.",
        es: "Cerdeña, 2023 — el comienzo de nuestras aventuras por el mundo.",
        fr: "Sardaigne, 2023 — le début de nos aventures à travers le monde.",
      },
      stat: { value: 14, label: { en: "countries visited", es: "países visitados", fr: "pays visités" } },
    },
    {
      photo: "photos/about/04.jpg",
      title: { en: "Moving in", es: "Nuestro primer hogar juntos", fr: "Notre emménagement" },
      text: {
        en: "Paris, 2024 — the city where we turned two lives into one.",
        es: "París, 2024 — la ciudad donde nuestras dos vidas se convirtieron en una.",
        fr: "Paris, 2024 — la ville où nos deux vies n'en sont devenues qu'une.",
      },
      stat: { value: 1, label: { en: "place made home", es: "hogar construido juntos", fr: "foyer créé ensemble" } },
    },
    {
      photo: "photos/about/06.jpg",
      title: { en: "The proposal", es: "La pedida", fr: "La demande en mariage" },
      text: {
        en: "In the heart of the Agafay desert, surrounded by rose petals and the beauty of the endless landscape, we said yes to forever.",
        es: "En el corazón del desierto de Agafay, rodeados de pétalos de rosa y paisajes infinitos, nos dijimos que sí para siempre.",
        fr: "Au cœur du désert d'Agafay, entourés de pétales de roses et de paysages à perte de vue, nous nous sommes dit oui pour toujours.",
      },
      stat: { value: 1, label: { en: "yes, no take-backs", es: "sí, sin vuelta atrás", fr: "oui, sans retour en arrière" } },
    },
    {
      photo: "photos/about/05.jpg",
      title: { en: "The wedding", es: "La boda", fr: "Le mariage" },
      text: { en: "Girona, {date}", es: "Girona, {date}", fr: "Girona, {date}" },
      stat: { kind: "daysToGo", label: { en: "days to go", es: "días para la boda", fr: "jours avant le mariage" } },
    },
  ],
};
