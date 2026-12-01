import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeDollarSign,
  ExternalLink,
  Gauge,
  Info,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Store,
  Wrench,
} from "lucide-react";
import { site } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, businessId } from "@/lib/seo";

const path = "/key-fob-programming-cost-orlando";
const title = "How Much Does It Cost to Program a Key Fob in Orlando?";
const description =
  "AutoZone expects $50 to $100 to program a fob, Kelley Blue Book lists $75 to $150. Dealer quotes, Orlando locksmith prices, and when you can pair it yourself.";
const updatedIso = "2026-12-01";
const updatedLabel = "December 1, 2026";
const heroImage = "/visuals/key-fob-cost/smart-key-and-remote-head-key.webp";
const heroAlt =
  "A push-button smart key with white lock and unlock buttons beside a remote-head key with a metal blade, on a dark surface";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: path,
  },
  openGraph: {
    title,
    description,
    url: path,
    images: [
      {
        url: heroImage,
        width: 1280,
        height: 853,
        alt: heroAlt,
      },
    ],
  },
  twitter: {
    title,
    description,
  },
};

// Every price, rule and fact on this page is quoted from a page in `sources`,
// read on the date above. RoadZone Plus publishes no key programming price, so
// none is given here. The RoadZone facts are limited to what its own smart key
// service page and car key cost guide already say: it offers key fob and smart
// key programming support 24/7 for compatible vehicles, confirms on the call
// whether it can help and the price before any work starts, needs no
// membership, and says so when a dealer or locksmith is the better route. No
// arrival times, certifications or years in business are claimed. What a whole
// new key costs by type lives on /car-key-replacement-cost-orlando.
const sources = {
  autozoneRemote: {
    name: "AutoZone: What's the Cost of a Keyless Entry Remote? (read December 1, 2026)",
    short: "AutoZone remote guide",
    href: "https://www.autozone.com/diy/trustworthy-advice/keyless-entry-remote-cost",
    note: "Expect the cost to program keyless entry remotes to be between $50 and $100 in addition to the part. Your local AutoZone store includes self-programming steps with the new part where available. An average lifespan is probably five to eight years with normal use.",
  },
  autozoneKey: {
    name: "AutoZone: How Much Does a New Car Key Cost? (read December 1, 2026)",
    short: "AutoZone car key guide",
    href: "https://www.autozone.com/diy/electrical/how-much-does-a-new-car-key-cost",
    note: "Programming often requires specialized equipment and may incur an additional fee. Some places can charge upwards of $150. Currently, AutoZone does not provide key cutting and programming services.",
  },
  autozoneProgram: {
    name: "AutoZone: How to Program a Keyless Entry Remote (read December 1, 2026)",
    short: "AutoZone programming guide",
    href: "https://www.autozone.com/diy/electrical/how-to-program-a-keyless-entry-remote",
    note: "Most vehicles erase previously programmed key fobs during the process, so it's essential to reprogram them as well. Put a fresh key fob battery in before programming. Self-programming doesn't always work, and it frequently doesn't work on the first attempt. Check that the part number is the same as the old remote.",
  },
  kbb: {
    name: "Kelley Blue Book: Key Fob Replacement: What You Need to Know (Chris Hardesty, July 14, 2025; read December 1, 2026)",
    short: "Kelley Blue Book",
    href: "https://www.kbb.com/car-advice/key-fob-replacement/",
    note: "Programming cost: transponder key $75-150, switchblade fob $75-150, smart key (fob only) $75-150. Every dealer surveyed said it would not program a key fob unless you visit the parts department and show proof of ownership or registration. Some locksmiths may program specific keys, though they will likely need a second, functioning fob to do so.",
  },
  carfax: {
    name: "CARFAX: Replacing a Lost Car Key or Fob (Chris Teague, March 5, 2025; read December 1, 2026)",
    short: "Carfax",
    href: "https://www.carfax.com/maintenance/lost-car-key-fob-replacement",
    note: "Programming a replacement key fob can run anywhere from $100 to several hundred dollars, but some dealerships may do this for free or only charge a small fee. Many locksmiths and even roadside assistance trucks have basic key replacement equipment.",
  },
  edmunds: {
    name: "Edmunds: Guide to Replacing Your Key Fob (Ronald Montoya and Jeremy Korzeniewski, March 12, 2025; read December 1, 2026)",
    short: "Edmunds",
    href: "https://www.edmunds.com/car-maintenance/the-high-cost-of-losing-your-keys.html",
    note: "Some dealerships will program a fob for free, while others will charge for a half-hour to an hour of labor. 2018 Honda Accord smart key: $120-$140 for programming, estimated to take about one hour. 2017 Ford F-150: around $180 for a fob and $190 for programming the keyless fob.",
  },
  consumerReports: {
    name: "Consumer Reports: How to Replace Your Car's Key Fob (Mike Monticello, May 4, 2019; read December 1, 2026)",
    short: "Consumer Reports (2019)",
    href: "https://www.consumerreports.org/cars/car-maintenance/how-to-replace-your-car-key-fob-a4802255222/",
    note: "Add another $50 to $100 to get replacement fobs programmed to work with your car and to have a new mechanical backup key made. A Hyundai dealer charged $120 for programming, an hour's worth of labor. Most dealers contacted said programming typically takes 15-30 minutes. New-car dealers usually charge a set amount for programming.",
  },
  komo: {
    name: "KOMO News: How to unlock savings while replacing a vehicle key fob, according to Consumer Reports (Holly Menino, October 27, 2021; read December 1, 2026)",
    short: "KOMO News (2021)",
    href: "https://komonews.com/news/consumer/how-to-unlock-savings-while-replacing-a-vehicle-key-fob-according-to-consumer-reports",
    note: "Mike Quincy, auto editor for Consumer Reports: add another $20 to $130 to program the fob to work with your car. Before paying for a replacement, check your warranty, auto insurance or roadside assistance coverage.",
  },
  batteriesPlus: {
    name: "Batteries Plus: Key Fob Replacement Services (read December 1, 2026)",
    short: "Batteries Plus",
    href: "https://www.batteriesplus.com/service/key-fob-replacement",
    note: "+$74.99 Programming Fee: a mandatory fee that covers the cost of cutting and programming a replacement key fob. To complete this service, you need to bring your vehicle to the store, with any other key fobs.",
  },
  ace: {
    name: "Ace Hardware: Auto Keys, KeyStart (read December 1, 2026)",
    short: "Ace Hardware",
    href: "https://www.acehardware.com/automotivekeys",
    note: "Free key cutting and programming included with every purchase. Keys must be purchased from Ace Hardware to be cut or programmed. Discounts may vary by participating location and key type.",
  },
  ford: {
    name: "Ford support: How can I get a spare key for my Ford? (read December 1, 2026)",
    short: "Ford",
    href: "https://www.ford.com/support/how-tos/keys-and-locks/replace-and-reprogram-keys/how-can-i-get-a-spare-key/",
    note: "You can make a spare key if you have two previously programmed Intelligent Access Keys or Integrated Keyhead Transmitters. If you do not, you can visit your Ford Dealer to have a key made.",
  },
  aPlus: {
    name: "A Plus Locksmith & Keys: Key Fob Programming Orlando, FL (read December 1, 2026)",
    short: "A Plus Locksmith & Keys",
    href: "https://locksmithall.com/key-fob-programming/",
    note: "Starting prices: key fob programming $85, duplicate key fob $85, keyless entry remote $85, transponder key programming $125, remote key fob replacement $125, smart key programming $150, push-to-start key programming $150. Exact price depends on make, model and year.",
  },
  aPlusKey: {
    name: "A Plus Locksmith & Keys: Car Key Replacement Orlando, FL (read December 1, 2026)",
    short: "A Plus Locksmith & Keys, car keys",
    href: "https://locksmithall.com/car-key-replacement-orlando/",
    note: "Car key replacement (cut and program) from $125. Key fob programming from $85. The final price depends on the year, make, model and key type.",
  },
  aPlusCost: {
    name: "A Plus Locksmith & Keys: How Much Does a Locksmith Cost in Orlando? (read December 1, 2026)",
    short: "A Plus Locksmith & Keys, costs",
    href: "https://locksmithall.com/how-much-does-a-locksmith-cost-orlando/",
    note: "Key fob replacement and programming ranges from $100-$250 depending on the vehicle.",
  },
  aPlusPush: {
    name: "A Plus Locksmith & Keys: push-to-start key fob replacement, Baldwin Park (read December 1, 2026)",
    short: "A Plus Locksmith & Keys, push-to-start",
    href: "https://locksmithall.com/push-to-start-key-fob-replacement-baldwin-park-fl/",
    note: "Basic push-to-start fobs run around $150 to $250 including programming. Luxury vehicles like BMW, Mercedes, Audi, and Lexus can range from $250 to $450.",
  },
  kees: {
    name: "Kees Locksmiths: Car key programming in Orlando / Central Florida (read December 1, 2026)",
    short: "Kees Locksmiths",
    href: "https://keeslocksmiths.com/services/key-programming",
    note: "Remotes start at $75 depending on vehicle and remote type. Chip keys start at $125. Remote-headed keys start at $165. Key fobs start at $195. If you have a working key, many vehicles can be programmed faster. Customer-supplied aftermarket keys/fobs may not program reliably.",
  },
  emergencyLocksmith: {
    name: "Emergency Locksmith Orlando: key fob not working in Orlando (read December 1, 2026)",
    short: "Emergency Locksmith Orlando",
    href: "https://emergencylocksmithorlando.net/blog/key-fob-not-working-orlando/",
    note: "By key type, cut and programmed at the vehicle: metal keys $80-$120 (cut only, no electronics), transponder keys $120-$250, smart fobs $250-$500+. Premium brands usually run above those bands, and a short list of models is dealer-only.",
  },
  emergencyLost: {
    name: "Emergency Locksmith Orlando: lost car keys guide (read December 1, 2026)",
    short: "Emergency Locksmith Orlando, lost keys",
    href: "https://emergencylocksmithorlando.net/blog/lost-car-keys-orlando-guide/",
    note: "Transponder $120-$250 (cut and chip paired to the immobilizer), remote head $150-$350 (cut, programming and remote functions), smart fob $250-$500+ (proximity electronics, push-to-start pairing).",
  },
  emergencyPrices: {
    name: "Emergency Locksmith Orlando: Locksmith Prices in Orlando, FL (read December 1, 2026)",
    short: "Emergency Locksmith Orlando, prices",
    href: "https://emergencylocksmithorlando.net/prices/",
    note: "Car key replacement and fob programming: $80-$500+ depending on key type. Illustrative ranges for common jobs, not a quote. The final price depends on your lock or key type, time of the call, and exact location.",
  },
  weDo: {
    name: "WeDo Locksmith: Locksmith Pricing Orlando, FL (read December 1, 2026)",
    short: "WeDo Locksmith",
    href: "https://wedo-locksmith.com/orlando/pricing/",
    note: "Smart key or key fob: free estimate by phone. Fob reprogramming, battery or shell: free estimate by phone. A few European makes restrict programming to the dealer.",
  },
  popALock: {
    name: "Pop-A-Lock Orlando: Keyless Entry Remote & Key Fob Programming (read December 1, 2026)",
    short: "Pop-A-Lock Orlando",
    href: "https://www.popalockorlando.com/auto-locksmith/keyless-entry-remote-for-cars/",
    note: "Get a free, upfront quote. The page prints no programming price.",
  },
  toyotaOrlando: {
    name: "Toyota of Orlando: Everything you need to know about Toyota key fob replacements (read December 1, 2026)",
    short: "Toyota of Orlando",
    href: "https://www.toyotaoforlando.com/research/everything-you-need-to-know-about-toyota-key-fob-replacements/",
    note: "If you have a push button start, you can just hold your key fob next to the start button and your car should fire right up. The parts department can help order a key fob replacement. The page prints no price.",
  },
};

