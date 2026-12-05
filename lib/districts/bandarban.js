// Bandarban Hill District profile. Every figure is taken from research/09-bandarban.md
// and research/14-statistics.md, where full citations and limitations are given.
import unions from "./bandarban-unions.json";

const bandarban = {
  slug: "bandarban",
  researchSlug: "09-bandarban",
  bn: "বান্দরবান পার্বত্য জেলা",
  en: "Bandarban Hill District",
  tagline:
    "The most linguistically diverse and most remote of the three hill districts: seat of the Bohmong Circle, home to the Mro, Bawm, Khumi and Chak, and the district most dependent on jhum.",
  facts: [
    { label: "Area", value: "4,479.03 km²", note: "BBS district office; Banglapedia gives 4,479.01", tag: "Verified" },
    { label: "Population 2022", value: "481,106", note: "Enumerated (male 246,947, female 234,146). Adjusted: 495,252", tag: "Verified" },
    { label: "Population 2011", value: "388,335", note: "Banglapedia, citing the 2011 census", tag: "Verified" },
    { label: "Density 2022", value: "≈107 / km²", note: "481,106 ÷ 4,479.03" },
    { label: "Literacy (age 7+)", value: "63.74%", note: "2022, the lowest of the three hill districts. 2011: 35.9%", tag: "Verified" },
    { label: "Sex ratio 2022", value: "≈105.5", note: "Males per 100 females" },
    { label: "Urban population", value: "40.41%", note: "2022 (194,419 people)" },
    { label: "Administration", value: "7 upazilas", note: "34 unions in current lists (Banglapedia: 30), 2 municipalities", tag: "Disputed" },
    { label: "Traditional chief", value: "Bohmong Circle", note: "U Cha Prue Chowdhury, 17th Bohmong, since 2013 (spellings vary)" },
    { label: "District status", value: "1981", note: "1 October (Banglapedia) or 18 April (other sources)", tag: "Disputed" },
  ],
  ethnicity: {
    title: "Population by community, 2022",
    rows: [
      { label: "Bengali (non-indigenous)", value: 58.85 },
      { label: "Marma", value: 17.5 },
      { label: "Mro", value: 10.69 },
      { label: "Tripura", value: 4.69 },
      { label: "Tanchangya", value: 3.09 },
      { label: "Bawm", value: 2.46 },
      { label: "Chakma", value: 0.77 },
      { label: "Khumi", value: 0.68 },
      { label: "Chak", value: 0.55 },
      { label: "Khyang", value: 0.52 },
      { label: "Others (Pangkhua, Lushai, etc.)", value: 0.2 },
    ],
    source:
      "Indigenous total 41.15%: BBS (2023) *National Report*, Table P28 **[Verified]**. Community split: BBS (2024) *District Report: Bandarban*, as transcribed in secondary sources **[Unverified]**. Census ethnic counts are contested by indigenous organisations **[Disputed]**.",
  },
  religion: {
    title: "Population by religion, 2022",
    rows: [
      { label: "Muslim", value: 52.74 },
      { label: "Buddhist", value: 29.53 },
      { label: "Christian", value: 9.78 },
      { label: "Other", value: 4.52 },
      { label: "Hindu", value: 3.43 },
    ],
    source: "BBS (2023) *Population and Housing Census 2022: National Report, Vol. I*, Table P08 **[Verified]**.",
  },
  sections: [
    {
      id: "history",
      bn: "ইতিহাস ও প্রশাসন",
      en: "History and administration",
      md: `- The southern hill tracts formed the **Bohmong Circle**, one of the three circles (Chakma, Bohmong, Mong) into which the British divided the CHT in **1881**. The CHT Regulation, 1900 codified them.
- **District, 1981.** Banglapedia gives 1 October 1981; other sources give 18 April 1981. No gazette notification was found **[Disputed]**.
- **Bohmong Circle.** The seat is the Bohmong Rajbari in Bandarban town. The chief sits on the Bandarban Hill District Council and on the advisory council of the Ministry of CHT Affairs (1997 Accord). Succession is usually by seniority within the royal family, which produced three elderly chiefs within about eight months in 2012–13 **[Unverified]**.
- **Rajpunyah (Raj Punnah):** the chief's three-day revenue-collection festival held each December–January at the Rajbari, where Marma, Mro, Bawm, Tripura and others pay customary *khajna*. Its claimed origin in 1875 is **[Unverified]**.`,
    },
    {
      id: "geography",
      bn: "ভূগোল ও নদী",
      en: "Geography and rivers",
      md: `- The **Sangu** and **Matamuhuri** rise near the Myanmar border and flow north-west to the Bay of Bengal (Banglapedia) **[Verified]**.
- **Highest peak.** Keokradong (Ruma) is officially listed at 1,230 m, but GPS measurements put it under 1,000 m. **Saka Haphong (Mowdok Mual)** in Thanchi, about 1,052–1,064 m, is probably the highest point in Bangladesh, though not officially recognised. A Survey of Bangladesh GNSS survey ran in April 2026; its result has not been published **[Disputed]**.
- **Boga Lake** (Ruma) is a natural high-altitude lake in a Bawm-majority area. The Sangu–Matamuhuri reserve forests are among the largest remaining semi-evergreen forest tracts in Bangladesh.`,
    },
    {
      id: "people",
      bn: "জনগোষ্ঠী ও ধর্ম",
      en: "Communities and religion",
      md: `- At least eleven communities live here. About **96% of all Bawm** in Bangladesh live in Bandarban, and nearly all Mro, Khumi and Chak.
- Since 2022 **Muslims are the majority** (52.7%), concentrated in Naikhongchhari, Lama and Alikadam. Rowangchhari, Ruma and Thanchi are majority Buddhist or Christian (upazila figures **[Unverified]**).
- Bandarban has the CHT's largest **Christian** share (9.8%), reflecting conversion among the Bawm (almost all Christian), Khumi, Pangkhua and parts of the Tripura and Mro. The Mro *Krama* religion probably falls under "other" (4.5%) **[Unverified]** as to census coding.
- Landmarks: the **Buddha Dhatu Jadi** (golden temple) at Balaghata and the Rajvihar at the Bohmong palace.`,
    },
    {
      id: "economy",
      bn: "কৃষি ও অর্থনীতি",
      en: "Agriculture and economy",
      md: `- Agriculture provides **61.95%** of household income (Banglapedia, year not stated). Jhum is still the main livelihood in the remote unions of Thanchi, Ruma and Alikadam.
- **Tobacco:** contract tobacco farming expanded in the Matamuhuri valley (Lama, Alikadam) from the 1990s–2000s, displacing food crops and using fuelwood for curing **[Unverified]**: no quantitative source.
- **Rubber, horticulture and resort leases** in Lama, Naikhongchhari and Sadar are a recurring source of land disputes with Mro and Marma communities **[Allegation]**. Lease data are a **[Data gap]**.
- Grid electricity access is reported at about 41%, the lowest in the CHT **[Estimate]**.`,
    },
    {
      id: "places",
      bn: "দর্শনীয় স্থান",
      en: "Places of interest",
      md: `- **Sadar:** Buddha Dhatu Jadi, Bohmong Rajbari, Meghla, Nilachal, Chimbuk.
- **Ruma:** Boga Lake, Keokradong.
- **Thanchi:** Nilgiri, Tajingdong, Saka Haphong, Nafakhum, Amiakhum, Remakri.
- In 2023–24 the district administration repeatedly **suspended tourist travel** to Ruma, Thanchi, Rowangchhari and Alikadam during security operations. Exact dates of each suspension are **[Unverified]**.`,
    },
    {
      id: "challenges",
      bn: "বর্তমান চ্যালেঞ্জ",
      en: "Current challenges",
      md: `- **Poverty:** Bandarban has the **highest multidimensional poverty index in Bangladesh (0.325)** and the highest headcount (65.36%) (GED, 2025, MICS 2019 data) **[Verified]**.
- **Armed conflict:** the Kuki-Chin National Front (KNF) became active in Ruma, Rowangchhari and Thanchi from 2022. On **2–3 April 2024** bank branches in Ruma and Thanchi were raided; police attributed the raids to the KNF **[Allegation]** as to attribution. Mass arrests of Bawm people followed; reported totals vary **[Disputed]**.
- **Land:** evictions and protests by Mro communities over resort and rubber leases (e.g. Chimbuk, 2020; Lama, 2022) **[Allegation]**.
- **Landslides** recur in Lama and Sadar each monsoon; six people died in the district in June 2017.`,
    },
  ],
  unions,
  unionColumns: {
    ethnicity: [
      { key: "bengali", label: "Bengali" },
      { key: "marma", label: "Marma" },
      { key: "mro", label: "Mro" },
      { key: "tripura", label: "Tripura" },
      { key: "others", label: "Others" },
    ],
    religion: [
      { key: "muslim", label: "Muslim" },
      { key: "buddhist", label: "Buddhist" },
      { key: "christian", label: "Christian" },
      { key: "hindu", label: "Hindu" },
      { key: "others", label: "Others" },
    ],
  },
  officialTotal: 481106,
  sources: `- Bangladesh Bureau of Statistics (2023). *Population and Housing Census 2022: National Report, Vol. I*. Tables 01, P08, P14, P28.
- Bangladesh Bureau of Statistics (2024). *Population and Housing Census 2022: District Report, Bandarban* (as transcribed in secondary sources).
- Banglapedia (2023). "Bandarban District"; "Keokradong".
- Brinkhoff, T. (2024). *City Population: Bangladesh, Bandarban*.
- General Economics Division (2025). *National Multidimensional Poverty Index: Policy Brief*.
- Press reports on the KNF and the 2024 bank raids: Financial Express (2024); TBS News (2024).`,
};

export default bandarban;
