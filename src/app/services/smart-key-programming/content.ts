// Copy for /services/smart-key-programming (upgrade in place, 2026-11-28).
// Page-only data: src/data/site.ts keeps its smart-key-programming entry unchanged (menus, cards,
// footer and sitemap read it, and protected pages use that file).
// Every maker fact below is taken from the maker's own manual or support page, read 2026-11-28
// (MIT job seo-workflows/data/roadzone-plus/smart-key-upgrade-2026-11-28/sources/).
// What RoadZone Plus itself does is worded from its existing site text only: compatible vehicles,
// confirmed on the call, no prices and no arrival times.

export const smartKeyPage = {
  slug: "smart-key-programming",
  href: "/services/smart-key-programming",
  name: "Smart Key Programming",
  title: "Key Fob Programming Orlando FL | Smart Key Help",
  description:
    "Key fob programming in Orlando: which makers let you add a key yourself, what to bring, and when RoadZone Plus can program a compatible smart key. Call 24/7.",
  eyebrow: "24/7 Smart Keys",
  heading: "Key fob and smart key programming in Orlando, FL",
  answer:
    "Programming pairs a new or replacement fob with your car so it can unlock the doors and start the engine. Three things shape where it can be done: the kind of key, how many working keys you still have, and the maker. Ford and the 2025 Chevrolet Trax manual let an owner add a key when two already programmed keys are on hand. Nissan recommends a dealer, and the Toyota, Honda and Hyundai pages read for this guide send owners to a dealer for key problems, extra keys or a lost key. RoadZone Plus offers key fob and smart key programming for compatible vehicles and keys, and confirms on the call whether yours can be done where the car is parked or whether a dealer or locksmith is the better route.",
  serviceType: "Smart key and key fob programming",
  alternateName: [
    "Key Fob Programming Orlando",
    "Smart Key Programming Orlando FL",
    "Push-to-Start Key Help",
  ],
  readOn: "November 28, 2026",
} as const;

export type SourceKey =
  | "fordSpare"
  | "fordProgram"
  | "chevroletTrax"
  | "nissan"
  | "toyota"
  | "honda"
  | "hyundai"
  | "carfax"
  | "edmunds"
  | "kbb";

export type DecisionFactor = {
  heading: string;
  intro: string;
  points: Array<{ label: string; text: string; sourceKeys: SourceKey[] }>;
};

export const decisionFactors: DecisionFactor[] = [
  {
    heading: "1. What kind of key it is",
    intro: "Each kind pairs with the car in its own way.",
    points: [
      {
        label: "Key with a remote fob",
        text: "The buttons lock and unlock the doors. Carfax notes that with this kind the metal part is still turned to start the ignition.",
        sourceKeys: ["carfax"],
      },
      {
        label: "Transponder key",
        text: "Carfax says a security chip built into the key sends a signal to the car's ignition and door locks. Edmunds says makers began placing these chips in the plastic head of the key after the mid to late 1990s.",
        sourceKeys: ["carfax", "edmunds"],
      },
      {
        label: "Smart key (push-button start)",
        text: "It can stay in your pocket. It sends an electronic code, and once the car verifies it you can open the doors or start the car (Carfax).",
        sourceKeys: ["carfax"],
      },
    ],
  },
  {
    heading: "2. How many working keys you have",
    intro: "This is the biggest fork in the road.",
    points: [
      {
        label: "Two working keys",
        text: "Ford and the 2025 Chevrolet Trax manual give owners their own steps to add a key from two already programmed keys. The other four makers below point owners to a dealer for new keys or key problems.",
        sourceKeys: ["fordSpare", "chevroletTrax"],
      },
      {
        label: "One working key",
        text: "Kelley Blue Book says some locksmiths may program specific keys, though they will likely need a second, functioning fob to do so. Hyundai's page says that if you lose a smart key, you should take the vehicle and the remaining key to an authorized Hyundai dealer.",
        sourceKeys: ["kbb", "hyundai"],
      },
      {
        label: "No working key",
        text: "Carfax says that for a lost smart key you will likely need the car towed to a dealership and proof of ownership. Nissan's key number is only needed when every key is lost.",
        sourceKeys: ["carfax", "nissan"],
      },
    ],
  },
  {
    heading: "3. Whether you can show the car is yours",
    intro: "Expect to be asked before a key is made.",
    points: [
      {
        label: "At a Ford dealer",
        text: "Ford says you must visit in person with two things: government-issued ID, such as a valid driver's license, state-issued picture ID or passport, and a vehicle document showing the VIN and the name of the person asking for the key codes, such as a current registration, insurance certificate, title or bill of sale.",
        sourceKeys: ["fordSpare"],
      },
      {
        label: "At the dealers Kelley Blue Book surveyed",
        text: "Every dealer it surveyed said it would not program a key fob unless you visit the parts department and show proof of ownership or registration.",
        sourceKeys: ["kbb"],
      },
      {
        label: "Keys made from the VIN",
        text: "Edmunds says a key can be made for a car with its VIN, but you will also need to show proof of ownership.",
        sourceKeys: ["edmunds"],
      },
      {
        label: "Fobs sold online",
        text: "Kelley Blue Book warns that online sites advertising programmed remotes may not be reputable unless they ask for ownership verification.",
        sourceKeys: ["kbb"],
      },
    ],
  },
];

