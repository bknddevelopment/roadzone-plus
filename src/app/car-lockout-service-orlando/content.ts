// Copy for /car-lockout-service-orlando (upgrade in place, 2026-11-29).
// Page-only data: the shared focusedPages.ts entry stays unchanged because protected pages use that file.
// The page now owns the situation searches ("locked keys in car", "locked out of car") from Orlando;
// the auto lockout service page keeps "car lockout service orlando" and its own title.
// Every outside fact below is taken from the source named beside it, read 2026-11-29
// (MIT job seo-workflows/data/roadzone-plus/lockout-guide-2026-11-29/sources/).

export const lockoutGuide = {
  href: "/car-lockout-service-orlando",
  title: "Locked Keys in Car in Orlando? What to Do and Who to Call",
  description:
    "Keys locked in the car in Orlando? Call 911 first if a child or pet is inside. Then check the doors, your car's app, AAA or insurance cover, or call RoadZone Plus 24/7.",
  eyebrow: "Locked keys in the car",
  heading: "Locked your keys in the car in Orlando? Here is what to do, in order.",
  answer:
    "If a child, a pet or a vulnerable person is inside, call 911 now: Florida's highway safety department says the inside of a car can heat up by 20 degrees in just 10 minutes. If nobody is inside, check every door and the trunk, ask someone to bring the spare key, and try your car maker's app if it has a remote unlock. Then use the lockout cover you may already have (AAA, your car insurance's roadside assistance, or your rental company), or call RoadZone Plus at (407) 222-2739, 24 hours a day, with no membership needed. Do not pry the door or break a window to get your keys back.",
  serviceType: "Car lockout and locked keys roadside assistance",
  areaServed: "Orlando, FL",
  readOn: "November 29, 2026",
} as const;

export type SourceKey =
  | "flhsmv"
  | "flStatute"
  | "aaaBlog"
  | "aaaFaq"
  | "progressiveClaims"
  | "progressiveAnswers"
  | "chevrolet"
  | "fdotFaq";

export type FirstCheck = {
  title: string;
  text: string;
  sourceKeys: SourceKey[];
};

export const firstChecks: FirstCheck[] = [
  {
    title: "Is anyone inside the car?",
    text: "A child, a pet or a vulnerable person inside turns a lockout into an emergency. The Florida Department of Highway Safety and Motor Vehicles says: \"If you see a child or pet locked in a hot car, take immediate action by calling 911.\" Call 911 before anyone else.",
    sourceKeys: ["flhsmv"],
  },
  {
    title: "Check every door and the trunk",
    text: "AAA's first step is to \"double-check each door to make sure you are really locked out before you call for help.\" Try the rear doors and the trunk or hatch as well as the driver's door.",
    sourceKeys: ["aaaBlog"],
  },
  {
    title: "Can someone bring the spare key?",
    text: "AAA's next step is to call a friend to help you get your spare key. If the spare is at your home or hotel and nobody is inside the car, that can be the quickest fix.",
    sourceKeys: ["aaaBlog"],
  },
  {
    title: "Try your car maker's app",
    text: "Some cars can be unlocked from a phone. Chevrolet's myChevrolet app, for example, has a remote Unlock command, and Chevrolet notes that the lock and unlock feature requires automatic locks. If your car has a maker's app, open it before you call anyone.",
    sourceKeys: ["chevrolet"],
  },
];

export type WhoToCall = {
  situation: string;
  action: string;
  detail: string;
  sourceKeys: SourceKey[];
  link?: { href: string; label: string };
};

