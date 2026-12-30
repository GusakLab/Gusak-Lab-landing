import type { Policy } from "../components/PolicyView";

// Privacy policy of The Puzzle Scroll (iOS and Android, repository KMP-Elder-puzzle-scroll).
// Served at /<locale>/puzzle-scroll/privacy-policy/ and, for links already in the stores, at
// /<locale>/privacy-policy/. Keep it in step with what the game does: Firebase anonymous sign-in,
// Firestore leaderboards and XP, Firebase Analytics, Crashlytics, Remote Config, AdMob (banner,
// interstitial, rewarded; Apple tracking prompt on iOS), RevenueCat purchases and subscriptions.

export const LOCALES = ["en-US", "uk", "de-DE", "es-ES", "fr-FR", "nl-NL", "pt-PT"] as const;
export type Locale = (typeof LOCALES)[number];

export const LANGUAGE_NAMES: Record<Locale, string> = {
  "en-US": "English",
  uk: "Українська",
  "de-DE": "Deutsch",
  "es-ES": "Español",
  "fr-FR": "Français",
  "nl-NL": "Nederlands",
  "pt-PT": "Português",
};

const PARTNERS = "https://policies.google.com/technologies/partner-sites";
const GOOGLE = "https://policies.google.com/privacy";
const REVENUECAT = "https://www.revenuecat.com/privacy";
const EMAIL = "contacts@gusaklab.com";