type SourceKey = keyof typeof sources;

type PriceRow = { source: SourceKey; what: string; figure: string; fine: string };

const nationalRows: PriceRow[] = [
  {
    source: "autozoneRemote",
    what: "Programming a keyless entry remote, on top of the part",
    figure: "$50 to $100",
    fine: "AutoZone's separate car key guide says some places can charge upwards of $150.",
  },
  {
    source: "kbb",
    what: "Programming a transponder key, a switchblade fob or a smart key",
    figure: "$75 to $150",
    fine: "The same range for all three. With the part, its totals run $125 to $250, $150 to $300 and $200 to $400.",
  },
  {
    source: "carfax",
    what: "Programming a replacement key fob",
    figure: "$100 to several hundred dollars",
    fine: "Some dealerships may do it for free or only charge a small fee.",
  },
  {
    source: "consumerReports",
    what: "Programming plus a new mechanical backup key",
    figure: "$50 to $100",
    fine: "On top of the fob, which it put at $50 to $400, in 2019. In 2021 its auto editor told KOMO News $20 to $130 for the programming.",
  },
  {
    source: "batteriesPlus",
    what: "Cutting and programming a replacement fob bought there",
    figure: "$74.99",
    fine: "A mandatory fee on top of the fob, shown with no vehicle or store chosen. The car has to be brought to the store.",
  },
  {
    source: "ace",
    what: "Cutting and programming a key bought there",
    figure: "Included",
    fine: "Only for keys bought from Ace. Discounts may vary by participating location and key type.",
  },
];

