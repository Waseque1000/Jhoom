"use client";

import React from "react";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RangamatiWikipediaPage() {
  const religionData = [
    { ward: "Ward-1", islam: 3616, buddhism: 276, hinduism: 2690, others: 1 },
    { ward: "Ward-2", islam: 5020, buddhism: 458, hinduism: 1423, others: 28 },
    { ward: "Ward-3", islam: 3624, buddhism: 2063, hinduism: 1817, others: 104 },
    { ward: "Ward-4", islam: 7970, buddhism: 574, hinduism: 795, others: 18 },
    { ward: "Ward-5", islam: 3546, buddhism: 3138, hinduism: 1615, others: 141 },
    { ward: "Ward-6", islam: 6410, buddhism: 7628, hinduism: 1011, others: 103 },
    { ward: "Ward-7", islam: 9024, buddhism: 3209, hinduism: 1637, others: 23 },
    { ward: "Ward-8", islam: 4500, buddhism: 11176, hinduism: 1973, others: 92 },
    { ward: "Ward-9", islam: 5360, buddhism: 7840, hinduism: 884, others: 70 },
  ];

  const ethnicityData = [
    { ward: "Ward-1", bengali: 6516, chakma: 98, others: 169 },
    { ward: "Ward-2", bengali: 10487, chakma: 264, others: 174 },
    { ward: "Ward-3", bengali: 5484, chakma: 1511, others: 613 },
    { ward: "Ward-4", bengali: 9970, chakma: 396, others: 92 },
    { ward: "Ward-5", bengali: 5293, chakma: 1537, others: 1624 },
    { ward: "Ward-6", bengali: 9697, chakma: 5920, others: 535 },
    { ward: "Ward-7", bengali: 10532, chakma: 2597, others: 764 },
    { ward: "Ward-8", bengali: 7382, chakma: 9628, others: 731 },
    { ward: "Ward-9", bengali: 6489, chakma: 7383, others: 283 },
  ];

  const pieData = [
    { name: "Bengalis", value: 67.6, fill: "#008000" },
    { name: "Chakma", value: 27.7, fill: "#FFFF00" },
    { name: "Marma", value: 1.64, fill: "#0000FF" },
    { name: "Tanchangya", value: 1.14, fill: "#EE82EE" },
    { name: "Others", value: 1.92, fill: "#000000" },
  ];

  return (
    <main className="bg-slate-100 text-slate-900 min-h-screen">
      <Navbar activePage="/rangamati" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-sm shadow-inner shadow-emerald-500/10">
              রাঙ্গামাটি জেলা
            </span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Rangamati District
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
              রাঙ্গামাটি পার্বত্য জেলা — বাংলাদেশের বৃহত্তম জেলা এবং কাপ্তাই হ্রদের জন্য বিখ্যাত। জনসংখ্যা, ধর্ম ও জাতিগত তথ্যের বিশদ বিবরণ।
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-emerald-200/60">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"/></svg>
                22°38&apos;N 92°12&apos;E
              </span>
              <span className="w-px h-4 bg-emerald-500/30" />
              <span>বাংলাদেশের বৃহত্তম জেলা</span>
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

        {/* Disambiguation block */}
        <div className="mb-4 text-sm italic">
          <p>This article is about the town. For the district, see <span className="text-[#0645ad] cursor-pointer">Rangamati District</span>. For the 2008 Indian film, see <span className="text-[#0645ad] cursor-pointer">Rangamati (film)</span>. For the river in Gujarat, India, see <span className="text-[#0645ad] cursor-pointer">Rangmati River</span>.</p>
          <p>For other uses, see <span className="text-[#0645ad] cursor-pointer">Rangamati (disambiguation)</span>.</p>
          <p>Not to be confused with <span className="text-[#0645ad] cursor-pointer">Matiranga</span>.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="lg:w-[70%] text-[14px] leading-[1.6]">
            <p className="mb-4">
              <strong>Rangamati</strong> (<span className="text-[#0645ad] cursor-pointer">Bengali</span>: রাঙ্গামাটি, lit. 'Red Soil'; Bengali pronunciation: [<span className="text-[#0645ad] cursor-pointer">raŋamati</span>]) is a city and the administrative headquarters of <span className="text-[#0645ad] cursor-pointer">Rangamati District</span> in the <span className="text-[#0645ad] cursor-pointer">Chittagong Hill Tracts</span> of <span className="text-[#0645ad] cursor-pointer">Bangladesh</span>. The city is located at 22°37'60N 92°12'0E and has an elevation of 14 metres (46 ft) above sea level.<sup className="text-[#0645ad] cursor-pointer">[1]</sup>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Demographics
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4">
              According to the <span className="text-[#0645ad] cursor-pointer">2022 Bangladesh census</span>, Rangamati had a population of 521,394 and a literacy rate of 85.62%.<sup className="text-[#0645ad] cursor-pointer">[2]</sup>
            </p>
            <p className="mb-4">
              According to the <span className="text-[#0645ad] cursor-pointer">2011 Bangladesh census</span>, Rangamati had 18,355 households and a population of 675,269. 471,492 (18.61%) were under 10 years of age. Rangamati had a literacy rate (age 7 and over) of 73.13%, compared to the national average of 51.8%, and a sex ratio of 870 females per 1000 males.<sup className="text-[#0645ad] cursor-pointer">[citation needed]</sup>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Religion
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            
            <h3 className="font-bold text-[14px] mb-2">Population by religion in wards under municipality</h3>
            <div className="w-[350px]">
              <table className="w-full text-[13px] border-collapse border border-[#a2a9b1] mb-2 bg-[#f8f9fa] text-left">
                <thead>
                  <tr className="bg-[#eaecf0]">
                    <th className="border border-[#a2a9b1] p-1 font-bold">Ward No</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Islam</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Buddhism</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Hinduism</th>
                    <th className="border border-[#a2a9b1] p-1 font-bold">Others</th>
                  </tr>
                </thead>
                <tbody>
                  {religionData.map((row, idx) => {
                    const isMuslimMaj = row.islam > row.buddhism && row.islam > row.hinduism;
                    const isBuddhistMaj = row.buddhism > row.islam && row.buddhism > row.hinduism;
                    return (
                      <tr key={idx} className="bg-white">
                        <td className="border border-[#a2a9b1] p-1">{row.ward}</td>
                        <td className={`border border-[#a2a9b1] p-1 ${isMuslimMaj ? 'bg-[#008000] text-white' : ''}`}>{row.islam.toLocaleString()}</td>
                        <td className={`border border-[#a2a9b1] p-1 ${isBuddhistMaj ? 'bg-[#FFFF00]' : ''}`}>{row.buddhism.toLocaleString()}</td>
                        <td className="border border-[#a2a9b1] p-1">{row.hinduism.toLocaleString()}</td>
                        <td className="border border-[#a2a9b1] p-1">{row.others.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="flex items-center text-[12px] mb-6">
                <div className="w-3 h-3 bg-[#008000] mr-1"></div>
                <span className="mr-3">Muslim majority</span>
                <div className="w-3 h-3 bg-[#FFFF00] mr-1"></div>
                <span>Buddhist majority</span>
              </div>
            </div>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Ethnicity
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            
            <div className="flex flex-col lg:flex-row gap-8 items-end">
              <div>
                <table className="w-[300px] text-[12px] border-collapse border border-[#a2a9b1] bg-[#f8f9fa] text-left">
                  <thead>
                    <tr className="bg-[#FFFF00]">
                      <th colSpan={2} className="border border-[#a2a9b1] p-1 text-center font-bold">Religions in Rangamati town (2022)<sup className="text-[#0645ad] cursor-pointer">[3]</sup></th>
                    </tr>
                    <tr className="bg-[#eaecf0]">
                      <th className="border border-[#a2a9b1] p-1 font-bold">Religion</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold text-right">Percent</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">Islam</td>
                      <td className="border border-[#a2a9b1] p-1 text-right relative">
                        <div className="absolute left-0 top-[4px] bottom-[4px] bg-[#008000] z-0" style={{width: '52.17%'}}></div>
                        <span className="relative z-10">52.17%</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">Buddhism</td>
                      <td className="border border-[#a2a9b1] p-1 text-right relative">
                        <div className="absolute left-0 top-[4px] bottom-[4px] bg-[#FFFF00] z-0" style={{width: '34.32%'}}></div>
                        <span className="relative z-10">34.32%</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">Hinduism</td>
                      <td className="border border-[#a2a9b1] p-1 text-right relative">
                        <div className="absolute left-0 top-[4px] bottom-[4px] bg-[#FFA500] z-0" style={{width: '13.07%'}}></div>
                        <span className="relative z-10">13.07%</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[#a2a9b1] p-1 text-[#0645ad] cursor-pointer">Christianity</td>
                      <td className="border border-[#a2a9b1] p-1 text-right relative">
                        <div className="absolute left-0 top-[4px] bottom-[4px] bg-[#0000FF] z-0" style={{width: '0.44%'}}></div>
                        <span className="relative z-10">0.44%</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="w-[300px]">
                <h3 className="font-bold text-[13px] text-center mb-2 leading-tight">Population by ethnicity in wards<br/>under municipality</h3>
                <table className="w-full text-[13px] border-collapse border border-[#a2a9b1] mb-2 bg-[#f8f9fa] text-left">
                  <thead>
                    <tr className="bg-[#eaecf0]">
                      <th className="border border-[#a2a9b1] p-1 font-bold text-center">Ward<br/>No</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold text-center">Bengali</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold text-center">Chakma</th>
                      <th className="border border-[#a2a9b1] p-1 font-bold text-center">Others</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ethnicityData.map((row, idx) => {
                      const isBengaliMaj = row.bengali > row.chakma && row.bengali > row.others;
                      const isChakmaMaj = row.chakma > row.bengali && row.chakma > row.others;
                      return (
                        <tr key={idx} className="bg-white">
                          <td className="border border-[#a2a9b1] p-1">{row.ward}</td>
                          <td className={`border border-[#a2a9b1] p-1 ${isBengaliMaj ? 'bg-[#008000] text-white' : ''}`}>{row.bengali.toLocaleString()}</td>
                          <td className={`border border-[#a2a9b1] p-1 ${isChakmaMaj ? 'bg-[#FFFF00]' : ''}`}>{row.chakma.toLocaleString()}</td>
                          <td className="border border-[#a2a9b1] p-1">{row.others.toLocaleString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="flex items-center text-[12px] mb-6">
                  <div className="w-3 h-3 bg-[#008000] mr-1"></div>
                  <span className="mr-3">Bengali majority</span>
                  <div className="w-3 h-3 bg-[#FFFF00] mr-1"></div>
                  <span>Chakma majority</span>
                </div>
              </div>
            </div>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Tourist attractions
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              Rangamati is surrounded by natural features such as mountains, rivers, lakes, and waterfalls. Rangamati is also home to several ethnic groups. Some of the most popular attractions are:<sup className="text-[#0645ad] cursor-pointer">[citation needed]</sup>
            </p>
            <ul className="list-disc pl-8 mb-4 text-sm leading-relaxed">
              <li className="text-[#ba0000] cursor-pointer">Rajban Vihar</li>
              <li className="text-[#0645ad] cursor-pointer">Sajek Valley</li>
              <ul className="list-circle pl-6 my-1">
                <li>Konglak Haphong</li>
              </ul>
              <li className="text-[#0645ad] cursor-pointer">Kaptai Lake<sup className="text-[#0645ad] cursor-pointer">[5]</sup></li>
            </ul>

            <h2 className="text-[1.5rem] font-serif border-b border-[#a2a9b1] pb-1 mb-3 mt-6 flex items-center">
              Climate
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ edit ]</span>
            </h2>
          </div>

          {/* Right Sidebar (Infobox & Pie Chart) */}
          <div className="lg:w-[30%]">
            {/* Infobox */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] text-[12px] p-2 mb-4">
              <div className="text-center font-bold text-[14px] bg-[#d5fdf4] py-1 border-b border-[#a2a9b1]">Rangamati Hill Tracts</div>
              <div className="text-center font-bold py-1 border-b border-[#a2a9b1] bg-[#eaecf0]">City</div>
              
              <div className="flex justify-center border-b border-[#a2a9b1] py-2">
                <div className="w-full text-center">
                  <div className="bg-gray-300 w-full h-[150px] flex items-center justify-center text-gray-500 mb-1 border border-gray-400">
                    City view placeholder
                  </div>
                </div>
              </div>

              <div className="flex justify-center border-b border-[#a2a9b1] py-2">
                <div className="w-full text-center relative flex flex-col items-center">
                  <div className="bg-[#b3d1ff] w-full h-[220px] flex flex-col items-center justify-center text-gray-500 mb-1 border border-gray-400 relative">
                    <span className="z-10 bg-white/70 px-1 rounded text-xs mb-4">Map placeholder</span>
                    {/* Simulated map marker */}
                    <div className="flex flex-col items-center z-10 bg-white/60 p-1 rounded">
                      <div className="w-2 h-2 bg-red-600 rounded-full border border-black mb-1"></div>
                      <div className="text-[10px] leading-tight font-bold">Rangamati<br/>Hill Tracts</div>
                    </div>
                  </div>
                  <div className="text-[11px] mb-1">Location in Chittagong Division</div>
                  <div className="text-[11px] text-left inline-block">
                    <div><input type="radio" checked readOnly className="mr-1"/>Show map of Chittagong division</div>
                    <div><input type="radio" disabled className="mr-1"/>Show map of Bangladesh</div>
                    <div><input type="radio" disabled className="mr-1"/>Show both</div>
                  </div>
                </div>
              </div>

              <div className="text-center border-b border-[#a2a9b1] py-1">
                Coordinates: <span className="text-[#0645ad] cursor-pointer">🌐 22°38'N 92°12'E</span>
              </div>

              <table className="w-full text-left border-collapse mt-2">
                <tbody>
                  <tr>
                    <td className="font-bold py-1 w-[35%]">Division</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Chattogram Division</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Government</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Incumbent</td>
                    <td className="py-1">Vacant</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2 align-top">• Mayor</td>
                    <td className="py-1">Akbar Hossain Chowdhury<br/>(Resigned)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2 align-top">• Ruling<br/>&nbsp;&nbsp;Party</td>
                    <td className="py-1">Currently following lead under<br/>the <span className="text-[#0645ad] cursor-pointer">Interim Government</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Area</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">21 km<sup>2</sup> (8.1 sq mi)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Elevation</td>
                    <td className="py-1">14 m (46 ft)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Population <span className="font-normal text-[#0645ad] text-[10px] cursor-pointer">(2022)</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">648,219</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Time zone</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">UTC+6</span> (<span className="text-[#0645ad] cursor-pointer">BST</span>)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Postal Code</td>
                    <td className="py-1">4500</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Area code</td>
                    <td className="py-1">0351</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 text-[#0645ad] cursor-pointer">Climate</td>
                    <td className="py-1"><span className="text-[#0645ad] cursor-pointer">Am</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mahallah Map Box */}
            <div className="border border-[#a2a9b1] bg-white p-1 mb-4 text-center shadow-sm">
              <div className="bg-[#f0f0f0] w-full h-[250px] flex items-center justify-center text-gray-500 mb-1 border border-gray-300">
                Rangamati Municipality mahallah geocode map placeholder
              </div>
              <div className="text-[11px] text-gray-700 flex justify-between px-1 text-left leading-tight">
                <span>Rangamati Municipality mahallah<br/>geocode map</span>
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
                Ethnicity-2022 <sup className="text-[#0645ad] cursor-pointer">[4]</sup>
              </div>
              <div className="inline-block space-y-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#008000] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Bengalis</span> (67.6%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#FFFF00] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Chakma</span> (27.7%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#0000FF] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Marma</span> (1.64%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#EE82EE] border border-black mr-2 shrink-0"></div>
                  <span><span className="text-[#0645ad] cursor-pointer">Tanchangya</span> (1.14%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#000000] border border-black mr-2 shrink-0"></div>
                  <span>Others (1.92%)</span>
                </div>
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