export type MakerRule = {
  maker: string;
  rule: string;
  facts: string[];
  sourceKeys: SourceKey[];
};

export const makerRules: MakerRule[] = [
  {
    maker: "Ford",
    rule: "Owners can add a key when they have two programmed keys.",
    facts: [
      "Ford says you can make a spare key yourself if you have two previously programmed Intelligent Access Keys or Integrated Keyhead Transmitters, using the steps in your owner's manual.",
      "Without two of those keys, Ford says you can visit a Ford dealer to have a key made. For a dealer key you visit in person with the ID and vehicle document listed above.",
      "The number of spare keys you can program depends on the model and year.",
    ],
    sourceKeys: ["fordSpare", "fordProgram"],
  },
  {
    maker: "Chevrolet (2025 Trax manual)",
    rule: "Two recognized transmitters, or a longer owner procedure.",
    facts: [
      "A new transmitter can be programmed to the vehicle when there are two recognized transmitters. The vehicle must be off and every transmitter, old and new, must be with you.",
      "If two recognized transmitters are not available, the manual gives a second procedure that takes about 30 minutes. It is not available in Canada.",
      "Both procedures include turning a transmitter's key to the unlock position in the driver's door lock five times within 10 seconds. Each vehicle can have up to eight transmitters, and a lost or stolen one can be bought and programmed through a dealer.",
      "The key code is stamped on the key number plate and can be used to make new keys at any dealer. Store it in a safe place outside the vehicle.",
    ],
    sourceKeys: ["chevroletTrax"],
  },
  {
    maker: "Nissan",
    rule: "Up to four Intelligent Keys; a Nissan dealer is recommended.",
    facts: [
      "As many as four Intelligent Keys can be registered to one vehicle, and new keys must be registered before use.",
      "Registration erases the memory of the keys already stored, so Nissan asks you to take every Intelligent Key you have to the dealer.",
      "Record the key number from the key number plate and keep it somewhere safe, such as your wallet, not in the car. Nissan does not record key numbers, and the number is only needed when every key is lost.",
    ],
    sourceKeys: ["nissan"],
  },
  {
    maker: "Toyota",
    rule: "Key problems go to a Toyota dealer, with all the keys.",
    facts: [
      "For a smart key system malfunction or other key-related problems, Toyota's manual says to take the vehicle, with all the electronic keys provided with it, to a Toyota dealer.",
    ],
    sourceKeys: ["toyota"],
  },
  {
    maker: "Honda (2025 Accord manual)",
    rule: "Extra and lost keys go through a dealer.",
    facts: [
      "All the keys have an immobilizer system, which helps protect against vehicle theft.",
      "To buy an additional key, contact a dealer. If you lose your key and cannot start the engine, contact a dealer.",
      "The key number tag holds the number you need if you buy a replacement key. Keep it separate from the key, in a safe place outside the car.",
    ],
    sourceKeys: ["honda"],
  },
  {
    maker: "Hyundai (2024 model page)",
    rule: "Two smart keys at most on this model; a lost key goes to the dealer.",
    facts: [
      "A maximum of two smart keys can be registered to a single vehicle.",
      "If you lose your smart key, take the vehicle and the remaining key to an authorized Hyundai dealer, or tow the vehicle if necessary.",
    ],
    sourceKeys: ["hyundai"],
  },
];

