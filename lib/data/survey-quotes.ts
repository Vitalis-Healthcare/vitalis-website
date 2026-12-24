// lib/data/survey-quotes.ts  (v2.12.0)
//
// Every client and caregiver quote on this site comes from here.
//
// Source: interviews done for Vitalis by Activated Insights (formerly Home
// Care Pulse), an independent company, since 2020, plus the letter from our
// first clients (posted by them on Caring.com, 2 March 2018). Rules:
//   1. The words are exactly what the person said. Nothing polished or added.
//   2. The client's own survey says Yes to "Consent to use feedback for
//      marketing purposes". Caregiver surveys do not ask.
//   3. At most an initial and a last name, and only where Okezie approved it
//      (24 Dec 2026). No health details beyond the person's own words.
//   4. No star icons: these are survey answers, not star reviews.
// Which survey each quote came from is recorded in the project, not here.

export interface SurveyQuote { quote: string; who: string }

const client = (year: number, quote: string): SurveyQuote => ({ quote, who: `Vitalis client, Activated Insights survey, ${year}` })
const caregiver = (year: number, quote: string): SurveyQuote => ({ quote, who: `Vitalis caregiver, Activated Insights survey, ${year}` })

export const SURVEY_SOURCE = 'Interviews by Activated Insights (formerly Home Care Pulse), an independent survey company.'

export const Q = {
  // Our first clients. Their full letter, word for word.
  harder: {
    quote: 'Following a poor experience with our previous caregiver and home care agency, we reviewed multiple proposals from several residential home care agencies to provide us service. We eventually settled with Vitalis HealthCare, because of the attention to detail and professionalism with which they handled our assessment. When they began with us, we had several health challenges. We are pleased to say that through the reliable, high quality and well supervised care we receive, all our expectations have been exceeded and we have seen our health situation improve dramatically. We strongly recommend Vitalis HealthCare to any one needing high-quality, affordable home care services for themselves or their loved ones! We are glad that we chose Vitalis HealthCare...',
    who: 'Bob & Peggy H., Annapolis, MD, our very first clients',
  },
  // A daughter's letter, word for word (posted on Caring.com, June 8, 2018).
  nicole: {
    quote: "Vitalis is a wonderful, caring organization filled with professionals and people with a heart for caring. They have been so helpful and accommodating regarding my mom's care. She currently has a caregiver that is so sweet, nurturing, caring and professional. I so appreciated her phone call on her day off to check on my mom after a visit to the ER. I do not have enough room to explain how accommodating they have been with my attempting to schedule times for care and expenses. They were even reaching out to lower cost transportation services on my mother's behalf! They provide all around services and work to assist the family as much as possible. I would highly recommend their services. Everyone there is so personable and professional and willing to work with you as much as you need. They provide quality care and I have already recommended them to a family member looking for services....I recommend them to you too!",
    who: 'Nicole P., Bryans Road, MD, June 2018',
  },
  // Two whole sentences from the first clients' letter, for the home page.
  harderShort: {
    quote: 'We eventually settled with Vitalis HealthCare, because of the attention to detail and professionalism with which they handled our assessment. … We strongly recommend Vitalis HealthCare to any one needing high-quality, affordable home care services for themselves or their loved ones!',
    who: 'Bob & Peggy H., Annapolis, MD, our very first clients',
  },
  bDavis: { quote: 'I like that they have good caregivers. They have helped me with little things like making the bed. I like that they are understanding towards me when I call in.', who: 'B. Davis, client, Activated Insights survey, 2021' },
  aAyala: { quote: 'They care about us and the clients as well. I have had the same client for a long time. I go there every time and she is waiting for me to help her. She loves it.', who: 'A. Ayala, caregiver, Activated Insights survey, 2021' },
  mArmelle: { quote: 'They are always responsive to our needs. They send out refresher training which is very helpful. They tell you about the client and they ask if you would like to work with them.', who: 'M. Armelle, caregiver, Activated Insights survey, 2021' },
  bSampson: { quote: "The people working there are so good. It's like a family. The clients I work with are very nice. The man is like a father. I miss them a lot.", who: 'B. Sampson, caregiver, Activated Insights survey, 2020' },
  paycheck: client(2025, 'They are very compassionate and personable. They love what they do. Some people just do it for the money. We are not just a paycheck to them.'),
  myMom: client(2026, 'My mom is so happy with the person who takes care of her. They pay attention to her.'),
  rest: client(2022, "It helps a lot that I don't have to worry about taking care of my son all day long. That gives me much needed rest and freedom from worry."),
  recommend: client(2023, "I liked that they're compassionate and they're responsive. They just did a good job. They were great and I would definitely recommend them to anybody."),
  encouraging: client(2025, "My caregiver is the most encouraging person, he pretty much knows what to do and I don't have to tell him what to do."),
  extraMile: client(2024, 'I appreciate that my caregivers go the extra mile to make sure I am taken care of.'),
  comfortable: client(2026, 'She has made my mother feel comfortable. She has shown compassion, and we appreciate it.'),
  madeHerDay: client(2024, 'My mother looked forward to the caregivers coming, they made her day. They were with her until the end.'),
  puzzles: client(2022, 'They read books with her, do puzzles, and keep her entertained which is going above and beyond.'),
  wordSearches: client(2021, 'The caregiver does an excellent job with the client who has dementia. The caregiver does puzzles and word searches to help the client.'),
  bestCompany: caregiver(2020, "It's the best company to work for. All nurses in the United States should come work here. My clients and their families are always very nice to me."),
  loveCompassion: caregiver(2026, 'I like the agency because the staff is like a family, and they are full of love and compassion.'),
  goodPlace: caregiver(2025, 'They care about their caregivers and their patients. They have a good work environment.'),
}