const orlandoRows: PriceRow[] = [
  {
    source: "aPlus",
    what: "Starting prices for programming, by kind of key",
    figure: "$85 key fob, $125 transponder key, $150 smart or push-to-start key",
    fine: "Exact price depends on make, model and year. Mobile.",
  },
  {
    source: "aPlusCost",
    what: "Key fob replacement and programming, in one price",
    figure: "$100 to $250",
    fine: "Depending on the vehicle. Its push-to-start page gives around $150 to $250 including programming, and $250 to $450 for luxury makes; its car key page lists a key cut and programmed from $125, and smart keys by quote.",
  },
  {
    source: "kees",
    what: "Starting prices on its key programming page, by kind of key",
    figure: "$75 remote, $125 chip key, $165 remote-headed key, $195 key fob",
    fine: "Final quote depends on vehicle security and programming steps. The page does not say whether the key itself is included. Mobile.",
  },
  {
    source: "emergencyLocksmith",
    what: "The key itself, cut and programmed at the vehicle, by kind of key",
    figure: "$120 to $250 transponder key, $150 to $350 remote head, $250 to $500+ smart fob",
    fine: "The key is in these figures, so they are not programming prices. Its ranges are illustrative, not a quote; premium brands usually run above them, and the price also depends on the time of the call and the location.",
  },
  {
    source: "weDo",
    what: "Smart key or key fob; fob reprogramming, battery or shell",
    figure: "Quote by phone",
    fine: "Says a few European makes restrict programming to the dealer.",
  },
  {
    source: "popALock",
    what: "Keyless remote and push-to-start fob programming",
    figure: "Quote on request",
    fine: "No programming price printed on the page.",
  },
];

const dealerRows: PriceRow[] = [
  {
    source: "edmunds",
    what: "2018 Honda Accord smart key, quoted by a Honda dealer local to Edmunds, which prices for Southern California",
    figure: "$120 to $140",
    fine: "Programming only, about one hour. With $150 for the smart key and cutting its emergency blade, around $300.",
  },
  {
    source: "edmunds",
    what: "2017 Ford F-150 keyless fob, quoted to Edmunds",
    figure: "$190",
    fine: "Programming only. The fob was around $180, and cutting a mechanical backup key was extra. Edmunds does not name who quoted it.",
  },
  {
    source: "consumerReports",
    what: "2017 Hyundai Ioniq smart key, charged by a Hyundai dealer in New London, Connecticut",
    figure: "$120",
    fine: "An hour of labor, and the dealer said the same amount would apply to a fob bought from it. A 2019 figure.",
  },
];

const ioniqLines: Array<{ label: string; online: string; dealer: string }> = [
  { label: "The fob", online: "$79.95", dealer: "$236.45" },
  { label: "Programming at the dealer", online: "$120", dealer: "$120" },
  { label: "Laser-cut mechanical backup key", online: "$72.47", dealer: "$72.47" },
  { label: "Total", online: "$272.42", dealer: "$428.92" },
];

