/* ==========================================================
   FAQ CONTENT: edit this file, no need to touch the page code.

   Each topic has an id (used in links such as qa.html#gifts), a title and its
   questions. Every text exists in three languages: en, es, fr.
   - Questions are shown in CAPITALS automatically: write them normally.
   - Answers: a new line starts a new paragraph. For a link write
       [text shown](https://example.com)
   - {{RSVP_DEADLINE}} inserts the shared RSVP deadline from settings.js (or the translated pending-date note).
   - Optional routes: an array of expandable travel plans, each with a multilingual
     title, time and body (body supports the same links as answers).
   - Optional stayGroups: multilingual group titles and property cards. Each card
     has a price, rating, phone, address, description, distance and booking/review links.
   - Optional weather: true displays the date-specific forecast and seasonal averages.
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
          "en": "Our wedding will take place at [Finca Mas Batlle](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8), a traditional Catalan country house (masia) in La Creueta, near Girona. We’ve put together some of our favourite places to stay, whether you’d prefer to enjoy Girona’s historic centre or relax in the countryside around Sant Gregori. Contact the hotels directly, mention Eva & Tanguy’s wedding and ask about group rates if you’re booking several rooms together. Wedding discount codes are not yet confirmed.\nDistances are approximate straight-line distances to the wedding venue, not driving distances. Open any accommodation and select Driving directions to Mas Batlle for the actual road route and travel time.\nThe prices shown are a guide based on public rates checked in December 2026 or published property tariffs, not guaranteed rates for the wedding dates. Check availability, taxes and the total price before booking. Ratings are snapshots from the named review platform.",
          "fr": "Notre mariage aura lieu à la [Finca Mas Batlle](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8), une maison de campagne catalane traditionnelle (masia) à La Creueta, près de Girona. Nous avons sélectionné quelques-uns de nos hébergements préférés, que vous souhaitiez profiter du centre historique de Girona ou vous détendre à la campagne aux alentours de Sant Gregori. Contactez directement les hôtels, mentionnez le mariage d’Eva et Tanguy et demandez un tarif de groupe si vous réservez plusieurs chambres ensemble. Les codes de réduction du mariage ne sont pas encore confirmés.\nLes distances à vol d’oiseau jusqu’au lieu du mariage sont approximatives. Ouvrez la fiche d’un hébergement et sélectionnez Itinéraire vers Mas Batlle pour connaître le trajet et la durée en voiture.\nLes prix sont indicatifs, d’après les tarifs publics consultés en décembre 2026 ou les tarifs publiés par les hébergements. Ils ne sont pas garantis aux dates du mariage. Vérifiez la disponibilité, les taxes et le prix total avant de réserver. Les notes proviennent des plateformes indiquées.",
          "es": "Nuestra boda se celebrará en la [Finca Mas Batlle](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8), una masía catalana tradicional situada en La Creueta, cerca de Girona. Hemos seleccionado algunos de nuestros alojamientos favoritos, tanto si prefieres disfrutar del centro histórico de Girona como si quieres relajarte en el campo en los alrededores de Sant Gregori. Contacta directamente con los hoteles, menciona la boda de Eva y Tanguy y pregunta por tarifas de grupo si reserváis varias habitaciones juntos. Los códigos de descuento de la boda aún no están confirmados.\nLas distancias al lugar de la boda son aproximadas y en línea recta, no por carretera. Abre la ficha de cualquier alojamiento y selecciona Cómo llegar a Mas Batlle para consultar la ruta y el tiempo reales en coche.\nLos precios son orientativos, según tarifas públicas consultadas en diciembre de 2026 o las tarifas publicadas por los alojamientos. No están garantizados para las fechas de la boda. Comprueba disponibilidad, impuestos y precio total antes de reservar. Las puntuaciones proceden de las plataformas indicadas."
        },
        stayGroups: [
          {
            "title": {
              "en": "Hotels in Girona",
              "fr": "Hôtels à Girona",
              "es": "Hoteles en Girona"
            },
            "stays": [
              {
                "name": "Hotels Ultonia Girona",
                "price": {
                  "en": "~€64 (3★) or €79 (4★) / room / night",
                  "fr": "~64 € (3★) ou 79 € (4★) / chambre / nuit",
                  "es": "~64 € (3★) o 79 € (4★) / habitación / noche"
                },
                "rating": {
                  "en": "8.1/10 (3★) · 8.8/10 (4★) · Booking.com",
                  "fr": "8,1/10 (3★) · 8,8/10 (4★) · Booking.com",
                  "es": "8,1/10 (3★) · 8,8/10 (4★) · Booking.com"
                },
                "phone": "+34 972 203 850",
                "address": "Gran Via de Jaume I, 22, 17001 Girona",
                "description": {
                  "en": "Our top pick: two central hotels sharing a rooftop terrace, with options for different budgets.",
                  "fr": "Notre premier choix : deux hôtels au centre-ville avec une terrasse commune, pour différents budgets.",
                  "es": "Nuestra primera opción: dos hoteles céntricos con terraza compartida y opciones para distintos presupuestos."
                },
                "note": {
                  "en": "Choose Hotel Ultonia (3★) or Gran Ultonia (4★); they share their reception and main facilities.",
                  "fr": "Choisissez Hotel Ultonia (3★) ou Gran Ultonia (4★) ; ils partagent la réception et les principaux services.",
                  "es": "Elige Hotel Ultonia (3★) o Gran Ultonia (4★); comparten recepción y servicios principales."
                },
                "website": "https://hotelsultoniagirona.com/es/",
                "priceSource": "https://www.booking.com/landmark/es/girona-cathedral.es.html",
                "ratingSource": "https://www.booking.com/landmark/es/girona-cathedral.es.html",
                "distance": {
                  "en": "≈ 3.1 km to Mas Batlle · straight-line",
                  "fr": "≈ 3,1 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 3,1 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Hotel Carlemany Girona",
                "price": {
                  "en": "~€142 / room / night",
                  "fr": "~142 € / chambre / nuit",
                  "es": "~142 € / habitación / noche"
                },
                "rating": {
                  "en": "8.7/10 · Booking.com",
                  "fr": "8,7/10 · Booking.com",
                  "es": "8,7/10 · Booking.com"
                },
                "phone": "+34 972 211 212",
                "address": "Plaça Miquel Santaló i Pavor, 1, 17002 Girona",
                "description": {
                  "en": "Elegant, comfortable 4-star hotel between the train station and the old town.",
                  "fr": "Élégant hôtel 4 étoiles, confortable, entre la gare et la vieille ville.",
                  "es": "Elegante y cómodo hotel de 4 estrellas, entre la estación y el casco antiguo."
                },
                "website": "https://www.hotelcarlemanygirona.com",
                "priceSource": "https://es.hoteles.com/de1633509-st4/4-estrellas-hoteles-girona-espana/",
                "ratingSource": "https://www.booking.com/hotel/es/carlemanygirona.html",
                "distance": {
                  "en": "≈ 2.6 km to Mas Batlle · straight-line",
                  "fr": "≈ 2,6 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 2,6 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Hotel Ciutat de Girona",
                "price": {
                  "en": "~€109 / room / night",
                  "fr": "~109 € / chambre / nuit",
                  "es": "~109 € / habitación / noche"
                },
                "rating": {
                  "en": "8.6/10 · Booking.com",
                  "fr": "8,6/10 · Booking.com",
                  "es": "8,6/10 · Booking.com"
                },
                "phone": "+34 972 483 038",
                "address": "Carrer del Nord, 2, 17001 Girona",
                "description": {
                  "en": "Stylish central 4-star hotel, ideal for exploring the historic streets on foot.",
                  "fr": "Hôtel 4 étoiles au cœur de la ville, idéal pour explorer les ruelles historiques à pied.",
                  "es": "Hotel de 4 estrellas con estilo en pleno centro, ideal para recorrer el casco histórico a pie."
                },
                "website": "https://www.hotelciutatdegirona.com/es",
                "priceSource": "https://www.booking.com/landmark/es/girona-cathedral.es.html",
                "ratingSource": "https://www.booking.com/hotel/es/ciutatdegerona.html",
                "distance": {
                  "en": "≈ 3 km to Mas Batlle · straight-line",
                  "fr": "≈ 3 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 3 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Hotel Palau de Bellavista Girona by URH",
                "price": {
                  "en": "~€85 / room / night",
                  "fr": "~85 € / chambre / nuit",
                  "es": "~85 € / habitación / noche"
                },
                "rating": {
                  "en": "8.4/10 · Booking.com",
                  "fr": "8,4/10 · Booking.com",
                  "es": "8,4/10 · Booking.com"
                },
                "phone": "+34 872 080 670",
                "address": "Pujada dels Polvorins, 1, 17004 Girona",
                "description": {
                  "en": "Quiet hilltop hotel with panoramic terrace and convenient parking; the walk uphill is steep.",
                  "fr": "Hôtel au calme sur les hauteurs, avec terrasse panoramique et parking pratique ; la montée à pied est raide.",
                  "es": "Hotel tranquilo en lo alto, con terraza panorámica y aparcamiento cómodo; la subida a pie es pronunciada."
                },
                "website": "https://www.urhbellavistagironahotel.com/es/",
                "priceSource": "https://es.hoteles.com/nh10817355/hoteles-en-palau-girona-espana/",
                "ratingSource": "https://www.booking.com/hotel/es/palau-de-bellavista.html",
                "distance": {
                  "en": "≈ 2.1 km to Mas Batlle · straight-line",
                  "fr": "≈ 2,1 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 2,1 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Best Western Premier CMC Girona",
                "price": {
                  "en": "~€83 / room / night",
                  "fr": "~83 € / chambre / nuit",
                  "es": "~83 € / habitación / noche"
                },
                "rating": {
                  "en": "8.2/10 · Booking.com",
                  "fr": "8,2/10 · Booking.com",
                  "es": "8,2/10 · Booking.com"
                },
                "phone": "+34 972 400 500",
                "address": "Carrer de Barcelona, 112, 17003 Girona",
                "description": {
                  "en": "Practical 4-star hotel with spacious rooms and wellness facilities, a little farther from the old town.",
                  "fr": "Hôtel 4 étoiles pratique, avec chambres spacieuses et espace bien-être, un peu plus éloigné du centre historique.",
                  "es": "Hotel práctico de 4 estrellas, con habitaciones amplias y zona de bienestar, algo más alejado del casco histórico."
                },
                "website": "https://hotelcmcgirona.com",
                "priceSource": "https://es.hoteles.com/nh10817355/hoteles-en-palau-girona-espana/",
                "ratingSource": "https://www.booking.com/hotel/es/solmeliagirona.html",
                "distance": {
                  "en": "≈ 2.7 km to Mas Batlle · straight-line",
                  "fr": "≈ 2,7 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 2,7 km hasta Mas Batlle · en línea recta"
                }
              }
            ]
          },
          {
            "title": {
              "en": "Rural stays in Sant Gregori",
              "fr": "Hébergements ruraux à Sant Gregori",
              "es": "Turismo rural en Sant Gregori"
            },
            "stays": [
              {
                "name": "Mas La Casassa",
                "price": {
                  "en": "~€130 / room / night",
                  "fr": "~130 € / chambre / nuit",
                  "es": "~130 € / habitación / noche"
                },
                "rating": {
                  "en": "9.3/10 · Booking.com",
                  "fr": "9,3/10 · Booking.com",
                  "es": "9,3/10 · Booking.com"
                },
                "phone": "+34 972 429 749",
                "address": "Camí del Veïnat de les Cases Noves, s/n, 17150 Sant Gregori",
                "description": {
                  "en": "Beautiful historic farmhouse with a pool and individual rooms, a peaceful choice close to Girona.",
                  "fr": "Belle masia historique avec piscine et chambres individuelles, un choix paisible près de Girona.",
                  "es": "Preciosa masía histórica con piscina y habitaciones individuales, una opción tranquila cerca de Girona."
                },
                "website": "https://www.maslacasassa.com",
                "priceSource": "https://www.booking.com/booking-home/city/es/san-gregorio.es.html",
                "ratingSource": "https://www.booking.com/booking-home/city/es/san-gregorio.es.html",
                "distance": {
                  "en": "≈ 6.6 km to Mas Batlle · straight-line",
                  "fr": "≈ 6,6 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 6,6 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Mas Gibert",
                "price": {
                  "en": "~€96 / night",
                  "fr": "~96 € / nuit",
                  "es": "~96 € / noche"
                },
                "rating": {
                  "en": "9.8/10 · Booking.com",
                  "fr": "9,8/10 · Booking.com",
                  "es": "9,8/10 · Booking.com"
                },
                "phone": "+34 972 428 846",
                "address": "Veïnat de l’Església, 17150 Sant Gregori",
                "description": {
                  "en": "Highly rated, intimate adults-only rural escape with a garden and pool.",
                  "fr": "Petit havre de paix rural réservé aux adultes, très bien noté, avec jardin et piscine.",
                  "es": "Pequeño refugio rural solo para adultos, muy bien valorado, con jardín y piscina."
                },
                "note": {
                  "en": "Adults only; confirm room price and occupancy directly.",
                  "fr": "Réservé aux adultes ; confirmez le tarif de la chambre et le nombre de personnes directement.",
                  "es": "Solo adultos; confirma directamente el precio y la ocupación de la habitación."
                },
                "website": "https://www.hotelesyo.com/mas-gibert/",
                "priceSource": "https://www.ruralgia.com/mas-gibert-h-1878903",
                "ratingSource": "https://www.booking.com/hotel/es/mas-gibert.es.html",
                "distance": {
                  "en": "≈ 9.4 km to Mas Batlle · straight-line",
                  "fr": "≈ 9,4 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 9,4 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Can Cua",
                "price": {
                  "en": "€350 / whole house / night",
                  "fr": "350 € / maison entière / nuit",
                  "es": "350 € / casa completa / noche"
                },
                "rating": {
                  "en": "4.4/5 · Google Maps",
                  "fr": "4,4/5 · Google Maps",
                  "es": "4,4/5 · Google Maps"
                },
                "phone": "+34 620 805 504",
                "address": "Can Cua, s/n, 17150 Sant Gregori",
                "description": {
                  "en": "Charming farmhouse for up to 12 guests with a pool, garden and sports facilities.",
                  "fr": "Masia de charme pour jusqu’à 12 personnes, avec piscine, jardin et équipements sportifs.",
                  "es": "Encantadora masía para hasta 12 personas, con piscina, jardín y zonas deportivas."
                },
                "note": {
                  "en": "Published standard price for the whole house, not an individual room.",
                  "fr": "Tarif standard publié pour la maison entière, et non pour une chambre individuelle.",
                  "es": "Tarifa estándar publicada de la casa completa, no de una habitación individual."
                },
                "website": "https://www.cancua.com",
                "priceSource": "https://www.valldellemena.cat/?action=show_record&allotjament_id=19&allotjamentcategory_id=3&language=spa&pagina_id=44&tool=llemena&tool_section=allotjament",
                "ratingSource": "https://turismoruralengirona.com/casas-rurales-girona/can-cua-2/",
                "distance": {
                  "en": "≈ 9.5 km to Mas Batlle · straight-line",
                  "fr": "≈ 9,5 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 9,5 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Mas Font",
                "price": {
                  "en": "€475 / whole house / day (excl. VAT)",
                  "fr": "475 € / maison entière / jour (hors TVA)",
                  "es": "475 € / casa completa / día (sin IVA)"
                },
                "rating": {
                  "en": "4.8/5 · Google Maps",
                  "fr": "4,8/5 · Google Maps",
                  "es": "4,8/5 · Google Maps"
                },
                "phone": "+34 639 333 301",
                "address": "Mas Font, Barri del Raval, s/n, 17150 Sant Gregori",
                "description": {
                  "en": "Restored country house with private pool, garden and lovely countryside views.",
                  "fr": "Masia restaurée avec piscine privée, jardin et belles vues sur la campagne.",
                  "es": "Masía restaurada con piscina privada, jardín y bonitas vistas al campo."
                },
                "note": {
                  "en": "The property's published daily price excludes VAT; ask for the final quote.",
                  "fr": "Le tarif journalier publié n’inclut pas la TVA ; demandez un devis final.",
                  "es": "El precio diario publicado no incluye el IVA; solicita el presupuesto final."
                },
                "website": "https://tofonamasfont.com",
                "priceSource": "https://tofonamasfont.com/es/allotjament-mas-font/",
                "ratingSource": "https://www.sensacionrural.es/casas-rurales-en-girona/mas-font_53336",
                "distance": {
                  "en": "≈ 10 km to Mas Batlle · straight-line",
                  "fr": "≈ 10 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 10 km hasta Mas Batlle · en línea recta"
                }
              },
              {
                "name": "Can Parés",
                "price": {
                  "en": "Contact for current price and availability",
                  "fr": "Demander le tarif et la disponibilité",
                  "es": "Consultar precio y disponibilidad"
                },
                "rating": {
                  "en": "4.9/5 · map listing (15 reviews)",
                  "fr": "4,9/5 · fiche cartographique (15 avis)",
                  "es": "4,9/5 · ficha de mapa (15 reseñas)"
                },
                "phone": "+34 696 047 256",
                "address": "Can Parés, s/n, 17150 Sant Gregori",
                "description": {
                  "en": "Peaceful rural guesthouse; Naturaki no longer lists it as available, so confirm directly before planning a stay.",
                  "fr": "Maison d’hôtes rurale au calme ; Naturaki ne la propose plus, vérifiez directement avant de prévoir un séjour.",
                  "es": "Casa rural tranquila; Naturaki ya no la ofrece, confirma directamente antes de planificar la estancia."
                },
                "note": {
                  "en": "The property has its own website and phone number. Its published tariff calendar is outdated; contact the property to confirm whether it is accepting bookings.",
                  "fr": "L’hébergement dispose de son propre site et numéro. Son calendrier tarifaire publié n’est pas à jour ; contactez-le pour confirmer les réservations.",
                  "es": "El alojamiento tiene su propia web y teléfono. Su calendario de tarifas publicado está desactualizado; contacta para confirmar que acepta reservas."
                },
                "website": "https://canparesrural.cat/es/contacta-con-nosotros/",
                "priceSource": "https://canparesrural.cat/es/tarifas/",
                "ratingSource": "https://www.google.com/maps/search/?api=1&query=Can+Par%C3%A9s+Sant+Gregori",
                "extraWebsite": "https://www.naturaki.com/es/canpares/",
                "distance": {
                  "en": "≈ 7.5 km to Mas Batlle · straight-line",
                  "fr": "≈ 7,5 km de Mas Batlle · à vol d’oiseau",
                  "es": "≈ 7,5 km hasta Mas Batlle · en línea recta"
                }
              }
            ]
          }
        ],
      },
      {
        q: { en: "How do I get to the venue?", es: "¿Cómo llego al lugar de la boda?", fr: "Comment rejoindre le lieu de la cérémonie ?" },
        a: {
          en: "Our wedding venue is Finca Mas Batlle, a beautiful Catalan masia just outside Girona.\nAddress: Carretera dels Àngels, km 0,2, 17241 La Creueta, Girona, Spain.\n[Open Mas Batlle in Google Maps](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8) to plan your journey by car or taxi.\nWedding buses will also be available from Girona. See [transport information in the Program](https://esther5565.github.io/EvaTanguyWedding/program.html#transport).",
          es: "La boda se celebrará en la Finca Mas Batlle, una preciosa masía catalana a las afueras de Girona.\nDirección: Carretera dels Àngels, km 0,2, 17241 La Creueta, Girona, España.\n[Ver Mas Batlle en Google Maps](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8) para planificar el trayecto en coche o taxi.\nTambién habrá autobuses para la boda desde Girona. Consulta la [información sobre el transporte en el Programa](https://esther5565.github.io/EvaTanguyWedding/program.html#transport).",
          fr: "Notre mariage aura lieu à la Finca Mas Batlle, une magnifique masia catalane aux portes de Girona.\nAdresse : Carretera dels Àngels, km 0,2, 17241 La Creueta, Girona, Espagne.\n[Voir Mas Batlle sur Google Maps](https://maps.app.goo.gl/BcDh3CsVcmZQUS7t8) pour préparer votre trajet en voiture ou en taxi.\nDes navettes seront également disponibles depuis Girona. Consultez les [informations sur le transport dans le Programme](https://esther5565.github.io/EvaTanguyWedding/program.html#transport).",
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
          en: "Please visit your [Program page](https://esther5565.github.io/EvaTanguyWedding/program.html) for your arrival time, the day's schedule and the wedding venue address.\nTo make your journey easier, buses will be available from Girona to Mas Batlle. You’ll also find [transport information](https://esther5565.github.io/EvaTanguyWedding/program.html#transport) in the Program, with departure times and pick-up locations to be confirmed.",
          es: "Consulta tu [página del Programa](https://esther5565.github.io/EvaTanguyWedding/program.html) para conocer la hora de llegada, el horario del día y la dirección del lugar de la boda.\nPara facilitaros el desplazamiento, habrá autobuses desde Girona hasta Mas Batlle. También encontrarás la [información sobre el transporte](https://esther5565.github.io/EvaTanguyWedding/program.html#transport) en el Programa, con los horarios de salida y puntos de recogida pendientes de confirmar.",
          fr: "Consultez votre [page Programme](https://esther5565.github.io/EvaTanguyWedding/program.html) pour connaître votre heure d’arrivée, le déroulement de la journée et l’adresse du lieu du mariage.\nPour faciliter votre trajet, des navettes seront disponibles de Girona jusqu’à Mas Batlle. Vous trouverez également les [informations sur le transport](https://esther5565.github.io/EvaTanguyWedding/program.html#transport) dans le Programme, avec les horaires de départ et les points de rendez-vous à confirmer.",
        },
      },
      {
        q: { en: "What is the dress code?", es: "¿Cuál es el código de vestimenta?", fr: "Quel est le code vestimentaire ?" },
        a: {
          en: "Think Spanish wedding chic: modern, elegant attire with a festive touch. Feel free to embrace colour and celebrate in style.\nOne golden rule: please do not wear white — that colour is reserved for the bride.",
          es: "Una boda al más puro estilo español: chic, moderna y elegante, con un toque festivo. Apostad por el color y venid a celebrar con estilo.\nUna regla de oro: nada de blanco, por favor; ese color está reservado para la novia.",
          fr: "Place à l’élégance à l’espagnole : des tenues chics, modernes et raffinées, avec une touche festive. Osez la couleur et venez célébrer cette journée avec style.\nUne règle d’or : pas de blanc, s’il vous plaît — cette couleur est réservée à la mariée.",
        },
      },
      {
        q: { en: "How is the weather?", es: "¿Qué tiempo hará?", fr: "Quel temps fera-t-il ?" },
        a: {
          en: "We’re hoping for a beautiful late-September day in Girona! Weather permitting, we plan to celebrate part of our wedding outdoors at Mas Batlle. If the rain joins us, don’t worry — the venue has an indoor space where we can continue the celebrations in comfort. We recommend bringing a light layer for the evening.",
          es: "¡Esperamos disfrutar de un precioso día de finales de septiembre en Girona! Si el tiempo acompaña, celebraremos parte de nuestra boda al aire libre en Mas Batlle. Si nos acompaña la lluvia, no os preocupéis: la finca cuenta con un espacio interior donde podremos seguir celebrando cómodamente. Os recomendamos llevar una prenda ligera de abrigo para la noche.",
          fr: "Nous espérons profiter d’une belle journée de fin septembre à Girona ! Si le temps le permet, une partie de notre mariage se déroulera en plein air à Mas Batlle. Si la pluie s’invite, pas d’inquiétude : le domaine dispose d’un espace intérieur où nous pourrons poursuivre les festivités confortablement. Nous vous conseillons de prévoir une veste légère pour la soirée.",
        },
        weather: true,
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
          en: "We’ve already been in touch about dietary requirements and allergies, so we should have the information you shared with us. If you have any doubts or need to update anything, please message Eva or Tanguy directly before the RSVP deadline{{RSVP_DEADLINE}}, so we can make sure the caterer has the correct information.",
          es: "Ya nos hemos puesto en contacto con vosotros para conocer vuestras necesidades alimentarias y alergias, así que deberíamos tener la información que nos facilitasteis. Si tenéis alguna duda o necesitáis actualizar algún dato, escribid directamente a Eva o Tanguy antes de la fecha límite de confirmación de asistencia{{RSVP_DEADLINE}}, para que podamos transmitir la información correcta al equipo de catering.",
          fr: "Nous vous avons déjà contactés au sujet de vos régimes alimentaires et de vos allergies, et nous devrions donc avoir les informations que vous nous avez transmises. Si vous avez un doute ou souhaitez modifier une information, merci d’envoyer un message directement à Eva ou Tanguy avant la date limite de réponse{{RSVP_DEADLINE}}, afin que nous puissions transmettre les bonnes informations au traiteur.",
        },
      },
      {
        q: { en: "Will there be vegetarian or vegan options?", es: "¿Habrá opciones vegetarianas o veganas?", fr: "Y aura-t-il des options végétariennes ou véganes ?" },
        a: {
          en: "Absolutely! We’ll be happy to accommodate vegetarian and vegan dietary preferences for guests who have let us know their needs. Please make sure Eva or Tanguy are aware of your requirements before the RSVP deadline{{RSVP_DEADLINE}}. We won’t be able to make changes once that date has passed, and we want everyone to be able to enjoy their meal!",
          es: "¡Por supuesto! Habrá opciones vegetarianas y veganas para quienes nos hayan comunicado sus preferencias alimentarias. Aseguraos de informar a Eva o Tanguy de vuestras necesidades antes de la fecha límite de confirmación de asistencia{{RSVP_DEADLINE}}. Una vez pasada esa fecha, no podremos hacer cambios en el menú y queremos que todo el mundo pueda disfrutar de la comida.",
          fr: "Bien sûr ! Nous serons ravis de prévoir des options végétariennes et véganes pour les personnes qui nous ont informés de leurs préférences alimentaires. Merci de vous assurer d’avoir informé Eva ou Tanguy de vos besoins avant la date limite de réponse{{RSVP_DEADLINE}}. Une fois cette date passée, nous ne pourrons plus modifier les menus, et nous tenons à ce que chacun puisse profiter du repas !",
        },
      },
      {
        q: { en: "Will drinks be served?", es: "¿Se servirán bebidas?", fr: "Des boissons seront-elles servies ?" },
        a: {
          en: "Of course! Drinks will be served throughout the wedding, from the first toast to the end of the celebrations. When the party gets underway, there will be an open bar and a few snacks to keep you going between dances. Here’s to a wonderful day together!",
          es: "¡Por supuesto! Habrá bebidas durante toda la boda, desde el primer brindis hasta el final de la celebración. Durante la fiesta disfrutaremos de barra libre y también habrá algo de picar para reponer fuerzas entre baile y baile. ¡Brindemos por un día inolvidable!",
          fr: "Bien sûr ! Des boissons seront servies tout au long du mariage, du premier toast jusqu’à la fin des festivités. Pendant la soirée, vous pourrez profiter d’un bar à volonté, et quelques en-cas seront également proposés pour reprendre des forces entre deux danses. Trinquons à cette belle journée ensemble !",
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
          en: "As much as we love your little ones, we’ve chosen to make our wedding an adults-only celebration. With loud music and a lively party atmosphere, we feel the festivities will be better suited to adults.\nUnfortunately, we won’t be able to welcome children or provide a childcare service on the day. Thank you for your understanding — we hope you can enjoy this special celebration with us!",
          es: "Aunque queremos mucho a vuestros peques, hemos decidido que nuestra boda sea una celebración exclusiva para adultos. Con música alta y un ambiente muy festivo, creemos que la celebración será más adecuada para los adultos.\nLamentablemente, no podremos recibir a niños ni ofrecer un servicio de cuidado infantil ese día. Muchas gracias por vuestra comprensión. ¡Esperamos que podáis disfrutar con nosotros de esta celebración tan especial!",
          fr: "Même si nous adorons vos petits bouts, nous avons choisi de réserver notre mariage aux adultes. Avec une musique forte et une ambiance festive, nous pensons que la fête sera davantage adaptée aux adultes.\nMalheureusement, nous ne pourrons pas accueillir les enfants ni proposer de service de garde ce jour-là. Merci de votre compréhension — nous espérons que vous pourrez profiter de cette belle célébration avec nous !",
        },
      },
      {
        q: { en: "Can I bring a +1?", es: "¿Puedo traer un acompañante (+1)?", fr: "Puis-je venir accompagné(e) (+1) ?" },
        a: {
          en: "If your invitation includes a +1, you’ll see the option to add them when you confirm your attendance on the RSVP page. As Mas Batlle has limited capacity, we’ve carefully planned our guest list, including all allocated plus-ones.\nIf the +1 option does not appear, please do not bring an additional guest. Thank you so much for your understanding and for helping us make this day special for everyone!",
          es: "Si vuestra invitación incluye un acompañante (+1), al confirmar vuestra asistencia en la página RSVP aparecerá la opción de añadirlo. Como el aforo de Mas Batlle es limitado, hemos organizado cuidadosamente la lista de invitados, contando también a todos los acompañantes previstos.\nSi no aparece la opción de añadir un +1, os pedimos que no traigáis a ningún invitado adicional. Muchas gracias por vuestra comprensión y por ayudarnos a que este día sea especial para todos.",
          fr: "Si votre invitation comprend un accompagnant (+1), vous pourrez l’ajouter lorsque vous confirmerez votre présence sur la page RSVP. La capacité d’accueil de Mas Batlle étant limitée, nous avons soigneusement établi notre liste d’invités en tenant compte de tous les accompagnants prévus.\nSi l’option +1 ne s’affiche pas, merci de ne pas venir avec un invité supplémentaire. Merci beaucoup de votre compréhension et de nous aider à faire de cette journée un moment spécial pour tous !",
        },
      },
      {
        q: { en: "Can I take photos?", es: "¿Puedo hacer fotos?", fr: "Puis-je prendre des photos ?" },
        a: {
          en: "Absolutely! You’re more than welcome to capture your favourite moments throughout the wedding. We’d love for you to share your photos on the [Moments page](https://esther5565.github.io/EvaTanguyWedding/moments.html) so that everyone can relive the day together.\nWe’ll also have a photographer there to capture the special memories, so feel free to put your phone away, be present and simply enjoy the celebration with us!",
          es: "¡Por supuesto! Podéis capturar vuestros momentos favoritos durante toda la boda. Nos encantará que compartáis vuestras fotos en la [página Momentos](https://esther5565.github.io/EvaTanguyWedding/moments.html) para que todos podamos revivir ese día juntos.\nTambién contaremos con un fotógrafo para inmortalizar los momentos especiales, así que podéis guardar el móvil, vivir el momento y disfrutar de la celebración con nosotros.",
          fr: "Bien sûr ! N’hésitez pas à immortaliser vos moments préférés tout au long du mariage. Nous serons ravis que vous partagiez vos photos sur la [page Moments](https://esther5565.github.io/EvaTanguyWedding/moments.html) afin que nous puissions tous revivre cette belle journée ensemble.\nUn photographe sera également présent pour capturer ces précieux souvenirs, alors n’hésitez pas à ranger votre téléphone, à profiter de l’instant et à savourer la fête avec nous !",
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
          en: "Rather than a traditional gift list, we’ve chosen a honeymoon fund to help us make more wonderful memories together. If you’d like to contribute, you’re welcome to give in cash on the wedding day or by bank transfer.\nFor privacy and security, please contact Eva or Tanguy directly for our bank details. Thank you for helping us begin our next adventure!",
          es: "En lugar de una lista de regalos tradicional, hemos optado por un fondo para nuestra luna de miel, para seguir creando recuerdos inolvidables juntos. Si os apetece contribuir, podéis hacerlo en efectivo el día de la boda o mediante transferencia bancaria.\nPor privacidad y seguridad, escribid directamente a Eva o Tanguy para recibir nuestros datos bancarios. ¡Gracias por ayudarnos a comenzar nuestra próxima aventura!",
          fr: "Plutôt qu’une liste de mariage traditionnelle, nous avons choisi une cagnotte pour notre voyage de noces, afin de continuer à créer de merveilleux souvenirs ensemble. Si vous souhaitez y participer, vous pouvez le faire en espèces le jour du mariage ou par virement bancaire.\nPar souci de confidentialité et de sécurité, contactez directement Eva ou Tanguy pour obtenir nos coordonnées bancaires. Merci de nous aider à commencer cette nouvelle aventure !",
        },
      },
      {
        q: { en: "Is a gift expected?", es: "¿Es necesario hacer un regalo?", fr: "Un cadeau est-il attendu ?" },
        a: {
          en: "Your presence is the greatest gift we could ask for. We know that some of you will be travelling from far away, and the time, effort and expense of joining us already mean so much.\nIf you’d like to give us something, any contribution to our honeymoon fund, including a cash gift on the day, will be received with heartfelt gratitude. There is absolutely no obligation. The most important thing for us is to share this special day with you!",
          es: "Vuestra presencia es el mejor regalo que podríamos recibir. Sabemos que algunos venís de muy lejos y valoramos muchísimo el tiempo, el esfuerzo y los gastos que supone acompañarnos.\nSi os apetece hacernos un regalo, agradeceremos de corazón cualquier aportación a nuestra luna de miel, también en efectivo el día de la boda. No es en absoluto una obligación. ¡Lo más importante para nosotros es compartir este día tan especial con vosotros!",
          fr: "Votre présence est le plus beau cadeau que nous puissions recevoir. Nous savons que certains d’entre vous viennent de loin, et le temps, les efforts et les frais que cela représente nous touchent énormément.\nSi vous souhaitez nous offrir quelque chose, toute contribution à notre cagnotte de voyage de noces, y compris en espèces le jour du mariage, sera accueillie avec beaucoup de gratitude. Ce n’est en aucun cas une obligation. Le plus important pour nous est de partager cette journée si spéciale avec vous !",
        },
      },
    ],
  },
];