export const whoToCall: WhoToCall[] = [
  {
    situation: "A child, pet or vulnerable person is inside",
    action: "Call 911 first",
    detail:
      "Florida's highway safety department says heatstroke in a vehicle can occur when it is as low as 57 degrees outside. Florida law (section 768.139) protects a person who enters a car to remove a vulnerable person or a domestic animal from civil liability for damage to the car if that person meets all five of its conditions: they find the car is locked or there is no other reasonable way out, believe in good faith that the person or animal is in imminent danger of harm, make sure law enforcement is notified or 911 is called before entering or immediately after, use no more force than necessary, and stay with the person or animal in a safe place near the car until law enforcement or another first responder arrives.",
    sourceKeys: ["flhsmv", "flStatute"],
  },
  {
    situation: "You are a AAA member",
    action: "Use your AAA lockout service",
    detail:
      "AAA says vehicle lockout service is included with its membership benefits: tell AAA where you are and a service provider comes to you. If a locksmith is needed, AAA says you can get some reimbursement, and how much depends on your membership level.",
    sourceKeys: ["aaaBlog", "aaaFaq"],
  },
  {
    situation: "Your car insurance includes roadside assistance",
    action: "Check your policy's locksmith cover",
    detail:
      "Policies differ, so read your own. Progressive, for example, says that if your keys are accidentally locked inside the vehicle, its roadside assistance dispatches a qualified service provider, and you are only responsible for replacement key costs.",
    sourceKeys: ["progressiveClaims"],
  },
  {
    situation: "It is a rental car",
    action: "Call the rental company's roadside line, then RoadZone Plus",
    detail:
      "Rental companies set their own lockout terms, and RoadZone's rental car guide lists what the companies at Orlando International Airport say. RoadZone Plus can help with lockout access to a rental, while a replacement key may still have to come from the rental company.",
    sourceKeys: [],
    link: { href: "/locked-keys-in-rental-car-orlando", label: "Rental car lockout guide" },
  },
  {
    situation: "You want the police to open it",
    action: "Expect a referral unless it is an emergency",
    detail:
      "Progressive says police may not be able or allowed to unlock your car unless there is an emergency, such as a small child or pet locked inside, and that for non-emergency lockouts the police will usually call a car locksmith or tow service, which you pay for.",
    sourceKeys: ["progressiveAnswers"],
  },
  {
    situation: "You are on an expressway shoulder",
    action: "Get safe first, then call",
    detail:
      "On a Florida highway you can dial *347 (FHP) on your cell phone to request a Road Ranger. FDOT says motorists are not charged for the service and that availability varies throughout the state. It describes the patrol as limited no-cost highway assistance, so tell the dispatcher it is a lockout. Wait well away from traffic.",
    sourceKeys: ["fdotFaq"],
  },
  {
    situation: "No cover, or you just want it done",
    action: "Call RoadZone Plus, 24 hours",
    detail:
      "RoadZone Plus handles auto lockouts for most common passenger vehicles across Orlando and Central Florida, with a damage-conscious entry approach and no membership needed. The price is confirmed on the call.",
    sourceKeys: [],
  },
];

export const callDetails = [
  {
    label: "Where the key is",
    detail:
      "On the seat, in the trunk, in a bag, in the ignition with the engine running, or lost. If it is lost rather than locked in, say so: a new key cut may need a specialty locksmith.",
  },
  {
    label: "Year, make, model and color",
    detail:
      "Newer and luxury vehicles can need a more careful approach, so the technician arrives prepared for your car.",
  },
  {
    label: "Exactly where you are",
    detail:
      "The hotel, store, garage level, parking row, apartment building or roadside landmark. In a theme park or resort lot, give the lot name and the row.",
  },
  {
    label: "Whether it is a rental",
    detail:
      "Name the rental company if you know it. RoadZone Plus can help with lockout access, while replacement keys may still run through the rental company.",
  },
  {
    label: "Your ID",
    detail:
      "Have your ID ready, since the technician may confirm the vehicle is yours before opening it.",
  },
] as const;

export const dontForce = {
  heading: "Why not break a window to get the keys?",
  text: "Florida's rescue law is about entering a car to remove a vulnerable person or a domestic animal in imminent danger. Getting your own keys back is not what it covers, and a window broken for a lockout is a repair bill. Prying the door, forcing the window or yanking the handles can damage the door, the glass or the lock. If nobody is inside, stop, step back and call.",
  sourceKeys: ["flStatute"] as SourceKey[],
};

export const relatedLinks = [
  {
    href: "/services/auto-lockout",
    title: "Auto Lockout Service",
    text: "RoadZone's lockout service: what is included, how the visit works, and what we can open.",
  },
  {
    href: "/locked-keys-in-rental-car-orlando",
    title: "Locked Keys in a Rental Car",
    text: "What the rental companies at Orlando's airport say to do when the key is locked in.",
  },
  {
    href: "/car-lockout-cost-orlando",
    title: "What a Car Lockout Costs",
    text: "Sourced unlock prices, what AAA covers, and the red flags to watch for on the phone.",
  },
  {
    href: "/roadside-assistance-near-disney-world-resort",
    title: "Roadside Help Near Disney",
    text: "Who to call near Walt Disney World, by place and hour, and what Disney's Car Care Center handles.",
  },
  {
    href: "/key-fob-not-working-orlando",
    title: "Key Fob Not Working",
    text: "A dead fob can look like a lockout. The backup start each maker gives in its own manual.",
  },
  {
    href: "/car-key-replacement-cost-orlando",
    title: "Car Key Replacement Cost",
    text: "When the key is lost, not just locked in: what a new key or fob costs, by key type.",
  },
] as const;