const freeWays: Array<{ title: string; text: string; cite: SourceKey[]; link?: { href: string; label: string } }> = [
  {
    title: "Pair it yourself from the owner's manual",
    text: "Edmunds says most key fobs can be programmed with a set combination of button presses and ignition turns, and that some owner's manuals show how. AutoZone warns that self-programming does not always work and often fails on the first attempt, and that most vehicles erase the fobs already programmed, so have every fob with you and redo them all.",
    cite: ["edmunds", "autozoneProgram"],
  },
  {
    title: "With two working keys, you may add the third yourself",
    text: "Consumer Reports' automotive analyst says most customer-programmable fobs need two working keys before you can add a third without a dealer. Ford says you can make a spare key if you have two previously programmed Intelligent Access Keys or Integrated Keyhead Transmitters, and that a Ford dealer can make one if you do not.",
    cite: ["consumerReports", "ford"],
    link: { href: "/services/smart-key-programming", label: "What six carmakers let an owner do" },
  },
  {
    title: "Ask whether the dealer charges at all",
    text: "Edmunds says some dealerships program a fob for free, while others charge a half-hour to an hour of labor. Carfax says some do it for free or for a small fee. Consumer Reports says to check your warranty, auto insurance and roadside coverage as well (KOMO News, 2021).",
    cite: ["edmunds", "carfax", "komo"],
  },
  {
    title: "A new battery or a new shell may be all it needs",
    text: "A fob battery generally costs $10 or less, Kelley Blue Book says, though in rare instances a fob still fails with a new one and might need reprogramming by a dealer. For a cracked case, Consumer Reports moved the working insides of one 2017 Chevrolet Cruze fob into a $19.95 shell in about two minutes, with no programming needed.",
    cite: ["kbb", "consumerReports"],
    link: { href: "/key-fob-not-working-orlando", label: "Key fob not working: what to check first" },
  },
];

const priceMovers: Array<{ title: string; text: string; cite: SourceKey[] }> = [
  {
    title: "The kind of key",
    text: "A Plus Locksmith & Keys starts at $85 for a key fob, $125 for a transponder key and $150 for a smart or push-to-start key. Kelley Blue Book lists the same $75 to $150 for transponder keys, switchblade fobs and smart keys; in its table the part is what changes.",
    cite: ["aPlus", "kbb"],
  },
  {
    title: "How many working keys you still have",
    text: "Kelley Blue Book says some locksmiths may program specific keys, though they will likely need a second, functioning fob. Kees Locksmiths says many vehicles can be programmed faster with a working key, and that losing every key often adds steps.",
    cite: ["kbb", "kees"],
  },
  {
    title: "Where the new fob came from",
    text: "A Lexus dealer told Consumer Reports it would still charge for labor if an aftermarket fob failed to program. Kees Locksmiths says customer-supplied aftermarket fobs may not program reliably. AutoZone says the part number should match your old remote.",
    cite: ["consumerReports", "kees", "autozoneProgram"],
  },
  {
    title: "The make and the age of the car",
    text: "Consumer Reports' chief mechanic says a dealer is usually the best bet for a car built within the last five years, and that a car 10 years or older is more likely to take an aftermarket fob, many of which a mechanic, an automotive locksmith or the owner can program. Its analyst says European makes almost always force the customer to go to a dealer, and it was told an Audi fob averages $500 with programming; WeDo Locksmith in Orlando says a few European makes restrict programming to the dealer.",
    cite: ["consumerReports", "weDo"],
  },
  {
    title: "How many fobs you do at once",
    text: "Consumer Reports says new-car dealers usually charge a set amount for programming, so having several fobs programmed at the same time can save money.",
    cite: ["consumerReports"],
  },
];

const callChecklist = [
  {
    label: "The car",
    detail: "Year, make and model, and whether it starts with a button or a key in the ignition.",
  },
  {
    label: "The fob you want programmed",
    detail:
      "New, used or already yours, where it came from, and the part number on the back if you can read it.",
  },
  {
    label: "How many working keys you have",
    detail: "Two, one or none, and whether they are with you. The answer can decide who is able to do the job.",
  },
  {
    label: "Proof the car is yours",
    detail:
      "The registration or title. The dealers Kelley Blue Book surveyed would not program a fob without proof of ownership or registration, and Kees Locksmiths asks drivers to be ready to confirm ownership or authorization.",
  },
];

const priceQuestions = [
  "Is that price for programming only, or does it include the fob?",
  "Does it include the trip to me, at this hour?",
  "Will you program a fob I bought somewhere else, and do I still pay if it does not take?",
  "What does a second fob cost if you program both on the same visit?",
];

