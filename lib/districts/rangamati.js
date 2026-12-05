// Rangamati Hill District profile. Every figure is taken from research/08-rangamati.md
// and research/14-statistics.md, where full citations and limitations are given.

const rangamati = {
  slug: "rangamati",
  researchSlug: "08-rangamati",
  bn: "রাঙ্গামাটি পার্বত্য জেলা",
  en: "Rangamati Hill District",
  tagline:
    "Bangladesh's largest district by area, seat of the Chakma Circle and of the CHT Regional Council, and the district most transformed by the Kaptai Dam.",
  facts: [
    { label: "Area", value: "6,116.11 km²", note: "Largest district in Bangladesh; includes ≈1,291 km² of water (Kaptai Lake)", tag: "Verified" },
    { label: "Population 2022", value: "647,586", note: "Enumerated. Adjusted for undercount: 666,627", tag: "Verified" },
    { label: "Population 2011", value: "595,979", note: "Growth 2011–22: 0.74% per year", tag: "Verified" },
    { label: "Density 2022", value: "106 / km²", note: "Total area. About 134/km² on land area only" },
    { label: "Literacy (age 7+)", value: "71.41%", note: "2022 (male 77.79%, female 64.64%). 2011: 49.7%", tag: "Verified" },
    { label: "Sex ratio 2022", value: "106.0", note: "Males per 100 females" },
    { label: "Urban population", value: "47.56%", note: "2022, broader urban definition than in 2011" },
    { label: "Administration", value: "10 upazilas", note: "49 unions (50 in some lists), 2 municipalities", tag: "Disputed" },
    { label: "Traditional chief", value: "Chakma Circle", note: "Raja Devasish Roy" },
    { label: "District status", value: "1983", note: "CHT headquarters moved to Rangamati in 1868–69; separate district in 1983" },
  ],
  ethnicity: {
    title: "Population by community, 2022",
    rows: [
      { label: "Chakma", value: 42.63 },
      { label: "Bengali (non-indigenous)", value: 42.42 },
      { label: "Marma", value: 7.93 },
      { label: "Tanchangya", value: 4.32 },
      { label: "Tripura", value: 1.9 },
      { label: "Khyang", value: 0.26 },
      { label: "Pangkhua", value: 0.22 },
      { label: "Other communities", value: 0.32 },
    ],
    source:
      "Indigenous total 57.58% (372,875): BBS (2023) *National Report*, Table P28 **[Verified]**. Community split: BBS (2024) *District Report: Rangamati*, as transcribed in secondary sources **[Estimate]**. Census ethnic counts are contested by indigenous organisations **[Disputed]**.",
  },
  religion: {
    title: "Population by religion, 2022",
    rows: [
      { label: "Buddhist", value: 57.26 },
      { label: "Muslim", value: 36.26 },
      { label: "Hindu", value: 5.11 },
      { label: "Christian", value: 1.32 },
      { label: "Other", value: 0.05 },
    ],
    source: "BBS (2023) *Population and Housing Census 2022: National Report, Vol. I*, Table P08 **[Verified]**.",
  },
  sections: [
    {
      id: "history",
      bn: "ইতিহাস ও প্রশাসন",
      en: "History and administration",
      md: `- **1860:** the hill tracts were separated from Chittagong as a district under Act XXII of 1860. The headquarters moved from Chandraghona to **Rangamati in 1868–69** **[Unverified]** for the exact year. Rangamati stayed the administrative centre of the whole CHT for more than a century.
- **1983:** after Bandarban (1981) and Khagrachhari (1983) were carved out, the remaining CHT district became Rangamati Hill District (BBS, 2013; Banglapedia).
- **Chakma Circle.** Rangamati is the seat of the Chakma Raja, one of the three circle chiefs (with Bohmong and Mong). Chiefs oversee mouza headmen and *karbaris* and have roles in customary law and land administration. The present chief is **Raja Devasish Roy**.
- The **CHT Regional Council**, created under the 1997 Accord, sits in Rangamati. The **Hill District Council** (1989 Act, strengthened by the Accord) has authority over land, jhum and the local environment (Accord, Part B).`,
    },
    {
      id: "kaptai",
      bn: "কাপ্তাই বাঁধ ও হ্রদ",
      en: "The Kaptai Dam and Kaptai Lake",
      md: `The Kaptai Dam on the Karnaphuli (built 1957–62) is the most important event in the district's modern history, and a structural driver of shortened jhum cycles.

| Measure | Figure | Status |
|---|---|---|
| Cultivable land submerged | **≈21,870 ha (≈54,000 acres)**, about 40% of the then CHT's cultivable land | **[Verified]** (Banglapedia, Chowdhury; Parveen & Faisal, 2002) |
| People displaced | **≈18,000 families, ≈100,000 people**, about 70% Chakma | **[Estimate]**: the standard figure, not a census count |
| Lake area | 583–1,036 km² depending on season and source | **[Disputed]** |
| Installed hydropower | 230 MW (Karnafuli Hydropower Station) | **[Verified]** |
| Lake fish landings (BFDC) | 7,627 t (2023–24); 8,983 t (2024–25) | **[Verified]** as reported |

Many displaced Chakma families moved up into the hills and relied more on jhum. Tens of thousands went to India (later settled in today's Arunachal Pradesh). The old Chakma Rajbari is under the lake. About 90% of today's catch is small species (kachki, chapila), and larger carp are declining.`,
    },
    {
      id: "people",
      bn: "জনগোষ্ঠী ও সংস্কৃতি",
      en: "Communities and culture",
      md: `- About **57% of all Chakma in Bangladesh** live in Rangamati. The district also has large Marma and Tanchangya populations and small Tripura, Khyang, Pangkhua, Bawm and Lushai communities (Sajek, Belaichhari).
- Rangamati is the most strongly **Theravada Buddhist** district in Bangladesh (57%). **Rajban Vihara**, associated with the monk Sadhana Nanda Mahathera (Banabhante), is the centre of the annual **Kathin Chibar Dan**, in which a monk's robe is woven within 24 hours.
- The mid-April New Year is celebrated as **Biju** (Chakma), **Bishu** (Tanchangya) and **Sangrai** (Marma).
- Chakma backstrap-loom weaving (*pinon-hadi*) is a living craft and a source of income for women.`,
    },
    {
      id: "economy",
      bn: "কৃষি ও অর্থনীতি",
      en: "Agriculture and economy",
      md: `- In 2022, **56.6%** of employed people worked in agriculture (BBS, 2023, Table P22).
- Jhum mixes hill rice with maize, sesame, cotton, chilli, gourds, turmeric and ginger. BBS describes the district as "famous for jackfruits and pineapples". In 2010–11, turmeric covered 5,865 acres and ginger 3,790 acres (BBS, 2013).
- More than a third of the district (2,233.84 km²) is **reserve forest** (Kassalong, Rainkhyong, Sitapahar). In the largest upazilas, jhum takes place mainly on unclassed state forest and mouza land.
- Fisheries, hydropower and tourism are the main non-farm resources. District-level crop statistics after 2011 are a **[Data gap]**.`,
    },
    {
      id: "places",
      bn: "দর্শনীয় স্থান",
      en: "Places of interest",
      md: `- **Kaptai Lake** and the **Hanging Bridge** (Rangamati town); **Rajban Vihara**; the **Chakma Rajbari**; **Shuvolong** waterfall; **Kaptai National Park**.
- **Sajek Valley** is administratively in Rangamati (Sajek union, Baghaichhari upazila) but is reached by road from Khagrachhari via Dighinala. Registered resorts there reportedly grew from 6 (2016) to 83 (2020) **[Estimate]**, and a fire in February 2025 destroyed 94 structures.
- Official visitor statistics do not exist **[Data gap]**.`,
    },
    {
      id: "challenges",
      bn: "বর্তমান চ্যালেঞ্জ",
      en: "Current challenges",
      md: `- **Land:** unresolved Kaptai-era claims, leases of khas land, and little visible progress by the CHT Land Dispute Resolution Commission.
- **Landslides:** Rangamati was the worst-hit district in the **June 2017** landslides (about 105–121 deaths in the district; totals vary by reporting date).
- **Violence:** in September 2024, unrest that began in Khagrachhari spread to Rangamati town. Killings are also attributed to rivalry between regional parties **[Allegation]** as to attribution.
- **Poverty:** multidimensional poverty index **0.216**, among the highest in Bangladesh (GED, 2025, using MICS 2019 data).`,
    },
  ],
  sources: `- Bangladesh Bureau of Statistics (2023). *Population and Housing Census 2022: National Report, Vol. I*. Tables 01, P08, P14, P22, P28.
- Bangladesh Bureau of Statistics (2013). *District Statistics 2011: Rangamati*.
- Banglapedia (2023). "Rangamati District"; Chowdhury, "Karnafuli Hydropower Station".
- Parveen, S., & Faisal, I. M. (2002). People versus power: The geopolitics of Kaptai Dam in Bangladesh. *International Journal of Water Resources Development*, 18(1), 197–208.
- General Economics Division (2025). *Bangladesh National Multidimensional Poverty Index*.
- Chittagong Hill Tracts Peace Accord (1997).`,
};

export default rangamati;