export const faqs = [
  {
    question: "I locked my keys in my car. Who do I call?",
    answer:
      "If a child, pet or vulnerable person is inside, call 911. If not, call whoever already covers you: AAA if you are a member, your car insurer if your policy includes roadside assistance, or the rental company for a rental. With no cover, call a lockout service. RoadZone Plus answers at (407) 222-2739, 24 hours a day, across Orlando and Central Florida.",
  },
  {
    question: "Will the police unlock my car for free?",
    answer:
      "Usually not, unless it is an emergency. Progressive says police may not be able or allowed to unlock your car unless there is an emergency such as a small child or pet locked inside, and that for non-emergency lockouts they will usually call a car locksmith or tow service, which you pay for.",
  },
  {
    question: "Does AAA unlock cars?",
    answer:
      "Yes, for members. AAA says vehicle lockout service is included with its membership benefits and that a service provider comes to you. If a locksmith is needed, AAA says the reimbursement depends on your membership level.",
  },
  {
    question: "Does car insurance cover locked keys in the car?",
    answer:
      "It can, if your policy includes roadside assistance. Progressive, for example, says its roadside assistance dispatches a qualified service provider when keys are accidentally locked inside the vehicle, and that you are only responsible for replacement key costs. Check your own policy's terms.",
  },
  {
    question: "Can I break a car window in Florida to save a dog or child?",
    answer:
      "Florida law (section 768.139) protects a person from civil liability for damage to the car when they enter it to remove a vulnerable person or a domestic animal and meet all five of its conditions: the car is locked or there is no other reasonable way out; they believe in good faith that the person or animal is in imminent danger of harm; law enforcement is notified or 911 is called before entering or immediately after; they use no more force than necessary; and they stay with the person or animal in a safe place near the car until law enforcement or another first responder arrives. Call 911 first.",
  },
  {
    question: "How hot does a locked car get in Orlando?",
    answer:
      "The Florida Department of Highway Safety and Motor Vehicles says Florida temperatures rise rapidly in minutes, even when a car is parked in the shade or has a window cracked, that the inside of a vehicle can heat up by 20 degrees in just 10 minutes, and that heatstroke in a vehicle can occur when it is as low as 57 degrees outside.",
  },
  {
    question: "Will RoadZone Plus ask me to prove the car is mine?",
    answer:
      "Have your ID ready. The technician may confirm the vehicle is yours before opening it.",
  },
  {
    question: "Can RoadZone Plus open every car?",
    answer:
      "Most common passenger vehicles can be helped. Call with the year, make, model and where the key is, and RoadZone Plus confirms the right response before heading out. If you need a new key cut or complex ignition work, a specialty locksmith may still be needed, and RoadZone Plus will say so.",
  },
] as const;

export const sources: Record<SourceKey, { name: string; href: string; note: string }> = {
  flhsmv: {
    name: "Florida Department of Highway Safety and Motor Vehicles, Car and Driveway Safety",
    href: "https://www.flhsmv.gov/safety-center/child-safety/car-driveway-safety/",
    note: "20 degrees in 10 minutes; heatstroke at 57 degrees outside; call 911 for a child or pet in a hot car",
  },
  flStatute: {
    name: "Florida Statutes, section 768.139 (2025), Rescue of vulnerable person or domestic animal from a motor vehicle",
    href: "https://www.flsenate.gov/Laws/Statutes/2025/768.139",
    note: "the conditions for immunity from civil liability for damage to the vehicle",
  },
  aaaBlog: {
    name: "AAA (The Auto Club Group), What to Do When Locked Out of Your Car or Home",
    href: "https://www.acg.aaa.com/connect/blogs/4c/home/what-to-do-when-locked-out-of-your-car-or-home",
    note: "double-check each door; spare key; lockout service included; locksmith reimbursement by membership level",
  },
  aaaFaq: {
    name: "AAA (The Auto Club Group), Roadside Assistance Frequently Asked Questions",
    href: "https://www.acg.aaa.com/knowledge-center/roadside-assistance-faqs",
    note: "Vehicle Lock-out and Locksmith Service is a membership benefit",
  },
  progressiveClaims: {
    name: "Progressive, Roadside Assistance & Trip Interruption Claims",
    href: "https://www.progressive.com/claims/roadside-assistance/",
    note: "locksmith service when keys are locked inside; you pay only replacement key costs",
  },
  progressiveAnswers: {
    name: "Progressive, Locked My Keys in the Car: What To Do?",
    href: "https://www.progressive.com/answers/locked-keys-in-car/",
    note: "what police may and may not do for a lockout",
  },
  chevrolet: {
    name: "Chevrolet, Send Remote Commands (myChevrolet mobile app)",
    href: "https://www.chevrolet.com/support/vehicle/smartphone-connections/mychevrolet-mobile-app/remote-commands",
    note: "remote lock and unlock; the feature requires automatic locks",
  },
  fdotFaq: {
    name: "Florida Department of Transportation, Road Rangers Frequently Asked Questions",
    href: "https://www.fdot.gov/traffic/cvotim/tim/roadrangers/faq.htm",
    note: "*347 to request a Road Ranger; motorists are not charged; limited no-cost highway assistance",
  },
};

export const sourceOrder: SourceKey[] = [
  "flhsmv",
  "flStatute",
  "aaaBlog",
  "aaaFaq",
  "progressiveClaims",
  "progressiveAnswers",
  "chevrolet",
  "fdotFaq",
];