const paa: Array<{ question: string; answer: string; cite: SourceKey[] }> = [
  {
    question: "Does AutoZone program key fobs?",
    answer:
      "No. AutoZone's car key guide says it does not currently provide key cutting and programming services. Its remote guide says stores include self-programming steps with a new part where available, or can refer you to a shop.",
    cite: ["autozoneKey", "autozoneRemote"],
  },
  {
    question: "Can a locksmith program a key fob?",
    answer:
      "Often, yes. Edmunds says most auto locksmiths should have the machines that program transponder keys, and Kelley Blue Book says some locksmiths may program specific keys but will likely need a second working fob. One locksmith told Consumer Reports he turns away newer European cars because he has not invested in the expensive gear they need; he cut and programmed a spare fob for its 2009 Honda Pilot for $125, $73 less than a local Honda dealer quoted for the same work.",
    cite: ["edmunds", "kbb", "consumerReports"],
  },
  {
    question: "Can I start my car without the key fob?",
    answer:
      "It depends on what you still have. If you have lost the fob but have the metal key, Carfax says you can still get into your car and start it. If you have the fob and its battery is dead, Toyota of Orlando says that on a Toyota with a push button start you can hold the fob next to the start button. If all you have is a new transponder key, Edmunds says its chip must be programmed before it can start the vehicle.",
    cite: ["carfax", "toyotaOrlando", "edmunds"],
  },
  {
    question: "How long do key fobs last?",
    answer:
      "AutoZone says a keyless entry remote that is treated well can last the car's lifetime with only battery replacements, and that an average lifespan is probably five to eight years with normal use.",
    cite: ["autozoneRemote"],
  },
];

const relatedLinks = [
  {
    href: "/services/smart-key-programming",
    title: "Key Fob and Smart Key Programming",
    text: "RoadZone Plus's 24/7 programming support for compatible vehicles, and six carmakers' own key rules.",
  },
  {
    href: "/car-key-replacement-cost-orlando",
    title: "Car Key Replacement Cost",
    text: "What the key or fob itself costs, by type, and what losing the last one adds.",
  },
  {
    href: "/key-fob-not-working-orlando",
    title: "Key Fob Not Working",
    text: "Check the battery and the backup start before you pay to program anything.",
  },
  {
    href: "/locked-keys-in-rental-car-orlando",
    title: "Locked Keys in a Rental Car",
    text: "Rental companies usually control their own replacement keys. Who to call first, by agreement.",
  },
  {
    href: "/car-lockout-cost-orlando",
    title: "Car Lockout Cost",
    text: "When the fob works but it is locked inside the car: what an unlock costs.",
  },
  {
    href: "/roadside-assistance-cost-orlando",
    title: "Roadside Assistance Cost",
    text: "Jumps, lockouts, tires and fuel: how one-time calls compare with memberships.",
  },
];

const faqs = [
  {
    question: "How much does it cost to program a key fob?",
    answer:
      "Budget about $50 to $150 for the programming, on top of the fob. AutoZone's remote guide expects $50 to $100, Kelley Blue Book lists $75 to $150, and Batteries Plus charges a $74.99 programming fee on a fob bought there. Carfax puts it at $100 to several hundred dollars, though some dealerships do it for free or for a small fee. None of these are RoadZone Plus prices.",
  },
  {
    question: "How much does it cost to program a key fob in Orlando?",
    answer:
      "Of the five Orlando-area locksmith sites read on December 1, 2026, two list starting prices on a programming page. A Plus Locksmith & Keys starts at $85 for a key fob, $125 for a transponder key and $150 for a smart or push-to-start key. Kees Locksmiths starts at $75 for remotes, $125 for chip keys, $165 for remote-headed keys and $195 for key fobs. With the fob included, A Plus gives $100 to $250 and Emergency Locksmith Orlando gives $120 to $250 for a transponder key, $150 to $350 for a remote head key and $250 to $500 or more for a smart fob. WeDo and Pop-A-Lock quote by phone or on request. RoadZone Plus does not publish a price; it confirms yours on the call before any work starts.",
  },
  {
    question: "How much does a dealer charge to program a key fob?",
    answer:
      "A Honda dealer quoted Edmunds $120 to $140 to program a 2018 Accord smart key, and a Hyundai dealer charged Consumer Reports $120 for a 2017 Ioniq in 2019. Edmunds was also quoted $190 for a 2017 Ford F-150, without naming who quoted it. It says some dealerships do it for free and others charge a half-hour to an hour of labor.",
  },
  {
    question: "Can I program a key fob myself for free?",
    answer:
      "On some cars. Edmunds says most key fobs can be programmed with a set combination of button presses and ignition turns. Consumer Reports' analyst says most customer-programmable fobs need two working keys first, and Ford asks for two previously programmed Intelligent Access Keys or Integrated Keyhead Transmitters before you make a spare. AutoZone says self-programming does not always work and frequently fails on the first attempt.",
  },
  {
    question: "Is it cheaper to buy a fob online and have it programmed?",
    answer:
      "It was in Consumer Reports' 2019 test: an official Hyundai fob bought online for $79.95 plus $120 for dealer programming and $72.47 for a mechanical key came to $272.42, against $428.92 with the dealer's own fob. The risk is a fob that will not pair. Kelley Blue Book warns of failed programming and warranty trouble with do-it-yourself kits, and a Lexus dealer told Consumer Reports it would still charge its labor.",
  },
  {
    question: "How long does it take to program a key fob?",
    answer:
      "Most dealers Consumer Reports contacted said 15 to 30 minutes, and that the whole visit rarely passes an hour. Edmunds was quoted about one hour for a 2018 Honda Accord smart key. A Plus Locksmith & Keys in Orlando says most jobs take 20 to 45 minutes.",
  },
  {
    question: "Do you need proof of ownership to program a key fob?",
    answer:
      "Expect to be asked. Every dealer Kelley Blue Book surveyed said it would not program a fob unless you visit the parts department and show proof of ownership or registration, and Kees Locksmiths in Orlando verifies ownership or authorization for most vehicle key services.",
  },
  {
    question: "Can RoadZone Plus program my key fob?",
    answer:
      "RoadZone Plus offers key fob and smart key programming support 24/7 for compatible vehicles in and around Orlando. Call (407) 222-2739 with the year, make, model, key type and any dashboard message. It tells you on the call whether it can help and the price before any work starts, with no membership, and says so if a dealer or locksmith is the better route.",
  },
];