export const haveReady: Array<{ item: string; why: string }> = [
  {
    item: "Year, make, model and the kind of key",
    why: "Buttons only, a key with a chip, or push-button start. RoadZone Plus uses this to confirm compatibility before anyone is sent.",
  },
  {
    item: "How many working keys you have, and where each one is",
    why: "The Ford and Chevrolet owner steps above start from two working keys. Carfax says replacing a smart key without a backup can require specialized equipment.",
  },
  {
    item: "Every key you have, old and new",
    why: "Nissan's registration erases the keys already stored, Toyota asks for all the electronic keys, and the Trax steps need every transmitter with you.",
  },
  {
    item: "Government-issued ID and a document with the VIN and your name",
    why: "Ford asks for both at the dealer, and Kelley Blue Book says the dealers it surveyed asked for proof of ownership or registration.",
  },
  {
    item: "The key number tag or plate, if you kept it",
    why: "Honda, Nissan and the 2025 Chevrolet Trax manual each say the key number is used to make a new key.",
  },
  {
    item: "Where the new fob came from",
    why: "Kelley Blue Book warns that an aftermarket fob programmed with a plug-in OBD-II programmer risks failed programming and possible warranty issues, and Edmunds says aftermarket fob quality varies.",
  },
];

export const process: Array<{ step: string; detail: string }> = [
  {
    step: "Call with the key situation and the vehicle",
    detail:
      "Describe what the key is doing and share the year, make, model, key type and any dashboard message, so the team can confirm compatibility before dispatch.",
  },
  {
    step: "Find out what the problem really is",
    detail:
      "It may be a dead fob battery, a key that needs programming, a remote that will not talk to the car, a lockout, or another access problem.",
  },
  {
    step: "Program or troubleshoot compatible keys",
    detail:
      "For compatible vehicles and keys, the technician helps with programming or troubleshooting so the fob, remote or smart key works again.",
  },
  {
    step: "Hear it plainly when it is a dealer or locksmith job",
    detail:
      "Some keys need dealer-only or locksmith-only equipment. RoadZone Plus tells you that on the call instead of heading out to a key it cannot finish.",
  },
];

export const notProgramming: Array<{ href: string; title: string; text: string }> = [
  {
    href: "/key-fob-not-working-orlando",
    title: "Fob stopped working or says key not detected",
    text: "How to start the car with a weak or dead fob, maker by maker, and why the car stops reading the fob.",
  },
  {
    href: "/services/auto-lockout",
    title: "Fob locked inside the car",
    text: "If the fob is locked inside the car, auto lockout help may be faster than programming.",
  },
  {
    href: "/car-key-replacement-cost-orlando",
    title: "What a new key or fob costs",
    text: "What each kind of key costs to replace, who to call, and why losing your only key is what makes it expensive.",
  },
  {
    href: "/locked-keys-in-rental-car-orlando",
    title: "Keys locked in a rental car",
    text: "Whether to call the rental company or RoadZone Plus first, by your rental agreement, with the rental companies' published terms.",
  },
];

export const faqs = [
  {
    question: "Can I program a new key fob myself?",
    answer:
      "Sometimes. Carfax says some automakers allow owners to program replacement keys at home. Of the six makers on this page, Ford and Chevrolet (2025 Trax manual) give owner steps that start from two working keys, and the Trax manual adds a longer procedure for when two are not available. Nissan recommends a dealer, and the Toyota, Honda and Hyundai pages send owners to a dealer for key problems, extra keys or a lost key.",
  },
  {
    question: "Can a key be programmed by VIN number?",
    answer:
      "Edmunds says a key can be made for a car with its VIN, though you will also need to show proof of ownership, and that on some newer vehicles the vehicle must be present when the key is cut.",
  },
  {
    question: "How many keys can one car have?",
    answer:
      "It depends on the maker and model. Ford says the number of spare keys depends on the model and year; the 2025 Chevrolet Trax manual allows up to eight transmitters; Nissan allows as many as four Intelligent Keys; the 2024 Hyundai model page read for this guide allows two smart keys.",
  },
  {
    question: "What happens to my other keys when a new one is added?",
    answer:
      "On a Nissan, registration erases the memory of the keys already stored, which is why Nissan asks you to bring every Intelligent Key. The 2025 Chevrolet Trax manual says the vehicle can be reprogrammed so that lost or stolen transmitters no longer work.",
  },
  {
    question: "I lost every key. What now?",
    answer:
      "Carfax says that for a lost smart key you will likely need the car towed to a dealership and proof of ownership. Look for the key number tag or plate: Honda, Nissan and the 2025 Chevrolet Trax manual each say it is used to make a new key. Call RoadZone Plus with the year, make and model, and the team will tell you honestly whether it can help or a dealer or locksmith is the better route.",
  },
  {
    question: "Is smart key programming available in Orlando 24/7?",
    answer:
      "Call RoadZone Plus anytime. Availability can depend on vehicle compatibility and the exact key issue, but the team can review the situation 24/7 and tell you whether RoadZone Plus can help.",
  },
  {
    question: "How much does key fob programming cost?",
    answer:
      "It varies widely by make, model and key type, and sometimes the fix is only a fob battery. RoadZone Plus confirms what your vehicle needs and the price on the call, and will tell you honestly if a dealer is the better route. The car key replacement cost guide lists published price ranges by key type.",
  },
  {
    question: "My rental car key is lost or will not work. Who do I call?",
    answer:
      "Rental companies usually control replacement keys for their own fleet, so a true lost rental key may need the rental company. RoadZone Plus can still help with a lockout and with key fob troubleshooting, and will tell you that plainly on the call.",
  },
] as const;

