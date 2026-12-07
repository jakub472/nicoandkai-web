// Jediné místo, kam se doplňují údaje o společnosti a napojení formuláře.
// Prázdné hodnoty se na webu automaticky skryjí.
window.NK_CONFIG = {
  company: {
    legalName: '',   // např. "Nico & Kai Development s.r.o."
    ico: '',
    dic: '',
    address: '',     // sídlo / kontaktní adresa
    email: '',       // veřejný kontaktní e-mail (zobrazí se v patičce a v zásadách GDPR)
    phone: '',
  },

  // Prodávající u jednotlivých projektů (patička stránky projektu).
  // Rezidence ke Schodům: údaje ze stavebního povolení (stavebník).
  projects: {
    'ke-schodum': {
      seller: {
        legalName: 'Rezidence Ke schodům s.r.o.',
        ico: '23662956',
        address: 'Ke schodům 1465/14, Modřany, 143 00 Praha 12',
      },
    },
    // Do Čtvrti: prodávající zatím není určen (stavebník v řízení je Andima Estates s.r.o.) – nechte prázdné,
    // dokud nebude jasné, kdo bude prodávat a kdo přijímá rezervace.
    'do-ctvrti': {
      seller: { legalName: '', ico: '', address: '' },
    },
    // Apartmány Vysoké: kontakt na makléřku (zobrazí se na stránce projektu, jakmile ho doplníte)
    vysoke: {
      agent: { phone: '', email: '' },
    },
  },

  // Zobrazení cen bytů:
  //   'public'    – cena bytu i Kč/m²
  //   'total'     – jen cena bytu (bez Kč/m²)
  //   'onRequest' – "Cena na vyžádání" (ceník po registraci e-mailem)
  // Ceny se zadávají v assets/data/ke-schodum.js (price). Když je price null, zobrazí se "Cena na vyžádání".
  priceMode: 'onRequest',

  // Formulář: URL endpointu, který přijme POST s JSON (Web3Forms, Formspree, vlastní API) a zprávu doručí e-mailem.
  // Web3Forms: adresa 'https://api.web3forms.com/submit' a klíč v poli access_key ve formExtra níže
  // (klíč je veřejný údaj, do webu patří; varianta s klíčem přímo v adrese vracela chybu 500).
  // Když je prázdné, ale je vyplněn company.email, formulář otevře e-mailového klienta (mailto:)
  // s předvyplněnou zprávou – návštěvník ji musí sám odeslat.
  formEndpoint: 'https://api.web3forms.com/submit',
  // Pole přidaná ke každé zprávě (podle služby): klíč formuláře a jméno odesílatele v doručeném e-mailu.
  formExtra: { access_key: '1eee568a-c1b8-42b1-ab61-d0d2dcaaac88', from_name: 'Web nicoandkai.com' },
};
