// Khagrachhari Hill District profile. Every figure is taken from research/10-khagrachhari.md
// and research/14-statistics.md, where full citations and limitations are given.
import unions from "./khagrachhari-unions.json";

const khagrachhari = {
  slug: "khagrachhari",
  researchSlug: "10-khagrachhari",
  bn: "খাগড়াছড়ি পার্বত্য জেলা",
  en: "Khagrachhari Hill District",
  tagline:
    "The most densely settled hill district and the Tripura heartland of Bangladesh: seat of the Mong Circle, gateway to Sajek, and the district most shaped by the 1979–85 settler resettlement.",
  facts: [
    { label: "Area", value: "2,749.16 km²", note: "Also given as 2,699.56 km² (district portal) and 2,505.73 km² (Banglapedia, older)", tag: "Disputed" },
    { label: "Population 2022", value: "714,119", note: "Enumerated (male 357,521, female 356,564, hijra 34). Adjusted: 735,116", tag: "Verified" },
    { label: "Population 2011", value: "613,917", note: "Banglapedia gives 569,715 (unexplained)", tag: "Verified" },
    { label: "Density 2022", value: "≈260 / km²", note: "The highest of the three hill districts" },
    { label: "Literacy (age 7+)", value: "71.80%", note: "2022. 2011: 46.1%", tag: "Verified" },
    { label: "Sex ratio 2022", value: "≈100.3", note: "Males per 100 females" },
    { label: "Urban population", value: "41.74%", note: "2022 (298,106 people)" },
    { label: "Administration", value: "9 upazilas", note: "38 unions, 3 municipalities (Khagrachhari, Matiranga, Ramgarh)", tag: "Verified" },
    { label: "Traditional chief", value: "Mong Circle", note: "Raja Saching Prue Chowdhury, since 17 January 2009" },
    { label: "District status", value: "1983", note: "Banglapedia. The exact day is unverified" },
  ],
  ethnicity: {
    title: "Population by community, 2022",
    rows: [
      { label: "Bengali (non-indigenous)", value: 51.07 },
      { label: "Chakma", value: 24.53 },
      { label: "Tripura", value: 13.79 },
      { label: "Marma", value: 10.39 },
      { label: "Others (Santal, Tanchangya, etc.)", value: 0.21 },
    ],
    source:
      "Indigenous total 48.93% (349,390): BBS (2023) *National Report*, Table P28 **[Verified]**. Chakma 175,165 **[Verified]** (two sources agree); Tripura and Marma counts **[Unverified]** secondary transcriptions. Census ethnic counts are contested by indigenous organisations **[Disputed]**.",
  },
  religion: {
    title: "Population by religion, 2022",
    rows: [
      { label: "Muslim", value: 46.59 },
      { label: "Buddhist", value: 35.93 },
      { label: "Hindu", value: 16.76 },
      { label: "Christian", value: 0.62 },
      { label: "Other", value: 0.1 },
    ],
    source: "BBS (2023) *Population and Housing Census 2022: National Report, Vol. I*, Table P08 **[Verified]**.",
  },
  sections: [
    {
      id: "history",
      bn: "ইতিহাস ও প্রশাসন",
      en: "History and administration",
      md: `- **Subdivision to district.** Banglapedia says the CHT was divided into three subdivisions, including Khagrachhari, in 1900. Other accounts name the northern subdivision Ramgarh and say its headquarters moved to Khagrachhari in 1970. These accounts conflict **[Disputed]**. No source supports an 1860s date for Ramgarh as headquarters.
- **District, 1983:** "Khagrachhari sub-division was turned into district in 1983" (Banglapedia). Bandarban was never part of Khagrachhari district.
- **Mong Circle.** The smallest circle, historically linked to the Marma–Tripura population of the Feni valley. Designated in 1871 and formalised with the other circles in 1881 **[Unverified]** beyond secondary sources. The present chief, **Raja Saching Prue Chowdhury**, ascended on 17 January 2009 after his predecessor died in a road accident (Daily Star, 2008–09). The seat at Manikchhari is **[Unverified]**.
- **1971:** in August 1971 freedom fighters clashed with the Pakistan army at **Ramgarh**, and 17 Pakistani soldiers were killed (Banglapedia; single source). The Mong chief of the time, Raja Mong Prue Sain, supported the Liberation War.`,
    },
    {
      id: "geography",
      bn: "ভূগোল ও নদী",
      en: "Geography and rivers",
      md: `- The **Chengi** and **Maini** flow south into the Kaptai / Karnaphuli system; the **Feni** forms part of the border with Tripura at Ramgarh.
- Khagrachhari is lower and more open than Bandarban. Its broad valleys (Panchhari, Dighinala, Mahalchhari, Merung) drew plough agriculture, settlement and **land competition** (Adnan & Dastidar, 2011).
- The Chengi floods Khagrachhari town in heavy monsoon rains, as in June 2017.`,
    },
    {
      id: "people",
      bn: "জনগোষ্ঠী ও ধর্ম",
      en: "Communities and religion",
      md: `- **The Tripura heartland of Bangladesh.** Tripura communities live mainly in Matiranga, Sadar, Panchhari and Guimara. Most are **Hindu**, which is why Hindus make up 16.8% of the district, against 5.1% in Rangamati and 3.4% in Bandarban.
- **Chakma** majorities in parts of Dighinala, Mahalchhari, Panchhari and Lakshmichhari; **Marma** concentrations in Guimara, Manikchhari and Lakshmichhari (union detail **[Unverified]**).
- **Bengali** majorities in the three municipalities and in Matiranga, Manikchhari, Ramgarh and parts of Dighinala, many of them 1979–85 settler areas.
- Languages include Chakma, Marma, **Kokborok** (the Tripura language) and Bengali. Kokborok is a language, not a separate community.`,
    },
    {
      id: "economy",
      bn: "কৃষি ও অর্থনীতি",
      en: "Agriculture and economy",
      md: `- Agriculture provides **59.92%** of household income (Banglapedia, year not stated).
- Crops include paddy, maize, ginger, turmeric, mustard, cotton and vegetables; fruit includes mango, jackfruit, pineapple and banana **[Unverified]**: no DAE data.
- **Mango orchards** (Amrapali and other varieties) have spread across Sadar, Matiranga, Panchhari and Ramgarh since the 2000s, often on slopes formerly under jhum. This shift from rotational jhum to permanent horticulture has implications for tenure. Quantities are a **[Data gap]**.`,
    },
    {
      id: "places",
      bn: "দর্শনীয় স্থান",
      en: "Places of interest",
      md: `- **Alutila cave** and viewpoint; **Ramgarh** lake, suspension bridge and Rifles memorial (both listed by Banglapedia).
- Richhang waterfall and the Tripura sacred lake Debta Pukur at Nunchhari, Matiranga **[Unverified]**.
- **Sajek Valley** is reached by road through Khagrachhari via Dighinala, but lies in **Rangamati** district (Baghaichhari upazila).`,
    },
    {
      id: "challenges",
      bn: "বর্তমান চ্যালেঞ্জ",
      en: "Current challenges",
      md: `- **Land:** settler resettlement concentrated Bengali settlers in the Chengi, Maini and Feni valleys. Many disputes before the Land Commission arise from these overlapping titles (Adnan & Dastidar, 2011).
- **September 2024:** after a Bengali man was beaten to death in Khagrachhari town, violence spread to Dighinala and Rangamati; four people were killed. Accounts of how they died conflict **[Disputed]**.
- **September 2025:** after the alleged rape of a Marma schoolgirl, protests followed; on 28 September three indigenous men were shot dead in **Guimara** and shops and houses at Ramesu Bazar burned. Responsibility is **[Disputed]**.
- Khagrachhari is the main base of the **UPDF**, which opposes the 1997 Accord. Killings are attributed to rivalry between UPDF factions and the PCJSS **[Allegation]**.
- Khagrachhari's MPI could not be found **[Data gap]**.`,
    },
  ],
  unions,
  unionColumns: {
    ethnicity: [
      { key: "bengali", label: "Bengali" },
      { key: "chakma", label: "Chakma" },
      { key: "tripuri", label: "Tripura" },
      { key: "marma", label: "Marma" },
      { key: "other", label: "Other" },
    ],
    religion: [
      { key: "muslim", label: "Muslim" },
      { key: "buddhist", label: "Buddhist" },
      { key: "hindu", label: "Hindu" },
      { key: "other", label: "Other" },
    ],
  },
  officialTotal: 714119,
  sources: `- Bangladesh Bureau of Statistics (2023). *Population and Housing Census 2022: National Report, Vol. I*. Tables 01, P08, P14, P28.
- Bangladesh Bureau of Statistics (2024). *Population and Housing Census 2022: District Report, Khagrachhari* (as transcribed in secondary sources).
- Banglapedia (2023). "Khagrachhari District".
- Brinkhoff, T. (2024). *City Population: Bangladesh, Khagrachhari*.
- Adnan, S., & Dastidar, R. (2011). *Alienation of the Lands of Indigenous Peoples in the Chittagong Hill Tracts of Bangladesh*. CHT Commission and IWGIA.
- Daily Star (2008, 2009) on the Mong Circle succession; Financial Express, Dawn, Prothom Alo and Dhaka Tribune (2024–25) on the September violence.`,
};

export default khagrachhari;