function SourceTags({ keys }: { keys: SourceKey[] }) {
  return (
    <span className="mt-2 block text-xs leading-5 text-white/60">
      Source:{" "}
      {keys.map((key, index) => (
        <span key={key}>
          {index > 0 ? ", " : null}
          <a
            href={sources[key].href}
            className="underline decoration-white/30 underline-offset-2 hover:text-white"
            rel="noreferrer"
            target="_blank"
          >
            {sources[key].short}
          </a>
        </span>
      ))}
    </span>
  );
}

function PriceTable({ caption, rows }: { caption: string; rows: PriceRow[] }) {
  return (
    <div className="mt-8 overflow-hidden rounded-md border border-white/10">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="hidden bg-black/40 md:table-header-group">
          <tr>
            <th scope="col" className="p-5 text-xs font-black uppercase text-white/60">
              Source
            </th>
            <th scope="col" className="p-5 text-xs font-black uppercase text-white/60">
              What the price covers
            </th>
            <th scope="col" className="p-5 text-xs font-black uppercase text-white/60">
              Price
            </th>
            <th scope="col" className="p-5 text-xs font-black uppercase text-white/60">
              Fine print
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={`${row.source}-${row.what}`}
              className={`block bg-black/20 p-5 md:table-row md:p-0 ${
                index > 0 ? "border-t border-white/10" : ""
              }`}
            >
              <th scope="row" className="block align-top md:table-cell md:w-[20%] md:p-5">
                <a
                  href={sources[row.source].href}
                  className="inline-flex min-h-11 items-center text-lg font-black text-white underline decoration-white/30 underline-offset-2 hover:text-red-200 md:min-h-0"
                  rel="noreferrer"
                  target="_blank"
                >
                  {sources[row.source].short}
                </a>
              </th>
              <td className="mt-2 block align-top text-sm leading-6 text-white/70 md:mt-0 md:table-cell md:w-[32%] md:p-5">
                <span className="block text-xs font-black uppercase text-white/55 md:hidden">
                  What the price covers
                </span>
                {row.what}
              </td>
              <td className="mt-3 block align-top md:mt-0 md:table-cell md:w-[24%] md:p-5">
                <span className="block text-xs font-black uppercase text-white/55 md:hidden">
                  Price
                </span>
                <span className="text-xl font-black text-safety-yellow">{row.figure}</span>
              </td>
              <td className="mt-3 block align-top text-sm leading-6 text-white/70 md:mt-0 md:table-cell md:p-5">
                <span className="block text-xs font-black uppercase text-white/55 md:hidden">
                  Fine print
                </span>
                {row.fine}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KeyFobProgrammingCostPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline: title,
    description,
    datePublished: updatedIso,
    dateModified: updatedIso,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(heroImage),
      width: 1280,
      height: 853,
    },
    author: {
      "@type": "Organization",
      name: site.name,
    },
    publisher: {
      "@id": businessId,
    },
    mainEntityOfPage: absoluteUrl(path),
    about: [
      { "@type": "Thing", name: "Key fob programming cost" },
      { "@type": "Thing", name: "Smart key" },
      { "@type": "Thing", name: "Transponder car key" },
    ],
    citation: Object.values(sources).map((source) => source.href),
  };

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Key Fob Programming Cost", path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, articleSchema, breadcrumbs]),
        }}
      />

      <section className="section border-b border-white/10 bg-road-black">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_0.65fr] lg:items-center">
          <div>
            <div className="eyebrow">
              <BadgeDollarSign aria-hidden="true" size={16} />
              Key fob programming in Orlando
            </div>
            <h1 className="mt-5 text-5xl font-black leading-tight text-white sm:text-6xl">
              How much does it cost to program a key fob?
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
              Budget about $50 to $150 for the programming, on top of the fob. AutoZone&apos;s
              remote guide expects $50 to $100 and Kelley Blue Book lists $75 to $150. The range
              is wider at both ends: Edmunds says some dealers do it for free while others
              charge a half-hour to an hour of labor, and Carfax puts it at $100 to several
              hundred dollars. In Orlando, A Plus Locksmith &amp; Keys lists fob programming
              from $85 and Kees Locksmiths lists
              remotes from $75 and key fobs from $195. If your carmaker lets you
              pair the new fob yourself, you skip the labor charge.
            </p>
            <p className="mt-4 text-sm font-bold text-white/60">
              Updated <time dateTime={updatedIso}>{updatedLabel}</time> ·{" "}
              <a
                href="#sources"
                className="inline-flex min-h-11 items-center underline decoration-white/30 underline-offset-2 hover:text-white"
              >
                See every source
              </a>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-primary">
                <PhoneCall aria-hidden="true" size={18} />
                Call {site.phoneDisplay}
              </a>
              <Link href="/services/smart-key-programming" className="btn btn-secondary">
                Key Fob Programming
              </Link>
            </div>
          </div>

          <aside className="card overflow-hidden bg-panel" aria-labelledby="hero-call-heading">
            <Image
              src={heroImage}
              alt={heroAlt}
              width={1280}
              height={853}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full"
            />
            <div className="p-6">
              <p
                id="hero-call-heading"
                className="text-sm font-black uppercase text-safety-yellow"
              >
                Fob in hand, car not reading it?
              </p>
              <p className="mt-3 text-xl font-black leading-7 text-white">
                RoadZone Plus offers key fob and smart key programming support 24/7 for
                compatible vehicles. No membership. You hear whether it can help, and the
                price, on the call before any work starts.
              </p>
              <a
                href={site.phoneHref}
                className="mt-5 flex min-h-11 items-center gap-3 text-2xl font-black text-white"
              >
                <PhoneCall aria-hidden="true" size={22} />
                {site.phoneDisplay}
              </a>
              <Link
                href="/services/smart-key-programming"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-black text-white underline decoration-road-red/60 underline-offset-2 hover:text-red-200"
              >
                How key fob programming works
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="national-price" className="section bg-asphalt">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <Store aria-hidden="true" size={16} />
              Programming prices
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              What six national sources publish for programming.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Each row says what its figure covers, because some add a backup key or the
              cutting. What the key or fob itself costs is a separate line; the{" "}
              <Link
                href="/car-key-replacement-cost-orlando"
                className="font-black text-white underline decoration-road-red/60 underline-offset-2 hover:text-red-200"
              >
                car key replacement cost guide
              </Link>{" "}
              lists that by key type. None of these are RoadZone Plus prices.
            </p>
          </div>

          <PriceTable
            caption="Published key fob programming prices by national source: what each price covers, the price, and the fine print"
            rows={nationalRows}
          />
        </div>
      </section>

      <section id="orlando-price" className="section bg-road-black">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <MapPin aria-hidden="true" size={16} />
              In Orlando
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              What five Orlando-area locksmith sites publish.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Two print starting prices on a programming page: A Plus and Kees. A Plus and
              Emergency Locksmith also print prices with the key or fob included. WeDo and
              Pop-A-Lock quote by phone or on request, with no programming price on the
              pages read. Ask for the total for your car, fob and programming together.
              These are other companies&apos; prices, read on {updatedLabel}; RoadZone Plus
              is not one of them and does not vouch for their work.
            </p>
          </div>

          <PriceTable
            caption="Key fob programming prices published by Orlando locksmiths: what each price covers, the price, and the fine print"
            rows={orlandoRows}
          />

          <p className="mt-6 max-w-3xl text-sm leading-7 text-white/66">
            Toyota of Orlando&apos;s key fob page says its parts department can help order a
            replacement fob, but prints no price. RoadZone Plus does not publish a programming
            price either. It confirms yours on the call, before any work starts, and no
            membership is required.
          </p>
          <SourceTags keys={["aPlusPush", "aPlusKey", "emergencyLost", "emergencyPrices", "toyotaOrlando"]} />
        </div>
      </section>

      <section id="dealer-price" className="section border-y border-white/10 bg-panel">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <Wrench aria-hidden="true" size={16} />
              At the dealer
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Three quotes for programming one fob.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              These are two national publications&apos; examples, not Orlando quotes. They show
              how the bill is built: the fob, then the labor to program it, then any backup
              key that has to be cut.
            </p>
          </div>

          <PriceTable
            caption="Published quotes for programming one key fob: the vehicle, the price, and the fine print"
            rows={dealerRows}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-center">
            <div className="card-solid p-6">
              <h3 className="text-xl font-black text-white">
                One car, two ways: a 2017 Hyundai Ioniq smart key
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Consumer Reports bought the fob online and paid a Hyundai dealer in Connecticut
                to program it, then priced the same job with the dealer&apos;s own fob. The
                programming cost the same; the fob made the difference.
              </p>
              <table className="mt-4 w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Consumer Reports&apos; 2019 costs for a Hyundai Ioniq smart key bought online
                  and bought from the dealer
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="text-xs font-black uppercase text-white/60">
                      Line
                    </th>
                    <th scope="col" className="px-3 text-xs font-black uppercase text-white/60">
                      Fob online
                    </th>
                    <th scope="col" className="text-xs font-black uppercase text-white/60">
                      All at dealer
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ioniqLines.map((line) => (
                    <tr key={line.label} className="border-t border-white/10">
                      <th scope="row" className="py-3 text-sm leading-6 text-white/70">
                        {line.label}
                      </th>
                      <td className="px-3 py-3 font-black text-white">{line.online}</td>
                      <td className="py-3 font-black text-white">{line.dealer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <SourceTags keys={["consumerReports"]} />
            </div>
            <figure>
              <Image
                src="/visuals/key-fob-cost/car-key-fob-on-table.webp"
                alt="A folded car key fob with unlock, lock and trunk buttons on a wooden table beside a pair of black sunglasses"
                width={1536}
                height={1024}
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/60">
                A flip-key fob. A fob and the labor to program it are two separate charges, so
                ask for both before you buy one.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="no-charge" className="section bg-road-black">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <ShieldCheck aria-hidden="true" size={16} />
              Before you pay
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Four ways to spend little or nothing on programming.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Check these first. Whether one helps depends on your car, your keys and the
              dealer.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {freeWays.map((item) => (
              <div key={item.title} className="card-solid p-6">
                <h3 className="text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{item.text}</p>
                <SourceTags keys={item.cite} />
                {item.link ? (
                  <Link
                    href={item.link.href}
                    className="mt-3 inline-flex min-h-11 items-center text-sm font-black text-white underline decoration-road-red/60 underline-offset-2 hover:text-red-200"
                  >
                    {item.link.label}
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="price-movers" className="section border-y border-white/10 bg-panel">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <div className="eyebrow">
              <Gauge aria-hidden="true" size={16} />
              What moves the price
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Five things that can change what your fob costs to program.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Two people asking the same question can get very different answers. These are
              five of the reasons the sources on this page give. The time of the call and
              the location are two more, on Emergency Locksmith Orlando&apos;s price page.
            </p>
            <SourceTags keys={["emergencyPrices"]} />
            <figure className="mt-6">
              <Image
                src="/visuals/key-fob-cost/obd-ii-plug-in-adapters.webp"
                alt="Two plug-in OBD-II scan adapters, one black and one blue, lying on a white surface"
                width={1024}
                height={576}
                loading="lazy"
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="h-auto w-full rounded-md border border-white/10"
              />
              <figcaption className="mt-3 text-sm leading-6 text-white/60">
                Two plug-in OBD-II scan adapters, shown for the shape of the plug; neither
                programs keys. Kelley Blue Book puts an OBD-II key programmer at $50 and an
                aftermarket fob at $50 to $100, with a risk of failed programming and warranty
                trouble.
              </figcaption>
            </figure>
          </div>
          <div className="grid gap-4">
            {priceMovers.map((item) => (
              <div key={item.title} className="card-solid p-6">
                <h3 className="text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{item.text}</p>
                <SourceTags keys={item.cite} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="questions" className="section bg-road-black">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="eyebrow">
              <Info aria-hidden="true" size={16} />
              Questions people ask Google
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              AutoZone, locksmiths, a car with no fob, and how long fobs last.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Google showed these four questions next to this search in Orlando on{" "}
              {updatedLabel}. Each is answered here from the sources on this page.
            </p>
          </div>
          <div className="grid gap-4">
            {paa.map((item) => (
              <div key={item.question} className="card-solid p-6">
                <h3 className="text-xl font-black text-white">{item.question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{item.answer}</p>
                <SourceTags keys={item.cite} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="on-the-call" className="section border-y border-white/10 bg-panel">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <div className="eyebrow">
              <PhoneCall aria-hidden="true" size={16} />
              What RoadZone Plus does
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Key fob programming support in Orlando, price confirmed on the call.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              RoadZone Plus is a 24/7 roadside company based at 7337 Habbersham Dr in Orlando.
              It offers smart key and key fob programming support for compatible vehicles and
              keys. Not every key can be done at the roadside, so the call comes first: it
              tells you whether it can help and the price before any work starts, and if a
              dealer or locksmith is the better route for your key, it says so. Have these
              four things ready.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-primary">
                <PhoneCall aria-hidden="true" size={18} />
                Call {site.phoneDisplay}
              </a>
              <Link href="/services/smart-key-programming" className="btn btn-secondary">
                Key Fob Programming
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {callChecklist.map((item) => (
                <div key={item.label} className="card-solid p-6">
                  <p className="text-xs font-black uppercase text-route-green">{item.label}</p>
                  <p className="mt-3 text-sm leading-6 text-white/72">{item.detail}</p>
                </div>
              ))}
            </div>
            <SourceTags keys={["kbb", "kees"]} />
            <div className="card-solid p-6">
              <h3 className="text-xl font-black text-white">
                Four questions to ask any company before it sends someone
              </h3>
              <ol className="mt-4 grid gap-3">
                {priceQuestions.map((question, index) => (
                  <li key={question} className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-road-red text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm font-bold leading-6 text-white">{question}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="related" className="section bg-road-black">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <MapPin aria-hidden="true" size={16} />
              Related help
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">More on car keys in Orlando.</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="card-solid group p-5 transition hover:-translate-y-1 hover:border-road-red/70"
              >
                <h3 className="text-lg font-black text-white">{link.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/66">{link.text}</p>
                <span className="mt-5 inline-flex min-h-11 items-center text-sm font-black text-white group-hover:text-red-200">
                  Open page
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section border-y border-white/10 bg-panel">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="eyebrow">
              <Info aria-hidden="true" size={16} />
              FAQ
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Key fob programming cost questions
            </h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="card-solid p-6">
                <h3 className="text-xl font-black text-white">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sources" className="section bg-road-black">
        <div className="container">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <ExternalLink aria-hidden="true" size={16} />
              Sources
            </div>
            <h2 className="mt-5 text-4xl font-black text-white">
              Where every price and rule on this page comes from.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Each page below was read on {updatedLabel}. National prices come from AutoZone,
              Kelley Blue Book, Carfax, Consumer Reports, Batteries Plus and Ace Hardware;
              quotes for one fob from Edmunds and Consumer Reports, with its later figure from
              KOMO News; owner programming from Ford,
              Edmunds and AutoZone; Orlando prices from each locksmith&apos;s own site. None
              are RoadZone Plus prices.
            </p>
          </div>
          <div className="mt-8 grid gap-3">
            {Object.values(sources).map((source) => (
              <a
                key={source.href}
                href={source.href}
                className="group rounded-md bg-white/6 p-4 text-sm leading-6 text-white/70 transition hover:bg-white/10 hover:text-white"
                rel="noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-2 font-black text-white group-hover:text-red-200">
                  {source.name}
                  <ExternalLink aria-hidden="true" size={15} className="shrink-0" />
                </span>
                <span className="mt-1 block">{source.note}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-road-red py-12 text-white">
        <div className="container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-white/85">Fob not reading?</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Call RoadZone Plus to ask if your key fob can be programmed, 24/7 in Orlando.
            </h2>
          </div>
          <a
            href={site.phoneHref}
            className="btn border border-white bg-white text-road-black hover:bg-white/90"
          >
            <PhoneCall aria-hidden="true" size={20} />
            {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
