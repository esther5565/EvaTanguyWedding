/* ==========================================================
   FAQ CONTENT: edit this file, no need to touch the page code.

   Each topic has an id (used in links such as qa.html#gifts), a title and its
   questions. Every text exists in three languages: en, es, fr.
   - Questions are shown in CAPITALS automatically: write them normally.
   - Answers: a new line starts a new paragraph. For a link write
       [text shown](https://example.com)
   - Optional routes: an array of expandable travel plans, each with a multilingual
     title, time and body (body supports the same links as answers).
   - Anything in [square brackets] below is a PLACEHOLDER: replace it with your answer.
   - Optional: show a question only to some invitations, with the program keys
     from guests.js:      programs: ["full"],
   ========================================================== */
const FAQ = [
  {
    id: "travel",
    title: { en: "Travel & stay", es: "Viaje y alojamiento", fr: "Voyage et hébergement" },
    items: [
      {
        q: { en: "How do I get to Girona?", es: "¿Cómo llego a Girona?", fr: "Comment venir à Girona ?" },
        a: {
          "en": "There are three ways to reach Girona: by train, by car or by plane. Choose an option below to see how to get there. Times are approximate; airport transfers exclude the flight, baggage collection and any extra waiting. Check timetables for your travel dates.",
          "fr": "Il y a trois façons de rejoindre Girona : en train, en voiture ou en avion. Choisissez une option ci-dessous pour voir l’itinéraire. Les durées sont indicatives ; les trajets depuis l’aéroport n’incluent ni le vol, ni la récupération des bagages, ni les éventuelles attentes supplémentaires. Vérifiez les horaires pour vos dates de voyage.",
          "es": "Hay tres formas de llegar a Girona: en tren, en coche o en avión. Elige una opción para ver el itinerario. Los tiempos son aproximados; los traslados desde el aeropuerto no incluyen el vuelo, la recogida de equipaje ni posibles esperas adicionales. Consulta los horarios para tus fechas de viaje."
        },
        routes: [
          {
            "title": {
              "en": "By train",
              "fr": "En train",
              "es": "En tren"
            },
            "time": {
              "en": "Barcelona: ~40 min · Paris: ~6 h",
              "fr": "Barcelone : ~40 min · Paris : ~6 h",
              "es": "Barcelona: ~40 min · París: ~6 h"
            },
            "body": {
              "en": "From Barcelona Sants, take a high-speed train to Girona (about 40 min). A Media Distancia train takes about 1 h 20 min. Girona station is in the city centre.\nFrom France, some direct TGV INOUI trains from Paris Gare de Lyon stop at Girona (around 6 h).\n[Barcelona → Girona: trains and tickets](https://www.renfe.com/es/en) · [Paris → Girona: trains and tickets](https://www.sncf-connect.com/en-en/train/route/paris/girona)",
              "fr": "Depuis Barcelona Sants, prenez un train à grande vitesse pour Girona (environ 40 min). Un train Media Distancia met environ 1 h 20. La gare de Girona se trouve en centre-ville.\nDepuis la France, certains TGV INOUI directs au départ de Paris-Gare-de-Lyon desservent Girona (environ 6 h).\n[Barcelone → Girona : trains et billets](https://www.renfe.com/es/en) · [Paris → Girona : trains et billets](https://www.sncf-connect.com/train/horaires/paris/gerone)",
              "es": "Desde Barcelona Sants, toma un tren de alta velocidad a Girona (unos 40 min). Un tren de Media Distancia tarda aproximadamente 1 h 20 min. La estación de Girona está en el centro de la ciudad.\nDesde Francia, algunos TGV INOUI directos desde París-Gare de Lyon paran en Girona (unas 6 h).\n[Barcelona → Girona: trenes y billetes](https://www.renfe.com/es/es/experiencias/rutas/barcelona-girona) · [París → Girona: trenes y billetes](https://www.sncf-connect.com/es-es/tren/horarios/paris/girona)"
            }
          },
          {
            "title": {
              "en": "By car",
              "fr": "En voiture",
              "es": "En coche"
            },
            "time": {
              "en": "From Barcelona: ~1 h 15 min",
              "fr": "Depuis Barcelone : ~1 h 15",
              "es": "Desde Barcelona: ~1 h 15 min"
            },
            "body": {
              "en": "Girona is easily reached via the AP-7 motorway from both Barcelona and France. From Barcelona city centre, allow around 1 h 15 min in light traffic.\n[Plan your drive from your starting point](https://www.google.com/maps/dir/?api=1&destination=Girona%2C%20Spain&travelmode=driving)",
              "fr": "Girona est facilement accessible par l’autoroute AP-7, depuis Barcelone comme depuis la France. Depuis le centre de Barcelone, comptez environ 1 h 15 lorsque la circulation est fluide.\n[Calculer votre itinéraire depuis votre point de départ](https://www.google.com/maps/dir/?api=1&destination=Girona%2C%20Spain&travelmode=driving)",
              "es": "Es fácil llegar a Girona por la autopista AP-7, tanto desde Barcelona como desde Francia. Desde el centro de Barcelona, calcula aproximadamente 1 h 15 min con poco tráfico.\n[Calcula la ruta desde tu punto de partida](https://www.google.com/maps/dir/?api=1&destination=Girona%2C%20Spain&travelmode=driving)"
            }
          },
          {
            "title": {
              "en": "Fly to Girona (GRO)",
              "fr": "Vol pour Girona (GRO)",
              "es": "Vuelo a Girona (GRO)"
            },
            "time": {
              "en": "Airport to city: ~15–30 min",
              "fr": "Aéroport → ville : ~15–30 min",
              "es": "Aeropuerto → ciudad: ~15–30 min"
            },
            "body": {
              "en": "Girona-Costa Brava Airport is the closest airport, about 12 km from the city. If a flight is available from your departure city, this is the simplest option.\nTake a taxi or hire a car (about 15–20 min), or take the airport bus to Girona’s bus station (about 30 min).\n[See available flight routes](https://www.aena.es/en/girona-costa-brava/airlines-and-destinations/airport-destinations.html) · [Airport bus information](https://www.aena.es/en/girona-costa-brava/getting-there/bus.html)",
              "fr": "L’aéroport de Girona-Costa Brava est le plus proche, à environ 12 km de la ville. Si un vol est proposé depuis votre ville de départ, c’est l’option la plus simple.\nPrenez un taxi ou louez une voiture (environ 15–20 min), ou prenez le bus jusqu’à la gare routière de Girona (environ 30 min).\n[Voir les liaisons aériennes](https://www.aena.es/en/girona-costa-brava/airlines-and-destinations/airport-destinations.html) · [Informations sur le bus](https://www.aena.es/en/girona-costa-brava/getting-there/bus.html)",
              "es": "El aeropuerto de Girona-Costa Brava es el más cercano, a unos 12 km de la ciudad. Si hay un vuelo desde tu ciudad de origen, es la opción más sencilla.\nToma un taxi o alquila un coche (unos 15–20 min), o toma el autobús hasta la estación de autobuses de Girona (unos 30 min).\n[Consulta las rutas aéreas disponibles](https://www.aena.es/es/girona-costa-brava/aerolineas-y-destinos/destinos-aeropuerto.html) · [Información sobre el autobús](https://www.aena.es/es/girona-costa-brava/como-llegar/autobus.html)"
            }
          },
          {
            "title": {
              "en": "Fly to Barcelona (BCN) + train",
              "fr": "Vol pour Barcelone (BCN) + train",
              "es": "Vuelo a Barcelona (BCN) + tren"
            },
            "time": {
              "en": "Allow ~1 h 30 min–2 h 30 min",
              "fr": "Prévoyez ~1 h 30–2 h 30",
              "es": "Calcula ~1 h 30–2 h 30"
            },
            "body": {
              "en": "Barcelona-El Prat offers a wider choice of flights. Once in arrivals, go to Terminal 2 (use the free shuttle if you land at T1).\nAirport T2 → take the R2 Nord train to Barcelona Sants → change to a high-speed train to Girona (about 40 min from Sants). Allow time for the connection and buy the intercity ticket in advance.\n[Airport train and shuttle](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/getting-there/trains.html) · [Book Barcelona → Girona](https://www.renfe.com/es/en)",
              "fr": "L’aéroport de Barcelone-El Prat offre un choix de vols plus large. Une fois dans le hall des arrivées, rejoignez le terminal 2 (navette gratuite si vous arrivez au T1).\nAéroport T2 → prenez le train R2 Nord jusqu’à Barcelona Sants → prenez un train à grande vitesse pour Girona (environ 40 min depuis Sants). Prévoyez du temps pour la correspondance et réservez le billet à l’avance.\n[Train et navette de l’aéroport](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/getting-there/trains.html) · [Réserver Barcelone → Girona](https://www.renfe.com/es/en)",
              "es": "El aeropuerto de Barcelona-El Prat ofrece una mayor variedad de vuelos. Una vez en llegadas, dirígete a la terminal 2 (lanzadera gratuita si llegas a la T1).\nAeropuerto T2 → toma el tren R2 Nord hasta Barcelona Sants → cambia a un tren de alta velocidad a Girona (unos 40 min desde Sants). Deja tiempo para el transbordo y compra el billete de larga distancia con antelación.\n[Tren y lanzadera del aeropuerto](https://www.aena.es/es/josep-tarradellas-barcelona-el-prat/como-llegar/tren.html) · [Reserva Barcelona → Girona](https://www.renfe.com/es/es/experiencias/rutas/barcelona-girona)"
            }
          },
          {
            "title": {
              "en": "Fly to Barcelona (BCN) + rental car",
              "fr": "Vol pour Barcelone (BCN) + voiture de location",
              "es": "Vuelo a Barcelona (BCN) + coche de alquiler"
            },
            "time": {
              "en": "Drive: ~1 h 20–1 h 30 min",
              "fr": "Trajet : ~1 h 20–1 h 30",
              "es": "Trayecto: ~1 h 20–1 h 30"
            },
            "body": {
              "en": "Collect a rental car at Barcelona-El Prat Airport (T1 or T2), then drive to Girona via the AP-7. The airport is approximately 110 km away. Allow 1 h 20–1 h 30 min for the drive, plus time to collect the car and for traffic.\n[Rental cars at T1](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/airport-services/car-hire/t1.html) · [Rental cars at T2](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/airport-services/car-hire/t2.html) · [Driving directions](https://www.google.com/maps/dir/?api=1&origin=Barcelona%20El%20Prat%20Airport&destination=Girona%2C%20Spain&travelmode=driving)",
              "fr": "Récupérez votre voiture de location à l’aéroport de Barcelone-El Prat (T1 ou T2), puis rejoignez Girona par l’AP-7. L’aéroport se trouve à environ 110 km. Comptez 1 h 20 à 1 h 30 de route, en plus du temps de récupération du véhicule et des éventuels ralentissements.\n[Location de voiture au T1](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/airport-services/car-hire/t1.html) · [Location de voiture au T2](https://www.aena.es/en/josep-tarradellas-barcelona-el-prat/airport-services/car-hire/t2.html) · [Itinéraire en voiture](https://www.google.com/maps/dir/?api=1&origin=Barcelona%20El%20Prat%20Airport&destination=Girona%2C%20Spain&travelmode=driving)",
              "es": "Recoge un coche de alquiler en el aeropuerto de Barcelona-El Prat (T1 o T2) y conduce a Girona por la AP-7. El aeropuerto está a unos 110 km. Calcula 1 h 20–1 h 30 min de conducción, más el tiempo de recogida del coche y posibles retenciones.\n[Alquiler de coches en T1](https://www.aena.es/es/josep-tarradellas-barcelona-el-prat/servicios-del-aeropuerto/alquiler-de-coches/t1.html) · [Alquiler de coches en T2](https://www.aena.es/es/josep-tarradellas-barcelona-el-prat/servicios-del-aeropuerto/alquiler-de-coches/t2.html) · [Ruta en coche](https://www.google.com/maps/dir/?api=1&origin=Barcelona%20El%20Prat%20Airport&destination=Girona%2C%20Spain&travelmode=driving)"
            }
          }
        ],
      },
      {
        q: { en: "Where should I stay?", es: "¿Dónde me alojo?", fr: "Où loger ?" },
        a: {
          en: "[Add your hotel recommendations, any special rate or discount code, and booking links.]",
          es: "[Añade vuestras recomendaciones de hoteles, tarifas especiales o códigos de descuento y enlaces de reserva.]",
          fr: "[Ajoutez vos hôtels recommandés, tarifs spéciaux ou codes de réduction, et les liens de réservation.]",
        },
      },
      {
        q: { en: "How do I get to the venue?", es: "¿Cómo llego al lugar de la boda?", fr: "Comment rejoindre le lieu de la cérémonie ?" },
        a: {
          en: "[Add the venue address, parking information and whether a shuttle is provided.]",
          es: "[Añade la dirección del lugar, información de aparcamiento y si habrá autobús o transporte.]",
          fr: "[Ajoutez l’adresse du lieu, les informations de parking et si une navette est prévue.]",
        },
      },
    ],
  },
  {
    id: "wedding-day",
    title: { en: "Wedding day", es: "El día de la boda", fr: "Le jour J" },
    items: [
      {
        q: { en: "What time does it start?", es: "¿A qué hora empieza?", fr: "À quelle heure ça commence ?" },
        a: {
          en: "[Add the arrival time and a short summary of the day. The full schedule is on the Program page.]",
          es: "[Añade la hora de llegada y un breve resumen del día. El programa completo está en la página Programa.]",
          fr: "[Ajoutez l’heure d’arrivée et un bref résumé de la journée. Le programme complet est sur la page Programme.]",
        },
      },
      {
        q: { en: "What is the dress code?", es: "¿Cuál es el código de vestimenta?", fr: "Quel est le code vestimentaire ?" },
        a: {
          en: "[Add the dress code and any colours to wear or avoid.]",
          es: "[Añade el código de vestimenta y los colores que se recomiendan o se deben evitar.]",
          fr: "[Ajoutez le code vestimentaire et les couleurs à porter ou à éviter.]",
        },
      },
      {
        q: { en: "What if it rains?", es: "¿Y si llueve?", fr: "Et s’il pleut ?" },
        a: {
          en: "[Add your weather plan and what guests should bring.]",
          es: "[Añade vuestro plan en caso de lluvia y qué deben llevar los invitados.]",
          fr: "[Ajoutez votre plan en cas de pluie et ce que les invités doivent prévoir.]",
        },
      },
    ],
  },
  {
    id: "food",
    title: { en: "Food & drinks", es: "Comida y bebida", fr: "Repas et boissons" },
    items: [
      {
        q: { en: "Can you cater for dietary needs and allergies?", es: "¿Pueden adaptar el menú a dietas y alergias?", fr: "Pouvez-vous adapter le menu aux régimes et allergies ?" },
        a: {
          en: "[Add how guests should tell you about dietary needs or allergies, and by when.]",
          es: "[Añade cómo deben comunicar los invitados sus dietas o alergias, y hasta cuándo.]",
          fr: "[Ajoutez comment les invités doivent signaler régimes ou allergies, et avant quelle date.]",
        },
      },
      {
        q: { en: "Will there be vegetarian or vegan options?", es: "¿Habrá opciones vegetarianas o veganas?", fr: "Y aura-t-il des options végétariennes ou véganes ?" },
        a: {
          en: "[Add details about the menu.]",
          es: "[Añade detalles sobre el menú.]",
          fr: "[Ajoutez des précisions sur le menu.]",
        },
      },
      {
        q: { en: "Will drinks be served?", es: "¿Se servirán bebidas?", fr: "Des boissons seront-elles servies ?" },
        a: {
          en: "[Add details about the bar, which drinks are included and any late-night snacks.]",
          es: "[Añade detalles sobre el bar, qué bebidas están incluidas y si habrá algo de picar por la noche.]",
          fr: "[Ajoutez des précisions sur le bar, les boissons incluses et un éventuel en-cas de fin de soirée.]",
        },
      },
    ],
  },
  {
    id: "guests",
    title: { en: "Guests", es: "Invitados", fr: "Invités" },
    items: [
      {
        q: { en: "Can I bring my children?", es: "¿Puedo llevar a mis hijos?", fr: "Puis-je venir avec mes enfants ?" },
        a: {
          en: "[Add your policy on children and any childcare arrangements.]",
          es: "[Añade vuestra política sobre niños y si habrá servicio de cuidado infantil.]",
          fr: "[Ajoutez votre position sur les enfants et un éventuel mode de garde.]",
        },
      },
      {
        q: { en: "Can I bring a +1?", es: "¿Puedo traer un acompañante (+1)?", fr: "Puis-je venir accompagné(e) (+1) ?" },
        a: {
          en: "[Explain who can bring a +1. Guests who can will see the question on the RSVP page.]",
          es: "[Explica quién puede traer un acompañante. Quienes puedan verán la pregunta en la página RSVP.]",
          fr: "[Expliquez qui peut venir accompagné. Les invités concernés verront la question sur la page RSVP.]",
        },
      },
      {
        q: { en: "Can I take photos?", es: "¿Puedo hacer fotos?", fr: "Puis-je prendre des photos ?" },
        a: {
          en: "[Add your photo policy, for example about phones during the ceremony. Guests can share their pictures on the Moments page.]",
          es: "[Añade vuestra política sobre fotos, por ejemplo sobre móviles durante la ceremonia. Los invitados pueden compartir sus fotos en la página Momentos.]",
          fr: "[Ajoutez votre position sur les photos, par exemple les téléphones pendant la cérémonie. Les invités peuvent partager leurs photos sur la page Moments.]",
        },
      },
    ],
  },
  {
    id: "gifts",
    title: { en: "Gifts", es: "Regalos", fr: "Cadeaux" },
    items: [
      {
        q: { en: "Do you have a gift list?", es: "¿Tenéis lista de regalos?", fr: "Avez-vous une liste de cadeaux ?" },
        a: {
          en: "[Add a link to your gift list or honeymoon fund. Avoid putting bank details on this page.]",
          es: "[Añade un enlace a vuestra lista de regalos o fondo de luna de miel. Evita poner datos bancarios en esta página.]",
          fr: "[Ajoutez un lien vers votre liste de cadeaux ou cagnotte de voyage de noces. Évitez de mettre des coordonnées bancaires sur cette page.]",
        },
      },
      {
        q: { en: "Is a gift expected?", es: "¿Es necesario hacer un regalo?", fr: "Un cadeau est-il attendu ?" },
        a: {
          en: "[Tell guests whether gifts are expected or entirely optional.]",
          es: "[Cuenta a los invitados si se espera un regalo o si es totalmente opcional.]",
          fr: "[Dites aux invités si un cadeau est attendu ou entièrement facultatif.]",
        },
      },
      {
        q: { en: "How can I send a gift?", es: "¿Cómo puedo enviar un regalo?", fr: "Comment envoyer un cadeau ?" },
        a: {
          en: "[Add instructions for giving a gift in person or by delivery.]",
          es: "[Añade instrucciones para entregar un regalo en persona o por envío.]",
          fr: "[Ajoutez les instructions pour offrir un cadeau en main propre ou par livraison.]",
        },
      },
    ],
  },
];
