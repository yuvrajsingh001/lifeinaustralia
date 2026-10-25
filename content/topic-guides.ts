import type { TopicQuestion, TopicSlug } from "@/lib/types";

export type TopicGuide = {
  slug: TopicSlug;
  /** Two or three sentences, drawn from the topic intro and the linked official pages. */
  directAnswer: string;
  questions: readonly TopicQuestion[];
};

export function sentenceCount(text: string): number {
  return text
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean).length;
}

export function getTopicGuide(slug: string): TopicGuide | undefined {
  return topicGuides.find((guide) => guide.slug === slug);
}

/**
 * Answers restate the topic intros and the summaries already on the linked cards.
 * They do not add figures that are not in those sources.
 */
export const topicGuides: readonly TopicGuide[] = [
  {
    slug: "visas",
    directAnswer:
      "Work rights sit on the visa, not in a group chat. Most subclass 500 holders can work 48 hours a fortnight while the course is in session, and unlimited hours in a scheduled break. Skilled visas 189, 190 and 491 are points-tested, and meeting the 65-point threshold lets you lodge an expression of interest without meaning you will be invited.",
    questions: [
      {
        group: "Student visa",
        question: "How many hours can a student visa holder work?",
        answer:
          "Most subclass 500 holders can work 48 hours a fortnight while the course is in session, and unlimited hours in a scheduled break. Research degrees differ, and VEVO is the check that matches your passport.",
      },
      {
        group: "Skilled visas",
        question: "Does a score of 65 points mean you will be invited?",
        answer:
          "Home Affairs publishes the points tables and a calculator for visas 189, 190 and 491. Meeting the 65-point threshold lets you lodge an expression of interest, and it does not mean you will be invited.",
      },
      {
        group: "Check the visa you hold",
        question: "How do you check the visa you already hold?",
        answer:
          "VEVO shows the conditions on the visa that matches your passport, including work. For advice on your own application, use a registered migration agent and check them on the OMARA register.",
      },
    ],
  },
  {
    slug: "arriving",
    directAnswer:
      "The first month is admin. Health cover, a digital identity, a bank account, and a tax file number unblock almost everything else. Do those before you compare phone plans.",
    questions: [
      {
        group: "checklist",
        question: "What should you sort out in the first month?",
        answer:
          "Health cover, a digital identity, a bank account, and a tax file number come before phone plans. Each item on the list opens the official page.",
      },
      {
        group: "First month",
        question: "Where do the official arrival guides start?",
        answer:
          "Study Australia and Home Affairs both publish settling-in pages for people who have arrived or are about to. myID is the digital identity used to sign in to services such as the Tax Office, and myGov is the account you create in your own name.",
      },
      {
        group: "Household",
        question: "Where do household purchases sit on this page?",
        answer:
          "Household setup is a shop, not an official step. The Amazon link on this page is a commercial referral, and it is not a government source.",
      },
    ],
  },
  {
    slug: "banking",
    directAnswer:
      "An everyday account is where wages and rent should land. MoneySmart explains fees and overseas transfers without selling you a product, and a transfer firm should be on the AUSTRAC register before you send a large amount. Messages about a stuck visa, a parcel, or a safe account are a common way new arrivals lose money.",
    questions: [
      {
        group: "Everyday money",
        question: "How do you open an everyday account?",
        answer:
          "MoneySmart's guide explains opening an everyday account, getting paid, and keeping money in your own name. Banks are businesses, and this page does not recommend one.",
      },
      {
        group: "Money transfers",
        question: "How do you send money overseas?",
        answer:
          "MoneySmart explains how to compare exchange rates and fees, and why the transfer firm should be registered with AUSTRAC. Search the AUSTRAC remittance register before you use a money-transfer business.",
      },
      {
        group: "Scams",
        question: "What should you do with a message about a stuck visa or a safe account?",
        answer:
          "Hang up, then open the official site yourself. MoneySmart describes banking scams, and Scamwatch is where you report a scam, including visa and parcel texts.",
      },
    ],
  },
  {
    slug: "tax-super",
    directAnswer:
      "A tax file number is free, and you should quote it to your employer or more tax is withheld from your pay. Super is paid by your employer into a fund, on top of your wage, when you are an employee. If you later leave on a temporary visa you may be able to claim it as a departing Australia superannuation payment, which is taxed and claimed after you have left.",
    questions: [
      {
        group: "Tax file number",
        question: "How do you get a tax file number?",
        answer:
          "Applying for a tax file number is free, and the right form depends on your residency and visa. Anyone who charges you to get a TFN is not the Tax Office.",
      },
      {
        group: "ABN and leaving",
        question: "When do you need an ABN, and what happens when you leave?",
        answer:
          "Not every worker needs an Australian business number, and an ABN comes with obligations. When you leave, the Tax Office explains lodging a return, including from overseas, and the outline of a departing super claim.",
      },
      {
        group: "Super",
        question: "What happens to super when a temporary visa ends?",
        answer:
          "A departing Australia superannuation payment is for after a temporary visa ends, and the payment is taxed. MoneySmart's guide to choosing a fund is general information, not a product recommendation.",
      },
    ],
  },
  {
    slug: "jobs",
    directAnswer:
      "Pay, breaks, and pay slips come from the Fair Work system, including when your visa is temporary. An employer cannot cancel your visa. Delivery and rideshare work is often contracting, not a job, and the Tax Office treats ride-sourcing as a business, with an ABN and GST from the first fare.",
    questions: [
      {
        group: "Pay and rights",
        question: "Does a temporary visa cancel your workplace rights?",
        answer:
          "Workplace laws apply regardless of visa status, and an employer cannot cancel your visa. Minimum pay, breaks, and pay slips come from the Fair Work system, and rates change, so use the Pay Calculator rather than a number forwarded in a chat.",
      },
      {
        group: "Gig and contract work",
        question: "How is gig and rideshare work taxed?",
        answer:
          "Delivery and rideshare work is often contracting, not a job. The Tax Office treats ride-sourcing as a business, with an ABN and GST from the first fare, unless you are an employee.",
      },
      {
        group: "Finding work",
        question: "Where do you look for work help?",
        answer:
          "Workforce Australia is the national employment service, and eligibility for help depends on your visa and circumstances.",
      },
    ],
  },
  {
    slug: "housing",
    directAnswer:
      "Renting law is state law. In Queensland the bond is lodged with the Residential Tenancies Authority, and New South Wales, Victoria, and Western Australia each have their own office. Do not transfer a bond to a private account because a listing rushed you.",
    questions: [
      {
        group: "Queensland",
        question: "Where is a Queensland rental bond lodged?",
        answer:
          "In Queensland the bond is lodged with the Residential Tenancies Authority, not left in an agent's account. Inspect the place, and keep the entry condition report.",
      },
      {
        group: "Other states",
        question: "Which office covers renting in other states?",
        answer:
          "New South Wales, Victoria, and Western Australia each publish their own renting rules, including bonds and repairs. Read the page for the state you will live in.",
      },
      {
        group: "Power bills",
        question: "How do you compare electricity and gas plans?",
        answer:
          "Energy Made Easy is the government comparison site for electricity and gas plans in the states it covers. Victoria uses Victorian Energy Compare, and Energy Made Easy does not replace it.",
      },
    ],
  },
  {
    slug: "health",
    directAnswer:
      "A student visa usually requires Overseas Student Health Cover for the whole stay, bought from a registered insurer. Medicare is a separate system, and a reciprocal agreement for medically necessary care does not, on its own, remove an OSHC condition. healthdirect is the public health information service, and in an emergency, call 000.",
    questions: [
      {
        group: "Overseas student health cover",
        question: "Do student visas need Overseas Student Health Cover?",
        answer:
          "A student visa usually requires Overseas Student Health Cover for the whole stay. You buy it from a registered insurer, and the official page explains how it sits alongside Medicare.",
      },
      {
        group: "Medicare",
        question: "Does a reciprocal health agreement replace OSHC?",
        answer:
          "Some countries have a reciprocal agreement for medically necessary care, and that agreement does not, on its own, remove an OSHC condition. healthdirect is the public health information service, and in an emergency, call 000.",
      },
    ],
  },
  {
    slug: "study",
    directAnswer:
      "On a student visa, the course should be on CRICOS. Higher education providers are listed on the TEQSA National Register, and many vocational providers are regulated by ASQA. If a provider closes or stops teaching your course, the Tuition Protection Service is the official place to start.",
    questions: [
      {
        group: "Courses and providers",
        question: "How do you check a course is open to international students?",
        answer:
          "On a student visa, the course should be on CRICOS, and you can search the register before you pay a deposit. Higher education providers are listed on the TEQSA National Register, and many vocational providers are regulated by ASQA.",
      },
      {
        group: "If a provider closes",
        question: "What if your education provider closes?",
        answer:
          "If a provider closes or stops teaching your course, the Tuition Protection Service is the official place to start. ASQA publishes steps for vocational students, including international students, if a provider shuts.",
      },
    ],
  },
  {
    slug: "transport",
    directAnswer:
      "An overseas licence is often valid for a short stay, and the state you live in sets the transfer rule after that. Victoria uses a six-month mark, and South Australia lets temporary visa holders keep driving on a current overseas licence while permanent residents are expected to transfer. Public transport tickets are state systems too: South East Queensland uses Translink, and Sydney uses Opal.",
    questions: [
      {
        group: "Driver licences",
        question: "How long can you drive on an overseas licence?",
        answer:
          "In Brisbane, start with the Queensland pages on overseas licences and transfers. Victoria uses a six-month mark, and in South Australia temporary visa holders can drive on a current overseas licence while permanent residents have three months to transfer.",
      },
      {
        group: "Tickets",
        question: "Which public transport ticket does your city use?",
        answer:
          "South East Queensland, including Brisbane, uses Translink for buses, trains, ferries, and trams. Sydney uses the Opal card and contactless payments from Transport for NSW.",
      },
    ],
  },
];
