import type { Topic } from "@/lib/types";

export const topics: readonly Topic[] = [
  {
    slug: "visas",
    title: "Visas and work rights",
    navTitle: "Visas",
    description: "Work hours, the points test, VEVO, and the migration agent register.",
    finance: false,
    intro: [
      "Work rights sit on the visa, not in a group chat. Most subclass 500 holders can work 48 hours a fortnight while the course is in session, and unlimited hours in a scheduled break. Research degrees differ, and so does any visa you held before this one. VEVO is the check that matches your passport.",
      "Skilled visas 189, 190 and 491 are points-tested. Home Affairs publishes the tables and a calculator. Meeting the 65-point threshold lets you lodge an expression of interest. It does not mean you will be invited. For advice on your own application, use a registered migration agent.",
    ],
  },
  {
    slug: "arriving",
    title: "Arriving in Australia",
    navTitle: "Arriving",
    description: "The first-month order: identity, health cover, myGov, and a TFN.",
    finance: false,
    intro: [
      "The first month is admin. Health cover, a digital identity, a bank account, and a tax file number unblock almost everything else. Do those before you compare phone plans.",
      "The list below is that order. Each item leaves this site and opens the official page.",
    ],
  },
  {
    slug: "banking",
    title: "Banking and money transfers",
    navTitle: "Banking",
    description: "Everyday accounts, overseas transfers, and the scam patterns to refuse.",
    finance: true,
    intro: [
      "An everyday account is where wages and rent should land. MoneySmart, the government money guide, explains fees and overseas transfers without selling you a product. Banks and transfer companies are businesses. Check a transfer firm is on the AUSTRAC register before you send a large amount.",
      "Messages about a stuck visa, a parcel, or a “safe account” are a common way new arrivals lose money. Hang up, then open the official site yourself.",
    ],
  },
  {
    slug: "tax-super",
    title: "Tax and super",
    navTitle: "Tax and super",
    description: "TFN, ABN, tax returns, and what happens to super when you leave.",
    finance: true,
    intro: [
      "A tax file number is free. Quote it to your employer, or more tax is withheld from your pay. Anyone who charges you to “get” a TFN is not the Tax Office.",
      "Super is paid by your employer into a fund, on top of your wage, when you are an employee. If you later leave on a temporary visa you may be able to claim it as a departing Australia superannuation payment. That payment is taxed. The claim is made after you have left.",
    ],
  },
  {
    slug: "jobs",
    title: "Jobs and side income",
    navTitle: "Jobs",
    description: "Minimum pay, gig-work tax, and where a visa does not cancel your rights.",
    finance: false,
    intro: [
      "Pay, breaks, and pay slips come from the Fair Work system, including when your visa is temporary. An employer cannot cancel your visa.",
      "Delivery and rideshare work is often contracting, not a job. The Tax Office treats ride-sourcing as a business, with an ABN and GST from the first fare. Read that page before you sign up to a platform. This site does not publish personal signup codes.",
    ],
  },
  {
    slug: "housing",
    title: "Housing and renting",
    navTitle: "Housing",
    description: "Bonds and tenancy rules in the state where you will actually live.",
    finance: false,
    intro: [
      "Renting law is state law. In Queensland the bond is lodged with the Residential Tenancies Authority. New South Wales, Victoria, and Western Australia each have their own office. Read the page for the state you will live in.",
      "Do not transfer a bond to a private account because a listing rushed you. Inspect the place, and keep the entry condition report.",
    ],
  },
  {
    slug: "health",
    title: "Health",
    navTitle: "Health",
    description: "OSHC, Medicare eligibility, and reciprocal health care.",
    finance: false,
    intro: [
      "A student visa usually requires Overseas Student Health Cover for the whole stay. You buy it from a registered insurer. Medicare is a separate system. Some countries have a reciprocal agreement for medically necessary care. That agreement does not, on its own, remove an OSHC condition.",
      "healthdirect is the public health information service. In an emergency, call 000.",
    ],
  },
  {
    slug: "study",
    title: "Study",
    navTitle: "Study",
    description: "CRICOS, the regulators, and help if a provider closes.",
    finance: false,
    intro: [
      "On a student visa, the course should be on CRICOS. Higher education providers are listed on the TEQSA National Register. Many vocational providers are regulated by ASQA.",
      "If a provider closes or stops teaching your course, the Tuition Protection Service is the official place to start.",
    ],
  },
  {
    slug: "transport",
    title: "Transport and driving licences",
    navTitle: "Transport",
    description: "Licence transfers and the ticket system in your city.",
    finance: false,
    intro: [
      "An overseas licence is often valid for a short stay. After that, the state you live in sets the transfer rule. In Brisbane, start with the Queensland pages. Victoria uses a six-month mark. South Australia lets temporary visa holders keep driving on a current overseas licence, and expects permanent residents to transfer.",
      "Public transport tickets are state systems too. South East Queensland uses Translink. Sydney uses Opal.",
    ],
  },
];
