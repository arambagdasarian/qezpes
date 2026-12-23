import type { Lang } from "./lang";
import type { InfoSlug } from "./site";
import { BUSINESS } from "./site";

// Policy pages required by Ameriabank's Internet Acquiring Terms (ed. 9, §4.10):
// about & contact, delivery, returns & refunds, privacy & cookies, payment
// security / card-data rules, and terms of sale (incl. special offers and
// legal limitations). Armenian is the primary legal version.

export type Block = string | { list: string[] };
export type InfoSection = { h: string; body: Block[] };
export type InfoDoc = { title: string; intro: string; sections: InfoSection[] };

export const UPDATED = "23.12.2026";

const en = BUSINESS.en;
const hy = BUSINESS.hy;
const sellerEn = `${en.legalName}, TIN ${BUSINESS.tin}, ${en.address}. Email: ${BUSINESS.email}.`;
const sellerHy = `${hy.legalName}, ՀՎՀՀ ${BUSINESS.tin}, ${hy.address}։ Էլ․ փոստ՝ ${BUSINESS.email}։`;

const DOCS: Record<Lang, Record<InfoSlug, InfoDoc>> = {
  en: {
    about: {
      title: "About us & contact",
      intro:
        "QezPes (Քեզ Պես, “like you”) is an Armenian clothing brand built around one idea: you are enough.",
      sections: [
        {
          h: "Who we are",
          body: [
            "QezPes was founded on 18 September 2023 by Anna Baghdasaryan. We design and sell oversized unisex t-shirts, hoodies, sweatshirts, sweatpants, bucket hats and kids’ sets carrying Armenian words of self-love.",
            "Every piece is designed by us and cut, sewn, embroidered and hand-printed in Armenia, then packed by hand and delivered to your door.",
          ],
        },
        {
          h: "What we do",
          body: [
            "Our business is the design, production and retail sale of clothing and accessories. Through this website you can browse our collections, see real prices in Armenian drams and place an order for delivery to your address in Armenia.",
          ],
        },
        {
          h: "Seller details",
          body: [
            {
              list: [
                `Seller: ${en.legalName}`,
                `Taxpayer identification number (TIN): ${BUSINESS.tin}`,
                `Registered address: ${en.address}`,
                "Brand: QezPes",
              ],
            },
          ],
        },
        {
          h: "Contact us",
          body: [
            {
              list: [
                `Email: ${BUSINESS.email}`,
                `Instagram: ${BUSINESS.instagramHandle} (direct messages)`,
              ],
            },
            "We answer every message ourselves, usually within one to two business days. For questions about an order, please include your name and the items you ordered.",
          ],
        },
      ],
    },
    delivery: {
      title: "Delivery",
      intro: "We deliver to your address. All orders within Armenia are delivered by Patet Delivery. There is no in-store pick-up.",
      sections: [
        {
          h: "Where we deliver",
          body: [
            "We deliver to any address in the Republic of Armenia: Yerevan and every region.",
            "We currently do not ship from Armenia to the United States. Customers in the US can order only the items available in our Los Angeles stock: write to us to order them. These orders are not paid through this website.",
          ],
        },
        {
          h: "Cost and delivery times",
          body: [
            {
              list: [
                "Yerevan: next-day delivery by courier, 1,000 AMD.",
                "Other regions of Armenia: postal delivery, 1,000 AMD. Delivery times depend on your region; we tell you the expected date when we confirm your order.",
                "Pre-order items are delivered on the date stated on the product at the time of your order.",
              ],
            },
            "The delivery fee is shown in your bag and added to your order total. If a delivery is delayed for reasons beyond our control, we will let you know and give you a new date.",
          ],
        },
        {
          h: "Receiving your order",
          body: [
            "Please check your parcel when it arrives. The person receiving it confirms receipt with their name and signature. The delivery document lists the items, the delivery address, the date and time of delivery, the recipient’s name and signature and, for card payments, the last four digits of the card used.",
            "If the parcel is damaged or something is missing, please tell the courier and write to us the same day.",
          ],
        },
        {
          h: "If we can’t reach you",
          body: [
            "If the order can’t be delivered at the agreed time, we will contact you to arrange delivery again. If it still cannot be delivered, we will contact you to cancel the order and refund the payment to your card.",
          ],
        },
      ],
    },
    returns: {
      title: "Returns & refunds",
      intro:
        "We want you to love what you ordered. If something isn’t right, you can return it under the rules below, in line with the Republic of Armenia Law on Consumer Rights Protection.",
      sections: [
        {
          h: "Returning an item",
          body: [
            {
              list: [
                "You can return an item within 14 days of receiving it.",
                "It must be unworn, unwashed and in its original condition.",
                "Customized and personalized items can’t be returned.",
                "Please keep your purchase receipt: it is needed for a return.",
                "Return delivery is paid by the customer.",
              ],
            },
          ],
        },
        {
          h: "Faulty or wrong items",
          body: [
            "If an item arrives faulty, damaged or different from what you ordered, write to us within 14 days of receiving it, with a photo. We will cover the return and, as you prefer, replace it or refund the full price.",
          ],
        },
        {
          h: "How to return",
          body: [
            {
              list: [
                `Email ${BUSINESS.email} (or message ${BUSINESS.instagramHandle}) with your name, the item, your receipt and the reason for the return.`,
                "We confirm the return and agree how the item will be sent back to us.",
                "We receive and inspect the item and confirm the refund.",
              ],
            },
          ],
        },
        {
          h: "Refunds",
          body: [
            "Once the returned item has been received, inspected and approved, we issue the refund the following day.",
            "Refunds for card payments are made only to the same card used for the payment. We do not give cash refunds for card payments. Depending on your bank, the money can take a few business days to appear on your card.",
            "If an order is cancelled before it is delivered, we refund the full amount to your card.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy & cookies",
      intro:
        "This policy explains what personal data we collect when you order from QezPes, why we use it and how we protect it, in line with the Republic of Armenia Law on Protection of Personal Data.",
      sections: [
        {
          h: "Who is responsible for your data",
          body: [sellerEn],
        },
        {
          h: "What we collect",
          body: [
            {
              list: [
                "Your name, phone number, email address and delivery address.",
                "Your order: items, sizes, colours, amounts and dates.",
                "Messages you send us by email or Instagram.",
              ],
            },
            "We never receive or store your full card number, expiry date or CVV/CVC code. Card details are entered only on the secure payment page of Ameriabank CJSC.",
          ],
        },
        {
          h: "Why we use it",
          body: [
            {
              list: [
                "To confirm, prepare and deliver your order.",
                "To contact you about your order, a return or a refund.",
                "To meet our accounting and tax obligations under Armenian law.",
              ],
            },
            "We do not send advertising without your consent, and we never sell your data.",
          ],
        },
        {
          h: "Who we share it with",
          body: [
            {
              list: [
                "The delivery service: your name, phone number and address, so the parcel can reach you.",
                "Ameriabank CJSC and its processing centre: the data needed to process your payment.",
                "State authorities, only when Armenian law requires it.",
              ],
            },
          ],
        },
        {
          h: "How long we keep it",
          body: [
            "We keep order data for as long as needed to complete the order and handle any returns, and afterwards for the period required by Armenian accounting and tax law.",
          ],
        },
        {
          h: "Your rights",
          body: [
            `You can ask us to show, correct or delete your personal data, or withdraw your consent, by writing to ${BUSINESS.email}. We reply within 10 business days.`,
          ],
        },
        {
          h: "Cookies",
          body: [
            "This website does not use advertising or analytics cookies. Your shopping bag is saved in your own browser (local storage) so it is still there when you come back. It never leaves your device and you can clear it at any time in your browser settings.",
            "The bank’s payment page may use cookies that are strictly necessary for a secure payment. Our hosting provider keeps standard technical logs (such as IP address and browser type) for security.",
          ],
        },
      ],
    },
    payments: {
      title: "Payment security",
      intro:
        "Card payments on qezpes.com are processed by Ameriabank CJSC through its secure virtual POS (vPOS) service.",
      sections: [
        {
          h: "Cards we accept",
          body: [
            "Visa, Mastercard and ArCa cards. All payments are made in Armenian drams (AMD). If your card is in another currency, your bank converts the amount at its own rate.",
            "Paying by card costs the same as any other way of paying: we add no extra fees.",
          ],
        },
        {
          h: "How your card data is protected",
          body: [
            {
              list: [
                "You enter your card details on Ameriabank’s secure payment page, not on our website. QezPes never sees or stores your full card number, expiry date or CVV/CVC code.",
                "The whole website and the payment page use an encrypted HTTPS (TLS) connection.",
                "Payments are confirmed with 3-D Secure (Visa Secure, Mastercard Identity Check, ArCa): your bank may ask for a one-time code to confirm it’s really you.",
                "Card data is processed in line with the Payment Card Industry Data Security Standard (PCI DSS).",
              ],
            },
          ],
        },
        {
          h: "How we use card data",
          body: [
            "Card data is used only to process the payment for your order and, if needed, to return the money to the same card. We receive only the payment result and the last four digits of the card.",
            "We will never ask for your card number, CVV or one-time codes by email, phone or Instagram. If anyone does so in our name, don’t share them and write to us.",
          ],
        },
        {
          h: "Refunds",
          body: [
            "Refunds are made only to the card used for the payment, as described in Returns & refunds.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of sale",
      intro: "These terms apply to every order placed on qezpes.com. By placing an order you accept them.",
      sections: [
        { h: "Seller", body: [sellerEn] },
        {
          h: "Products",
          body: [
            "Each product page describes the item, its colours and sizes. Our tees and hoodies are cut oversized and unisex. Photos are of the real garments; colours can look slightly different on different screens.",
            "If you are unsure about a size, write to us before ordering and we’ll help you choose.",
          ],
        },
        {
          h: "Prices",
          body: [
            "All prices are shown and charged in Armenian drams (AMD). Delivery within Armenia costs 1,000 AMD and is added to your order total, as described in the Delivery terms. Prices in US dollars apply only to items from our Los Angeles stock, ordered by message.",
            "We add no extra fees for paying by card.",
          ],
        },
        {
          h: "Placing an order",
          body: [
            {
              list: [
                "Choose the items, colours and sizes and add them to your bag.",
                "Accept these terms, the Delivery terms and the Returns & refunds policy.",
                "Place the order and pay. We confirm the order by email or message.",
              ],
            },
            "The sale is concluded when we confirm your order. If an item turns out to be out of stock, we tell you straight away and refund any payment in full.",
          ],
        },
        { h: "Payment", body: ["Payment is made by Visa, Mastercard or ArCa card through Ameriabank’s secure payment page. See Payment security."] },
        { h: "Delivery, returns and refunds", body: ["See the Delivery and Returns & refunds pages."] },
        {
          h: "Special offers and pre-orders",
          body: [
            "Discounts and pre-sale prices apply only during the dates stated with the offer and while stock lasts. Offers can’t be combined unless the offer says so. Pre-order items are delivered on the date stated with the offer.",
          ],
        },
        {
          h: "Legal limitations",
          body: [
            "There are no legal age restrictions on our products. Orders should be placed by adults (18+) or with a parent’s or guardian’s consent. Orders paid on this website are delivered within Armenia only.",
          ],
        },
        {
          h: "Governing law",
          body: [
            "These terms are governed by the laws of the Republic of Armenia. We will always try to solve any problem with you directly; if we can’t, disputes are resolved by the courts of the Republic of Armenia.",
          ],
        },
      ],
    },
  },

  hy: {
    about: {
      title: "Մեր մասին և կապ",
      intro: "QezPes-ը (Քեզ Պես) հայկական հագուստի բրենդ է՝ կառուցված մեկ գաղափարի շուրջ․ դու բավարար ես։",
      sections: [
        {
          h: "Ովքեր ենք մենք",
          body: [
            "QezPes-ը հիմնադրվել է 2023 թվականի սեպտեմբերի 18-ին Աննա Բաղդասարյանի կողմից։ Մենք ստեղծում և վաճառում ենք օվերսայզ ունիսեքս շապիկներ, հուդիներ, սվիտշոթներ, սպորտային տաբատներ, պանամաներ և մանկական սեթեր՝ ինքնասիրության մասին հայերեն բառերով։",
            "Յուրաքանչյուր իր մեր դիզայնն է, և կտրվում, կարվում, ասեղնագործվում ու ձեռքով տպագրվում է Հայաստանում, ապա ձեռքով փաթեթավորվում և առաքվում է ձեր դուռը։",
          ],
        },
        {
          h: "Մեր գործունեությունը",
          body: [
            "Մեր գործունեության ոլորտը հագուստի և աքսեսուարների դիզայնն է, արտադրությունը և մանրածախ վաճառքը։ Այս կայքում կարող եք դիտել մեր հավաքածուները, տեսնել իրական գները՝ հայկական դրամով, և պատվիրել՝ ձեր հասցեով առաքմամբ Հայաստանում։",
          ],
        },
        {
          h: "Վաճառողի տվյալներ",
          body: [
            {
              list: [
                `Վաճառող՝ ${hy.legalName}`,
                `Հարկ վճարողի հաշվառման համար (ՀՎՀՀ)՝ ${BUSINESS.tin}`,
                `Գրանցման հասցե՝ ${hy.address}`,
                "Բրենդ՝ QezPes",
              ],
            },
          ],
        },
        {
          h: "Կապ մեզ հետ",
          body: [
            {
              list: [
                `Էլ․ փոստ՝ ${BUSINESS.email}`,
                `Instagram՝ ${BUSINESS.instagramHandle} (անձնական հաղորդագրություններ)`,
              ],
            },
            "Յուրաքանչյուր հաղորդագրության պատասխանում ենք անձամբ, սովորաբար մեկ-երկու աշխատանքային օրվա ընթացքում։ Պատվերի վերաբերյալ հարցերի դեպքում խնդրում ենք նշել ձեր անունը և պատվիրված իրերը։",
          ],
        },
      ],
    },
    delivery: {
      title: "Առաքում",
      intro: "Առաքումն իրականացվում է ձեր հասցեով։ Հայաստանի տարածքում բոլոր պատվերներն առաքվում են Patet Delivery ծառայության միջոցով։ Խանութից վերցնելու տարբերակ չկա։",
      sections: [
        {
          h: "Ուր ենք առաքում",
          body: [
            "Առաքում ենք Հայաստանի Հանրապետության ցանկացած հասցեով՝ Երևանում և բոլոր մարզերում։",
            "Այս պահին Հայաստանից ԱՄՆ առաքում չենք իրականացնում։ ԱՄՆ-ում գտնվող գնորդները կարող են պատվիրել միայն մեր Լոս Անջելեսի պահեստում առկա ապրանքները՝ գրելով մեզ։ Այդ պատվերները չեն վճարվում այս կայքի միջոցով։",
          ],
        },
        {
          h: "Արժեք և ժամկետներ",
          body: [
            {
              list: [
                "Երևան՝ առաքում հաջորդ օրը, առաքիչի միջոցով, 1.000 ֏։",
                "Հայաստանի մարզեր՝ փոստային առաքում, 1.000 ֏։ Ժամկետը կախված է մարզից․ պատվերը հաստատելիս կնշենք առաքման սպասվող ամսաթիվը։",
                "Նախապատվերով իրերն առաքվում են պատվերի պահին ապրանքի մոտ նշված ամսաթվին։",
              ],
            },
            "Առաքման արժեքը ցուցադրվում է զամբյուղում և ավելացվում պատվերի ընդհանուր գումարին։ Մեզնից անկախ պատճառներով ուշացման դեպքում կտեղեկացնենք ձեզ և կնշենք նոր ամսաթիվ։",
          ],
        },
        {
          h: "Պատվերի ստացում",
          body: [
            "Խնդրում ենք ստուգել ծանրոցը ստանալիս։ Ստացողը հաստատում է ստացումը իր անունով, ազգանունով և ստորագրությամբ։ Առաքման փաստաթղթում նշվում են ապրանքների նկարագրությունը, առաքման հասցեն, առաքման ամսաթիվը և ժամը, ստացողի անունը, ազգանունը և ստորագրությունը, իսկ քարտով վճարման դեպքում՝ քարտի վերջին չորս թվանշանները։",
            "Եթե ծանրոցը վնասված է կամ ինչ-որ բան բացակայում է, խնդրում ենք տեղեկացնել առաքիչին և նույն օրը գրել մեզ։",
          ],
        },
        {
          h: "Եթե չենք կարողանում կապվել ձեզ հետ",
          body: [
            "Եթե պատվերը հնարավոր չէ առաքել համաձայնեցված ժամին, կկապվենք ձեզ հետ՝ առաքումը կրկին կազմակերպելու համար։ Եթե այն կրկին հնարավոր չէ առաքել, կկապվենք ձեզ հետ՝ պատվերը չեղարկելու և գումարը ձեր քարտին վերադարձնելու համար։",
          ],
        },
      ],
    },
    returns: {
      title: "Վերադարձ և գումարի հետվճարում",
      intro:
        "Ուզում ենք, որ սիրեք ձեր պատվերը։ Եթե ինչ-որ բան այնպես չէ, կարող եք վերադարձնել այն ստորև նշված կանոններով՝ «Սպառողների իրավունքների պաշտպանության մասին» ՀՀ օրենքին համապատասխան։",
      sections: [
        {
          h: "Ապրանքի վերադարձ",
          body: [
            {
              list: [
                "Ապրանքը կարող եք վերադարձնել ստանալուց հետո 14 օրվա ընթացքում։",
                "Այն պետք է կրված չլինի, լվացված չլինի և լինի իր սկզբնական վիճակում։",
                "Անհատական պատվերով և անհատականացված ապրանքները ենթակա չեն վերադարձի։",
                "Խնդրում ենք պահպանել գնման անդորրագիրը․ այն անհրաժեշտ է վերադարձի համար։",
                "Վերադարձի առաքման ծախսը կրում է գնորդը։",
              ],
            },
          ],
        },
        {
          h: "Թերի կամ սխալ ապրանք",
          body: [
            "Եթե ապրանքը ստացել եք թերի, վնասված կամ պատվիրվածից տարբեր, գրեք մեզ ստանալուց հետո 14 օրվա ընթացքում՝ կցելով լուսանկար։ Վերադարձի ծախսը կհոգանք մենք և, ըստ ձեր ընտրության, կփոխարինենք ապրանքը կամ կվերադարձնենք ամբողջ գումարը։",
          ],
        },
        {
          h: "Ինչպես վերադարձնել",
          body: [
            {
              list: [
                `Գրեք ${BUSINESS.email} հասցեին (կամ ${BUSINESS.instagramHandle} Instagram էջին)՝ նշելով ձեր անունը, ապրանքը, կցելով անդորրագիրը և նշելով վերադարձի պատճառը։`,
                "Մենք կհաստատենք վերադարձը և կհամաձայնեցնենք, թե ինչպես ուղարկել ապրանքը։",
                "Ապրանքը ստանալուց հետո կստուգենք այն և կհաստատենք գումարի վերադարձը։",
              ],
            },
          ],
        },
        {
          h: "Գումարի հետվճարում",
          body: [
            "Վերադարձված ապրանքը ստանալուց, ստուգելուց և հաստատելուց հետո գումարը վերադարձնում ենք հաջորդ օրը։",
            "Քարտով վճարված գումարը վերադարձվում է միայն նույն քարտին, որով կատարվել է վճարումը։ Քարտային վճարումների դիմաց կանխիկ գումար չենք վերադարձնում։ Կախված ձեր բանկից՝ գումարը քարտին կարող է հասնել մի քանի աշխատանքային օրվա ընթացքում։",
            "Եթե պատվերը չեղարկվում է մինչև առաքումը, ամբողջ գումարը վերադարձվում է ձեր քարտին։",
          ],
        },
      ],
    },
    privacy: {
      title: "Գաղտնիություն և cookie-ներ",
      intro:
        "Այս քաղաքականությունը բացատրում է, թե ինչ անձնական տվյալներ ենք հավաքում QezPes-ից պատվիրելիս, ինչու ենք դրանք օգտագործում և ինչպես ենք պաշտպանում՝ «Անձնական տվյալների պաշտպանության մասին» ՀՀ օրենքին համապատասխան։",
      sections: [
        { h: "Ով է պատասխանատու ձեր տվյալների համար", body: [sellerHy] },
        {
          h: "Ինչ ենք հավաքում",
          body: [
            {
              list: [
                "Ձեր անունը, հեռախոսահամարը, էլ․ փոստը և առաքման հասցեն։",
                "Ձեր պատվերը՝ ապրանքներ, չափսեր, գույներ, գումարներ և ամսաթվեր։",
                "Էլ․ փոստով կամ Instagram-ով ուղարկված հաղորդագրությունները։",
              ],
            },
            "Մենք երբեք չենք ստանում և չենք պահում ձեր քարտի ամբողջական համարը, գործողության ժամկետը կամ CVV/CVC կոդը։ Քարտի տվյալները մուտքագրվում են միայն «Ամերիաբանկ» ՓԲԸ-ի անվտանգ վճարային էջում։",
          ],
        },
        {
          h: "Ինչի համար ենք օգտագործում",
          body: [
            {
              list: [
                "Ձեր պատվերը հաստատելու, պատրաստելու և առաքելու համար։",
                "Պատվերի, վերադարձի կամ գումարի հետվճարման վերաբերյալ ձեզ հետ կապվելու համար։",
                "ՀՀ օրենսդրությամբ սահմանված հաշվապահական և հարկային պարտավորությունները կատարելու համար։",
              ],
            },
            "Առանց ձեր համաձայնության գովազդ չենք ուղարկում և երբեք չենք վաճառում ձեր տվյալները։",
          ],
        },
        {
          h: "Ում հետ ենք կիսում",
          body: [
            {
              list: [
                "Առաքման ծառայությանը՝ ձեր անունը, հեռախոսահամարը և հասցեն, որպեսզի ծանրոցը հասնի ձեզ։",
                "«Ամերիաբանկ» ՓԲԸ-ին և նրա պրոցեսինգային կենտրոնին՝ վճարումը մշակելու համար անհրաժեշտ տվյալները։",
                "Պետական մարմիններին՝ միայն ՀՀ օրենսդրությամբ նախատեսված դեպքերում։",
              ],
            },
          ],
        },
        {
          h: "Որքան ժամանակ ենք պահում",
          body: [
            "Պատվերի տվյալները պահում ենք այնքան, որքան անհրաժեշտ է պատվերն ավարտելու և հնարավոր վերադարձերը սպասարկելու համար, իսկ դրանից հետո՝ ՀՀ հաշվապահական և հարկային օրենսդրությամբ սահմանված ժամկետով։",
          ],
        },
        {
          h: "Ձեր իրավունքները",
          body: [
            `Կարող եք պահանջել տեսնել, ուղղել կամ ջնջել ձեր անձնական տվյալները կամ հետ վերցնել ձեր համաձայնությունը՝ գրելով ${BUSINESS.email} հասցեին։ Պատասխանում ենք 10 աշխատանքային օրվա ընթացքում։`,
          ],
        },
        {
          h: "Cookie-ներ",
          body: [
            "Այս կայքը չի օգտագործում գովազդային կամ վերլուծական cookie-ներ։ Ձեր զամբյուղը պահվում է ձեր իսկ բրաուզերում (local storage), որպեսզի վերադառնալիս այն տեղում լինի։ Այն երբեք դուրս չի գալիս ձեր սարքից, և կարող եք ցանկացած պահի ջնջել այն բրաուզերի կարգավորումներում։",
            "Բանկի վճարային էջը կարող է օգտագործել անվտանգ վճարման համար խիստ անհրաժեշտ cookie-ներ։ Մեր հոսթինգ մատակարարը անվտանգության նպատակով պահում է ստանդարտ տեխնիկական գրառումներ (օրինակ՝ IP հասցե և բրաուզերի տեսակ)։",
          ],
        },
      ],
    },
    payments: {
      title: "Վճարումների անվտանգություն",
      intro:
        "qezpes.com կայքում քարտային վճարումները մշակվում են «Ամերիաբանկ» ՓԲԸ-ի կողմից՝ նրա անվտանգ վիրտուալ POS (vPOS) ծառայության միջոցով։",
      sections: [
        {
          h: "Ընդունվող քարտեր",
          body: [
            "Visa, Mastercard և ArCa քարտեր։ Բոլոր վճարումները կատարվում են հայկական դրամով (AMD)։ Եթե ձեր քարտը այլ արժույթով է, գումարը փոխարկում է ձեր բանկը՝ իր փոխարժեքով։",
            "Քարտով վճարումն արժե նույնքան, որքան վճարման ցանկացած այլ եղանակ․ լրացուցիչ վճարներ չենք գանձում։",
          ],
        },
        {
          h: "Ինչպես են պաշտպանված ձեր քարտի տվյալները",
          body: [
            {
              list: [
                "Քարտի տվյալները մուտքագրում եք «Ամերիաբանկ»-ի անվտանգ վճարային էջում, ոչ թե մեր կայքում։ QezPes-ը երբեք չի տեսնում և չի պահում ձեր քարտի ամբողջական համարը, գործողության ժամկետը կամ CVV/CVC կոդը։",
                "Ամբողջ կայքը և վճարային էջը օգտագործում են գաղտնագրված HTTPS (TLS) կապ։",
                "Վճարումները հաստատվում են 3-D Secure տեխնոլոգիայով (Visa Secure, Mastercard Identity Check, ArCa)․ ձեր բանկը կարող է խնդրել մեկանգամյա կոդ՝ հաստատելու, որ վճարողը դուք եք։",
                "Քարտային տվյալները մշակվում են վճարային քարտերի տվյալների անվտանգության ստանդարտին (PCI DSS) համապատասխան։",
              ],
            },
          ],
        },
        {
          h: "Ինչպես ենք օգտագործում քարտային տվյալները",
          body: [
            "Քարտային տվյալներն օգտագործվում են միայն ձեր պատվերի վճարումը մշակելու և, անհրաժեշտության դեպքում, գումարը նույն քարտին վերադարձնելու համար։ Մենք ստանում ենք միայն վճարման արդյունքը և քարտի վերջին չորս թվանշանները։",
            "Մենք երբեք չենք խնդրի ձեր քարտի համարը, CVV կոդը կամ մեկանգամյա կոդերը էլ․ փոստով, հեռախոսով կամ Instagram-ով։ Եթե որևէ մեկը դա անում է մեր անունից, մի՛ տրամադրեք դրանք և գրեք մեզ։",
          ],
        },
        {
          h: "Գումարի հետվճարում",
          body: ["Գումարը վերադարձվում է միայն վճարման համար օգտագործված քարտին, ինչպես նկարագրված է «Վերադարձ և գումարի հետվճարում» էջում։"],
        },
      ],
    },
    terms: {
      title: "Վաճառքի պայմաններ",
      intro: "Այս պայմանները կիրառվում են qezpes.com կայքում կատարված յուրաքանչյուր պատվերի նկատմամբ։ Պատվեր կատարելով՝ դուք ընդունում եք դրանք։",
      sections: [
        { h: "Վաճառող", body: [sellerHy] },
        {
          h: "Ապրանքներ",
          body: [
            "Յուրաքանչյուր ապրանքի էջում նկարագրված են ապրանքը, դրա գույները և չափսերը։ Մեր շապիկներն ու հուդիները օվերսայզ են և ունիսեքս։ Լուսանկարները իրական հագուստինն են․ գույները տարբեր էկրաններին կարող են մի փոքր տարբերվել։",
            "Եթե վստահ չեք չափսի հարցում, գրեք մեզ մինչև պատվիրելը, և մենք կօգնենք ընտրել։",
          ],
        },
        {
          h: "Գներ",
          body: [
            "Բոլոր գները նշված են և գանձվում են հայկական դրամով (AMD)։ Հայաստանի տարածքում առաքման արժեքը 1.000 ֏ է և ավելացվում է պատվերի ընդհանուր գումարին՝ առաքման պայմաններին համապատասխան։ ԱՄՆ դոլարով գները վերաբերում են միայն մեր Լոս Անջելեսի պահեստի ապրանքներին, որոնք պատվիրվում են հաղորդագրությամբ։",
            "Քարտով վճարելու համար լրացուցիչ վճարներ չենք գանձում։",
          ],
        },
        {
          h: "Պատվերի կատարում",
          body: [
            {
              list: [
                "Ընտրեք ապրանքները, գույներն ու չափսերը և ավելացրեք զամբյուղ։",
                "Ընդունեք այս պայմանները, առաքման պայմանները և վերադարձի ու գումարի հետվճարման կանոնները։",
                "Կատարեք պատվերը և վճարեք։ Մենք պատվերը հաստատում ենք էլ․ փոստով կամ հաղորդագրությամբ։",
              ],
            },
            "Վաճառքը համարվում է կնքված պատվերը հաստատելու պահից։ Եթե ապրանքը պահեստում չլինի, անմիջապես կտեղեկացնենք ձեզ և ամբողջությամբ կվերադարձնենք վճարված գումարը։",
          ],
        },
        { h: "Վճարում", body: ["Վճարումը կատարվում է Visa, Mastercard կամ ArCa քարտով՝ «Ամերիաբանկ»-ի անվտանգ վճարային էջի միջոցով։ Տե՛ս «Վճարումների անվտանգություն»։"] },
        { h: "Առաքում, վերադարձ և գումարի հետվճարում", body: ["Տե՛ս «Առաքում» և «Վերադարձ և գումարի հետվճարում» էջերը։"] },
        {
          h: "Հատուկ առաջարկներ և նախապատվերներ",
          body: [
            "Զեղչերը և նախավաճառքի գները գործում են միայն առաջարկի մոտ նշված ժամկետում և մինչև պաշարի սպառումը։ Առաջարկները չեն համակցվում, եթե առաջարկում այլ բան նշված չէ։ Նախապատվերով իրերն առաքվում են առաջարկի մոտ նշված ամսաթվին։",
          ],
        },
        {
          h: "Իրավական սահմանափակումներ",
          body: [
            "Մեր ապրանքների համար տարիքային սահմանափակումներ չկան։ Պատվերը պետք է կատարի չափահաս անձը (18+) կամ ծնողի կամ խնամակալի համաձայնությամբ։ Այս կայքում վճարված պատվերներն առաքվում են միայն Հայաստանի տարածքում։",
          ],
        },
        {
          h: "Կիրառելի իրավունք",
          body: [
            "Այս պայմանները կարգավորվում են Հայաստանի Հանրապետության օրենսդրությամբ։ Ցանկացած խնդիր միշտ կփորձենք լուծել անմիջապես ձեզ հետ, իսկ եթե դա հնարավոր չլինի, վեճերը լուծվում են ՀՀ դատարաններում։",
          ],
        },
      ],
    },
  },
};

export const infoDoc = (lang: Lang, slug: InfoSlug) => DOCS[lang][slug];
