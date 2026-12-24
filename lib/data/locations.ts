export interface FAQ { q: string; a: string }

export interface AgingOffice { name: string; address: string; phone: string }

export interface LocationData {
  slug: string
  city: string            // display name: "Silver Spring" or "Howard County"
  state: string
  county: string
  kind: 'city' | 'county'
  metaTitle: string
  metaDescription: string
  tagline: string
  intro: string[]
  local: { heading: string; body: string }[]
  neighborhoods: string
  hospitals: string[]
  aging: AgingOffice
  faqs: FAQ[]
  relatedLocations: { city: string; slug: string }[]
}

// Local aging offices, from the Maryland Department of Aging directory (read December 2026).
const AGING: Record<string, AgingOffice> = {
  montgomery: { name: "Montgomery County Department of Health and Human Services", address: "401 Hungerford Drive, 3rd Floor, Rockville, MD 20850", phone: "240-777-3000" },
  princeGeorges: { name: "Prince George's County Department of Family Services", address: "6420 Allentown Road, Camp Springs, MD 20748", phone: "301-265-8450" },
  howard: { name: "Howard County Office on Aging and Independence", address: "9830 Patuxent Woods Drive, Columbia, MD 21046", phone: "410-313-1234" },
  baltimoreCounty: { name: "Baltimore County Department of Aging", address: "611 Central Avenue, Towson, MD 21204", phone: "410-887-2594" },
  baltimoreCity: { name: "Baltimore City Health Department, Division of Aging and Care Services", address: "417 E. Fayette Street, 6th Floor, Baltimore, MD 21202", phone: "410-396-4932" },
  anneArundel: { name: "Anne Arundel County Department of Aging and Disabilities", address: "2666 Riva Road, Annapolis, MD 21401", phone: "410-222-4464" },
  frederick: { name: "Frederick County Division of Aging and Independence", address: "1440 Taney Avenue, Frederick, MD 21702", phone: "301-600-1234" },
  washington: { name: "Washington County Commission on Aging", address: "535 E. Franklin Street, Hagerstown, MD 21740", phone: "301-790-0275" },
  allegany: { name: "Allegany County Human Resources Development Commission", address: "125 Virginia Avenue, Cumberland, MD 21502", phone: "301-777-5970" },
  stMarys: { name: "St. Mary's County Department of Aging and Human Services", address: "41780 Baldridge Street, Leonardtown, MD 20650", phone: "301-475-4200" },
  somerset: { name: "MAC, Inc., the area agency on aging for Somerset County", address: "909 Progress Circle, Salisbury, MD 21804", phone: "410-742-0505" },
}

