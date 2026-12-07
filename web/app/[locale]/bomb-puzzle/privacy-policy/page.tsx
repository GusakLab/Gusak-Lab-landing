import type { Metadata } from "next";

// Privacy policy of Bomb Puzzle (iOS and Android). Linked from App Store Connect and Google Play:
//   https://gusaklab.com/en-US/bomb-puzzle/privacy-policy/
//   https://gusaklab.com/uk/bomb-puzzle/privacy-policy/
// Keep it in step with what the game does: Firebase Analytics, AdMob rewarded ads, Google UMP consent.

const LOCALES = ["en-US", "uk"] as const;

type Locale = (typeof LOCALES)[number];

type Section = {
  title: string;
  body: string[];
};

type Policy = {
  pageTitle: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  otherLanguage: { label: string; href: string };
  sections: Section[];
};

const POLICIES: Record<Locale, Policy> = {
  "en-US": {
    pageTitle: "Privacy Policy for Bomb Puzzle: Ashlands",
    lastUpdatedLabel: "Last Updated:",
    lastUpdatedValue: "December 7, 2026",
    otherLanguage: { label: "Українською", href: "/uk/bomb-puzzle/privacy-policy/" },
    sections: [
      {
        title: "1. Who We Are",
        body: [
          "Bomb Puzzle: Ashlands (Bomb Puzzle on Google Play) is a turn-based puzzle game for iOS and Android made by GUSAK LAB LLC (\"we\", \"us\"). This Privacy Policy explains what information the game collects, why, and what choices you have.",
        ],
      },
      {
        title: "2. No Account, No Personal Details",
        body: [
          "The game has no sign-in and never asks for your name, email address or phone number.",
          "Your progress, stars, settings and the hints and skips you have left are stored only on your device. Deleting the game deletes them.",
        ],
      },
      {
        title: "3. Game Analytics (Google Analytics for Firebase)",
        body: [
          "To learn which levels are too hard and to fix problems, the game sends events about how it is played to Google Analytics for Firebase: for example, a level started, won or lost, the number of steps, a hint or skip used, an ad shown or unavailable.",
          "With these events Firebase receives technical information: an app instance identifier, the app version, device model, operating system and its version, language, and the country or region derived from your IP address.",
          "We use this information only in aggregate to improve the game. We do not build a personal profile from it and we do not sell it.",
          "In the European Economic Area, the United Kingdom and Switzerland, analytics collection starts only after you answer the consent form shown at the first launch, and only if you agree. Elsewhere it is on by default.",
        ],
      },
      {
        title: "4. Advertising (Google AdMob)",
        body: [
          "The game shows only rewarded ads, and only when you choose to watch one to get more hints or skips. There are no banners and no ads that interrupt a level.",
          "Ads are provided by Google AdMob. To show and measure ads and to prevent fraud, AdMob may collect your device's advertising identifier (IDFA on iOS, the Android Advertising ID), IP address, device information and how you interact with ads.",
          "Personalised ads are shown only if you allow them: in the EEA, the UK and Switzerland through Google's consent form, and on iOS only if you also allow tracking in Apple's \"Allow to track\" prompt. Otherwise AdMob shows non-personalised ads.",
          "You can change your choice at any time: on the game's map with the \"Privacy and ads\" button (shown where consent is required), on iOS in Settings > Privacy & Security > Tracking, and on Android in Settings > Google > Ads.",
          "How Google uses information from apps that use its services: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        title: "5. In-App Purchases",
        body: [
          "If the game offers a purchase, the payment is processed by the Apple App Store or Google Play. We never receive your card or bank details, only a confirmation of which item was bought.",
        ],
      },
      {
        title: "6. Game Log You Send Us",
        body: [
          "The game's menu lets you copy a log of your game events (levels, moves, hints) to send to us when you report a problem. It contains no personal details and reaches us only if you send it yourself.",
        ],
      },
      {
        title: "7. Who We Share Information With",
        body: [
          "We do not sell your information. It is processed by Google (Firebase and AdMob) as our service provider as described above, and disclosed otherwise only if the law requires it.",
          "Google's Privacy Policy: https://policies.google.com/privacy",
        ],
      },
      {
        title: "8. How Long It Is Kept",
        body: [
          "Analytics data is kept by Google for a limited period set in our Firebase settings, no longer than 14 months, and then deleted. Data on your device stays until you delete the game.",
        ],
      },
      {
        title: "9. Your Rights",
        body: [
          "Depending on where you live, you may have the right to access, correct or delete information about you and to object to its use. Because the game does not know who you are, the simplest way is to withdraw consent in the game, reset your device's advertising identifier, or delete the game. You can also write to us and we will help.",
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
        body: [
          "GUSAK LAB LLC",
          "Email: gusak.lab@gmail.com",
        ],
      },
    ],
  },
  uk: {
    pageTitle: "Політика конфіденційності Bomb Puzzle: Попелища",
    lastUpdatedLabel: "Оновлено:",
    lastUpdatedValue: "7 грудня 2026 р.",
    otherLanguage: { label: "In English", href: "/en-US/bomb-puzzle/privacy-policy/" },
    sections: [
      {
        title: "1. Хто ми",
        body: [
          "Bomb Puzzle: Попелища (в App Store англійською — Bomb Puzzle: Ashlands, у Google Play — Bomb Puzzle) — покрокова гра-головоломка для iOS і Android від GUSAK LAB LLC («ми»). Ця політика пояснює, які дані збирає гра, навіщо, і що ви можете вибрати.",
        ],
      },
      {
        title: "2. Без облікового запису й особистих даних",
        body: [
          "У грі немає входу в обліковий запис, вона ніколи не питає ваше ім'я, електронну пошту чи номер телефону.",
          "Ваш поступ, зірки, налаштування та залишок порад і обходів зберігаються лише на вашому пристрої. Якщо видалити гру, вони зникнуть.",
        ],
      },
      {
        title: "3. Аналітика гри (Google Analytics for Firebase)",
        body: [
          "Щоб знати, які рівні надто складні, і виправляти помилки, гра надсилає до Google Analytics for Firebase події про те, як у неї грають: наприклад, рівень почато, пройдено чи програно, кількість кроків, використано пораду чи обхід, показано рекламу або вона недоступна.",
          "Разом із подіями Firebase отримує технічні дані: ідентифікатор встановлення застосунку, версію застосунку, модель пристрою, операційну систему та її версію, мову, а також країну чи регіон, визначені за IP-адресою.",
          "Ми використовуємо ці дані лише узагальнено, щоб покращувати гру. Ми не складаємо з них особистий профіль і не продаємо їх.",
          "У Європейській економічній зоні, Великій Британії та Швейцарії збір аналітики починається лише після відповіді на форму згоди при першому запуску і лише якщо ви погодилися. В інших країнах він увімкнений за замовчуванням.",
        ],
      },
      {
        title: "4. Реклама (Google AdMob)",
        body: [
          "Гра показує лише рекламу з винагородою і лише тоді, коли ви самі вирішили її переглянути, щоб отримати більше порад чи обходів. Банерів і реклами, що перериває рівень, немає.",
          "Рекламу надає Google AdMob. Щоб показувати й вимірювати рекламу та запобігати шахрайству, AdMob може збирати рекламний ідентифікатор пристрою (IDFA на iOS, Android Advertising ID), IP-адресу, дані про пристрій і про вашу взаємодію з рекламою.",
          "Персоналізована реклама показується лише з вашого дозволу: у ЄЕЗ, Великій Британії та Швейцарії — через форму згоди Google, а на iOS — лише якщо ви також дозволили стеження в запиті Apple «Дозволити відстежування». Інакше AdMob показує неперсоналізовану рекламу.",
          "Змінити вибір можна будь-коли: на мапі гри кнопкою «Приватність і реклама» (є там, де потрібна згода), на iOS — у Параметри > Приватність і безпека > Відстежування, на Android — у Налаштування > Google > Реклама.",
          "Як Google використовує дані із застосунків, що користуються його сервісами: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        title: "5. Покупки в застосунку",
        body: [
          "Якщо гра пропонує покупку, оплату обробляє Apple App Store або Google Play. Ми ніколи не отримуємо даних вашої картки чи банку — лише підтвердження, що саме куплено.",
        ],
      },
      {
        title: "6. Журнал гри, який ви надсилаєте",
        body: [
          "У меню гри можна скопіювати журнал ігрових подій (рівні, ходи, поради), щоб надіслати нам, коли повідомляєте про проблему. Він не містить особистих даних і потрапляє до нас лише якщо ви самі його надішлете.",
        ],
      },
      {
        title: "7. Кому ми передаємо дані",
        body: [
          "Ми не продаємо ваші дані. Їх обробляє Google (Firebase і AdMob) як наш постачальник послуг, як описано вище; іншим — лише якщо цього вимагає закон.",
          "Політика конфіденційності Google: https://policies.google.com/privacy",
        ],
      },
      {
        title: "8. Скільки зберігаються дані",
        body: [
          "Дані аналітики Google зберігає обмежений час, заданий у наших налаштуваннях Firebase, — не довше 14 місяців, — після чого їх видаляє. Дані на вашому пристрої лишаються, доки ви не видалите гру.",
        ],
      },
      {
        title: "9. Ваші права",
        body: [
          "Залежно від того, де ви живете, ви можете мати право отримати, виправити чи видалити дані про вас і заперечити проти їх використання. Оскільки гра не знає, хто ви, найпростіше — відкликати згоду в грі, скинути рекламний ідентифікатор пристрою або видалити гру. Також можна написати нам, і ми допоможемо.",
        ],
      },
      {
        title: "10. Діти",
        body: [
          "Гру створено для широкої аудиторії, гра не орієнтована на дітей до 13 років. Ми свідомо не збираємо особисті дані дітей до 13 років. Якщо ви вважаєте, що дитина надала нам такі дані, напишіть нам, і ми їх видалимо.",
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
        body: [
          "GUSAK LAB LLC",
          "Ел. пошта: gusak.lab@gmail.com",
        ],
      },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

function policyFor(locale: string): Policy {
  return POLICIES[(LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en-US"];
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return { title: policyFor(params.locale).pageTitle };
}

// Plain links in the text become clickable.
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/\S+)/);
  return (
    <p>
      {parts.map((part, i) =>
        part.startsWith("https://") ? (
          <a key={i} href={part} className="text-primary hover:underline break-all" rel="noopener noreferrer">
            {part}
          </a>
        ) : (
          part
        )
      )}
    </p>
  );
}

export default function BombPuzzlePrivacyPolicyPage({ params }: { params: { locale: string } }) {
  const policy = policyFor(params.locale);

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <a href={policy.otherLanguage.href} className="text-gray-400 hover:text-primary transition-colors text-sm">
          {policy.otherLanguage.label}
        </a>
        <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-3">{policy.pageTitle}</h1>
        <p className="text-gray-500 mb-10">
          {policy.lastUpdatedLabel} {policy.lastUpdatedValue}
        </p>

        <div className="space-y-10">
          {policy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl md:text-2xl font-semibold mb-3">{section.title}</h2>
              <div className="space-y-3 text-gray-400 leading-relaxed">
                {section.body.map((p, idx) => (
                  <Paragraph key={idx} text={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