export const sources: Record<SourceKey, { name: string; href: string; note: string }> = {
  fordSpare: {
    name: "Ford support, \"How can I get a spare key for my Ford?\"",
    href: "https://www.ford.com/support/how-tos/keys-and-locks/replace-and-reprogram-keys/how-can-i-get-a-spare-key/",
    note: "two previously programmed keys to program your own; otherwise a dealer, with ID and a document showing the VIN",
  },
  fordProgram: {
    name: "Ford support, \"How do I program a spare key for my Ford?\"",
    href: "https://www.ford.com/support/how-tos/keys-and-locks/replace-and-reprogram-keys/how-do-i-program-a-spare-key/",
    note: "the number of spare keys depends on the model and year",
  },
  chevroletTrax: {
    name: "Chevrolet 2025 Trax owner's manual (PDF), \"Programming Transmitters to the Vehicle\"",
    href: "https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2025/chevrolet/trax/25_CHEV_Trax_OM_en_US_U_85602524C_2025NOV20_3P.pdf",
    note: "two recognized transmitters; the about 30 minute procedure without them; up to eight transmitters",
  },
  nissan: {
    name: "Nissan USA, Ownership and finance help, \"How do I program my Nissan Intelligent Key fob?\"",
    href: "https://www.nissanusa.com/owners/support/help-ownership.html",
    note: "up to four Intelligent Keys; a Nissan dealer recommended; bring every key; the key number plate",
  },
  toyota: {
    name: "Toyota owner's manual, \"If the electronic key does not operate properly\"",
    href: "https://www.toyota.com/content/dam/toyotaowners/digital-owners-manual-v2/en/om02688u/chapter/ch07se020409.html",
    note: "take the vehicle and all the electronic keys to a Toyota dealer",
  },
  honda: {
    name: "Honda 2025 Accord owner's manual, \"Key\"",
    href: "https://techinfo.honda.com/rjanisis/pubs/OM/AH/A30A2525IOM/enu/details/131244047-5847.html",
    note: "immobilizer in every key; additional and lost keys through a dealer; the key number tag",
  },
  hyundai: {
    name: "Hyundai owner's manual, \"Smart key\" (2024 model page)",
    href: "https://ownersmanual.hyundai.com/full_webhelp/DN8HEV/2024/en_US/idf748f1217ae.html",
    note: "a maximum of two smart keys; a lost key goes to an authorized Hyundai dealer",
  },
  carfax: {
    name: "Carfax, \"Replacing a Lost Car Key or Fob\"",
    href: "https://www.carfax.com/maintenance/lost-car-key-fob-replacement",
    note: "how fobs, transponder keys and smart keys work; owners programming at home; a tow to a dealership with proof of ownership",
  },
  edmunds: {
    name: "Edmunds, \"Guide to Replacing Your Key Fob\"",
    href: "https://www.edmunds.com/car-maintenance/the-high-cost-of-losing-your-keys.html",
    note: "transponder chips since the mid to late 1990s; keys made from the VIN with proof of ownership; aftermarket quality",
  },
  kbb: {
    name: "Kelley Blue Book, \"Key Fob Replacement: What You Need to Know\"",
    href: "https://www.kbb.com/car-advice/key-fob-replacement/",
    note: "a locksmith will likely need a second working fob; online sellers and ownership checks; the risks of home programming",
  },
};

export const sourceOrder: SourceKey[] = [
  "fordSpare",
  "fordProgram",
  "chevroletTrax",
  "nissan",
  "toyota",
  "honda",
  "hyundai",
  "carfax",
  "edmunds",
  "kbb",
];
