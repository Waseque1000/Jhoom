"use client";

import React from "react";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BandarbanWikipediaPage() {
  const ethnicityData = [
    { upazila: "Sadar", union: "Bandarban Paurashava", bengali: 42453, marma: 7272, mro: 400, tripura: 981, others: 3944, bgBengali: true },
    { union: "Bandarban", bengali: 4465, marma: 2803, mro: 35, tripura: 276, others: 2593, bgBengali: true },
    { union: "Jamchhari", bengali: 1224, marma: 4493, mro: 50, tripura: 2, others: 933, bgMarma: true },
    { union: "Kuhalong", bengali: 4055, marma: 6567, mro: 102, tripura: 211, others: 2338, bgMarma: true },
    { union: "Rajbila", bengali: 1890, marma: 3655, mro: 18, tripura: 110, others: 787, bgMarma: true },
    { union: "Sualak", bengali: 7590, marma: 1828, mro: 1931, tripura: 31, others: 1987, bgBengali: true },
    { union: "Tankabati", bengali: 1615, marma: 10, mro: 4744, tripura: 160, others: 143, bgMro: true },
    
    { upazila: "Lama", union: "Lama Paurashava", bengali: 19717, marma: 2638, mro: 151, tripura: 74, others: 75, bgBengali: true },
    { union: "Aziznagar", bengali: 11183, marma: 492, mro: 173, tripura: 345, others: 16, bgBengali: true },
    { union: "Faitang", bengali: 12124, marma: 2216, mro: 56, tripura: 323, others: 15, bgBengali: true },
    { union: "Fansiakhali", bengali: 31512, marma: 2395, mro: 1201, tripura: 1079, others: 22, bgBengali: true },
    { union: "Gajalia", bengali: 4497, marma: 4453, mro: 2885, tripura: 1887, others: 156, bgBengali: true },
    { union: "Lama", bengali: 7064, marma: 605, mro: 1685, tripura: 739, others: 6, bgBengali: true },
    { union: "Rupshipara", bengali: 9168, marma: 2551, mro: 2492, tripura: 270, others: 15, bgBengali: true },
    { union: "Sarai", bengali: 10667, marma: 469, mro: 2138, tripura: 1028, others: 561, bgBengali: true },
    
    { upazila: "Alikadam", union: "Alikadam", bengali: 18181, marma: 623, mro: 2473, tripura: 1370, others: 861, bgBengali: true },
    { union: "Chaikkhyong", bengali: 13203, marma: 1735, mro: 2150, tripura: 770, others: 264, bgBengali: true },
    { union: "Kurukpata", bengali: 301, marma: 73, mro: 8906, tripura: 1277, others: 649, bgMro: true },
    { union: "Nayapara", bengali: 7021, marma: 1416, mro: 1639, tripura: 35, others: 862, bgBengali: true },
    
    { upazila: "Naikhongchhari", union: "Baishari", bengali: 15533, marma: 1138, mro: 722, tripura: 33, others: 910, bgBengali: true },
    { union: "Dochhari", bengali: 7469, marma: 167, mro: 1601, tripura: 149, others: 262, bgBengali: true },
    { union: "Ghumdhum", bengali: 15342, marma: 133, mro: 6, tripura: 0, others: 2227, bgBengali: true },
    { union: "Naikhongchhari", bengali: 21558, marma: 591, mro: 6, tripura: 5, others: 1183, bgBengali: true },
    { union: "Sonaichhari", bengali: 5939, marma: 2679, mro: 21, tripura: 15, others: 788, bgBengali: true },

    { upazila: "Rowangchhari", union: "Alekhhyong", bengali: 608, marma: 2387, mro: 0, tripura: 764, others: 2252, bgMarma: true },
    { union: "Nowapatang", bengali: 106, marma: 2640, mro: 0, tripura: 520, others: 1283, bgMarma: true },
    { union: "Rowangchhari", bengali: 810, marma: 4195, mro: 2, tripura: 402, others: 3276, bgMarma: true },
    { union: "Tarachha", bengali: 1389, marma: 4499, mro: 1683, tripura: 457, others: 453, bgMarma: true },

    { upazila: "Ruma", union: "Ghalangya", bengali: 32, marma: 1067, mro: 4379, tripura: 864, others: 269, bgMro: true },
    { union: "Paindu", bengali: 136, marma: 3584, mro: 0, tripura: 0, others: 2268, bgMarma: true },
    { union: "Remakri Pransa", bengali: 476, marma: 24, mro: 1359, tripura: 1215, others: 2246, bgOtherRed: true },
    { union: "Ruma", bengali: 3591, marma: 4442, mro: 1419, tripura: 834, others: 3349, bgMarma: true },

    { upazila: "Thanchi", union: "Balipara", bengali: 825, marma: 1729, mro: 2289, tripura: 1475, others: 1815, bgMarma: true },
    { union: "Remakri", bengali: 462, marma: 1378, mro: 1069, tripura: 1357, others: 1041, bgMarma: true },
    { union: "Thanchi", bengali: 1445, marma: 2470, mro: 1018, tripura: 1443, others: 3459, bgOthers: true },
    { union: "Tindu", bengali: 98, marma: 808, mro: 266, tripura: 1618, others: 2476, bgOthers: true }
  ];

  const religionUnionData = [
    { upazila: "Sadar", union: "Bandarban Paurashava", muslim: "32,445", buddhist: "12,315", christian: "1,879", hindu: "7,673", others: "134", majority: "muslim" },
    { union: "Sadar", muslim: "4,099", buddhist: "4,743", christian: "1,067", hindu: "249", others: "14", majority: "buddhist" },
    { union: "Jamchhari", muslim: "414", buddhist: "6,021", christian: "44", hindu: "223", others: "0", majority: "buddhist" },
    { union: "Kuhalong", muslim: "3,650", buddhist: "9,116", christian: "302", hindu: "196", others: "9", majority: "buddhist" },
    { union: "Rajbila", muslim: "1,825", buddhist: "4,481", christian: "117", hindu: "37", others: "0", majority: "buddhist" },
    { union: "Sualok", muslim: "7,268", buddhist: "2,976", christian: "1,390", hindu: "2,94", others: "1439", majority: "muslim" },
    { union: "Tankabati", muslim: "1,142", buddhist: "884", christian: "1,674", hindu: "49", others: "2,523", majority: "others" },
    { upazila: "Lama", union: "Lama Paurashava", muslim: "17,720", buddhist: "3,078", christian: "202", hindu: "1,615", others: "11", majority: "muslim" },
    { union: "Aziznagar", muslim: "11,430", buddhist: "665", christian: "371", hindu: "223", others: "12", majority: "muslim" },
    { union: "Faitong", muslim: "11,830", buddhist: "2,349", christian: "334", hindu: "215", others: "16", majority: "muslim" },
    { union: "Fansiakhali", muslim: "33,218", buddhist: "2,746", christian: "1,760", hindu: "814", others: "681", majority: "muslim" },
    { union: "Gajalia", muslim: "4,321", buddhist: "6,155", christian: "2,720", hindu: "78", others: "604", majority: "buddhist" },
    { union: "Lama", muslim: "6,116", buddhist: "2,213", christian: "994", hindu: "735", others: "62", majority: "muslim" },
    { union: "Rupshipara", muslim: "8,295", buddhist: "4,968", christian: "439", hindu: "18", others: "806", majority: "muslim" },
    { union: "Sarai", muslim: "12,140", buddhist: "1,699", christian: "1,905", hindu: "379", others: "732", majority: "muslim" },
    { upazila: "Alikadam", union: "Alikadam", muslim: "14,420", buddhist: "3,436", christian: "1,530", hindu: "616", others: "959", majority: "muslim" },
    { union: "Chaikkhyong", muslim: "11,732", buddhist: "5,016", christian: "1,049", hindu: "152", others: "17", majority: "muslim" },
    { union: "Kurukpata", muslim: "243", buddhist: "7,492", christian: "1,531", hindu: "12", others: "1,938", majority: "buddhist" },
    { union: "Nayapara", muslim: "6,527", buddhist: "3,541", christian: "43", hindu: "456", others: "406", majority: "muslim" },
    { upazila: "Naikhongchhari", union: "Baishari", muslim: "14,931", buddhist: "3,058", christian: "180", hindu: "166", others: "1", majority: "muslim" },
    { union: "Docchari", muslim: "7,419", buddhist: "2,065", christian: "154", hindu: "5", others: "4", majority: "muslim" },
    { union: "Ghumdhum", muslim: "13,530", buddhist: "4,017", christian: "3", hindu: "156", others: "1", majority: "muslim" },
    { union: "Naikhongchhari", muslim: "21,073", buddhist: "2,039", christian: "11", hindu: "211", others: "9", majority: "muslim" },
    { union: "Sonaichhari", muslim: "3,754", buddhist: "3,662", christian: "25", hindu: "1", others: "0", majority: "muslim" },
    { upazila: "Rowangchhari", union: "Alekhkhyong", muslim: "371", buddhist: "4,558", christian: "1,008", hindu: "75", others: "0", majority: "buddhist" },
    { union: "Nowapatang", muslim: "83", buddhist: "3,687", christian: "774", hindu: "10", others: "0", majority: "buddhist" },
    { union: "Rowangchhari", muslim: "426", buddhist: "5,859", christian: "2,305", hindu: "94", others: "1", majority: "buddhist" },
    { union: "Tarachha", muslim: "1,301", buddhist: "4,829", christian: "857", hindu: "31", others: "1,653", majority: "buddhist" },
    { upazila: "Ruma", union: "Ghalangya", muslim: "20", buddhist: "1,528", christian: "1,680", hindu: "8", others: "5375", majority: "others" },
    { union: "Paindu", muslim: "74", buddhist: "3,842", christian: "2,056", hindu: "2", others: "0", majority: "buddhist" },
    { union: "Remakri Pransa", muslim: "60", buddhist: "117", christian: "3,592", hindu: "12", others: "1,248", majority: "christian" },
    { union: "Ruma", muslim: "2,247", buddhist: "6,484", christian: "4,530", hindu: "534", others: "840", majority: "buddhist" },
    { upazila: "Thanchi", union: "Balipara", muslim: "810", buddhist: "3,783", christian: "1,541", hindu: "244", others: "119", majority: "buddhist" },
    { union: "Remakri", muslim: "450", buddhist: "3,280", christian: "2,940", hindu: "22", others: "1458", majority: "buddhist" },
    { union: "Thanchi", muslim: "1273", buddhist: "4,081", christian: "2,636", hindu: "195", others: "1650", majority: "buddhist" },
    { union: "Tindu", muslim: "89", buddhist: "1,470", christian: "3,195", hindu: "2", others: "610", majority: "christian" }
  ];

  const pieColors = ["#008000", "#FFFF00", "#0000FF", "#FFA500", "#800080"];
  const religionPieData = [
    { name: "Islam", value: 52.7 },
    { name: "Buddhism", value: 29.5 },
    { name: "Christianity", value: 9.78 },
    { name: "Hinduism", value: 3.43 },
    { name: "Other", value: 4.52 }
  ];

  const getColorClass = (majority, type) => {
    if (majority === "muslim" && type === "muslim") return "bg-[#22c55e] text-black";
    if (majority === "buddhist" && type === "buddhist") return "bg-[#fef08a] text-black";
    if (majority === "christian" && type === "christian") return "bg-[#3b82f6] text-white";
    if (majority === "others" && type === "others") return "bg-[#ef4444] text-white";
    return "";
  };

  const pieData = [
    { name: "Bengali", value: 58.9, fill: "#008000" },
    { name: "Marma", value: 17.5, fill: "#0000FF" },
    { name: "Mro", value: 10.7, fill: "#FF0000" },
    { name: "Tripura", value: 4.69, fill: "#FFA500" },
    { name: "Tanchangya", value: 3.09, fill: "#800080" },
    { name: "Bom", value: 2.46, fill: "#FF1493" },
    { name: "Others", value: 2.66, fill: "#000000" },
  ];

  return (
    <main className="bg-slate-100 text-slate-900 min-h-screen">
      <Navbar activePage="/bandarban" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-sm shadow-inner shadow-emerald-500/10">
              বান্দরবান জেলা
            </span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Bandarban District
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
              বান্দরবান পার্বত্য জেলা — বাংলাদেশের সবচেয়ে প্রত্যন্ত ও ক্ষুদ্রতম জনসংখ্যার জেলা। জাতিগোষ্ঠী, ধর্ম, পর্যটন ও প্রশাসনিক তথ্যের বিশদ বিবরণ।
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-emerald-200/60">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"/></svg>
                21°48&apos;N 92°24&apos;E
              </span>
              <span className="w-px h-4 bg-emerald-500/30" />
              <span>আয়তন: ৪,৪৭৯ বর্গ কি.মি.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">

        <div className="text-[13px] text-[#54595d] mb-4">
          From Wikipedia, the free encyclopedia
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="lg:w-[70%] text-[14px] leading-[1.6]">
            <p className="mb-4">
              <strong>Bandarban District</strong> (<span className="text-[#0645ad] cursor-pointer">Bengali</span>: বান্দরবান জেলা), officially <strong>Bandarban Hill District</strong>, is a district in South-Eastern <span className="text-[#0645ad] cursor-pointer">Bangladesh</span>, and a part of the <span className="text-[#0645ad] cursor-pointer">Chittagong Division</span>.<sup className="text-[#0645ad] cursor-pointer">[6]</sup> It is one of the three hill districts of Bangladesh and a part of the <span className="text-[#0645ad] cursor-pointer">Chittagong Hill Tracts</span>, the others being <span className="text-[#0645ad] cursor-pointer">Rangamati District</span> and <span className="text-[#0645ad] cursor-pointer">Khagrachhari District</span>. Bandarban district (4,479 km<sup>2</sup>) is not only the most remote district of the country, but also the least populous (population 388,000).<sup className="text-[#0645ad] cursor-pointer">[7]</sup> There is an army contingent at <span className="text-[#0645ad] cursor-pointer">Bandarban Cantonment</span>.
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Demographics
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="w-full md:w-[250px] shrink-0">
                <table className="w-full text-[13px] border-collapse border border-[#a2a9b1] bg-[#f8f9fa] text-center">
                  <thead>
                    <tr className="bg-[#eaecf0]">
                      <th colSpan={3} className="border border-[#a2a9b1] p-1 font-bold">Historical population</th>
                    </tr>
                    <tr className="bg-[#eaecf0]">
                      <th className="border border-[#a2a9b1] p-1 font-bold">Year</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold">Pop.</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold">±% p.a.</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">1974</td>
                      <td className="border border-[#a2a9b1] p-1">116,426</td>
                      <td className="border border-[#a2a9b1] p-1">—</td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">1981</td>
                      <td className="border border-[#a2a9b1] p-1">171,478</td>
                      <td className="border border-[#a2a9b1] p-1">+5.69%</td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">1991</td>
                      <td className="border border-[#a2a9b1] p-1">230,569</td>
                      <td className="border border-[#a2a9b1] p-1">+3.01%</td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">2001</td>
                      <td className="border border-[#a2a9b1] p-1">298,120</td>
                      <td className="border border-[#a2a9b1] p-1">+2.60%</td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">2011</td>
                      <td className="border border-[#a2a9b1] p-1">388,335</td>
                      <td className="border border-[#a2a9b1] p-1">+2.68%</td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 font-bold">2022</td>
                      <td className="border border-[#a2a9b1] p-1">481,106</td>
                      <td className="border border-[#a2a9b1] p-1">+1.97%</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3} className="border border-[#a2a9b1] p-1 text-left text-[11px]">
                        Sources:<sup className="text-[#0645ad] cursor-pointer">[1][2][3]</sup>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="flex-1 text-sm">
                <p className="mb-2">
                  According to the <span className="text-[#0645ad] cursor-pointer">2022 Census of Bangladesh</span>, Bandarban District had 106,065 households and a population of 481,106 with an average 4.41 people per household. Among the population, 110,625 (22.99%) inhabitants were under 10 years of age. The population density was 107 people per km<sup>2</sup>. The literacy rate (age 7 and over) was 63.74%, compared to the national average of 74.80%. The sex ratio of the district was at 105 males for 100 females. Approximately, 40.41% of the population lived in urban areas.<sup className="text-[#0645ad] cursor-pointer">[9][4]</sup>
                </p>
                <p>
                  As per the 2022 census, there were 283,123 (58.85%) Bengalis and 197,983 (41.15%) minorities (called <em>Upojati</em>) people in the district.<sup className="text-[#0645ad] cursor-pointer">[10][3]</sup> The population of major ethnic minorities living in the district besides the Bengalis, are: <span className="text-[#0645ad] cursor-pointer">Marma</span>: 84,170, <span className="text-[#0645ad] cursor-pointer">Mro/Murong</span> 51,448, <span className="text-[#0645ad] cursor-pointer">Tripura</span> 22,572, <span className="text-[#0645ad] cursor-pointer">Tanchangya</span> 14,889, <span className="text-[#0645ad] cursor-pointer">Bom</span> 11,854, <span className="text-[#0645ad] cursor-pointer">Chakma</span> 3,712, <span className="text-[#0645ad] cursor-pointer">Khumi</span> 3,287, <span className="text-[#0645ad] cursor-pointer">Chak</span> 2,662, <span className="text-[#0645ad] cursor-pointer">Khyang</span> 2,502.
                </p>
              </div>
            </div>

            <h3 className="font-bold text-[14px] mb-2 text-center">Population by ethnicity in Unions of Bandarban District</h3>
            <table className="w-full text-[13px] border-collapse border border-[#a2a9b1] mb-2 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0]">
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Bengali</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Marma</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Mro</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Tripura</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold text-center">Others</th>
                </tr>
              </thead>
              <tbody>
                {ethnicityData.map((row, idx) => (
                  <tr key={idx} className="bg-white">
                    {row.upazila && (
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer" rowSpan={
                        ethnicityData.filter(r => ethnicityData.indexOf(r) >= idx && (r.upazila === undefined || r.upazila === row.upazila)).findIndex((r, i) => i > 0 && r.upazila) !== -1 
                          ? ethnicityData.filter(r => ethnicityData.indexOf(r) >= idx && (r.upazila === undefined || r.upazila === row.upazila)).findIndex((r, i) => i > 0 && r.upazila)
                          : ethnicityData.length - idx
                      }>{row.upazila}</td>
                    )}
                    <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">{row.union}</td>
                    <td className={`border border-[#a2a9b1] p-1 ${row.bgBengali ? 'bg-[#008000] text-white font-bold' : ''}`}>{row.bengali.toLocaleString()}</td>
                    <td className={`border border-[#a2a9b1] p-1 ${row.bgMarma ? 'bg-[#0000FF] text-white font-bold' : ''}`}>{row.marma.toLocaleString()}</td>
                    <td className={`border border-[#a2a9b1] p-1 ${row.bgMro ? 'bg-[#FF0000] text-white font-bold' : ''}`}>{row.mro.toLocaleString()}</td>
                    <td className={`border border-[#a2a9b1] p-1 ${row.bgTripura ? 'bg-[#FF8C00] text-white font-bold' : ''}`}>{row.tripura.toLocaleString()}</td>
                    <td className={`border border-[#a2a9b1] p-1 ${row.bgOtherRed ? 'bg-[#FF0000] text-white font-bold' : ''}`}>{row.others.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <table className="w-[300px] text-[12px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-center">
              <thead>
                <tr className="bg-[#eaecf0]">
                  <th colSpan={4} className="border border-[#a2a9b1] p-1 font-bold">Largest ethnic group in Union and Municipality</th>
                </tr>
                <tr className="bg-[#eaecf0]">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Ethnic group</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Municipality</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                </tr>
              </thead>
              <tbody className="bg-white text-left">
                <tr><td className="border border-[#a2a9b1] p-1">Bengali</td><td className="border border-[#a2a9b1] p-1">17</td><td className="border border-[#a2a9b1] p-1">2</td><td className="border border-[#a2a9b1] p-1">4</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Marma</td><td className="border border-[#a2a9b1] p-1">11</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">3</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Mro</td><td className="border border-[#a2a9b1] p-1">4</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">0</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tripura</td><td className="border border-[#a2a9b1] p-1">1</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">0</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Bom</td><td className="border border-[#a2a9b1] p-1">1</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">0</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 font-bold">Total</td><td className="border border-[#a2a9b1] p-1 font-bold">34</td><td className="border border-[#a2a9b1] p-1 font-bold">2</td><td className="border border-[#a2a9b1] p-1 font-bold">7</td></tr>
              </tbody>
            </table>

            {/* Bengalis */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Bengalis
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, <span className="text-[#0645ad] cursor-pointer">Bengalis</span> are the largest ethnic group in Bandarban District (58.85%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">63,641</td><td className="border border-[#a2a9b1] p-1">93.48%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">106,468</td><td className="border border-[#a2a9b1] p-1">76.22%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">38,687</td><td className="border border-[#a2a9b1] p-1">60.64%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">63,292</td><td className="border border-[#a2a9b1] p-1">56.97%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">4,235</td><td className="border border-[#a2a9b1] p-1">13.02%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">3,687</td><td className="border border-[#a2a9b1] p-1">12.38%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">2,913</td><td className="border border-[#a2a9b1] p-1">10.51%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Naikhongchhari Sadar Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">92.3%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Aziznagar Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">91.9%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Fansiakhali Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">87%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ghumdhum Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">86.6%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Baishari Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">84.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Faitang Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">82.3%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Dochhari Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">77.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Alikadam Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">77.3%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Chaikkhyong Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">72.9%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Sarai Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">71.8%</td></tr>
              </tbody>
            </table>

            {/* Marmas */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Marmas
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, <span className="text-[#0645ad] cursor-pointer">Marmas</span> are the second largest ethnic group in Bandarban District (17.50%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Marmas<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">13,716</td><td className="border border-[#a2a9b1] p-1">49.48%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">9,345</td><td className="border border-[#a2a9b1] p-1">31.37%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">10,097</td><td className="border border-[#a2a9b1] p-1">31.04%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">26,628</td><td className="border border-[#a2a9b1] p-1">23.97%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">15,819</td><td className="border border-[#a2a9b1] p-1">11.32%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">4,708</td><td className="border border-[#a2a9b1] p-1">6.16%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">3,857</td><td className="border border-[#a2a9b1] p-1">6.05%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Jamchhari Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">67.04%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Paindu Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">59.72%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Nowapatang Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">58.08%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rajbila Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">56.59%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tarachha Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">53%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Kuhalong Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">49.48%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rowangchhari Sadar Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">48.5%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Balipara Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">46%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Alekhhyong Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">39.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ruma Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">37.2%</td></tr>
              </tbody>
            </table>

            {/* Mros */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Mrus
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, <span className="text-[#0645ad] cursor-pointer">Mru (Murong)</span> are the third largest ethnic group in Bandarban District (10.69%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Mrus<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">15,168</td><td className="border border-[#a2a9b1] p-1">23.77%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">7,021</td><td className="border border-[#a2a9b1] p-1">23.57%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">7,157</td><td className="border border-[#a2a9b1] p-1">22.00%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">10,791</td><td className="border border-[#a2a9b1] p-1">7.72%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">7,280</td><td className="border border-[#a2a9b1] p-1">6.55%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">1,685</td><td className="border border-[#a2a9b1] p-1">6.08%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">2,358</td><td className="border border-[#a2a9b1] p-1">3.08%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Kurukpata Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">79.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tankabati Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">71.1%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ghalangya Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">66.24%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Thanchi Sadar Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">37.25%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Pransa Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">25.55%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tindu Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">23.62%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Gajalia Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">20.79%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">20.19%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tarachha Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">19.87%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rupshipara Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">17.18%</td></tr>
              </tbody>
            </table>

            {/* Tripura */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Tripura
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, <span className="text-[#0645ad] cursor-pointer">Tripuras</span> are fourth largest ethnic group in Bandarban District (4.69%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Tripuras<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">6,336</td><td className="border border-[#a2a9b1] p-1">21.27%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">2,913</td><td className="border border-[#a2a9b1] p-1">8.95%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">2,143</td><td className="border border-[#a2a9b1] p-1">7.73%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">3,452</td><td className="border border-[#a2a9b1] p-1">5.41%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">5,755</td><td className="border border-[#a2a9b1] p-1">4.12%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">1,771</td><td className="border border-[#a2a9b1] p-1">1.59%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">202</td><td className="border border-[#a2a9b1] p-1">0.26%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Tindu Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">30.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">25.6%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Pransa Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">22.8%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Balipara Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">18.2%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Thanchi Sadar Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">14.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Gajalia Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">13.6%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ghalangya Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">13.1%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Alekhhyong Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">12.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Nowapatang Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">11.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Kurukpata Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">11.4%</td></tr>
              </tbody>
            </table>

            {/* Tanchangyas */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Tanchangyas
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, <span className="text-[#0645ad] cursor-pointer">Tanchangyas</span> are the fifth largest ethnic group in Bandarban District (3.09%).
            </p>
            <p className="mb-4 text-sm">
              They are the second largest ethnic group in <span className="text-[#0645ad] cursor-pointer">Rowangchhari Upazila</span> (14.39%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Tanchangyas<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">3,990</td><td className="border border-[#a2a9b1] p-1">14.39%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">5,605</td><td className="border border-[#a2a9b1] p-1">5.05%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">2,001</td><td className="border border-[#a2a9b1] p-1">2.77%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">1,977</td><td className="border border-[#a2a9b1] p-1">3.10%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">241</td><td className="border border-[#a2a9b1] p-1">0.74%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">183</td><td className="border border-[#a2a9b1] p-1">0.13%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">12</td><td className="border border-[#a2a9b1] p-1">0.04%</td></tr>
              </tbody>
            </table>

            {/* Boms */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Boms
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, there are 12,311 Bom in CHT. Among them, 11854 (96.29%) Boms live in Bandarban District, constituting 2.46% of district's population.
            </p>
            <p className="mb-4 text-sm">
              They are third largest ethnic groups in <span className="text-[#0645ad] cursor-pointer">Ruma Upazila</span> (19.69%).<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Boms<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">6,470</td><td className="border border-[#a2a9b1] p-1">19.69%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">1,862</td><td className="border border-[#a2a9b1] p-1">6.70%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">2,748</td><td className="border border-[#a2a9b1] p-1">2.47%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">685</td><td className="border border-[#a2a9b1] p-1">2.30%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">56</td><td className="border border-[#a2a9b1] p-1">0.04%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">8</td><td className="border border-[#a2a9b1] p-1">0.01%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">5</td><td className="border border-[#a2a9b1] p-1">0.01%</td></tr>
              </tbody>
            </table>

            {/* Chakmas */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Chakmas
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, there are 3,713 Chakma in Bandarban district.<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Chakmas<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">1,664</td><td className="border border-[#a2a9b1] p-1">1.50%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">574</td><td className="border border-[#a2a9b1] p-1">0.90%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">488</td><td className="border border-[#a2a9b1] p-1">1.64%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">355</td><td className="border border-[#a2a9b1] p-1">0.25%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">305</td><td className="border border-[#a2a9b1] p-1">0.94%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">191</td><td className="border border-[#a2a9b1] p-1">0.69%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">135</td><td className="border border-[#a2a9b1] p-1">0.18%</td></tr>
              </tbody>
            </table>

            {/* Khumi */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Khumi
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, there are 3,287 Khumis in <span className="text-[#0645ad] cursor-pointer">Bandarban district</span>.<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Khumis<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">1,829</td><td className="border border-[#a2a9b1] p-1">6.14%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">890</td><td className="border border-[#a2a9b1] p-1">2.74%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">436</td><td className="border border-[#a2a9b1] p-1">1.57%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left">Others</td><td className="border border-[#a2a9b1] p-1 text-left" colSpan={2}>&lt;100</td></tr>
              </tbody>
            </table>

            {/* Chaks */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Chaks
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, there are 2,662 Chaks in <span className="text-[#0645ad] cursor-pointer">Bandarban district</span>.
            </p>
            <p className="mb-4 text-sm">
              They are mainly concentrated in <span className="text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</span>, constituting 3.65% of the upazila's population.<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>

            {/* Khyangs */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Khyangs
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to the 2022 census, there are 1,670 Khyangs in Bandarban district.<sup className="text-[#0645ad] cursor-pointer">[3]</sup>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Khyangs<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">1,310</td><td className="border border-[#a2a9b1] p-1">1.18%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">652</td><td className="border border-[#a2a9b1] p-1">2.35%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">359</td><td className="border border-[#a2a9b1] p-1">1.20%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">158</td><td className="border border-[#a2a9b1] p-1">0.49%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-left">Others</td><td className="border border-[#a2a9b1] p-1 text-left" colSpan={2}>&lt;100</td></tr>
              </tbody>
            </table>

            {/* Religion */}
            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-8 flex items-center font-bold">
              Religion
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>

            <div className="flex flex-col lg:flex-row gap-4 mb-4 items-start">
              <table className="flex-1 text-[13px] border-collapse border border-[#a2a9b1] bg-[#f8f9fa] text-right text-sm">
                <thead>
                  <tr>
                    <th colSpan={5} className="bg-[#eaecf0] border border-[#a2a9b1] p-2 text-center font-bold">
                      Religion in present-day Bandarban District<sup className="text-[#0645ad] cursor-pointer">[a]</sup>
                    </th>
                  </tr>
                  <tr className="bg-[#eaecf0] text-center text-[12px]">
                    <th className="border border-[#a2a9b1] p-1 font-bold">Religion</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Population<br/>(1941)<sup className="text-[#0645ad] cursor-pointer">[12]</sup><br/><span className="font-normal text-[10px]">: 104-105</span></th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Percentage<br/>(1941)</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Population<br/>(2022)<sup className="text-[#0645ad] cursor-pointer">[10]</sup></th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Percentage<br/>(2022)</th>
                  </tr>
                </thead>
                <tbody className="bg-white text-left">
                  <tr><td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">Tribal<sup className="text-[#0645ad] cursor-pointer">[b]</sup></td><td className="border border-[#a2a9b1] p-1">57,793</td><td className="border border-[#a2a9b1] p-1">94.50%</td><td className="border border-[#a2a9b1] p-1">N/A</td><td className="border border-[#a2a9b1] p-1">N/A</td></tr>
                  <tr><td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer flex items-center"><span className="mr-1">Islam</span> <span className="text-[8px]">☪</span></td><td className="border border-[#a2a9b1] p-1">2,595</td><td className="border border-[#a2a9b1] p-1">4.24%</td><td className="border border-[#a2a9b1] p-1">253,756</td><td className="border border-[#a2a9b1] p-1">52.74%</td></tr>
                  <tr><td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer flex items-center"><span className="mr-1">Buddhism</span> <span className="text-[10px] text-yellow-500">☸</span></td><td className="border border-[#a2a9b1] p-1">---</td><td className="border border-[#a2a9b1] p-1">---</td><td className="border border-[#a2a9b1] p-1">142,057</td><td className="border border-[#a2a9b1] p-1">29.53%</td></tr>
                  <tr><td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer flex items-center"><span className="mr-1">Hinduism</span> <span className="text-[10px] text-red-500">🕉</span></td><td className="border border-[#a2a9b1] p-1">369</td><td className="border border-[#a2a9b1] p-1">0.60%</td><td className="border border-[#a2a9b1] p-1">16,501</td><td className="border border-[#a2a9b1] p-1">3.43%</td></tr>
                  <tr><td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer flex items-center"><span className="mr-1">Christianity</span> <span>✝</span></td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">0.00%</td><td className="border border-[#a2a9b1] p-1">47,054</td><td className="border border-[#a2a9b1] p-1">9.78%</td></tr>
                  <tr><td className="border border-[#a2a9b1] p-1">Others<sup className="text-[#0645ad] cursor-pointer">[c]</sup></td><td className="border border-[#a2a9b1] p-1">399</td><td className="border border-[#a2a9b1] p-1">0.65%</td><td className="border border-[#a2a9b1] p-1">21,738</td><td className="border border-[#a2a9b1] p-1">4.52%</td></tr>
                  <tr className="bg-[#eaecf0] font-bold"><td className="border border-[#a2a9b1] p-1">Total Population</td><td className="border border-[#a2a9b1] p-1">61,155</td><td className="border border-[#a2a9b1] p-1">100%</td><td className="border border-[#a2a9b1] p-1">481,106</td><td className="border border-[#a2a9b1] p-1">100%</td></tr>
                </tbody>
              </table>

              <div className="w-[280px] border border-[#a2a9b1] bg-[#f8f9fa] p-2 text-[12px] flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={religionPieData} cx="50%" cy="50%" innerRadius={0} outerRadius={70} dataKey="value" stroke="#333" strokeWidth={1}>
                      {religionPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="text-center mb-2 leading-tight">Religion in the Bandarban District (2022)<sup className="text-[#0645ad] cursor-pointer">[3][10]</sup></div>
                <ul className="w-full pl-2">
                  <li className="flex items-center mb-1"><span className="w-3 h-3 bg-[#008000] border border-black inline-block mr-2"></span> <span className="text-[#0645ad] cursor-pointer">Islam</span> <span className="ml-1 text-gray-700">(52.7%)</span></li>
                  <li className="flex items-center mb-1"><span className="w-3 h-3 bg-[#FFFF00] border border-black inline-block mr-2"></span> <span className="text-[#0645ad] cursor-pointer">Buddhism</span> <span className="ml-1 text-gray-700">(29.5%)</span></li>
                  <li className="flex items-center mb-1"><span className="w-3 h-3 bg-[#0000FF] border border-black inline-block mr-2"></span> <span className="text-[#0645ad] cursor-pointer">Christianity</span> <span className="ml-1 text-gray-700">(9.78%)</span></li>
                  <li className="flex items-center mb-1"><span className="w-3 h-3 bg-[#FFA500] border border-black inline-block mr-2"></span> <span className="text-[#0645ad] cursor-pointer">Hinduism</span> <span className="ml-1 text-gray-700">(3.43%)</span></li>
                  <li className="flex items-center"><span className="w-3 h-3 bg-[#800080] border border-black inline-block mr-2"></span> Other <span className="ml-1 text-gray-700">(4.52%)</span></li>
                </ul>
              </div>
            </div>

            <p className="mb-4 text-sm">
              The religious composition of the population in 2022 was 52.74% Muslim, 29.53% Buddhist, 9.78% Christian, 3.43% Hindu and 4.52% others.<sup className="text-[#0645ad] cursor-pointer">[10]</sup> Religious institutions is Mosque 2,070, Buddhist 1500 (256 temples, 644 pagodas), <span className="text-[#0645ad] cursor-pointer">Hindu</span> temple 194 and Church 2.<sup className="text-[#0645ad] cursor-pointer">[13]</sup>
            </p>

            <div className="flex flex-col lg:flex-row gap-4 mb-6 items-start">
              <table className="flex-1 text-[13px] border-collapse border border-[#a2a9b1] text-left">
                <thead>
                  <tr className="bg-white text-center">
                    <th colSpan={7} className="p-2 font-bold text-sm border-none border-[#a2a9b1]">Population by religion in Union</th>
                  </tr>
                  <tr className="bg-[#eaecf0] text-center font-bold">
                    <th className="border border-[#a2a9b1] p-1">Upazila</th>
                    <th className="border border-[#a2a9b1] p-1">Union</th>
                    <th className="border border-[#a2a9b1] p-1">Muslim</th>
                    <th className="border border-[#a2a9b1] p-1">Buddhist</th>
                    <th className="border border-[#a2a9b1] p-1">Christian</th>
                    <th className="border border-[#a2a9b1] p-1">Hindu</th>
                    <th className="border border-[#a2a9b1] p-1">Others</th>
                  </tr>
                </thead>
                <tbody className="bg-white text-[12px]">
                  {religionUnionData.map((row, i) => (
                    <tr key={i}>
                      {row.upazila && (
                        <td 
                          className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer font-bold align-top"
                          rowSpan={religionUnionData.filter(r => r.upazila === row.upazila || (religionUnionData.findIndex(x => x === r) > i && !r.upazila && religionUnionData.slice(i, religionUnionData.findIndex(x => x === r)).every(y => !y.upazila))).length}
                        >
                          {row.upazila}
                        </td>
                      )}
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">{row.union}</td>
                      <td className={`border border-[#a2a9b1] p-1 text-right ${getColorClass(row.majority, "muslim")}`}>{row.muslim}</td>
                      <td className={`border border-[#a2a9b1] p-1 text-right ${getColorClass(row.majority, "buddhist")}`}>{row.buddhist}</td>
                      <td className={`border border-[#a2a9b1] p-1 text-right ${getColorClass(row.majority, "christian")}`}>{row.christian}</td>
                      <td className={`border border-[#a2a9b1] p-1 text-right ${getColorClass(row.majority, "hindu")}`}>{row.hindu}</td>
                      <td className={`border border-[#a2a9b1] p-1 text-right ${getColorClass(row.majority, "others")}`}>{row.others}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="w-[300px] border border-[#a2a9b1] bg-[#f8f9fa] p-1">
                <div className="relative">
                  <div className="absolute top-2 left-2 text-[8px] bg-white p-1 border border-gray-400 z-10 flex flex-col gap-[2px]">
                    <div className="font-bold mb-1">Legend religion in unions of Bandarban District</div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-[#22c55e] inline-block mr-1"></span> Islam</div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-[#fef08a] inline-block mr-1"></span> Buddhism</div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-[#3b82f6] inline-block mr-1"></span> Christianity</div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-[#ef4444] inline-block mr-1"></span> Krama</div>
                  </div>
                  <div className="bg-white h-[350px] w-full flex items-center justify-center border border-gray-300">
                     Map placeholder showing green, yellow, blue, red regions corresponding to religion majority
                  </div>
                </div>
                <div className="text-[11px] p-1">Largest religion by unions in Bandarban District</div>
              </div>
            </div>

            <table className="w-[250px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 text-left">
              <thead>
                <tr className="bg-white text-center">
                  <th colSpan={4} className="p-2 font-bold text-sm border-none border-[#a2a9b1]">Largest Religion in Union and Municipality</th>
                </tr>
                <tr className="bg-[#eaecf0] text-center font-bold">
                  <th className="border border-[#a2a9b1] p-1">Religion</th>
                  <th className="border border-[#a2a9b1] p-1">Union</th>
                  <th className="border border-[#a2a9b1] p-1">Municipality</th>
                  <th className="border border-[#a2a9b1] p-1">Upazila</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1">Muslim</td><td className="border border-[#a2a9b1] p-1">15</td><td className="border border-[#a2a9b1] p-1">2</td><td className="border border-[#a2a9b1] p-1">4</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Buddhist</td><td className="border border-[#a2a9b1] p-1">15</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">2</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Christian</td><td className="border border-[#a2a9b1] p-1">2</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">1</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Krama</td><td className="border border-[#a2a9b1] p-1">2</td><td className="border border-[#a2a9b1] p-1">0</td><td className="border border-[#a2a9b1] p-1">0</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 font-bold">Total</td><td className="border border-[#a2a9b1] p-1 font-bold">34</td><td className="border border-[#a2a9b1] p-1 font-bold">2</td><td className="border border-[#a2a9b1] p-1 font-bold">7</td></tr>
              </tbody>
            </table>

            {/* Islam */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Islam
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to 2022 census, Islam is the largest religion in Bandarban District (52.74%). <strong>By Upazila</strong>
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">No.</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Islam<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-center">1</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">60,709</td><td className="border border-[#a2a9b1] p-1">79.38%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">2</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">100,088</td><td className="border border-[#a2a9b1] p-1">71.65%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">3</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">34,908</td><td className="border border-[#a2a9b1] p-1">54.71%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">4</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">50,847</td><td className="border border-[#a2a9b1] p-1">45.77%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">5</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">2,622</td><td className="border border-[#a2a9b1] p-1">8.80%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">6</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">2,181</td><td className="border border-[#a2a9b1] p-1">7.87%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">7</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">2,401</td><td className="border border-[#a2a9b1] p-1">7.39%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Naikhongchhari Sadar Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">90.3%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Aziznagar Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">90.0%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Fansiakhali Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">83.5%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Baishari Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">81.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Faitong Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">80.2%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Docchari Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">76.9%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ghumdhum Union</td><td className="border border-[#a2a9b1] p-1">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">76.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Alikadam Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">69.8%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Sarai Union</td><td className="border border-[#a2a9b1] p-1">Lama Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">68.3%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Chaikkhyong Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">64.7%</td></tr>
              </tbody>
            </table>

            {/* Buddhism */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Buddhism
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to 2022 census, Buddhism is the second largest in Bandarban District (29.53%).
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">No.</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Buddhism<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-center">1</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">18,734</td><td className="border border-[#a2a9b1] p-1">67.58%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">2</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">12,614</td><td className="border border-[#a2a9b1] p-1">42.34%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">3</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">11,971</td><td className="border border-[#a2a9b1] p-1">36.80%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">4</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">40,536</td><td className="border border-[#a2a9b1] p-1">36.49%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">5</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">19,485</td><td className="border border-[#a2a9b1] p-1">30.54%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">6</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">14,841</td><td className="border border-[#a2a9b1] p-1">19.41%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">7</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">23,876</td><td className="border border-[#a2a9b1] p-1">17.09%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Jamchhari Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">89.8%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Nowapatang Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">81%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Alekhhyong Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">75.8%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rajbila Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">69.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Kuhalong Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">68.7%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rowangchhari Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">67.5%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Kurukpata Union</td><td className="border border-[#a2a9b1] p-1">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">66.9%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Paindu Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">64.4%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Balipara Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">58.2%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tarachha Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">54.6%</td></tr>
              </tbody>
            </table>

            {/* Christianity */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Christianity
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to 2022 census, Christianity is third largest religion in <span className="text-[#0645ad] cursor-pointer">Bandarban district</span> (9.78%).
            </p>
            <h3 className="font-bold text-[13px] mb-2">By Upazila</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">No.</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Christianity<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-center">1</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">12,142</td><td className="border border-[#a2a9b1] p-1">37.32%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">2</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">10,256</td><td className="border border-[#a2a9b1] p-1">34.43%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">3</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">4,942</td><td className="border border-[#a2a9b1] p-1">17.83%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">4</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">4,153</td><td className="border border-[#a2a9b1] p-1">6.51%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">5</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">8,715</td><td className="border border-[#a2a9b1] p-1">6.24%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">6</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">6,473</td><td className="border border-[#a2a9b1] p-1">5.83%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">7</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">373</td><td className="border border-[#a2a9b1] p-1">0.49%</td></tr>
              </tbody>
            </table>

            <h3 className="font-bold text-[13px] mb-2">By Union (Highest 10)</h3>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-left">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">Union</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[#0645ad] cursor-pointer">
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Pransa Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">72.98%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tindu Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">59.11%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Remakri Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">36.08%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Paindu Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">34.35%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ruma Sadar Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">30.95%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Rowangchhari Sadar Union</td><td className="border border-[#a2a9b1] p-1">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">26.54%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Thanchi Sadar Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">26.8%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Ghalangya Union</td><td className="border border-[#a2a9b1] p-1">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">25.41%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Tankabati Union</td><td className="border border-[#a2a9b1] p-1">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">25.09%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1">Balipara Union</td><td className="border border-[#a2a9b1] p-1">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1 text-black text-right">22.7%</td></tr>
              </tbody>
            </table>

            {/* Hinduism */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center font-bold">
              Hinduism
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              According to 2022 census, Hinduism is the fourth largest in <span className="text-[#0645ad] cursor-pointer">Bandarban district</span> (3.43%).
            </p>
            <table className="w-[450px] text-[13px] border-collapse border border-[#a2a9b1] mb-6 bg-[#f8f9fa] text-right">
              <thead>
                <tr className="bg-[#eaecf0] text-center">
                  <th className="border border-[#a2a9b1] p-1 font-bold">No.</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Upazila</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Population</th>
                  <th className="border border-[#a2a9b1] p-1 font-bold">Percentage of Hinduism<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr><td className="border border-[#a2a9b1] p-1 text-center">1</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</td><td className="border border-[#a2a9b1] p-1">8,721</td><td className="border border-[#a2a9b1] p-1">7.85%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">2</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Alikadam Upazila</td><td className="border border-[#a2a9b1] p-1">1,934</td><td className="border border-[#a2a9b1] p-1">3.03%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">3</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Lama Upazila</td><td className="border border-[#a2a9b1] p-1">4,078</td><td className="border border-[#a2a9b1] p-1">2.92%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">4</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Ruma Upazila</td><td className="border border-[#a2a9b1] p-1">556</td><td className="border border-[#a2a9b1] p-1">1.71%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">5</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Thanchi Upazila</td><td className="border border-[#a2a9b1] p-1">463</td><td className="border border-[#a2a9b1] p-1">1.55%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">6</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Rowangchhari Upazila</td><td className="border border-[#a2a9b1] p-1">210</td><td className="border border-[#a2a9b1] p-1">0.76%</td></tr>
                <tr><td className="border border-[#a2a9b1] p-1 text-center">7</td><td className="border border-[#a2a9b1] p-1 text-left text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</td><td className="border border-[#a2a9b1] p-1">539</td><td className="border border-[#a2a9b1] p-1">0.70%</td></tr>
              </tbody>
            </table>

            {/* Subdistricts */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Subdistricts
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans cursor-pointer">[ edit ]</span>
            </h2>
            
            {/* Float container for Subdistricts and image */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <ul className="list-disc pl-5 text-sm space-y-2">
                  <li className="text-[#0645ad] cursor-pointer">Alikadam Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Bandarban Sadar Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Lama Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Naikhongchhari Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Rowangchhari Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Ruma Upazila</li>
                  <li className="text-[#0645ad] cursor-pointer">Thanchi Upazila</li>
                </ul>
              </div>
              <div className="border border-[#a2a9b1] bg-[#f8f9fa] p-1 w-[260px] text-[12px]">
                <div className="border border-[#a2a9b1] bg-gray-300 w-full h-[320px] flex items-center justify-center text-gray-500 mb-1">
                  Subdistricts Map Placeholder
                </div>
                <div className="flex justify-between">
                  <span>Bandarban District upazila geocode map</span>
                  <span className="text-[#a2a9b1] cursor-pointer ml-2">❐</span>
                </div>
              </div>
            </div>

            {/* Tourism */}
            <h2 className="text-[1.3rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Tourism
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm leading-relaxed">
              The <span className="text-[#0645ad] cursor-pointer">India – Myanmar Sabroom – Cox's Bazar railway</span> link has been proposed to connect Sabroom – Khargachari – Rangamati – Bandarban – Satkania – Cox's Bazar and another rail link connecting Bandarban to <span className="text-[#0645ad] cursor-pointer">Tuipang</span>, India.
            </p>
            <p className="mb-4 text-sm leading-relaxed">
              Bandarban lies, by bus, eight hours away from <span className="text-[#0645ad] cursor-pointer">Dhaka</span>, two hours from <span className="text-[#0645ad] cursor-pointer">Chittagong</span> and three hours from <span className="text-[#0645ad] cursor-pointer">Cox's Bazar</span>. It is also possible to get there by a six-hour bus ride from <span className="text-[#0645ad] cursor-pointer">Rangamati</span>. The <span className="text-[#0645ad] cursor-pointer">Buddha Dhatu Jadi</span>, the Buddhist temple in Bangladesh, located in Balaghata, 4 km from the town. This place attracts many tourists every year. This <span className="text-[#0645ad] cursor-pointer">Theravada</span> Buddhist temple is made completely in the style of South-East Asia and houses the second largest statue of the <span className="text-[#0645ad] cursor-pointer">Buddha</span> in Bangladesh. The waterfall named <span className="text-[#0645ad] cursor-pointer">Shoilo Propat</span> at Milanchari is another place tourists like to visit. The numerous Buddhist temples, known as <em>kyang</em> in local tongue, and bhihars in the town include the highly notable the Rajvihar (royal vihar) at Jadipara and the Ujanipara Bhihar. Bawm villages around Chimbuk, and Mru villages a little further off, are also lie within a <span className="text-[#0645ad] cursor-pointer">day's journey</span> from the town. <span className="text-[#0645ad] cursor-pointer">Debotakhum</span>, Prantik Lake, Jibannagar and Kyachlong Lake are some more places of interest. Boat ride on the river Shangu is one of the main attractions here for tourists.
            </p>
            <p className="mb-4 text-sm leading-relaxed ml-8">
              Starting on January 7, 2015 the Home Ministry has enforced the provision of "no free passes" for foreigners visiting the three Chittagong Hill Tracts districts – Rangamati, Khagrachhari and Bandarban. As a result, foreigners need to submit an application to the Home Ministry a month ahead for their scheduled visit.<sup className="text-[#0645ad] cursor-pointer">[14]</sup>
            </p>

          </div>
          <div className="lg:w-[30%]">
            {/* Infobox */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] text-[12px] p-2 mb-4">
              <div className="text-center font-bold text-[14px] bg-[#eaecf0] py-1 border-b border-[#a2a9b1]">Bandarban Hill District</div>
              <div className="text-center font-bold text-[#222] py-1 border-b border-[#a2a9b1]">বান্দরবান পার্বত্য জেলা</div>
              <div className="text-center font-bold text-[#0645ad] bg-[#eaecf0] py-1 border-b border-[#a2a9b1]">District</div>
              
              <div className="flex justify-center border-b border-[#a2a9b1] py-2">
                <div className="w-full text-center">
                  <div className="bg-gray-300 w-full h-[220px] flex items-center justify-center text-gray-500 mb-1 border border-gray-400">
                    Image collage placeholder (Temple, Lake, Waterfall, Hill)
                  </div>
                  <div className="text-[11px] leading-tight">Clockwise from top-left: <span className="text-[#0645ad] cursor-pointer">Buddha Dhatu Jadi</span>, <span className="text-[#0645ad] cursor-pointer">Boga Lake</span>, <span className="text-[#0645ad] cursor-pointer">Amiakhum Waterfall</span>, <span className="text-[#0645ad] cursor-pointer">Keokradong</span></div>
                </div>
              </div>

              <div className="flex justify-center border-b border-[#a2a9b1] py-2">
                <div className="w-full text-center relative flex flex-col items-center">
                  <div className="bg-[#b3d1ff] w-full h-[200px] flex flex-col items-center justify-center text-gray-500 mb-1 border border-gray-400 relative">
                    <span className="z-10 bg-white/70 px-1 rounded text-xs mb-4">Interactive Map placeholder</span>
                  </div>
                  <div className="text-[11px] mb-1">Interactive map of Bandarban Hill District</div>
                </div>
              </div>

              <div className="text-center border-b border-[#a2a9b1] py-1">
                Coordinates: <span className="text-[#0645ad] cursor-pointer">🌐 21°48'N 92°24'E</span>
              </div>

              <table className="w-full text-left border-collapse mt-2">
                <tbody>
                  <tr>
                    <td className="font-bold py-1 w-[35%]">Country</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Bangladesh</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 w-[35%]">Division</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Chittagong Division</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-1 border-t border-[#a2a9b1]" colSpan={2}></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">As a District</td>
                    <td className="py-1">18 April 1981</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Capital</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Bandarban</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Government</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Type</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">District Council</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2 align-top">• Body</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Bandarban Hill District Council</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2 align-top">• <span className="text-[#0645ad] cursor-pointer">Deputy<br/>Commissioner</span></td>
                    <td className="py-1">Yasmin Parvin Tibriji<sup className="text-[#0645ad] cursor-pointer">[1]</sup></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2 align-top">• Chief Executive Officer</td>
                    <td className="py-1">A. T. M. Kawser Hossain<sup className="text-[#0645ad] cursor-pointer">[2]</sup></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Area<sup className="text-[#0645ad] cursor-pointer">[3]</sup></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">4,479.03 km<sup>2</sup> (1,729.36 sq mi)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Population <span className="font-normal text-[#0645ad] text-[10px] cursor-pointer">(2022)[4]</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">481,106</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Density</td>
                    <td className="py-1">107.413/km<sup>2</sup> (278.198/sq mi)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Time zone</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">UTC+06:00</span> (<span className="text-[#0645ad] cursor-pointer">BST</span>)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Postal code</td>
                    <td className="py-1">4600</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Area code</td>
                    <td className="py-1">0361</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">ISO 3166 code</td>
                    <td className="py-1">BD-01</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">HDI <span className="font-normal">(2019)</span></td>
                    <td className="py-1">0.574<sup className="text-[#0645ad] cursor-pointer">[5]</sup><br/><span className="text-[#d4a017]">medium</span> · <span className="text-[#0645ad] cursor-pointer">19th of 20</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Website</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">bandarban.gov.bd</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Tribal children Image Box */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] p-1 mb-4 shadow-sm text-center">
              <div className="bg-[#f0f0f0] w-full h-[200px] flex items-center justify-center text-gray-500 mb-1 border border-gray-300">
                Tribal children image placeholder
              </div>
              <div className="text-[11px] text-gray-700 flex justify-between px-1 text-left leading-tight">
                <span>Tribal children</span>
                <span className="text-gray-500 cursor-pointer">◲</span>
              </div>
            </div>

            {/* Ethnicity Pie Chart Box */}
            <div className="border border-[#a2a9b1] bg-white text-[12px] p-2 mt-4 text-left shadow-sm">
              <div className="w-full h-[200px] mt-2 mb-2 flex justify-center">
                <ResponsiveContainer width="90%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={75}
                      fill="#8884d8"
                      dataKey="value"
                      stroke="#000"
                      strokeWidth={1}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mb-2">
                Ethnicity in Bandarban District (2022)<sup className="text-[#0645ad] cursor-pointer">[11]</sup>
              </div>
              <div className="inline-block space-y-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#008000] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Bengali</span> (58.9%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#0000FF] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Marma</span> (17.5%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#FF0000] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Mro</span> (10.7%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#FFA500] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Tripura</span> (4.69%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#800080] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Tanchangya</span> (3.09%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#FF1493] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Bom</span> (2.46%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-400 border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Chakma</span> (0.77%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-500 border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Khumi</span> (0.68%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-600 border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Chak</span> (0.55%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-700 border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Khyang</span> (0.52%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#000000] border border-black mr-2 shrink-0"></div>
                  <span>Others (0.21%)</span>
                </div>
              </div>
            </div>

            {/* Map image Box */}
            <div className="border border-[#a2a9b1] bg-white p-1 mb-4 mt-4 text-center shadow-sm">
              <div className="bg-[#f0f0f0] w-full h-[300px] flex items-center justify-center text-gray-500 mb-1 border border-gray-300">
                Colored map placeholder
              </div>
              <div className="text-[11px] text-gray-700 flex justify-between px-1 text-left leading-tight">
                <span>Largest ethnic group by unions in<br/>Bandarban District</span>
                <span className="text-gray-500 cursor-pointer">◲</span>
              </div>
            </div>

            {/* Mosque Image Box */}
            <div className="border border-[#a2a9b1] bg-white p-1 mb-4 text-center shadow-sm">
              <div className="bg-[#f0f0f0] w-full h-[150px] flex items-center justify-center text-gray-500 mb-1 border border-gray-300">
                Mosque inauguration placeholder
              </div>
              <div className="text-[11px] text-gray-700 flex justify-between px-1 text-left leading-tight">
                <span>Minister <span className="text-[#0645ad] cursor-pointer">A F M Khalid Hossain</span><br/>delivering a speech at the foundation<br/>stone unveiling ceremony of the<br/>Bandarban District Model Mosque and<br/>Islamic Cultural Center</span>
                <span className="text-gray-500 cursor-pointer">◲</span>
              </div>
            </div>

            {/* Tribal Mro people Box */}
            <div className="border border-[#a2a9b1] bg-white p-1 mb-4 text-center shadow-sm">
              <div className="bg-[#f0f0f0] w-full h-[200px] flex items-center justify-center text-gray-500 mb-1 border border-gray-300">
                Tribal Mro people (1950) placeholder
              </div>
              <div className="text-[11px] text-gray-700 flex justify-between px-1 text-left leading-tight">
                <span>Tribal Mro people holding<br/>traditional pipes in their hands,<br/>Bandarban (1950)</span>
                <span className="text-gray-500 cursor-pointer">◲</span>
              </div>
            </div>

          </div>
        </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
