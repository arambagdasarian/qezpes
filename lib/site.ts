// Legal / contact details shown in the footer and on the info pages.
// Ameriabank Internet Acquiring Terms ed. 9, §4.10: the site must show who
// the merchant is, how to reach them, and the policies below.
export const BUSINESS = {
  en: {
    legalName: "Individual Entrepreneur Anna Baghdasaryan",
    shortName: "IE Anna Baghdasaryan",
    address: "2 Meghapart 3, Stepanavan, Lori 1901, Armenia",
  },
  hy: {
    legalName: "Անհատ ձեռնարկատեր Աննա Բաղդասարյան",
    shortName: "ԱՁ Աննա Բաղդասարյան",
    address: "2 Մեղապարտ 3, ք. Ստեփանավան, Լոռու մարզ 1901, Հայաստան",
  },
  tin: "67093514",
  email: "qezpes@gmail.com",
  instagram: "https://www.instagram.com/qezpes/",
  instagramHandle: "@qezpes",
};

export const INFO_PAGES = ["about", "delivery", "returns", "privacy", "payments", "terms"] as const;
export type InfoSlug = (typeof INFO_PAGES)[number];

/** Delivery fee within Armenia (Patet Delivery), AMD. */
export const DELIVERY_AMD = 1000;