export const POLICIES: Record<Locale, Policy> = {
  "en-US": {
    pageTitle: "Privacy Policy for The Puzzle Scroll",
    lastUpdatedLabel: "Last Updated:",
    lastUpdatedValue: "December 30, 2026",
    sections: [
      {
        title: "1. Who We Are",
        body: [
          "The Puzzle Scroll is a puzzle game for iOS and Android made by GUSAK LAB LLC (\"we\", \"us\"). This Privacy Policy explains what information the game collects, why, and what choices you have.",
        ],
      },
      {
        title: "2. Your Game Account",
        body: [
          "When you first open the game, it signs you in anonymously with Firebase Authentication and gets a random user ID. We never ask for your name, email address or phone number.",
          "This ID keeps your progress, scores and purchases together.",
        ],
      },
      {
        title: "3. Leaderboards and Experience Points",
        body: [
          "To run the leaderboards and the experience (XP) features, the game stores the following with your user ID in Google Cloud Firestore: your best score and monthly best, the nickname you choose (if you set one), your daily XP and XP boosts used, the device model and the time of each update.",
          "Other players see your nickname and score on the leaderboards. Please do not use your real name or other personal details as a nickname.",
        ],
      },
      {
        title: "4. Analytics, Crash Reports and Remote Settings",
        body: [
          "Google Analytics for Firebase receives events about how the game is played (for example, a puzzle started or solved, a purchase screen opened) with technical information: an app instance identifier, app version, device model, operating system, language, and the country or region derived from your IP address.",
          "Firebase Crashlytics sends a report when the game crashes: the device model, operating system and app version, and the state of the app at the moment of the crash.",
          "Firebase Remote Config lets us adjust the game, for example its difficulty or offers, without an update.",
          "We use this information to improve the game and fix problems. We do not sell it.",
        ],
      },
      {
        title: "5. Advertising (Google AdMob)",
        body: [
          "The game shows ads from Google AdMob: banners, ads between puzzles, and rewarded ads you choose to watch. The \"No Ads\" purchase removes the ads that you did not choose to watch.",
          "To show and measure ads and to prevent fraud, AdMob may collect your device's advertising identifier (IDFA on iOS, the Android Advertising ID), IP address, device information and how you interact with ads.",
          "In the European Economic Area, the United Kingdom and Switzerland the game shows Google's consent form at the first launch, and no ads are requested before you answer it. Ads are personalised only if you agree; otherwise AdMob shows non-personalised ads. You can change your choice at any time in the game's Settings > Privacy settings.",
          "On iOS the game asks for permission to track with Apple's prompt; ads are personalised only if you allow it. You can change this in Settings > Privacy & Security > Tracking. On Android you can reset or delete your advertising ID and limit personalised ads in Settings > Google > Ads.",
          `How Google uses information from apps that use its services: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Purchases and Subscriptions",
        body: [
          "Payments are processed by the Apple App Store or Google Play. We never receive your card or bank details.",
          `We use RevenueCat to keep track of what you have bought and of active subscriptions. RevenueCat receives your anonymous user ID and the purchase records from the store. RevenueCat's privacy policy: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Who We Share Information With",
        body: [
          "We do not sell your information. It is processed by our service providers, Google (Firebase and AdMob) and RevenueCat, as described above, and disclosed otherwise only if the law requires it.",
          `Google's Privacy Policy: ${GOOGLE}`,
        ],
      },
      {
        title: "8. How Long It Is Kept",
        body: [
          "Your progress, scores and nickname are kept while you play and until you ask us to delete them. Analytics data is deleted after no more than 14 months and crash reports after about 90 days. Data on your device stays until you delete the game.",
        ],
      },
      {
        title: "9. Your Rights",
        body: [
          `Depending on where you live, you may have the right to access, correct or delete information about you and to object to its use. Write to ${EMAIL} with your nickname (if you have one) and we will help. You can also reset your device's advertising identifier or delete the game.`,
        ],
      },
      {
        title: "10. Children",
        body: [
          "The game is made for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with such information, contact us and we will delete it.",
        ],
      },
      {
        title: "11. Changes to This Policy",
        body: [
          "We may update this Privacy Policy when the game changes. The new version is posted on this page with a new date.",
        ],
      },
      {
        title: "12. Contact Us",
        body: ["GUSAK LAB LLC", `Email: ${EMAIL}`],
      },
    ],
  },

  uk: {
    pageTitle: "Політика конфіденційності The Puzzle Scroll",
    lastUpdatedLabel: "Оновлено:",
    lastUpdatedValue: "30 грудня 2026 р.",
    sections: [
      {
        title: "1. Хто ми",
        body: [
          "The Puzzle Scroll — гра-головоломка для iOS і Android від GUSAK LAB LLC («ми»). Ця політика пояснює, які дані збирає гра, навіщо, і що ви можете вибрати.",
        ],
      },
      {
        title: "2. Ваш ігровий обліковий запис",
        body: [
          "Під час першого запуску гра анонімно входить через Firebase Authentication і отримує випадковий ідентифікатор користувача. Ми ніколи не питаємо ваше ім'я, електронну пошту чи номер телефону.",
          "Цей ідентифікатор пов'язує ваш поступ, рекорди й покупки.",
        ],
      },
      {
        title: "3. Таблиці рекордів і досвід",
        body: [
          "Для таблиць рекордів і досвіду (XP) гра зберігає разом із вашим ідентифікатором у Google Cloud Firestore: найкращий рахунок і рекорд місяця, нікнейм (якщо ви його задали), денний досвід і використані бусти, модель пристрою та час кожного оновлення.",
          "Інші гравці бачать ваш нікнейм і рахунок у таблицях рекордів. Не використовуйте як нікнейм своє справжнє ім'я чи інші особисті дані.",
        ],
      },
      {
        title: "4. Аналітика, звіти про збої та віддалені налаштування",
        body: [
          "Google Analytics for Firebase отримує події про те, як грають у гру (наприклад, головоломку почато чи розв'язано, відкрито екран покупки), разом із технічними даними: ідентифікатором встановлення, версією застосунку, моделлю пристрою, операційною системою, мовою, а також країною чи регіоном, визначеними за IP-адресою.",
          "Firebase Crashlytics надсилає звіт, коли гра аварійно закривається: модель пристрою, операційну систему, версію застосунку і стан застосунку в момент збою.",
          "Firebase Remote Config дозволяє нам налаштовувати гру, наприклад складність чи пропозиції, без оновлення.",
          "Ми використовуємо ці дані, щоб покращувати гру й виправляти помилки. Ми їх не продаємо.",
        ],
      },
      {
        title: "5. Реклама (Google AdMob)",
        body: [
          "Гра показує рекламу Google AdMob: банери, рекламу між головоломками та рекламу з винагородою, яку ви вирішуєте переглянути самі. Покупка «No Ads» прибирає рекламу, яку ви не обирали.",
          "Щоб показувати й вимірювати рекламу та запобігати шахрайству, AdMob може збирати рекламний ідентифікатор пристрою (IDFA на iOS, Android Advertising ID), IP-адресу, дані про пристрій і про вашу взаємодію з рекламою.",
          "У Європейській економічній зоні, Великій Британії та Швейцарії під час першого запуску гра показує форму згоди Google, і жодна реклама не запитується, доки ви не відповісте. Персоналізована реклама показується лише якщо ви погодилися; інакше AdMob показує неперсоналізовану. Змінити вибір можна будь-коли в Налаштуваннях гри > Налаштування приватності.",
          "На iOS гра запитує дозвіл на стеження через запит Apple; реклама персоналізується лише якщо ви дозволили. Змінити це можна в Параметри > Приватність і безпека > Відстежування. На Android рекламний ідентифікатор можна скинути чи видалити й обмежити персоналізовану рекламу в Налаштування > Google > Реклама.",
          `Як Google використовує дані із застосунків, що користуються його сервісами: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Покупки й підписки",
        body: [
          "Оплату обробляє Apple App Store або Google Play. Ми ніколи не отримуємо даних вашої картки чи банку.",
          `Щоб знати, що ви купили, і які підписки активні, ми використовуємо RevenueCat. Він отримує ваш анонімний ідентифікатор і записи про покупки від магазину. Політика конфіденційності RevenueCat: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Кому ми передаємо дані",
        body: [
          "Ми не продаємо ваші дані. Їх обробляють наші постачальники послуг — Google (Firebase і AdMob) та RevenueCat, як описано вище; іншим — лише якщо цього вимагає закон.",
          `Політика конфіденційності Google: ${GOOGLE}`,
        ],
      },
      {
        title: "8. Скільки зберігаються дані",
        body: [
          "Поступ, рекорди й нікнейм зберігаються, поки ви граєте, і доки ви не попросите їх видалити. Дані аналітики видаляються не пізніше ніж за 14 місяців, звіти про збої — приблизно за 90 днів. Дані на вашому пристрої лишаються, доки ви не видалите гру.",
        ],
      },
      {
        title: "9. Ваші права",
        body: [
          `Залежно від того, де ви живете, ви можете мати право отримати, виправити чи видалити дані про вас і заперечити проти їх використання. Напишіть на ${EMAIL}, вказавши нікнейм (якщо він є), і ми допоможемо. Також можна скинути рекламний ідентифікатор пристрою або видалити гру.`,
        ],
      },
      {
        title: "10. Діти",
        body: [
          "Гру створено для широкої аудиторії, вона не орієнтована на дітей до 13 років. Ми свідомо не збираємо особисті дані дітей до 13 років. Якщо ви вважаєте, що дитина надала нам такі дані, напишіть нам, і ми їх видалимо.",
        ],
      },
      {
        title: "11. Зміни цієї політики",
        body: [
          "Ми можемо оновлювати цю політику, коли змінюється гра. Нова версія з'являється на цій сторінці з новою датою.",
        ],
      },
      {
        title: "12. Зв'язок із нами",
        body: ["GUSAK LAB LLC", `Ел. пошта: ${EMAIL}`],
      },
    ],
  },

  "de-DE": {
    pageTitle: "Datenschutzerklärung für The Puzzle Scroll",
    lastUpdatedLabel: "Zuletzt aktualisiert:",
    lastUpdatedValue: "30. Dezember 2026",
    sections: [
      {
        title: "1. Wer wir sind",
        body: [
          "The Puzzle Scroll ist ein Puzzlespiel für iOS und Android von GUSAK LAB LLC („wir“). Diese Datenschutzerklärung erläutert, welche Informationen das Spiel erfasst, wozu, und welche Wahlmöglichkeiten Sie haben.",
        ],
      },
      {
        title: "2. Ihr Spielkonto",
        body: [
          "Beim ersten Start meldet das Spiel Sie anonym über Firebase Authentication an und erhält eine zufällige Benutzer-ID. Wir fragen nie nach Ihrem Namen, Ihrer E-Mail-Adresse oder Telefonnummer.",
          "Diese ID hält Ihren Spielfortschritt, Ihre Punktzahlen und Käufe zusammen.",
        ],
      },
      {
        title: "3. Bestenlisten und Erfahrungspunkte",
        body: [
          "Für die Bestenlisten und die Erfahrungspunkte (XP) speichert das Spiel mit Ihrer Benutzer-ID in Google Cloud Firestore: Ihre beste Punktzahl und Monatsbestleistung, den von Ihnen gewählten Spitznamen (falls festgelegt), Ihre täglichen XP und genutzten XP-Boosts, das Gerätemodell und den Zeitpunkt jeder Aktualisierung.",
          "Andere Spieler sehen Ihren Spitznamen und Ihre Punktzahl in den Bestenlisten. Bitte verwenden Sie nicht Ihren echten Namen oder andere persönliche Angaben als Spitznamen.",
        ],
      },
      {
        title: "4. Analysen, Absturzberichte und Ferneinstellungen",
        body: [
          "Google Analytics for Firebase erhält Ereignisse darüber, wie das Spiel gespielt wird (zum Beispiel ein Puzzle begonnen oder gelöst, ein Kaufbildschirm geöffnet), mit technischen Informationen: einer App-Instanz-ID, App-Version, Gerätemodell, Betriebssystem, Sprache sowie Land oder Region, abgeleitet aus Ihrer IP-Adresse.",
          "Firebase Crashlytics sendet einen Bericht, wenn das Spiel abstürzt: Gerätemodell, Betriebssystem und App-Version sowie den Zustand der App im Moment des Absturzes.",
          "Mit Firebase Remote Config können wir das Spiel, etwa den Schwierigkeitsgrad oder Angebote, ohne Update anpassen.",
          "Wir nutzen diese Informationen, um das Spiel zu verbessern und Fehler zu beheben. Wir verkaufen sie nicht.",
        ],
      },
      {
        title: "5. Werbung (Google AdMob)",
        body: [
          "Das Spiel zeigt Werbung von Google AdMob: Banner, Werbung zwischen Puzzles und Videos mit Belohnung, die Sie freiwillig ansehen. Der Kauf „No Ads“ entfernt die Werbung, die Sie nicht selbst gewählt haben.",
          "Um Werbung anzuzeigen und zu messen und Betrug zu verhindern, kann AdMob die Werbe-ID Ihres Geräts (IDFA unter iOS, die Android-Werbe-ID), IP-Adresse, Geräteinformationen und Ihre Interaktionen mit Werbung erfassen.",
          "Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz zeigt das Spiel beim ersten Start das Einwilligungsformular von Google, und vor Ihrer Antwort wird keine Werbung angefordert. Personalisierte Werbung gibt es nur, wenn Sie zustimmen; andernfalls zeigt AdMob nicht personalisierte Werbung. Ihre Wahl können Sie jederzeit in den Einstellungen des Spiels > Datenschutzeinstellungen ändern.",
          "Unter iOS fragt das Spiel mit Apples Abfrage um Erlaubnis für das Tracking; personalisierte Werbung gibt es nur, wenn Sie zustimmen. Ändern können Sie dies unter Einstellungen > Datenschutz & Sicherheit > Tracking. Unter Android können Sie Ihre Werbe-ID zurücksetzen oder löschen und personalisierte Werbung unter Einstellungen > Google > Werbung einschränken.",
          `Wie Google Informationen aus Apps verwendet, die seine Dienste nutzen: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Käufe und Abonnements",
        body: [
          "Zahlungen werden vom Apple App Store oder von Google Play abgewickelt. Wir erhalten niemals Ihre Karten- oder Bankdaten.",
          `Wir verwenden RevenueCat, um Ihre Käufe und aktiven Abonnements zu verwalten. RevenueCat erhält Ihre anonyme Benutzer-ID und die Kaufbelege des Stores. Datenschutzerklärung von RevenueCat: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. An wen wir Informationen weitergeben",
        body: [
          "Wir verkaufen Ihre Daten nicht. Sie werden von unseren Dienstleistern Google (Firebase und AdMob) und RevenueCat wie oben beschrieben verarbeitet und darüber hinaus nur offengelegt, wenn das Gesetz es verlangt.",
          `Datenschutzerklärung von Google: ${GOOGLE}`,
        ],
      },
      {
        title: "8. Wie lange Daten gespeichert werden",
        body: [
          "Fortschritt, Punktzahlen und Spitzname werden gespeichert, solange Sie spielen und bis Sie uns um Löschung bitten. Analysedaten werden nach höchstens 14 Monaten gelöscht, Absturzberichte nach etwa 90 Tagen. Daten auf Ihrem Gerät bleiben, bis Sie das Spiel löschen.",
        ],
      },
      {
        title: "9. Ihre Rechte",
        body: [
          `Je nach Wohnort haben Sie möglicherweise das Recht auf Auskunft, Berichtigung oder Löschung Ihrer Daten und auf Widerspruch gegen ihre Verwendung. Schreiben Sie an ${EMAIL} mit Ihrem Spitznamen (falls vorhanden), und wir helfen Ihnen. Sie können auch die Werbe-ID Ihres Geräts zurücksetzen oder das Spiel löschen.`,
        ],
      },
      {
        title: "10. Kinder",
        body: [
          "Das Spiel richtet sich an ein allgemeines Publikum und nicht an Kinder unter 13 Jahren. Wir erfassen wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren. Wenn Sie glauben, dass ein Kind uns solche Daten übermittelt hat, kontaktieren Sie uns, und wir löschen sie.",
        ],
      },
      {
        title: "11. Änderungen dieser Erklärung",
        body: [
          "Wir können diese Datenschutzerklärung aktualisieren, wenn sich das Spiel ändert. Die neue Fassung wird auf dieser Seite mit neuem Datum veröffentlicht.",
        ],
      },
      {
        title: "12. Kontakt",
        body: ["GUSAK LAB LLC", `E-Mail: ${EMAIL}`],
      },
    ],
  },

  "es-ES": {
    pageTitle: "Política de privacidad de The Puzzle Scroll",
    lastUpdatedLabel: "Última actualización:",
    lastUpdatedValue: "30 de diciembre de 2026",
    sections: [
      {
        title: "1. Quiénes somos",
        body: [
          "The Puzzle Scroll es un juego de puzles para iOS y Android creado por GUSAK LAB LLC («nosotros»). Esta Política de privacidad explica qué información recopila el juego, para qué y qué opciones tienes.",
        ],
      },
      {
        title: "2. Tu cuenta de juego",
        body: [
          "La primera vez que abres el juego, este inicia sesión de forma anónima con Firebase Authentication y obtiene un ID de usuario aleatorio. Nunca te pedimos tu nombre, correo electrónico ni número de teléfono.",
          "Este ID mantiene unidos tu progreso, tus puntuaciones y tus compras.",
        ],
      },
      {
        title: "3. Clasificaciones y puntos de experiencia",
        body: [
          "Para las clasificaciones y la experiencia (XP), el juego guarda con tu ID de usuario en Google Cloud Firestore: tu mejor puntuación y la mejor del mes, el apodo que elijas (si lo eliges), tu XP diaria y los potenciadores de XP usados, el modelo del dispositivo y la hora de cada actualización.",
          "Otros jugadores ven tu apodo y tu puntuación en las clasificaciones. No uses tu nombre real ni otros datos personales como apodo.",
        ],
      },
      {
        title: "4. Analítica, informes de errores y ajustes remotos",
        body: [
          "Google Analytics for Firebase recibe eventos sobre cómo se juega (por ejemplo, un puzle empezado o resuelto, una pantalla de compra abierta) con información técnica: un identificador de instancia de la app, la versión de la app, el modelo del dispositivo, el sistema operativo, el idioma y el país o región según tu dirección IP.",
          "Firebase Crashlytics envía un informe cuando el juego se cierra por un error: el modelo del dispositivo, el sistema operativo, la versión de la app y el estado de la app en ese momento.",
          "Firebase Remote Config nos permite ajustar el juego, por ejemplo su dificultad u ofertas, sin una actualización.",
          "Usamos esta información para mejorar el juego y corregir problemas. No la vendemos.",
        ],
      },
      {
        title: "5. Publicidad (Google AdMob)",
        body: [
          "El juego muestra anuncios de Google AdMob: banners, anuncios entre puzles y anuncios con recompensa que decides ver. La compra «No Ads» elimina los anuncios que no has elegido ver.",
          "Para mostrar y medir anuncios y evitar fraudes, AdMob puede recopilar el identificador de publicidad de tu dispositivo (IDFA en iOS, el ID de publicidad de Android), la dirección IP, información del dispositivo y cómo interactúas con los anuncios.",
          "En el Espacio Económico Europeo, el Reino Unido y Suiza, el juego muestra el formulario de consentimiento de Google en el primer inicio y no se solicita ningún anuncio antes de que respondas. Los anuncios solo se personalizan si aceptas; de lo contrario, AdMob muestra anuncios no personalizados. Puedes cambiar tu elección en cualquier momento en Ajustes del juego > Ajustes de privacidad.",
          "En iOS el juego pide permiso de seguimiento con el aviso de Apple; los anuncios solo se personalizan si lo permites. Puedes cambiarlo en Ajustes > Privacidad y seguridad > Rastreo. En Android puedes restablecer o eliminar tu ID de publicidad y limitar los anuncios personalizados en Ajustes > Google > Anuncios.",
          `Cómo usa Google la información de las apps que utilizan sus servicios: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Compras y suscripciones",
        body: [
          "Los pagos los procesa Apple App Store o Google Play. Nunca recibimos los datos de tu tarjeta ni de tu banco.",
          `Usamos RevenueCat para saber qué has comprado y qué suscripciones están activas. RevenueCat recibe tu ID de usuario anónimo y los registros de compra de la tienda. Política de privacidad de RevenueCat: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Con quién compartimos información",
        body: [
          "No vendemos tu información. La tratan nuestros proveedores de servicios, Google (Firebase y AdMob) y RevenueCat, como se describe arriba, y solo se divulga de otro modo si la ley lo exige.",
          `Política de privacidad de Google: ${GOOGLE}`,
        ],
      },
      {
        title: "8. Cuánto tiempo se conserva",
        body: [
          "Tu progreso, puntuaciones y apodo se conservan mientras juegas y hasta que nos pidas eliminarlos. Los datos de analítica se eliminan en un plazo máximo de 14 meses y los informes de errores en unos 90 días. Los datos de tu dispositivo permanecen hasta que borres el juego.",
        ],
      },
      {
        title: "9. Tus derechos",
        body: [
          `Según dónde vivas, puedes tener derecho a acceder, rectificar o eliminar tu información y a oponerte a su uso. Escribe a ${EMAIL} indicando tu apodo (si tienes) y te ayudaremos. También puedes restablecer el identificador de publicidad de tu dispositivo o borrar el juego.`,
        ],
      },
      {
        title: "10. Menores",
        body: [
          "El juego está pensado para un público general y no está dirigido a menores de 13 años. No recopilamos a sabiendas datos personales de menores de 13 años. Si crees que un menor nos ha facilitado tales datos, contáctanos y los eliminaremos.",
        ],
      },
      {
        title: "11. Cambios en esta política",
        body: [
          "Podemos actualizar esta Política de privacidad cuando cambie el juego. La nueva versión se publica en esta página con una nueva fecha.",
        ],
      },
      {
        title: "12. Contacto",
        body: ["GUSAK LAB LLC", `Correo electrónico: ${EMAIL}`],
      },
    ],
  },

  "fr-FR": {
    pageTitle: "Politique de confidentialité de The Puzzle Scroll",
    lastUpdatedLabel: "Dernière mise à jour :",
    lastUpdatedValue: "30 décembre 2026",
    sections: [
      {
        title: "1. Qui sommes-nous",
        body: [
          "The Puzzle Scroll est un jeu de réflexion pour iOS et Android créé par GUSAK LAB LLC (« nous »). Cette politique de confidentialité explique quelles informations le jeu collecte, pourquoi, et quels choix vous avez.",
        ],
      },
      {
        title: "2. Votre compte de jeu",
        body: [
          "Au premier lancement, le jeu vous connecte de façon anonyme avec Firebase Authentication et obtient un identifiant utilisateur aléatoire. Nous ne demandons jamais votre nom, votre adresse e-mail ni votre numéro de téléphone.",
          "Cet identifiant relie votre progression, vos scores et vos achats.",
        ],
      },
      {
        title: "3. Classements et points d’expérience",
        body: [
          "Pour les classements et l’expérience (XP), le jeu enregistre avec votre identifiant dans Google Cloud Firestore : votre meilleur score et votre meilleur score du mois, le pseudo que vous choisissez (le cas échéant), votre XP quotidienne et les boosts d’XP utilisés, le modèle de l’appareil et l’heure de chaque mise à jour.",
          "Les autres joueurs voient votre pseudo et votre score dans les classements. N’utilisez pas votre vrai nom ni d’autres informations personnelles comme pseudo.",
        ],
      },
      {
        title: "4. Statistiques, rapports de plantage et réglages à distance",
        body: [
          "Google Analytics for Firebase reçoit des événements sur la façon dont le jeu est utilisé (par exemple un puzzle commencé ou résolu, un écran d’achat ouvert) avec des informations techniques : un identifiant d’instance de l’app, la version de l’app, le modèle de l’appareil, le système d’exploitation, la langue, ainsi que le pays ou la région déduits de votre adresse IP.",
          "Firebase Crashlytics envoie un rapport lorsque le jeu plante : le modèle de l’appareil, le système d’exploitation, la version de l’app et l’état de l’app au moment du plantage.",
          "Firebase Remote Config nous permet d’ajuster le jeu, par exemple sa difficulté ou ses offres, sans mise à jour.",
          "Nous utilisons ces informations pour améliorer le jeu et corriger les problèmes. Nous ne les vendons pas.",
        ],
      },
      {
        title: "5. Publicité (Google AdMob)",
        body: [
          "Le jeu affiche des publicités Google AdMob : bannières, publicités entre les puzzles et publicités avec récompense que vous choisissez de regarder. L’achat « No Ads » supprime les publicités que vous n’avez pas choisi de regarder.",
          "Pour afficher et mesurer les publicités et prévenir la fraude, AdMob peut collecter l’identifiant publicitaire de votre appareil (IDFA sur iOS, l’identifiant publicitaire Android), l’adresse IP, des informations sur l’appareil et vos interactions avec les publicités.",
          "Dans l’Espace économique européen, au Royaume-Uni et en Suisse, le jeu affiche le formulaire de consentement de Google au premier lancement, et aucune publicité n’est demandée avant votre réponse. Les publicités ne sont personnalisées que si vous acceptez ; sinon, AdMob affiche des publicités non personnalisées. Vous pouvez modifier votre choix à tout moment dans Réglages du jeu > Paramètres de confidentialité.",
          "Sur iOS, le jeu demande l’autorisation de suivi via la fenêtre d’Apple ; les publicités ne sont personnalisées que si vous l’autorisez. Vous pouvez le modifier dans Réglages > Confidentialité et sécurité > Suivi. Sur Android, vous pouvez réinitialiser ou supprimer votre identifiant publicitaire et limiter les publicités personnalisées dans Paramètres > Google > Annonces.",
          `Comment Google utilise les informations des applications qui utilisent ses services : ${PARTNERS}`,
        ],
      },
      {
        title: "6. Achats et abonnements",
        body: [
          "Les paiements sont traités par l’Apple App Store ou Google Play. Nous ne recevons jamais vos données de carte ou bancaires.",
          `Nous utilisons RevenueCat pour suivre vos achats et vos abonnements actifs. RevenueCat reçoit votre identifiant anonyme et les reçus d’achat de la boutique. Politique de confidentialité de RevenueCat : ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Avec qui nous partageons les informations",
        body: [
          "Nous ne vendons pas vos informations. Elles sont traitées par nos prestataires, Google (Firebase et AdMob) et RevenueCat, comme décrit ci-dessus, et ne sont divulguées autrement que si la loi l’exige.",
          `Politique de confidentialité de Google : ${GOOGLE}`,
        ],
      },
      {
        title: "8. Durée de conservation",
        body: [
          "Votre progression, vos scores et votre pseudo sont conservés tant que vous jouez et jusqu’à ce que vous demandiez leur suppression. Les données statistiques sont supprimées au plus tard après 14 mois et les rapports de plantage après environ 90 jours. Les données sur votre appareil restent jusqu’à ce que vous supprimiez le jeu.",
        ],
      },
      {
        title: "9. Vos droits",
        body: [
          `Selon votre lieu de résidence, vous pouvez avoir le droit d’accéder à vos informations, de les rectifier ou de les supprimer, et de vous opposer à leur utilisation. Écrivez à ${EMAIL} en indiquant votre pseudo (si vous en avez un) et nous vous aiderons. Vous pouvez aussi réinitialiser l’identifiant publicitaire de votre appareil ou supprimer le jeu.`,
        ],
      },
      {
        title: "10. Enfants",
        body: [
          "Le jeu s’adresse à un public général et ne vise pas les enfants de moins de 13 ans. Nous ne collectons pas sciemment de données personnelles d’enfants de moins de 13 ans. Si vous pensez qu’un enfant nous a fourni de telles données, contactez-nous et nous les supprimerons.",
        ],
      },
      {
        title: "11. Modifications de cette politique",
        body: [
          "Nous pouvons mettre à jour cette politique de confidentialité lorsque le jeu évolue. La nouvelle version est publiée sur cette page avec une nouvelle date.",
        ],
      },
      {
        title: "12. Nous contacter",
        body: ["GUSAK LAB LLC", `E-mail : ${EMAIL}`],
      },
    ],
  },

  "nl-NL": {
    pageTitle: "Privacybeleid voor The Puzzle Scroll",
    lastUpdatedLabel: "Laatst bijgewerkt:",
    lastUpdatedValue: "30 december 2026",
    sections: [
      {
        title: "1. Wie wij zijn",
        body: [
          "The Puzzle Scroll is een puzzelspel voor iOS en Android van GUSAK LAB LLC (\"wij\"). Dit privacybeleid legt uit welke informatie het spel verzamelt, waarom, en welke keuzes je hebt.",
        ],
      },
      {
        title: "2. Je spelaccount",
        body: [
          "Bij de eerste start meldt het spel je anoniem aan met Firebase Authentication en krijgt het een willekeurige gebruikers-ID. We vragen nooit om je naam, e-mailadres of telefoonnummer.",
          "Deze ID houdt je voortgang, scores en aankopen bij elkaar.",
        ],
      },
      {
        title: "3. Ranglijsten en ervaringspunten",
        body: [
          "Voor de ranglijsten en de ervaring (XP) slaat het spel met je gebruikers-ID op in Google Cloud Firestore: je beste score en beste score van de maand, de bijnaam die je kiest (als je er een instelt), je dagelijkse XP en gebruikte XP-boosts, het apparaatmodel en het tijdstip van elke update.",
          "Andere spelers zien je bijnaam en score in de ranglijsten. Gebruik je echte naam of andere persoonlijke gegevens niet als bijnaam.",
        ],
      },
      {
        title: "4. Analyse, crashrapporten en instellingen op afstand",
        body: [
          "Google Analytics for Firebase ontvangt gebeurtenissen over hoe het spel wordt gespeeld (bijvoorbeeld een puzzel gestart of opgelost, een aankoopscherm geopend) met technische informatie: een app-instantie-ID, app-versie, apparaatmodel, besturingssysteem, taal en het land of de regio afgeleid van je IP-adres.",
          "Firebase Crashlytics stuurt een rapport wanneer het spel crasht: het apparaatmodel, besturingssysteem, de app-versie en de toestand van de app op het moment van de crash.",
          "Met Firebase Remote Config kunnen we het spel aanpassen, bijvoorbeeld de moeilijkheid of aanbiedingen, zonder update.",
          "We gebruiken deze informatie om het spel te verbeteren en problemen op te lossen. We verkopen haar niet.",
        ],
      },
      {
        title: "5. Advertenties (Google AdMob)",
        body: [
          "Het spel toont advertenties van Google AdMob: banners, advertenties tussen puzzels en advertenties met beloning die je zelf kiest te bekijken. De aankoop \"No Ads\" verwijdert de advertenties die je niet zelf hebt gekozen.",
          "Om advertenties te tonen en te meten en fraude te voorkomen, kan AdMob de advertentie-ID van je apparaat (IDFA op iOS, de Android-advertentie-ID), je IP-adres, apparaatgegevens en je interactie met advertenties verzamelen.",
          "In de Europese Economische Ruimte, het Verenigd Koninkrijk en Zwitserland toont het spel bij de eerste start het toestemmingsformulier van Google, en er worden geen advertenties opgevraagd voordat je antwoordt. Advertenties worden alleen gepersonaliseerd als je akkoord gaat; anders toont AdMob niet-gepersonaliseerde advertenties. Je kunt je keuze altijd wijzigen via Instellingen van het spel > Privacyinstellingen.",
          "Op iOS vraagt het spel via de melding van Apple toestemming om te volgen; advertenties worden alleen gepersonaliseerd als je dat toestaat. Je kunt dit wijzigen via Instellingen > Privacy en beveiliging > Tracking. Op Android kun je je advertentie-ID resetten of verwijderen en gepersonaliseerde advertenties beperken via Instellingen > Google > Advertenties.",
          `Hoe Google informatie gebruikt van apps die zijn diensten gebruiken: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Aankopen en abonnementen",
        body: [
          "Betalingen worden verwerkt door de Apple App Store of Google Play. Wij ontvangen nooit je kaart- of bankgegevens.",
          `We gebruiken RevenueCat om bij te houden wat je hebt gekocht en welke abonnementen actief zijn. RevenueCat ontvangt je anonieme gebruikers-ID en de aankoopgegevens van de winkel. Privacybeleid van RevenueCat: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Met wie we informatie delen",
        body: [
          "We verkopen je gegevens niet. Ze worden verwerkt door onze dienstverleners, Google (Firebase en AdMob) en RevenueCat, zoals hierboven beschreven, en verder alleen gedeeld als de wet dat vereist.",
          `Privacybeleid van Google: ${GOOGLE}`,
        ],
      },
      {
        title: "8. Hoe lang gegevens worden bewaard",
        body: [
          "Je voortgang, scores en bijnaam worden bewaard zolang je speelt en totdat je ons vraagt ze te verwijderen. Analysegegevens worden na uiterlijk 14 maanden verwijderd en crashrapporten na ongeveer 90 dagen. Gegevens op je apparaat blijven tot je het spel verwijdert.",
        ],
      },
      {
        title: "9. Je rechten",
        body: [
          `Afhankelijk van waar je woont, heb je mogelijk het recht om je gegevens in te zien, te corrigeren of te laten verwijderen en bezwaar te maken tegen het gebruik ervan. Schrijf naar ${EMAIL} met je bijnaam (als je die hebt) en we helpen je. Je kunt ook de advertentie-ID van je apparaat resetten of het spel verwijderen.`,
        ],
      },
      {
        title: "10. Kinderen",
        body: [
          "Het spel is bedoeld voor een algemeen publiek en niet gericht op kinderen jonger dan 13 jaar. We verzamelen niet bewust persoonsgegevens van kinderen jonger dan 13 jaar. Denk je dat een kind ons zulke gegevens heeft gegeven, neem dan contact met ons op en we verwijderen ze.",
        ],
      },
      {
        title: "11. Wijzigingen in dit beleid",
        body: [
          "We kunnen dit privacybeleid bijwerken wanneer het spel verandert. De nieuwe versie wordt op deze pagina geplaatst met een nieuwe datum.",
        ],
      },
      {
        title: "12. Contact",
        body: ["GUSAK LAB LLC", `E-mail: ${EMAIL}`],
      },
    ],
  },

  "pt-PT": {
    pageTitle: "Política de Privacidade do The Puzzle Scroll",
    lastUpdatedLabel: "Última atualização:",
    lastUpdatedValue: "30 de dezembro de 2026",
    sections: [
      {
        title: "1. Quem somos",
        body: [
          "O The Puzzle Scroll é um jogo de puzzles para iOS e Android criado pela GUSAK LAB LLC («nós»). Esta Política de Privacidade explica que informações o jogo recolhe, para quê, e que escolhas tem.",
        ],
      },
      {
        title: "2. A sua conta de jogo",
        body: [
          "Quando abre o jogo pela primeira vez, ele inicia sessão de forma anónima com o Firebase Authentication e obtém um ID de utilizador aleatório. Nunca pedimos o seu nome, endereço de e-mail ou número de telefone.",
          "Este ID mantém juntos o seu progresso, pontuações e compras.",
        ],
      },
      {
        title: "3. Classificações e pontos de experiência",
        body: [
          "Para as classificações e a experiência (XP), o jogo guarda com o seu ID de utilizador no Google Cloud Firestore: a sua melhor pontuação e a melhor do mês, a alcunha que escolher (se definir uma), a sua XP diária e os impulsos de XP usados, o modelo do dispositivo e a hora de cada atualização.",
          "Outros jogadores veem a sua alcunha e pontuação nas classificações. Não use o seu nome verdadeiro nem outros dados pessoais como alcunha.",
        ],
      },
      {
        title: "4. Análise, relatórios de falhas e definições remotas",
        body: [
          "O Google Analytics for Firebase recebe eventos sobre a forma como o jogo é jogado (por exemplo, um puzzle iniciado ou resolvido, um ecrã de compra aberto) com informações técnicas: um identificador de instância da app, a versão da app, o modelo do dispositivo, o sistema operativo, o idioma e o país ou região deduzidos do seu endereço IP.",
          "O Firebase Crashlytics envia um relatório quando o jogo falha: o modelo do dispositivo, o sistema operativo, a versão da app e o estado da app no momento da falha.",
          "O Firebase Remote Config permite-nos ajustar o jogo, por exemplo a dificuldade ou as ofertas, sem uma atualização.",
          "Usamos estas informações para melhorar o jogo e corrigir problemas. Não as vendemos.",
        ],
      },
      {
        title: "5. Publicidade (Google AdMob)",
        body: [
          "O jogo mostra anúncios do Google AdMob: banners, anúncios entre puzzles e anúncios com recompensa que escolhe ver. A compra «No Ads» remove os anúncios que não escolheu ver.",
          "Para mostrar e medir anúncios e prevenir fraudes, o AdMob pode recolher o identificador de publicidade do seu dispositivo (IDFA no iOS, o ID de publicidade do Android), o endereço IP, informações do dispositivo e a forma como interage com os anúncios.",
          "No Espaço Económico Europeu, no Reino Unido e na Suíça, o jogo mostra o formulário de consentimento da Google no primeiro arranque, e nenhum anúncio é pedido antes de responder. Os anúncios só são personalizados se concordar; caso contrário, o AdMob mostra anúncios não personalizados. Pode alterar a sua escolha a qualquer momento em Definições do jogo > Definições de privacidade.",
          "No iOS, o jogo pede autorização de rastreamento através do aviso da Apple; os anúncios só são personalizados se o permitir. Pode alterar isto em Definições > Privacidade e segurança > Rastreamento. No Android, pode repor ou eliminar o seu ID de publicidade e limitar os anúncios personalizados em Definições > Google > Anúncios.",
          `Como a Google usa informações de apps que utilizam os seus serviços: ${PARTNERS}`,
        ],
      },
      {
        title: "6. Compras e subscrições",
        body: [
          "Os pagamentos são processados pela Apple App Store ou pelo Google Play. Nunca recebemos os dados do seu cartão ou banco.",
          `Usamos o RevenueCat para saber o que comprou e que subscrições estão ativas. O RevenueCat recebe o seu ID de utilizador anónimo e os registos de compra da loja. Política de privacidade do RevenueCat: ${REVENUECAT}`,
        ],
      },
      {
        title: "7. Com quem partilhamos informações",
        body: [
          "Não vendemos as suas informações. São tratadas pelos nossos prestadores de serviços, a Google (Firebase e AdMob) e o RevenueCat, como descrito acima, e só são divulgadas de outra forma se a lei o exigir.",
          `Política de Privacidade da Google: ${GOOGLE}`,
        ],
      },
      {
        title: "8. Durante quanto tempo são guardadas",
        body: [
          "O seu progresso, pontuações e alcunha são guardados enquanto joga e até nos pedir que os eliminemos. Os dados de análise são eliminados no prazo máximo de 14 meses e os relatórios de falhas após cerca de 90 dias. Os dados no seu dispositivo permanecem até eliminar o jogo.",
        ],
      },
      {
        title: "9. Os seus direitos",
        body: [
          `Dependendo de onde vive, pode ter o direito de aceder, corrigir ou eliminar informações sobre si e de se opor à sua utilização. Escreva para ${EMAIL} indicando a sua alcunha (se tiver) e iremos ajudar. Também pode repor o identificador de publicidade do seu dispositivo ou eliminar o jogo.`,
        ],
      },
      {
        title: "10. Crianças",
        body: [
          "O jogo destina-se a um público geral e não é dirigido a crianças com menos de 13 anos. Não recolhemos conscientemente dados pessoais de crianças com menos de 13 anos. Se acredita que uma criança nos forneceu tais dados, contacte-nos e iremos eliminá-los.",
        ],
      },
      {
        title: "11. Alterações a esta política",
        body: [
          "Podemos atualizar esta Política de Privacidade quando o jogo mudar. A nova versão é publicada nesta página com uma nova data.",
        ],
      },
      {
        title: "12. Contacte-nos",
        body: ["GUSAK LAB LLC", `E-mail: ${EMAIL}`],
      },
    ],
  },
};

export function policyFor(locale: string): Policy {
  return POLICIES[(LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en-US"];
}

// Links to the same policy in the other languages, under the given path ("puzzle-scroll/privacy-policy").
export function otherLanguages(locale: string, path: string) {
  return LOCALES.filter((l) => l !== locale).map((l) => ({ label: LANGUAGE_NAMES[l], href: `/${l}/${path}/` }));
}