export const locations: LocationData[] = [
  {
    slug: 'silver-spring', city: 'Silver Spring', state: 'MD', county: 'Montgomery County', kind: 'city',
    metaTitle: 'Home Care in Silver Spring, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Silver Spring, MD from an agency based on Georgia Avenue. Companion, personal and 24-hour care. Medicaid Waiver accepted. Call us 24/7: 240.716.6874.',
    tagline: 'Our office is on Georgia Avenue. When your family needs help at home in Silver Spring, you are calling a neighbor.',
    intro: [
      "Vitalis has been based in downtown Silver Spring since 2015. Our care coordinators work from 8757 Georgia Avenue, a short walk from the Metro, and families are welcome to sit down with us there.",
      "Being close helps in small, practical ways. A coordinator can meet you at the house before care starts, and we know that a visit in White Oak at 8 a.m. needs a different travel plan from one on Colesville Road.",
    ],
    local: [
      { heading: 'Apartments, condos and retirement communities', body: "Many older residents here live in high-rises downtown or in communities such as Leisure World and Riderwood. Tell us about front-desk sign-in, parking and elevator access, and we will brief your caregiver before the first visit." },
      { heading: 'Split-levels and older houses', body: "Homes in Woodside, Four Corners and Kemp Mill often have a half-flight of stairs at the front door and bedrooms upstairs. We look at those stairs first, because that is where many falls begin." },
      { heading: 'A caregiver who speaks your language', body: "Silver Spring families speak many languages at home. If your parent is most at ease in Spanish, French or Amharic, say so when you call and we will look for a match." },
    ],
    neighborhoods: 'downtown Silver Spring, Woodside, Four Corners, Kemp Mill, White Oak, Hillandale, Colesville, Wheaton, Glenmont, Aspen Hill and Leisure World',
    hospitals: ['Holy Cross Hospital in Silver Spring', 'Adventist HealthCare White Oak Medical Center'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'Where is your Silver Spring office?', a: 'We are at 8757 Georgia Avenue, Suite 440, Silver Spring, MD 20910. Office visits are Monday to Friday, 9 to 5, and Saturday by appointment. You can call us 24 hours a day at 240.716.6874.' },
      { q: 'How quickly can home care start in Silver Spring?', a: 'In most cases we can start within 24 to 48 hours of your consultation. If your loved one is about to leave the hospital, call us before the discharge date so a caregiver can be ready.' },
      { q: 'Can you help after a stay at Holy Cross or White Oak?', a: 'Yes. Tell us the expected discharge date and what the hospital team has recommended. We arrange help at home with bathing, meals, moving around safely and getting to follow-up appointments.' },
      { q: 'Does Maryland Medicaid pay for home care in Silver Spring?', a: 'It can. Community First Choice and the Community Options Waiver pay for personal assistance at home for people who qualify. Most of our clients use a Medicaid program, so we can explain how it works.' },
    ],
    relatedLocations: [{ city: 'Takoma Park', slug: 'takoma-park' }, { city: 'Rockville', slug: 'rockville' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'gaithersburg', city: 'Gaithersburg', state: 'MD', county: 'Montgomery County', kind: 'city',
    metaTitle: 'Home Care in Gaithersburg, MD | Vitalis HealthCare',
    metaDescription: 'Home care for older adults in Gaithersburg, Kentlands and Montgomery Village, MD. A few hours a week up to 24-hour care. Medicaid Waiver accepted. Call 240.716.6874.',
    tagline: 'Help at home in Gaithersburg, from a few hours a week to around-the-clock care.',
    intro: [
      "Gaithersburg families often call us when a parent is managing, but only just. The bills are paid and the house is tidy, yet meals are being skipped or the shower has become frightening. A few hours of steady help can change that week.",
      "We start by asking what a good day looks like for your parent. Then we match a caregiver to that routine, whether it means a walk around the lakes in Montgomery Village or lunch with friends in Kentlands.",
    ],
    local: [
      { heading: 'Townhouses with stairs on every level', body: "Kentlands, Lakelands and much of the newer building in Gaithersburg is tall and narrow, with bedrooms two flights up. We plan the day so your loved one makes fewer trips, and has someone alongside for each one." },
      { heading: 'Getting to activities', body: "The city's Benjamin Gaither Center runs programs for adults 55 and over. If your parent stopped going because driving became hard, a companion can go along." },
      { heading: 'Extra help inside a retirement community', body: "Residents of communities such as Asbury Methodist Village can bring in their own caregiver when they need more one-to-one time than the community provides. Ask the community about its visitor rules, and we will follow them." },
    ],
    neighborhoods: 'Kentlands, Lakelands, Quince Orchard, Olde Towne, Rio, Washingtonian, Montgomery Village, Washington Grove and Laytonsville',
    hospitals: ['Adventist HealthCare Shady Grove Medical Center', 'Holy Cross Germantown Hospital'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'What is the smallest amount of care I can book in Gaithersburg?', a: 'Many families begin with a few visits a week and add hours later. Call us with the days and times that worry you most, and we will tell you what we can cover.' },
      { q: 'Can someone stay overnight with my mother?', a: 'Yes. We arrange overnight, 24-hour and live-in care. Which one fits depends on how often she needs help during the night, and we will talk that through with you.' },
      { q: 'What is the difference between companion care and personal care?', a: 'Companion care covers company, meals, errands and light housekeeping. Personal care adds hands-on help with bathing, dressing, using the bathroom and moving around. Many clients use both.' },
      { q: 'What happens if we do not get along with the caregiver?', a: 'Tell your care coordinator and we will find someone else. A good match matters as much as skill, and you do not need to give a reason.' },
    ],
    relatedLocations: [{ city: 'Germantown', slug: 'germantown' }, { city: 'Rockville', slug: 'rockville' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'germantown', city: 'Germantown', state: 'MD', county: 'Montgomery County', kind: 'city',
    metaTitle: 'Home Care in Germantown, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Germantown, Clarksburg and Damascus, MD. Help for parents living with you or on their own. Medicaid Waiver and private pay. Call us 24/7: 240.716.6874.',
    tagline: 'For Germantown families who are raising children and caring for a parent at the same time.',
    intro: [
      "In many Germantown homes, a grandparent lives in the basement suite or the downstairs bedroom while everyone else is at work or school. The gap is usually the middle of the day, and that is where we help most.",
      "A caregiver can arrive after the morning rush, help with a shower and lunch, and stay until someone is home. You get to leave for work on I-270 without wondering.",
    ],
    local: [
      { heading: 'Daytime cover while you work', body: "We plan around school buses and commuting hours. If your schedule changes from week to week, tell us early and we will do our best to move the visits with it." },
      { heading: 'Coming home from Holy Cross Germantown', body: "The hospital sits beside Montgomery College, minutes from most neighborhoods. Call us as soon as you hear a discharge date, so help is there on the first day home." },
      { heading: 'Clarksburg, Boyds and Damascus', body: "We also serve the communities north of Germantown. Drives are longer there, so we look for a caregiver who already lives nearby." },
    ],
    neighborhoods: 'Churchill Village, Kingsview, Milestone, Middlebrook, Fox Chapel, Cloverleaf, Clarksburg, Boyds and Damascus',
    hospitals: ['Holy Cross Germantown Hospital', 'Adventist HealthCare Shady Grove Medical Center'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'My father lives with us. Can he still get home care?', a: 'Yes. Care is based on what he needs, not on who owns the house. Some families use it for the hours they are at work, others for a regular evening off.' },
      { q: 'My father is recovering from a stroke. Can you help?', a: 'Yes. Our caregivers help with washing, dressing, meals and moving around safely, and encourage the exercises his therapists have given him. We do not provide physical, occupational or speech therapy ourselves.' },
      { q: 'What happens if the caregiver is sick?', a: 'We look for a replacement straight away and call you. Tell us at the start which visits can never be missed, so we plan backup for those first.' },
      { q: 'Does long-term care insurance cover home care in Germantown?', a: 'Many policies do. We are an approved CareScout provider and work with Genworth and other insurers. Have the policy to hand when you call, and we will go through what to ask the insurer.' },
    ],
    relatedLocations: [{ city: 'Gaithersburg', slug: 'gaithersburg' }, { city: 'Frederick County', slug: 'frederick-county' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'takoma-park', city: 'Takoma Park', state: 'MD', county: 'Montgomery County', kind: 'city',
    metaTitle: 'Home Care in Takoma Park, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Takoma Park, MD from a Silver Spring agency next door. Companion, personal and live-in care for older adults. Call us 24/7: 240.716.6874.',
    tagline: 'Helping long-time Takoma Park residents stay in the houses and the community they love.',
    intro: [
      "People tend to stay in Takoma Park. We meet residents who have lived on the same street for forty years and have no plan to leave it. Our job is to make staying safe.",
      "Our office is one town over in Silver Spring. Your coordinator can visit, see the house and agree a plan with you around the kitchen table.",
    ],
    local: [
      { heading: 'Porch steps and old staircases', body: "Takoma Park's older houses are full of character, and of steps. We look at the way in, the bathroom and the route to the bedroom at night, then suggest simple changes along with the care." },
      { heading: 'Living on the DC line', body: "Vitalis is licensed in Maryland, so we care for people on the Maryland side of the line. If your parent lives in the District, call anyway and we will point you to the right place to ask." },
      { heading: 'The hospital moved', body: "Washington Adventist Hospital left Takoma Park in 2019 and is now White Oak Medical Center in Silver Spring. If follow-up visits are there, a companion can travel with your loved one." },
    ],
    neighborhoods: 'Old Takoma, the Carroll Avenue and Maple Avenue areas, Long Branch, New Hampshire Gardens, Sligo Creek and East Silver Spring',
    hospitals: ['Holy Cross Hospital in Silver Spring', 'Adventist HealthCare White Oak Medical Center'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'My mother lives alone in Takoma Park. Can someone check on her every day?', a: 'Yes. Daily visits can be short and include breakfast, a medication reminder and a chat. We tell you about anything that seems different, so small problems are caught early.' },
      { q: 'Can we use DC Medicaid with Vitalis?', a: 'No. Our Medicaid work is with Maryland programs, for people who live in Maryland. If your loved one is moving from DC to Maryland, call us and we will explain which office to contact.' },
      { q: 'Do you provide care at weekends and on holidays?', a: 'Yes. We arrange care seven days a week, including holidays, and you can call us 24 hours a day.' },
      { q: 'Can you help with a home that is hard to get around?', a: 'Yes. We look at the home before care starts and suggest practical changes such as better lighting, clear walkways and grab bars. Then your caregiver helps with the parts of the day that remain difficult.' },
    ],
    relatedLocations: [{ city: 'Silver Spring', slug: 'silver-spring' }, { city: "Prince George's County", slug: 'prince-georges-county' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'rockville', city: 'Rockville', state: 'MD', county: 'Montgomery County', kind: 'city',
    metaTitle: 'Home Care in Rockville, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Rockville, King Farm, Twinbrook and Fallsgrove, MD. Personal care, companion care and 24-hour care for older adults. Call us 24/7: 240.716.6874.',
    tagline: 'Personal care and companionship for older adults across Rockville.',
    intro: [
      "Rockville has everything an older adult might need: the county offices, a busy senior center, doctors along Shady Grove Road. The hard part is often getting there, and getting through the day before and after.",
      "We help with both. A caregiver can handle the shower, breakfast and the drive, then make sure the new instructions from the doctor are written down for the family.",
    ],
    local: [
      { heading: 'Appointments along Shady Grove Road', body: "A cluster of specialists sits around Shady Grove Medical Center. A companion can go along, wait, and bring your loved one home, so you do not have to take the day off." },
      { heading: 'Ramblers in Twinbrook, elevators in King Farm', body: "Single-story homes in Twinbrook suit someone with a walker. Newer condos in King Farm and Fallsgrove have elevators but long hallways. We plan around the building your parent lives in." },
      { heading: 'The county aging office is here', body: "Montgomery County's aging and disability office is on Hungerford Drive in Rockville. If you are applying for Medicaid home care, that office can guide you, and we can tell you what to expect afterward." },
    ],
    neighborhoods: 'King Farm, Fallsgrove, Twinbrook, West End, Lincoln Park, College Gardens, North Bethesda, Potomac and Derwood',
    hospitals: ['Adventist HealthCare Shady Grove Medical Center', 'Suburban Hospital in Bethesda'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'Does Medicare pay for home care in Rockville?', a: 'Medicare does not pay for ongoing help with bathing, meals or company on its own. Families here usually use a Maryland Medicaid program, long-term care insurance or private pay.' },
      { q: 'Can a caregiver drive my parent to appointments?', a: 'Many of our caregivers drive. Tell us when you call, so we match someone with a car and plan the time.' },
      { q: 'How are your caregivers checked?', a: 'Each caregiver has a criminal background check, credential checks and training. Our Clinical Manager oversees the care plan.' },
      { q: 'Can you help a couple who both need care?', a: 'Yes. One caregiver can often support both people in the same home. We will plan the hours around the person who needs the most hands-on help.' },
    ],
    relatedLocations: [{ city: 'Gaithersburg', slug: 'gaithersburg' }, { city: 'Silver Spring', slug: 'silver-spring' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'towson', city: 'Towson', state: 'MD', county: 'Baltimore County', kind: 'city',
    metaTitle: 'Home Care in Towson, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Towson, Lutherville and Timonium, MD. Help after a stay at GBMC or St. Joseph, personal care and companionship. Call us 24/7: 240.716.6874.',
    tagline: 'Support at home in Towson, especially in the first weeks after the hospital.',
    intro: [
      "Two hospitals serve Towson from inside the town itself, so many of our first calls here begin with a discharge date. The family has a day or two to get the house ready and no idea where to start.",
      "We help you work out what the first week needs. Usually that is someone there for the shower, the stairs and the meals, and a plan for the hours you cannot cover.",
    ],
    local: [
      { heading: 'Home from GBMC or St. Joseph', body: "Ask the discharge planner to write down what help your loved one will need each day. Read it to us over the phone and we will turn it into a visit schedule." },
      { heading: 'Rodgers Forge and Stoneleigh rowhouses', body: "Bedrooms and the only full bathroom are often upstairs. We can help set up a downstairs routine for the first weeks, then work back up the stairs safely." },
      { heading: 'Staying connected', body: "Baltimore County's Department of Aging is on Central Avenue in Towson and runs senior centers across the county. A companion can help your parent get back to a class or a lunch group." },
    ],
    neighborhoods: 'Rodgers Forge, Stoneleigh, Riderwood, Ruxton, Lutherville, Timonium, Cockeysville, Loch Raven and Parkville',
    hospitals: ['Greater Baltimore Medical Center (GBMC)', 'University of Maryland St. Joseph Medical Center'],
    aging: AGING.baltimoreCounty,
    faqs: [
      { q: 'Can care be ready on the day my mother leaves GBMC?', a: 'Often, yes, if you call us before the discharge date. The more notice we have, the better the match.' },
      { q: 'How many hours do people need after surgery?', a: 'It varies. Many families want full days for the first week and then cut back. We review it with you as your loved one gets stronger.' },
      { q: 'Do you work with long-term care insurance in Towson?', a: 'Yes. We are an approved CareScout provider and work with Genworth and other insurers. We can explain the paperwork the insurer is likely to ask for.' },
      { q: 'Is Towson too far from your Silver Spring office?', a: 'No. Caregivers travel from their own homes, not from our office, so we look for someone near Towson. Your coordinator is always a phone call away.' },
    ],
    relatedLocations: [{ city: 'Baltimore', slug: 'baltimore' }, { city: 'Pikesville', slug: 'pikesville' }, { city: 'Baltimore County', slug: 'baltimore-county' }],
  },
  {
    slug: 'pikesville', city: 'Pikesville', state: 'MD', county: 'Baltimore County', kind: 'city',
    metaTitle: 'Home Care in Pikesville, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Pikesville, MD that respects how your home runs. Personal care, companion care and 24-hour care. Long-term care insurance accepted. Call 240.716.6874.',
    tagline: 'Care in Pikesville that fits the way your household already runs.',
    intro: [
      "Letting someone into your parent's kitchen is a big step. In Pikesville, we hear two questions before any other: will it be the same person each time, and will they respect the way we do things?",
      "We assign one main caregiver, introduce a backup early, and write your household's rules into the care plan so nobody has to explain them twice.",
    ],
    local: [
      { heading: 'Kosher kitchens and Shabbat', body: "If your home keeps kosher or observes Shabbat and the holidays, tell us in the first call. We will brief the caregiver on the kitchen, plan visit times with you, and look for someone who is comfortable with your routine." },
      { heading: 'Condos along Park Heights and Slade', body: "Many older residents have moved from a house to a condo with an elevator. Bathing and meals become the harder parts of the day, and those are easy to cover with regular visits." },
      { heading: 'Close to two hospitals', body: "Northwest Hospital in Randallstown and Sinai Hospital in Baltimore are both near. We can arrange for a caregiver to be at the house when your loved one gets back." },
    ],
    neighborhoods: 'Pikesville, Sudbrook Park, Stevenson, Greenspring, Mount Washington, Randallstown, Milford Mill and Lochearn',
    hospitals: ['Northwest Hospital in Randallstown', 'Sinai Hospital of Baltimore'],
    aging: AGING.baltimoreCounty,
    faqs: [
      { q: 'Will we have the same caregiver every time?', a: 'We assign one main caregiver and introduce a backup, so a sick day does not mean a stranger at the door. If the schedule covers many hours, a small regular team shares it.' },
      { q: 'How do we pay for care in Pikesville?', a: 'Families here often use long-term care insurance or private pay. We also accept Maryland Medicaid programs for people who qualify.' },
      { q: 'Can a caregiver help for just a few hours before Shabbat?', a: 'Yes, if we have a caregiver available at that time. Regular weekly slots are the easiest to fill, so call early in the week to set one up.' },
      { q: 'My father refuses help. What can we do?', a: 'Start small. A first visit can be about lunch or an errand rather than a shower. Many people who say no to a caregiver say yes to a little company.' },
    ],
    relatedLocations: [{ city: 'Owings Mills', slug: 'owings-mills' }, { city: 'Towson', slug: 'towson' }, { city: 'Baltimore County', slug: 'baltimore-county' }],
  },
  {
    slug: 'owings-mills', city: 'Owings Mills', state: 'MD', county: 'Baltimore County', kind: 'city',
    metaTitle: 'Home Care in Owings Mills, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Owings Mills, Reisterstown and Garrison, MD. Personal care, companion care and live-in care for older adults. Call us 24/7: 240.716.6874.',
    tagline: 'Dependable help at home in Owings Mills, Reisterstown and nearby.',
    intro: [
      "Many people in Owings Mills moved a parent closer so they could keep an eye on things. Then work, traffic on I-795 and children fill the week, and the daily visit becomes hard to keep up.",
      "We take the regular parts of the week off your hands. You can go back to visiting as a son or daughter, rather than arriving with a list of jobs.",
    ],
    local: [
      { heading: 'A parent who has just moved here', body: "A new home is confusing at first, and more so with memory loss. A steady caregiver helps your parent learn the kitchen, the building and the neighborhood." },
      { heading: 'Newer apartments and condos', body: "New Town and the area around the Metro station have elevators and walk-in showers, which help. The risk there is often being alone all day, so companionship may matter more than hands-on care." },
      { heading: 'Reisterstown and Glyndon', body: "Older houses to the north have more stairs and longer driveways. We ask about both before the first winter visit." },
    ],
    neighborhoods: 'New Town, the Metro Centre area, Garrison, Reisterstown, Glyndon, Worthington and Randallstown',
    hospitals: ['Northwest Hospital in Randallstown', 'Sinai Hospital of Baltimore'],
    aging: AGING.baltimoreCounty,
    faqs: [
      { q: 'Do you offer live-in care in Owings Mills?', a: 'Yes. Live-in care suits someone who sleeps through most nights and needs a person in the home. If your loved one needs help several times a night, 24-hour care in shifts is safer. We will help you decide.' },
      { q: 'How fast can care start?', a: 'In most cases within 24 to 48 hours of your consultation. If it is urgent, say so when you call and we will tell you honestly what we can do and when.' },
      { q: 'I live out of state. Can you keep me informed?', a: 'Yes. Your care coordinator can call or email you after visits, and will contact you straight away if something changes.' },
      { q: 'Can a caregiver stay with my mother who has dementia?', a: 'Yes. We match her with someone calm and consistent, keep to a simple daily routine and watch for wandering. See our dementia care page for more.' },
    ],
    relatedLocations: [{ city: 'Pikesville', slug: 'pikesville' }, { city: 'Towson', slug: 'towson' }, { city: 'Baltimore County', slug: 'baltimore-county' }],
  },
  {
    slug: 'annapolis', city: 'Annapolis', state: 'MD', county: 'Anne Arundel County', kind: 'city',
    metaTitle: 'Home Care in Annapolis, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Annapolis, Edgewater, Arnold and Severna Park, MD. Companion care, personal care and 24-hour care at home. Call us 24/7: 240.716.6874.',
    tagline: 'Home care for Annapolis residents who would rather stay near the water than move.',
    intro: [
      "Annapolis is a lovely place to grow older, and an awkward one. Brick sidewalks, narrow houses and long drives across the creeks make simple errands tiring.",
      "We bring the help to the house. For some clients that means a caregiver every morning. For others it means company and a proper meal three evenings a week.",
    ],
    local: [
      { heading: 'Historic district homes', body: "Steep stairs and uneven brick are part of living downtown. We walk the route from the bedroom to the front door and plan help around the difficult spots." },
      { heading: 'Peninsula neighborhoods', body: "Bay Ridge, Hillsmere and Edgewater each have only a few roads in and out. We look for caregivers on your side of the bridge, so weather and boat traffic matter less." },
      { heading: 'Near the hospital and the county aging office', body: "Luminis Health Anne Arundel Medical Center is at Parole, and the county's aging department is close by on Riva Road. Both are useful calls to make in the same week as ours." },
    ],
    neighborhoods: 'the Historic District, Eastport, Parole, Hillsmere Shores, Bay Ridge, Riva, Edgewater, Arnold, Cape St. Claire and Severna Park',
    hospitals: ['Luminis Health Anne Arundel Medical Center'],
    aging: AGING.anneArundel,
    faqs: [
      { q: 'How much notice do you need to start care in Annapolis?', a: 'A few days is ideal, because it gives us time to find someone who lives nearby. For a hospital discharge, call as soon as you know the date.' },
      { q: 'Can a caregiver run errands downtown?', a: 'Yes. Companion care can include grocery shopping, the pharmacy and going along to appointments.' },
      { q: 'Do you accept long-term care insurance?', a: 'Yes. We are an approved CareScout provider and work with Genworth and other insurers.' },
      { q: 'What if we only need help while the family is away?', a: 'We can arrange short-term care for a trip or a busy month. Book early for summer and the holidays.' },
    ],
    relatedLocations: [{ city: 'Anne Arundel County', slug: 'anne-arundel-county' }, { city: 'Bowie', slug: 'bowie' }, { city: 'Silver Spring', slug: 'silver-spring' }],
  },
  {
    slug: 'columbia', city: 'Columbia', state: 'MD', county: 'Howard County', kind: 'city',
    metaTitle: 'Home Care in Columbia, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Columbia, MD, in every village from Wilde Lake to River Hill. Personal care, companion care and 24-hour care. Call us 24/7: 240.716.6874.',
    tagline: 'Home care in every Columbia village, for the people who built this community.',
    intro: [
      "Columbia opened in 1967, and some of its first residents are still here. Now in their seventies, eighties and nineties, they want to stay near the paths, the village center and the friends they made.",
      "We help them do it. That can be a caregiver each morning in Wilde Lake, or someone living in with a couple in River Hill.",
    ],
    local: [
      { heading: 'Split-foyers and split-levels', body: "Many Columbia houses put a flight of stairs just inside the front door. If stairs are the reason your parent has stopped going out, a caregiver can make the trip up and down safe again." },
      { heading: 'Village life', body: "The village centers, pools and pathways only help if you can get to them. A companion can walk along to Lake Kittamaqundi or drive to The Bain 50+ Center." },
      { heading: 'Home from the hospital', body: "Johns Hopkins Howard County Medical Center is on Cedar Lane. Give us the discharge date and we will plan the first days at home with you." },
    ],
    neighborhoods: "Wilde Lake, Harper's Choice, Oakland Mills, Long Reach, Owen Brown, Hickory Ridge, King's Contrivance, Dorsey's Search and River Hill",
    hospitals: ['Johns Hopkins Howard County Medical Center'],
    aging: AGING.howard,
    faqs: [
      { q: 'Do you serve all of Columbia?', a: 'Yes, all of the villages, along with Ellicott City, Clarksville, Elkridge and the rest of Howard County.' },
      { q: 'My parents are both in their eighties. Can one caregiver help both?', a: 'Often, yes. We plan the visit around the one who needs more hands-on help and make sure the other gets support, and a break, too.' },
      { q: 'Does Medicaid cover home care in Howard County?', a: 'It can, through Community First Choice or the Community Options Waiver. The Howard County Office on Aging and Independence can help you apply, and we can explain what happens once you are approved.' },
      { q: 'Can we start with one or two visits a week?', a: 'Yes. Starting small lets your parent get used to the idea. You can add visits when you are ready.' },
    ],
    relatedLocations: [{ city: 'Howard County', slug: 'howard-county' }, { city: 'Silver Spring', slug: 'silver-spring' }, { city: 'Baltimore', slug: 'baltimore' }],
  },
  {
    slug: 'bowie', city: 'Bowie', state: 'MD', county: "Prince George's County", kind: 'city',
    metaTitle: 'Home Care in Bowie, MD | Vitalis HealthCare',
    metaDescription: "Home care in Bowie, Mitchellville and Glenn Dale, MD. Personal care aides, companion care and 24-hour care in Prince George's County. Call 240.716.6874.",
    tagline: 'Personal care and company for older adults in Bowie, in the homes they have kept for decades.',
    intro: [
      "Whole streets in Bowie are still home to people who bought there in the 1960s and 1970s. They know their neighbors, and they do not want to start again somewhere else.",
      "Most of what they need is ordinary: help with a shower, a cooked lunch, a ride and someone to talk to. We provide it on a regular schedule, with one coordinator you can call.",
    ],
    local: [
      { heading: 'Belair at Bowie houses', body: "The original Levitt homes include Cape Cods with bedrooms and a bathroom upstairs. We can help set up a bedroom on the first floor and then plan care around it." },
      { heading: 'Getting out again', body: "The Bowie Senior Center on Health Center Drive has classes and lunches. A companion can go along until your parent feels sure enough to go alone." },
      { heading: 'After a hospital stay', body: "Bowie residents are often treated at Doctors Community Medical Center in Lanham or Capital Region Medical Center in Largo. Call us when you have a discharge date from either one." },
    ],
    neighborhoods: 'Belair, Buckingham, Old Bowie, Bowie Town Center, Fairwood, Mitchellville, Glenn Dale, Woodmore and Crofton',
    hospitals: ['Luminis Health Doctors Community Medical Center in Lanham', 'University of Maryland Capital Region Medical Center in Largo'],
    aging: AGING.princeGeorges,
    faqs: [
      { q: 'How do I get a personal care aide for my parent in Bowie?', a: 'Call us at 240.716.6874. We ask about the daily routine, how care will be paid for and when you need to start. Then we look for an aide who suits your parent and lives within reach of Bowie.' },
      { q: 'What can a personal care aide do?', a: 'An aide helps with bathing, dressing, using the bathroom, moving around, meals and medication reminders. Aides do not provide physical, occupational or speech therapy.' },
      { q: "Can Medicaid pay for an aide in Prince George's County?", a: 'Yes, for people who qualify for Community First Choice, Community Personal Assistance Services or the Community Options Waiver. Start with Maryland Access Point at 844-627-5465.' },
      { q: 'Can you cover nights?', a: 'Yes. We arrange overnight and 24-hour care when we have the right team in place, and we will be clear with you about how soon that can be.' },
    ],
    relatedLocations: [{ city: "Prince George's County", slug: 'prince-georges-county' }, { city: 'Annapolis', slug: 'annapolis' }, { city: 'Columbia', slug: 'columbia' }],
  },
  {
    slug: 'baltimore', city: 'Baltimore', state: 'MD', county: 'Baltimore City County', kind: 'city',
    metaTitle: 'Home Care in Baltimore, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Baltimore, MD. Vitalis is contracted with the Baltimore City Health Department and accepts Maryland Medicaid programs. Call us 24/7: 240.716.6874.',
    tagline: 'Home care across Baltimore, from an agency contracted with the Baltimore City Health Department.',
    intro: [
      "Baltimore is one of the places we know best. Vitalis is contracted with the Baltimore City Health Department (BCHD), and our aides are in homes across the city every week.",
      "Some clients come to us through BCHD, some through Medicaid, and others pay privately. The care is the same: someone reliable who turns up, does the work well and treats the home with respect.",
    ],
    local: [
      { heading: 'Rowhouse living', body: "Steep, narrow stairs and a bathroom on the second floor are the usual challenge. We plan bathing and bedtime around a single trip up, with someone behind or beside your loved one." },
      { heading: 'Aides who live in the city', body: "We match by neighborhood, because a caregiver who lives nearby is less likely to be held up by a late bus." },
      { heading: 'Chore help and personal care', body: "Some people need laundry, shopping and a clean kitchen more than hands-on care. Others need both. Tell us which, and we will explain who can pay for it." },
    ],
    neighborhoods: 'Park Heights, Mount Washington, Roland Park, Hampden, Reservoir Hill, Edmondson Village, Cherry Hill, Belair-Edison, Hamilton, Highlandtown, Canton and Federal Hill',
    hospitals: ['The Johns Hopkins Hospital', 'University of Maryland Medical Center', 'Sinai Hospital', 'Mercy Medical Center', 'MedStar Union Memorial Hospital', 'MedStar Good Samaritan Hospital', 'Ascension Saint Agnes Hospital'],
    aging: AGING.baltimoreCity,
    faqs: [
      { q: 'What does it mean that Vitalis is contracted with BCHD?', a: 'BCHD is the Baltimore City Health Department. It arranges in-home aide services for some city residents, and Vitalis is one of the agencies that provides them. To ask whether you qualify, call the Division of Aging and Care Services at 410-396-4932.' },
      { q: 'I do not qualify for a city program. Can I still use Vitalis?', a: 'Yes. You can use a Maryland Medicaid program, long-term care insurance or private pay.' },
      { q: 'Do you serve both Baltimore and Baltimore County?', a: 'Yes. They are separate, with separate aging offices and programs, and we serve both. Your address decides which programs you can apply for.' },
      { q: 'Can I ask for a different aide?', a: 'Yes. Call your care coordinator and we will work on a better match.' },
    ],
    relatedLocations: [{ city: 'Baltimore County', slug: 'baltimore-county' }, { city: 'Towson', slug: 'towson' }, { city: 'Pikesville', slug: 'pikesville' }],
  },
  {
    slug: 'montgomery-county', city: 'Montgomery County', state: 'MD', county: 'Montgomery County', kind: 'county',
    metaTitle: 'Home Care in Montgomery County, MD | Vitalis HealthCare',
    metaDescription: 'Home care across Montgomery County, MD from a Silver Spring agency. How to pay, who to call, and what care looks like. Medicaid Waiver accepted. Call 240.716.6874.',
    tagline: 'Our home county. We have cared for Montgomery County families from Silver Spring since 2015.',
    intro: [
      "Montgomery County stretches from the DC line to farms near Poolesville. Our office is in Silver Spring, and we match caregivers by town so that nobody spends half the visit in traffic on the Beltway or I-270.",
      "If you are new to all this, begin with two calls. The county's aging office can tell you which programs your loved one may qualify for. We can tell you what care at home would look like next week.",
    ],
    local: [
      { heading: 'Down-county', body: "Silver Spring, Takoma Park, Wheaton, Bethesda and Chevy Chase have older houses and high-rise apartments. Stairs, parking and front desks are the things to plan for." },
      { heading: 'Mid-county and up-county', body: "In Rockville, Gaithersburg, Germantown, Clarksburg and Damascus, more families live with a parent. Daytime cover during work hours is the most common request." },
      { heading: 'Ways to pay here', body: "Most of our clients use a Maryland Medicaid program. Others have long-term care insurance or pay privately. We go through the choices on the first call, with no obligation." },
    ],
    neighborhoods: 'Silver Spring, Takoma Park, Wheaton, Bethesda, Chevy Chase, Kensington, Rockville, Potomac, Gaithersburg, Montgomery Village, Germantown, Olney, Clarksburg, Damascus and Poolesville',
    hospitals: ['Holy Cross Hospital', 'Holy Cross Germantown Hospital', 'White Oak Medical Center', 'Shady Grove Medical Center', 'Suburban Hospital', 'MedStar Montgomery Medical Center in Olney'],
    aging: AGING.montgomery,
    faqs: [
      { q: 'Which home care agencies in Montgomery County accept the Medicaid Waiver?', a: 'Vitalis does. We accept Maryland Medicaid programs including Community First Choice and the Community Options Waiver, and most of our clients use one of them.' },
      { q: 'How much does home care cost in Montgomery County?', a: 'It depends on the hours, the type of care and who pays. Call us with a rough idea of the week you have in mind and we will give you a clear price before you decide anything.' },
      { q: 'Is Vitalis a franchise?', a: 'No. We are family-owned, licensed in Maryland and based in Silver Spring. Our license is Residential Service Agency Level 3, number 3879R.' },
      { q: 'Who checks on the quality of care?', a: 'Our Clinical Manager oversees the care plans, and your care coordinator keeps in touch with you. The Maryland Department of Health licenses and regulates us.' },
    ],
    relatedLocations: [{ city: 'Silver Spring', slug: 'silver-spring' }, { city: 'Rockville', slug: 'rockville' }, { city: 'Gaithersburg', slug: 'gaithersburg' }],
  },
  {
    slug: 'prince-georges-county', city: "Prince George's County", state: 'MD', county: "Prince George's County", kind: 'county',
    metaTitle: "Home Care in Prince George's County, MD | Vitalis",
    metaDescription: "Home care and personal care aides in Prince George's County, MD: Bowie, Laurel, Hyattsville, Upper Marlboro, Fort Washington. Medicaid accepted. Call 240.716.6874.",
    tagline: "Personal care aides and companions across Prince George's County.",
    intro: [
      "In Prince George's County, families often carry the care themselves for a long time before they call anyone. By then a daughter has used up her leave, or a husband has hurt his back lifting his wife.",
      "You can call sooner than that. Even two mornings a week gives the person doing the caring some rest, and gives your loved one another friendly face.",
    ],
    local: [
      { heading: 'North county', body: "Laurel, Beltsville, College Park, Greenbelt and Hyattsville are a short drive from our Silver Spring office, so an in-person first meeting is easy to arrange." },
      { heading: 'Central and south county', body: "In Bowie, Largo, Upper Marlboro, Clinton, Oxon Hill and Fort Washington, distances are longer. We look for aides who already live on your side of the county." },
      { heading: 'Relief for family caregivers', body: "Short, regular visits can cover the shower, the laundry or your own doctor's appointment. Ask us about a weekly slot that belongs to you." },
    ],
    neighborhoods: 'Bowie, Laurel, Beltsville, College Park, Greenbelt, Hyattsville, Lanham, New Carrollton, Largo, Mitchellville, Upper Marlboro, District Heights, Clinton, Oxon Hill and Fort Washington',
    hospitals: ['University of Maryland Capital Region Medical Center in Largo', 'Luminis Health Doctors Community Medical Center in Lanham', 'MedStar Southern Maryland Hospital Center in Clinton', 'Adventist HealthCare Fort Washington Medical Center'],
    aging: AGING.princeGeorges,
    faqs: [
      { q: "How do I find a personal care aide in Prince George's County?", a: "Call us at 240.716.6874, day or night. Tell us the town, the help needed and how you expect to pay. If you hope to use Medicaid, also call Maryland Access Point at 844-627-5465 to start an application." },
      { q: 'Can a family member be paid to provide care?', a: 'Some Maryland Medicaid programs allow certain relatives to be paid caregivers, with rules about who qualifies. Call us and we will explain how it works at Vitalis.' },
      { q: 'Do you serve Laurel?', a: "Yes, on both the Prince George's and Howard County sides." },
      { q: 'How soon can someone start?', a: 'In much of the county we can start within a few days of your consultation. Hard-to-reach areas and night shifts can take longer, and we will tell you so at the start.' },
    ],
    relatedLocations: [{ city: 'Bowie', slug: 'bowie' }, { city: 'Takoma Park', slug: 'takoma-park' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'howard-county', city: 'Howard County', state: 'MD', county: 'Howard County', kind: 'county',
    metaTitle: 'Home Care in Howard County, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Howard County, MD: Ellicott City, Columbia, Elkridge, Clarksville and Fulton. Personal care, companion care and 24-hour care. Call 240.716.6874.',
    tagline: 'Home care from Elkridge to Clarksville, for parents who want to stay in Howard County.',
    intro: [
      "Many people move a parent to Howard County to be near grandchildren. It works well until the parent needs more help than an evening visit can give.",
      "We fill in the weekday. Your parent has company and support while you are at work, and you keep the evenings for family.",
    ],
    local: [
      { heading: 'Ellicott City', body: "Old Ellicott City means hills and steps. Newer neighborhoods mean large houses where a fall upstairs may not be heard. We ask about the layout before we plan the visits." },
      { heading: 'In-law suites', body: "Plenty of homes in Clarksville, Fulton and Glenelg have a separate suite for a parent. It is good for privacy, but it can also be lonely. A companion makes sure there is conversation in the day." },
      { heading: 'Western Howard', body: "Lisbon, Woodbine and Glenwood are rural, so we plan ahead for snow and longer drives." },
    ],
    neighborhoods: 'Columbia, Ellicott City, Elkridge, Laurel, Savage, Jessup, Fulton, Clarksville, Highland, Glenelg, Woodstock and Woodbine',
    hospitals: ['Johns Hopkins Howard County Medical Center in Columbia'],
    aging: AGING.howard,
    faqs: [
      { q: 'Do you serve Ellicott City and Elkridge?', a: 'Yes, along with Columbia, Laurel, Fulton, Clarksville and the western part of the county.' },
      { q: 'My mother speaks little English. Can you match her?', a: 'We will try. Tell us which language she prefers when you call, and we will check who is available before we promise anything.' },
      { q: 'Which county office can help us?', a: 'The Howard County Office on Aging and Independence is at 9830 Patuxent Woods Drive in Columbia. The number is 410-313-1234. It can explain local programs and Medicaid applications.' },
      { q: 'Can care be paid for with long-term care insurance?', a: 'Yes, if the policy covers care at home. We are an approved CareScout provider and work with Genworth and other insurers.' },
    ],
    relatedLocations: [{ city: 'Columbia', slug: 'columbia' }, { city: 'Montgomery County', slug: 'montgomery-county' }, { city: 'Baltimore County', slug: 'baltimore-county' }],
  },
  {
    slug: 'baltimore-county', city: 'Baltimore County', state: 'MD', county: 'Baltimore County', kind: 'county',
    metaTitle: 'Home Care in Baltimore County, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Baltimore County, MD: Towson, Pikesville, Owings Mills, Catonsville, Parkville, Dundalk and Essex. Medicaid and private pay. Call 240.716.6874.',
    tagline: 'Home care around the Beltway, from Catonsville to Essex.',
    intro: [
      "Baltimore County wraps around Baltimore but is a separate place, with its own aging office and its own programs. We serve both, and we can help you work out which one your parent's address falls in.",
      "The county is wide, so we treat it as several areas and look for caregivers inside each one.",
    ],
    local: [
      { heading: 'North and west', body: "Towson, Pikesville, Owings Mills and Reisterstown each have a page of their own, with local detail on hospitals, housing and what families ask us." },
      { heading: 'Southwest', body: "Catonsville, Arbutus and Woodlawn have many long-time homeowners. Ascension Saint Agnes Hospital, just over the city line, is where a lot of discharges begin." },
      { heading: 'East side', body: "In Dundalk, Essex, Middle River and White Marsh, many clients are retired from physical jobs and live with old injuries. Safe lifting and help with bathing come first." },
    ],
    neighborhoods: 'Towson, Pikesville, Owings Mills, Reisterstown, Randallstown, Catonsville, Arbutus, Woodlawn, Lutherville, Timonium, Cockeysville, Parkville, Perry Hall, White Marsh, Essex, Middle River and Dundalk',
    hospitals: ['Greater Baltimore Medical Center (GBMC)', 'University of Maryland St. Joseph Medical Center', 'Northwest Hospital', 'MedStar Franklin Square Medical Center'],
    aging: AGING.baltimoreCounty,
    faqs: [
      { q: 'How do I know if I live in Baltimore County or in Baltimore?', a: 'Your mailing address may say Baltimore in both cases. Your property tax bill shows which one you pay. It matters, because each has its own aging office and programs.' },
      { q: 'Which parts of Baltimore County do you serve?', a: 'All of it. Coverage is quickest around Towson, Pikesville and Owings Mills. In the rural north, allow us more time to find someone close by.' },
      { q: 'Does Medicaid cover home care in Baltimore County?', a: 'Yes, for people who qualify. Maryland Medicaid programs are statewide. The county aging office at 410-887-2594 can help with an application.' },
      { q: 'Can I hire Vitalis privately without a doctor\'s order?', a: 'Yes. You do not need a referral to start companion or personal care when you pay privately.' },
    ],
    relatedLocations: [{ city: 'Towson', slug: 'towson' }, { city: 'Owings Mills', slug: 'owings-mills' }, { city: 'Baltimore', slug: 'baltimore' }],
  },
  {
    slug: 'anne-arundel-county', city: 'Anne Arundel County', state: 'MD', county: 'Anne Arundel County', kind: 'county',
    metaTitle: 'Home Care in Anne Arundel County, MD | Vitalis',
    metaDescription: 'Home care in Anne Arundel County, MD: Glen Burnie, Severna Park, Odenton, Crofton, Pasadena and Annapolis. Personal and companion care. Call 240.716.6874.',
    tagline: 'Care at home from Glen Burnie to Deale.',
    intro: [
      "Anne Arundel County has two hospitals, two very different ends and a lot of shoreline. A plan that works in Glen Burnie may not work in Shady Side, so we start with your address and the times of day that matter most.",
      "We then tell you what we can staff now and what may take longer. You will not hear a promise we cannot keep.",
    ],
    local: [
      { heading: 'North county', body: "Glen Burnie, Linthicum, Brooklyn Park and Pasadena sit close to Baltimore and to Baltimore Washington Medical Center, so we can draw on caregivers from both sides of the line." },
      { heading: 'Around Fort Meade', body: "Families in Odenton, Severn and Crofton often work shifts. We can plan early starts and late finishes around them." },
      { heading: 'South county', body: "Deale, Shady Side and Lothian are quiet and spread out. Longer visits on fewer days usually work better there than short daily ones." },
    ],
    neighborhoods: 'Annapolis, Glen Burnie, Linthicum, Pasadena, Severna Park, Arnold, Millersville, Severn, Odenton, Gambrills, Crofton, Davidsonville, Edgewater and Deale',
    hospitals: ['Luminis Health Anne Arundel Medical Center in Annapolis', 'University of Maryland Baltimore Washington Medical Center in Glen Burnie'],
    aging: AGING.anneArundel,
    faqs: [
      { q: 'Do you serve Glen Burnie and Pasadena?', a: 'Yes, as well as Severna Park, Odenton, Crofton, Annapolis and south county.' },
      { q: 'Can you help after a stay at Baltimore Washington Medical Center?', a: 'Yes. Call us with the discharge date and the help the hospital recommends, and we will plan the first days at home.' },
      { q: 'Who can tell me about county programs?', a: 'The Anne Arundel County Department of Aging and Disabilities, at 410-222-4464. Ask about in-home support and Medicaid home care programs.' },
      { q: 'Can we use long-term care insurance?', a: 'Yes, if the policy covers care at home. We are an approved CareScout provider and work with Genworth and other insurers.' },
    ],
    relatedLocations: [{ city: 'Annapolis', slug: 'annapolis' }, { city: 'Bowie', slug: 'bowie' }, { city: 'Howard County', slug: 'howard-county' }],
  },
  {
    slug: 'frederick-county', city: 'Frederick County', state: 'MD', county: 'Frederick County', kind: 'county',
    metaTitle: 'Home Care in Frederick County, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Frederick, Urbana, Thurmont, Middletown and Brunswick, MD, and in Westminster. Personal care, companion care, Medicaid accepted. Call 240.716.6874.',
    tagline: 'Home care in Frederick, the towns around it, and Westminster.',
    intro: [
      "Frederick is growing quickly, but many of the people who need care live where they always have: downtown, on a farm outside Thurmont, or in a small town off Route 340.",
      "We plan for the drive as well as the care. A caregiver who lives in Frederick County will get to you on a snowy morning when one from the Beltway may not.",
    ],
    local: [
      { heading: 'The city of Frederick', body: "Downtown rowhouses have steep stairs, while Baker Park and the west side have more single-level homes. Frederick Health Hospital is close to both." },
      { heading: 'Urbana, New Market and Mount Airy', body: "Commuter families here often want weekday cover for a parent who has moved in. We plan visits around the train and I-270." },
      { heading: 'Westminster and Carroll County', body: "We also serve Westminster, next door in Carroll County. Carroll Hospital is the local hospital, and the Carroll County Bureau of Aging and Disabilities is at 410-386-3800." },
    ],
    neighborhoods: 'Frederick, Urbana, New Market, Mount Airy, Walkersville, Thurmont, Emmitsburg, Middletown, Myersville, Jefferson, Brunswick and Westminster',
    hospitals: ['Frederick Health Hospital', 'Carroll Hospital in Westminster'],
    aging: AGING.frederick,
    faqs: [
      { q: 'Do you really cover rural parts of Frederick County?', a: 'Yes, but we need to find a caregiver within reach first. Call us with the address and the times you need, and we will give you an honest answer on how soon.' },
      { q: 'Do you serve Westminster?', a: 'Yes. Westminster is in Carroll County, and we serve it alongside Frederick.' },
      { q: 'Does Vitalis work with state in-home care programs in Frederick County?', a: 'Yes. Call us, or ask the Frederick County Division of Aging and Independence at 301-600-1234 which programs your loved one may qualify for.' },
      { q: 'What if a storm stops a visit?', a: 'We call you as early as we can. For clients who live alone, we agree a bad-weather plan before winter: food in the house, a charged phone and a neighbor who will knock.' },
    ],
    relatedLocations: [{ city: 'Germantown', slug: 'germantown' }, { city: 'Washington County', slug: 'washington-county' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'washington-county', city: 'Washington County', state: 'MD', county: 'Washington County', kind: 'county',
    metaTitle: 'Home Care in Hagerstown & Washington County, MD | Vitalis',
    metaDescription: 'Home care in Hagerstown, Williamsport, Boonsboro and Smithsburg, MD. Personal care aides, companion care and state in-home programs. Call us 24/7: 240.716.6874.',
    tagline: 'Home care in Hagerstown and across Washington County.',
    intro: [
      "In Washington County, the nearest son or daughter may be an hour or more down I-70. We are used to working with families at a distance, by phone and email, while an aide is in the home.",
      "You will know who is visiting, when, and who to call if something is not right.",
    ],
    local: [
      { heading: 'Hagerstown', body: "Older houses near downtown often have a bathroom on one floor only. We look at how your loved one gets to it, day and night, before we set the visit times." },
      { heading: 'Boonsboro, Smithsburg and Hancock', body: "Outside Hagerstown, we aim for longer visits on fewer days, so the travel is worth it for the aide and the help is worth it for you." },
      { heading: 'Family living elsewhere', body: "We can set up a regular call with the relative who handles things. Tell us who that is and what they want to hear about." },
    ],
    neighborhoods: 'Hagerstown, Halfway, Williamsport, Smithsburg, Boonsboro, Funkstown, Maugansville, Clear Spring, Sharpsburg and Hancock',
    hospitals: ['Meritus Medical Center in Hagerstown'],
    aging: AGING.washington,
    faqs: [
      { q: 'Do you have caregivers in Hagerstown?', a: 'We serve Hagerstown and look for caregivers who live in the area. Call us with your schedule and we will tell you what we can cover and how soon.' },
      { q: 'I live in another state. How do we get started?', a: 'By phone. We talk with you first, then with your loved one, and arrange a visit to the home. Papers can be signed online.' },
      { q: 'Which local office helps with aging programs?', a: 'The Washington County Commission on Aging in Hagerstown, at 301-790-0275.' },
      { q: 'Will Medicaid pay for care here?', a: 'It can. Maryland Medicaid home care programs cover the whole state, including Washington County, for people who meet the medical and financial rules.' },
    ],
    relatedLocations: [{ city: 'Frederick County', slug: 'frederick-county' }, { city: 'Allegany County', slug: 'allegany-county' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'allegany-county', city: 'Allegany County', state: 'MD', county: 'Allegany County', kind: 'county',
    metaTitle: 'Home Care in Cumberland & Allegany County, MD | Vitalis',
    metaDescription: 'Home care in Cumberland, Frostburg, LaVale and Westernport, MD. Personal care aides and companion care in Allegany County. Call us 24/7: 240.716.6874.',
    tagline: 'Home care in Cumberland, Frostburg and the mountain towns around them.',
    intro: [
      "Allegany County has fewer home care choices than the cities, and winter makes each one harder. When you call, we begin with a simple question: who near you could do this well?",
      "If we have the right person, we will tell you when they can start. If we do not yet, we will say so, and tell you how long we expect it to take to find them.",
    ],
    local: [
      { heading: 'Cumberland and LaVale', body: "UPMC Western Maryland is the main hospital for the area. If your loved one is there now, call us before discharge, because finding the right aide here can take several days." },
      { heading: 'Hills, steps and snow', body: "Many homes in Frostburg and Lonaconing are reached by a flight of outside steps. We plan how your loved one will get in and out safely, and what happens on the days nobody can." },
      { heading: 'Neighbors as caregivers', body: "Sometimes the best aide is someone who already lives in town. If you know a person who would be good at this work, tell us. They can apply to join Vitalis." },
    ],
    neighborhoods: 'Cumberland, LaVale, Cresaptown, Frostburg, Mount Savage, Lonaconing, Westernport, Barton, Flintstone and Oldtown',
    hospitals: ['UPMC Western Maryland in Cumberland'],
    aging: AGING.allegany,
    faqs: [
      { q: 'Your office is in Silver Spring. How does care work in Allegany County?', a: 'The caregiver lives in or near the county. Your care coordinator works with you by phone and email, and you can call us 24 hours a day.' },
      { q: 'How long does it take to start?', a: 'It depends on finding the right person near you. We will give you an expected date after the first call rather than a promise we cannot keep.' },
      { q: 'Where can I ask about local help?', a: 'The Human Resources Development Commission in Cumberland is the aging office for the county. Call 301-777-5970.' },
      { q: 'Do state programs cover care in Allegany County?', a: 'Yes. Maryland Medicaid home care programs are statewide. Call Maryland Access Point at 844-627-5465 to find out how to apply.' },
    ],
    relatedLocations: [{ city: 'Washington County', slug: 'washington-county' }, { city: 'Frederick County', slug: 'frederick-county' }, { city: 'Montgomery County', slug: 'montgomery-county' }],
  },
  {
    slug: 'st-marys-county', city: "St. Mary's County", state: 'MD', county: "St. Mary's County", kind: 'county',
    metaTitle: "Home Care in St. Mary's County, MD | Vitalis HealthCare",
    metaDescription: "Home care in Leonardtown, Lexington Park, California and Mechanicsville, MD. Personal care aides and companion care in St. Mary's County. Call 240.716.6874.",
    tagline: "Home care in Leonardtown, Lexington Park and across St. Mary's County.",
    intro: [
      "St. Mary's County is a long peninsula with one main road. If the caregiver lives in the wrong place, every visit starts late, so we match by location before anything else.",
      "Many local families are tied to the naval air station at Patuxent River. They know how to plan, and they expect us to do the same: a clear schedule, a named coordinator and early warning of any change.",
    ],
    local: [
      { heading: 'Lexington Park and California', body: "Working families near the base often need cover from early morning. Tell us your shift pattern and we will build the visits around it." },
      { heading: 'Leonardtown', body: "MedStar St. Mary's Hospital and the county's Department of Aging and Human Services are both in Leonardtown, so one trip can cover a lot of questions." },
      { heading: 'Mechanicsville to Point Lookout', body: "At the two ends of the county, we look for longer visits and a backup who lives on the same side." },
    ],
    neighborhoods: 'Leonardtown, California, Lexington Park, Great Mills, Hollywood, Mechanicsville, Charlotte Hall, Callaway, Piney Point and Ridge',
    hospitals: ["MedStar St. Mary's Hospital in Leonardtown"],
    aging: AGING.stMarys,
    faqs: [
      { q: "Which towns in St. Mary's County do you serve?", a: 'All of them, from Charlotte Hall in the north to Ridge in the south. How soon we can start depends on finding a caregiver near you.' },
      { q: 'Can visits start before 7 a.m.?', a: 'We can look for an early caregiver if you need to be at work. Tell us the exact time you leave the house.' },
      { q: 'Who can help us apply for Medicaid home care?', a: "The St. Mary's County Department of Aging and Human Services, at 301-475-4200, or Maryland Access Point at 844-627-5465." },
      { q: 'We may be posted elsewhere. Can care stay in place for my parent?', a: 'Yes. Many of the relatives we work with live out of state. We agree how often you want an update and who else we should call locally.' },
    ],
    relatedLocations: [{ city: "Prince George's County", slug: 'prince-georges-county' }, { city: 'Anne Arundel County', slug: 'anne-arundel-county' }, { city: 'Bowie', slug: 'bowie' }],
  },
  {
    slug: 'somerset-county', city: 'Somerset County', state: 'MD', county: 'Somerset County', kind: 'county',
    metaTitle: 'Home Care in Somerset County, MD | Vitalis HealthCare',
    metaDescription: 'Home care in Princess Anne, Crisfield and Somerset County on the Lower Eastern Shore of Maryland. Personal and companion care. Call us 24/7: 240.716.6874.',
    tagline: 'Home care on the Lower Eastern Shore, in Princess Anne, Crisfield and nearby.',
    intro: [
      "Somerset County has no full hospital of its own, so residents usually go to Salisbury for one. Coming home means a drive, and then a quiet house. That first week is when help matters most.",
      "We look for caregivers who live on the Lower Shore. Your coordinator stays in touch by phone, and you can reach us at any hour.",
    ],
    local: [
      { heading: 'Crisfield and the water', body: "Tides and storms can close roads around Crisfield. For anyone living alone there, we agree a plan for the days a caregiver cannot get through." },
      { heading: 'Princess Anne', body: "The county seat is close enough to Salisbury that we can draw on caregivers from both." },
      { heading: 'Rides to appointments', body: "Specialists are often in Salisbury. Ask for a caregiver who drives, and we will plan the visit around the trip." },
    ],
    neighborhoods: 'Princess Anne, Crisfield, Marion Station, Westover, Eden, Deal Island, Chance and Mount Vernon',
    hospitals: ['TidalHealth Peninsula Regional in Salisbury'],
    aging: AGING.somerset,
    faqs: [
      { q: 'Do you really serve the Lower Eastern Shore?', a: 'Yes, we serve Somerset County. Finding a caregiver close to you is the first step, and we will tell you how long we expect that to take.' },
      { q: 'Can someone take my mother to appointments in Salisbury?', a: 'Yes, with a caregiver who drives. Tell us the appointment dates as early as you can.' },
      { q: 'Which office handles aging services for Somerset County?', a: 'MAC, Inc. in Salisbury is the area agency on aging. Call 410-742-0505.' },
      { q: 'Can we use Medicaid?', a: 'Yes, if your loved one qualifies. Maryland Medicaid home care programs are statewide. Maryland Access Point at 844-627-5465 can start you off.' },
    ],
    relatedLocations: [{ city: "St. Mary's County", slug: 'st-marys-county' }, { city: 'Anne Arundel County', slug: 'anne-arundel-county' }, { city: 'Silver Spring', slug: 'silver-spring' }],
  },
]

export function getLocation(slug: string): LocationData | undefined {
  return locations.find((l) => l.slug === slug)
}
