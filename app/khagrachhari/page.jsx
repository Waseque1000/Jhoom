"use client";

import React from "react";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function KhagrachhariWikipediaPage() {
  const tableData = [
    { upazila: "Khagrachari Sadar Upazila", union: "Khagrachari Municipality", muslim: 34567, buddhist: 15925, hindu: 7936, other: 453, rowSpan: 6 },
    { union: "Sibling Union", muslim: 1491, buddhist: 10180, hindu: 10640, other: 212 },
    { union: "Golabari Union", muslim: 6869, buddhist: 4701, hindu: 4454, other: 73 },
    { union: "Kamalchhari Union", muslim: 4204, buddhist: 10020, hindu: 1158, other: 293 },
    { union: "Khagrachari Sadar Union", muslim: 1202, buddhist: 6399, hindu: 3642, other: 61 },
    { union: "Perachhara Union", muslim: 286, buddhist: 6187, hindu: 5883, other: 344 },
    { upazila: "Ramgarh Upazila", union: "Ramgarh Municipality", muslim: 20929, buddhist: 2296, hindu: 4703, other: 287, rowSpan: 3 },
    { union: "Patachhara Union", muslim: 8068, buddhist: 3729, hindu: 4550, other: 142 },
    { union: "Ramgarh Union", muslim: 10979, buddhist: 2862, hindu: 2291, other: 14 },
    { upazila: "Dighinala Upazila", union: "Babuchhara Union", muslim: 1786, buddhist: 13024, hindu: 647, other: 69, rowSpan: 5 },
    { union: "Boalkhali Union", muslim: 6809, buddhist: 9271, hindu: 5473, other: 142 },
    { union: "Dighinala Union", muslim: 395, buddhist: 14408, hindu: 36, other: 27 },
    { union: "Kabakhali Union", muslim: 9112, buddhist: 8708, hindu: 50, other: 69 },
    { union: "Merung Union", muslim: 23111, buddhist: 17551, hindu: 4761, other: 99 },
    { upazila: "Guimara Upazila", union: "Guimaras Union", muslim: 4457, buddhist: 6328, hindu: 7470, other: 33, rowSpan: 3 },
    { union: "Hafchhari Union", muslim: 10952, buddhist: 13004, hindu: 1933, other: 34 },
    { union: "Sindukchhari Union", muslim: 886, buddhist: 5501, hindu: 2587, other: 11 },
    { upazila: "Lakshmichari Upazila", union: "Barmachhari Union", muslim: 61, buddhist: 6653, hindu: 99, other: 18, rowSpan: 3 },
    { union: "Dulyatali Union", muslim: 1532, buddhist: 5989, hindu: 22, other: 11 },
    { union: "Lakshmichari Union", muslim: 3855, buddhist: 8461, hindu: 440, other: 7 },
    { upazila: "Mahalchhari Upazila", union: "Keyanghat Union", muslim: 1348, buddhist: 7452, hindu: 7, other: 145, rowSpan: 4 },
    { union: "Mahalchhari Union", muslim: 7299, buddhist: 9171, hindu: 2095, other: 34 },
    { union: "Maisachhari Union", muslim: 8637, buddhist: 6961, hindu: 1289, other: 41 },
    { union: "Mubachhari Union", muslim: 2, buddhist: 7682, hindu: 11, other: 3 },
    { upazila: "Manikchhari Upazila", union: "Batnatali Union", muslim: 12011, buddhist: 3746, hindu: 1370, other: 0, rowSpan: 4 },
    { union: "Yogyachola Union", muslim: 9093, buddhist: 1709, hindu: 2412, other: 238 },
    { union: "Manikchhari Union", muslim: 18677, buddhist: 7408, hindu: 2557, other: 14 },
    { union: "Tintohari Union", muslim: 14404, buddhist: 3694, hindu: 1478, other: 14 },
    { upazila: "Matiranga Upazila", union: "Matiranga Municipality", muslim: 25326, buddhist: 1509, hindu: 2351, other: 136, rowSpan: 8 },
    { union: "Amtali Union, Matiranga", muslim: 4957, buddhist: 15, hindu: 2559, other: 95 },
    { union: "Baranal Union", muslim: 8591, buddhist: 1197, hindu: 1302, other: 15 },
    { union: "Belchhari Union", muslim: 11472, buddhist: 494, hindu: 2224, other: 213 },
    { union: "Gomti Union", muslim: 13054, buddhist: 7, hindu: 2609, other: 208 },
    { union: "Matiranga Union", muslim: 1186, buddhist: 1020, hindu: 11547, other: 177 },
    { union: "Tabalchari Union", muslim: 17516, buddhist: 1120, hindu: 1311, other: 14 },
    { union: "Taindong Union", muslim: 11492, buddhist: 1705, hindu: 875, other: 89 },
    { upazila: "Panchhari Upazila", union: "Chengi Union", muslim: 154, buddhist: 7173, hindu: 1482, other: 111, rowSpan: 5 },
    { union: "Latiban Union", muslim: 67, buddhist: 5224, hindu: 4822, other: 146 },
    { union: "Logan Union", muslim: 2472, buddhist: 6866, hindu: 3068, other: 13 },
    { union: "Panchhari Union", muslim: 11378, buddhist: 9938, hindu: 3260, other: 42 },
    { union: "Ultachari Union", muslim: 7044, buddhist: 3248, hindu: 2109, other: 32 },
  ];

  const pieData = [
    { name: "Muslim", value: 46.59, fill: "#006400" },
    { name: "Buddhist", value: 35.93, fill: "#FFFF00" },
    { name: "Hindu", value: 16.76, fill: "#FF8C00" },
    { name: "Christian", value: 0.62, fill: "#0000FF" },
    { name: "Other", value: 0.1, fill: "#808080" },
  ];

  const ethnicData = [
    { upazila: "Khagrachari Sadar Upazila", union: "Khagrachari Municipality", bengali: 41223, chakma: 11191, tripuri: 2527, marma: 3699, other: 235, rowSpan: 6 },
    { union: "Sibling Union", bengali: 1846, chakma: 8469, tripuri: 10713, marma: 1695, other: 13 },
    { union: "Golabari Union", bengali: 8543, chakma: 1707, tripuri: 3991, marma: 2905, other: 31 },
    { union: "Kamalchhari Union", bengali: 4283, chakma: 7603, tripuri: 1184, marma: 2887, other: 20 },
    { union: "Khagrachari Sadar Union", bengali: 1222, chakma: 2677, tripuri: 3723, marma: 2718, other: 3 },
    { union: "Perachhara Union", bengali: 379, chakma: 5290, tripuri: 6438, marma: 888, other: 29 },
    { upazila: "Ramgarh Upazila", union: "Ramgarh Municipality", bengali: 24675, chakma: 1363, tripuri: 83, marma: 1987, other: 104, rowSpan: 3 },
    { union: "Perachhara Union", bengali: 8439, chakma: 4558, tripuri: 1542, marma: 1930, other: 20 },
    { union: "Ramgarh Union", bengali: 11310, chakma: 2144, tripuri: 57, marma: 2529, other: 1 },
    { upazila: "Matiranga Upazila", union: "Matiranga Municipality", bengali: 26863, chakma: 922, tripuri: 1232, marma: 297, other: 8, rowSpan: 8 },
    { union: "Amtali Union, Matiranga", bengali: 7102, chakma: 3, tripuri: 2508, marma: 12, other: 1 },
    { union: "Baranal Union", bengali: 8855, chakma: 268, tripuri: 1, marma: 825, other: 6 },
    { union: "Belchhari Union", bengali: 11844, chakma: 246, tripuri: 2321, marma: 171, other: 19 },
    { union: "Gomti Union", bengali: 11007, chakma: 6, tripuri: 2901, marma: 0, other: 2 },
    { union: "Matiranga Union", bengali: 1555, chakma: 373, tripuri: 11335, marma: 644, other: 3 },
    { union: "Tabalchari Union", bengali: 17597, chakma: 707, tripuri: 1256, marma: 403, other: 0 },
    { union: "Taindong Union", bengali: 11524, chakma: 1425, tripuri: 943, marma: 269, other: 0 },
    { upazila: "Dighinala Upazila", union: "Babuchhara Union", bengali: 2074, chakma: 12927, tripuri: 336, marma: 25, other: 54, rowSpan: 5 },
    { union: "Boalkhali Union", bengali: 9220, chakma: 8275, tripuri: 4066, marma: 22, other: 112 },
    { union: "Dighinala Union", bengali: 455, chakma: 14359, tripuri: 20, marma: 8, other: 24 },
    { union: "Kabakhali Union", bengali: 9185, chakma: 8717, tripuri: 26, marma: 7, other: 2 },
    { union: "Merung Union", bengali: 24082, chakma: 17340, tripuri: 4075, marma: 11, other: 14 },
    { upazila: "Guimara Upazila", union: "Guimaras Union", bengali: 8418, chakma: 1170, tripuri: 5941, marma: 4738, other: 21, rowSpan: 3 },
    { union: "Hafchhari Union", bengali: 11384, chakma: 1584, tripuri: 1784, marma: 11294, other: 52 },
    { union: "Sindukchhari Union", bengali: 1151, chakma: 1210, tripuri: 2360, marma: 4261, other: 3 },
    { upazila: "Lakshmichari Upazila", union: "Barmachhari Union", bengali: 75, chakma: 4704, tripuri: 81, marma: 1943, other: 28, rowSpan: 3 },
    { union: "Dulyatali Union", bengali: 2326, chakma: 3275, tripuri: 8, marma: 1943, other: 2 },
    { union: "Lakshmichari Union", bengali: 4591, chakma: 5957, tripuri: 37, marma: 2038, other: 140 },
    { upazila: "Mahalchhari Upazila", union: "Mahalchhari Union", bengali: 9411, chakma: 5483, tripuri: 759, marma: 2853, other: 92, rowSpan: 4 },
    { union: "Kayanghat Union", bengali: 1708, chakma: 7225, tripuri: 3, marma: 12, other: 4 },
    { union: "Maisachhari Union", bengali: 8946, chakma: 3267, tripuri: 1172, marma: 2400, other: 43 },
    { union: "Mubachhari Union", bengali: 67, chakma: 5382, tripuri: 14, marma: 2222, other: 13 },
    { upazila: "Manikchhari Upazila", union: "Batnatali Union", bengali: 10292, chakma: 26, tripuri: 1158, marma: 3661, other: 0, rowSpan: 4 },
    { union: "Yogyachola Union", bengali: 9158, chakma: 397, tripuri: 2580, marma: 1312, other: 5 },
    { union: "Manikchhari Union", bengali: 21657, chakma: 747, tripuri: 116, marma: 74, other: 63 },
    { union: "Tintohari Union", bengali: 15573, chakma: 319, tripuri: 459, marma: 3182, other: 56 },
    { upazila: "Panchhari Upazila", union: "Chengi Union", bengali: 182, chakma: 7035, tripuri: 1490, marma: 206, other: 7, rowSpan: 5 },
    { union: "Latiban Union", bengali: 72, chakma: 4335, tripuri: 4899, marma: 950, other: 3 },
    { union: "Logan Union", bengali: 2572, chakma: 6759, tripuri: 2901, marma: 114, other: 73 },
    { union: "Panchhari Union", bengali: 12742, chakma: 9298, tripuri: 1926, marma: 459, other: 203 },
    { union: "Ultachari Union", bengali: 7105, chakma: 2843, tripuri: 2079, marma: 424, other: 6 },
  ];

  const ethnicPieData = [
    { name: "Bengali", value: 51.08, fill: "#008000" },
    { name: "Chakma", value: 24.53, fill: "#FFFF00" },
    { name: "Tripura", value: 13.79, fill: "#FFA500" },
    { name: "Marma", value: 10.39, fill: "#0000FF" },
    { name: "Other", value: 0.22, fill: "#000000" },
  ];

  const adminData = [
    { id: "01", upazila: "Khagrachari Sadar", area: "297.92", station: "Khagrachari Sadar", covered: "<b>Municipality</b> (1):<br/><span class='text-[#0645ad] cursor-pointer'>Khagrachari</span><br/><b>Unions</b> (5):<br/><span class='text-[#0645ad] cursor-pointer'>Khagrachhari Sadar</span>, <span class='text-[#0645ad] cursor-pointer'>Kamalchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Golabari</span>, <span class='text-[#0645ad] cursor-pointer'>Perachhara</span> and <span class='text-[#0645ad] cursor-pointer'>Bhaibonchhara</span>" },
    { id: "02", upazila: "Guimaras", area: "234.56", station: "Guimaras", covered: "<b>Unions</b> (3): <span class='text-[#0645ad] cursor-pointer'>Guimara</span>, <span class='text-[#0645ad] cursor-pointer'>Hafchhari</span> and <span class='text-[#0645ad] cursor-pointer'>Sindukchari</span>" },
    { id: "03", upazila: "Dighinala", area: "694.12", station: "Dighinala", covered: "<b>Unions</b> (5): <span class='text-[#0645ad] cursor-pointer'>Merung</span>, <span class='text-[#0645ad] cursor-pointer'>Boalkhali</span>, <span class='text-[#0645ad] cursor-pointer'>Kabakhali</span>, <span class='text-[#0645ad] cursor-pointer'>Dighinala</span> and <span class='text-[#0645ad] cursor-pointer'>Babuchhara</span>" },
    { id: "04", upazila: "Panchari", area: "334.11", station: "Panchari", covered: "<b>Unions</b> (5): <span class='text-[#0645ad] cursor-pointer'>Logan</span>, <span class='text-[#0645ad] cursor-pointer'>Chengi</span>, <span class='text-[#0645ad] cursor-pointer'>Panchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Latiban</span> and <span class='text-[#0645ad] cursor-pointer'>Ultachhari</span>" },
    { id: "05", upazila: "Mahalchhari", area: "248.64", station: "Mahalchhari", covered: "<b>Unions</b> (4): <span class='text-[#0645ad] cursor-pointer'>Mahalchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Mubachhari</span>, <span class='text-[#0645ad] cursor-pointer'>Kayanghat</span> and <span class='text-[#0645ad] cursor-pointer'>Maisachhari</span>" },
    { id: "06", upazila: "Matiranga", area: "441.40", station: "Matiranga", covered: "<b>Municipality</b> (1):<br/><span class='text-[#0645ad] cursor-pointer'>Matiranga</span><br/><b>Unions</b> (7): <span class='text-[#0645ad] cursor-pointer'>Taindong</span>, <span class='text-[#0645ad] cursor-pointer'>Tabalchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Baranal</span>, <span class='text-[#0645ad] cursor-pointer'>Gomti</span>, <span class='text-[#0645ad] cursor-pointer'>Belchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Matiranga</span> and <span class='text-[#0645ad] cursor-pointer'>Amtali</span>" },
    { id: "07", upazila: "Manikchari", area: "168.35", station: "Manikchari", covered: "<b>Unions</b> (4): <span class='text-[#0645ad] cursor-pointer'>Manikchhari</span>, <span class='text-[#0645ad] cursor-pointer'>Batnatali</span>, <span class='text-[#0645ad] cursor-pointer'>Yogyachola</span> and <span class='text-[#0645ad] cursor-pointer'>Tintohari</span>" },
    { id: "08", upazila: "Ramgarh", area: "287.89", station: "Ramgarh", covered: "<b>Municipality</b> (1):<br/><span class='text-[#0645ad] cursor-pointer'>Ramgarh</span><br/><b>Unions</b> (2): <span class='text-[#0645ad] cursor-pointer'>Ramgarh</span> and <span class='text-[#0645ad] cursor-pointer'>Patachhara</span>" },
    { id: "09", upazila: "Lakshmichari", area: "220.15", station: "Lakshmichari", covered: "<b>Unions</b> (3): <span class='text-[#0645ad] cursor-pointer'>Lakshmichari</span>, <span class='text-[#0645ad] cursor-pointer'>Dulyatali</span> and <span class='text-[#0645ad] cursor-pointer'>Barmachhari</span>" },
  ];

  return (
    <main className="bg-slate-100 text-slate-900 min-h-screen">
      <Navbar activePage="/khagrachhari" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#021f15] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_40%),radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_40%)]" />
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-sm shadow-inner shadow-emerald-500/10">
              খাগড়াছড়ি জেলা
            </span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Khagrachhari District
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-emerald-50/70 sm:text-xl">
              খাগড়াছড়ি পার্বত্য জেলা — পার্বত্য চট্টগ্রামের একটি প্রধান জেলা। জনসংখ্যা, ধর্ম, জাতিগত তথ্য ও প্রশাসনিক কাঠামোর বিশদ বিবরণ।
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-emerald-200/60">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"/></svg>
                23°2&apos;30&quot; N 91°59&apos;40&quot; E
              </span>
              <span className="w-px h-4 bg-emerald-500/30" />
              <span>আয়তন: ২,৬৯৯.৫৬ বর্গ কি.মি.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">

        <div className="text-[13px] text-gray-700 mb-4">
          From Wikipedia, the free encyclopedia
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="lg:w-[70%] text-[14px] leading-[1.6]">
            <p className="mb-4">
              <strong>Khagrachhari District</strong> is an administrative region of <span className="text-[#0645ad] cursor-pointer">Chittagong Division</span> in the southeastern part of <span className="text-[#0645ad] cursor-pointer">Bangladesh</span>. <strong>Khagrachhari</strong> and <span className="text-[#0645ad] cursor-pointer">Bandarban</span> were together as one district. In 1984, during the <span className="text-[#0645ad] cursor-pointer">Ershad government</span>, Khagrachhari District was formed from the two subdivisions of the <span className="text-[#0645ad] cursor-pointer">Chittagong Hill Tracts</span>, <span className="text-[#0645ad] cursor-pointer">Ramgarh</span> and <span className="text-[#0645ad] cursor-pointer">Khagrachhari</span>. In <span className="text-[#0645ad] cursor-pointer">1860, the British government</span> divided <span className="text-[#0645ad] cursor-pointer">Chittagong Hill Tracts</span> and formed it. Khagrachhari is a hill district. According to the number of upazilas, Khagrachhari is an "A" category district of Bangladesh.
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Size and location
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4">
              Khagrachhari district has a total area of 2699.56 square kilometers. <span className="text-[#0645ad] text-xs align-super">[ 1 ]</span> Khagrachhari district is located in the southeastern part of <span className="text-[#0645ad] cursor-pointer">Bangladesh between 22°38' and 23°44' north latitude and 91°44' and 92°11' east longitude</span>. <span className="text-[#0645ad] text-xs align-super">[ 1 ]</span> The distance from the capital <span className="text-[#0645ad] cursor-pointer">Dhaka</span> to this district is about 270 kilometers and from the <span className="text-[#0645ad] cursor-pointer">divisional headquarters of Chittagong</span> is about 111 kilometers. The district is bordered by <span className="text-[#0645ad] cursor-pointer">Tripura of India</span> to the north, <span className="text-[#0645ad] cursor-pointer">Rangamati district</span> and <span className="text-[#0645ad] cursor-pointer">Chittagong district</span> to the south, <span className="text-[#0645ad] cursor-pointer">Rangamati district to the east, Chittagong district</span> and <span className="text-[#0645ad] cursor-pointer">Tripura of India</span> to the west.
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Population
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4">
              <span className="text-[#0645ad] cursor-pointer">According to the 2022 Bangladesh Census</span>, the total population of Khagrachari district is 714,119. Out of which, 3,57,521 are males, 3,58,584 are females, and 34 are transgenders. Total households are 1,69,526. The population density is about 260 persons per square kilometer. <span className="text-[#0645ad] text-xs align-super">[ 2 ]</span>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Religion
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4">
              According to religion, 46.59% of the total population of this district <span className="text-[#0645ad] cursor-pointer">is Muslim</span>, 16.76% <span className="text-[#0645ad] cursor-pointer">Hindu</span>, 35.93% <span className="text-[#0645ad] cursor-pointer">Buddhist</span>, 0.62% <span className="text-[#0645ad] cursor-pointer">Christian</span> and 0.10% other religions.
            </p>

            <h3 className="text-center font-bold mb-2">Population by religion</h3>
            <table className="w-full text-[13px] border-collapse border border-gray-400 mb-8 text-center bg-[#f8f9fa]">
              <thead>
                <tr className="bg-[#eaecf0]">
                  <th className="border border-gray-400 p-1">Upazila</th>
                  <th className="border border-gray-400 p-1">Union/Municipality</th>
                  <th className="border border-gray-400 p-1">Muslim</th>
                  <th className="border border-gray-400 p-1">Buddhist</th>
                  <th className="border border-gray-400 p-1">Hindu</th>
                  <th className="border border-gray-400 p-1">Other</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr key={idx} className="bg-white hover:bg-gray-50">
                    {row.upazila && (
                      <td className="border border-gray-400 p-1 text-[#0645ad]" rowSpan={row.rowSpan}>{row.upazila}</td>
                    )}
                    <td className="border border-gray-400 p-1 text-[#0645ad] text-left px-2">{row.union}</td>
                    <td className={`border border-gray-400 p-1 ${row.muslim > 5000 ? (row.muslim > 10000 ? 'bg-[#008000] text-white' : 'bg-[#90EE90]') : ''}`}>{row.muslim.toLocaleString()}</td>
                    <td className={`border border-gray-400 p-1 ${row.buddhist > 5000 ? (row.buddhist > 10000 ? 'bg-[#FFFF00]' : 'bg-[#FFFFE0]') : ''}`}>{row.buddhist.toLocaleString()}</td>
                    <td className={`border border-gray-400 p-1 ${row.hindu > 5000 ? (row.hindu > 10000 ? 'bg-[#FF8C00] text-white' : 'bg-[#FFDAB9]') : ''}`}>{row.hindu.toLocaleString()}</td>
                    <td className="border border-gray-400 p-1">{row.other.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Ethnic group
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4">
              Ethnically, 51.08% of the total population of this district <span className="text-[#0645ad] cursor-pointer">is Bengali</span>, 24.53% <span className="text-[#0645ad] cursor-pointer">Chakma</span>, 10.39% <span className="text-[#0645ad] cursor-pointer">Marma</span>, 13.79% <span className="text-[#0645ad] cursor-pointer">Tripura</span> and 0.22% belong to other ethnic groups.
            </p>

            <h3 className="text-center font-bold mb-2">Union-based nationhood</h3>
            <table className="w-full text-[13px] border-collapse border border-gray-400 mb-8 text-center bg-[#f8f9fa]">
              <thead>
                <tr className="bg-[#eaecf0]">
                  <th className="border border-gray-400 p-1">Upazila</th>
                  <th className="border border-gray-400 p-1">Union/Municipality</th>
                  <th className="border border-gray-400 p-1 text-[#0645ad]">Bengali</th>
                  <th className="border border-gray-400 p-1 text-[#0645ad]">Chakma</th>
                  <th className="border border-gray-400 p-1 text-[#0645ad]">Tripuri</th>
                  <th className="border border-gray-400 p-1 text-[#0645ad]">Marma</th>
                  <th className="border border-gray-400 p-1 text-[#0645ad]">Other</th>
                </tr>
              </thead>
              <tbody>
                {ethnicData.map((row, idx) => (
                  <tr key={idx} className="bg-white hover:bg-gray-50">
                    {row.upazila && (
                      <td className="border border-gray-400 p-1 text-[#0645ad]" rowSpan={row.rowSpan}>{row.upazila}</td>
                    )}
                    <td className="border border-gray-400 p-1 text-[#0645ad] text-left px-2">{row.union}</td>
                    <td className={`border border-gray-400 p-1 ${row.bengali > 5000 ? (row.bengali > 10000 ? 'bg-[#008000] text-white' : 'bg-[#90EE90]') : ''}`}>{row.bengali.toLocaleString()}</td>
                    <td className={`border border-gray-400 p-1 ${row.chakma > 5000 ? (row.chakma > 10000 ? 'bg-[#FFFF00]' : 'bg-[#FFFFE0]') : ''}`}>{row.chakma.toLocaleString()}</td>
                    <td className={`border border-gray-400 p-1 ${row.tripuri > 5000 ? (row.tripuri > 10000 ? 'bg-[#FF8C00] text-white' : 'bg-[#FFDAB9]') : ''}`}>{row.tripuri.toLocaleString()}</td>
                    <td className={`border border-gray-400 p-1 ${row.marma > 2000 ? (row.marma > 4000 ? 'bg-[#0000FF] text-white' : 'bg-[#ADD8E6]') : ''}`}>{row.marma.toLocaleString()}</td>
                    <td className="border border-gray-400 p-1">{row.other.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              History
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>

            <h3 className="font-bold mb-2">Founding period <span className="text-[11px] text-[#0645ad] ml-1 font-sans font-normal cursor-pointer">[ Edit ]</span></h3>
            <p className="mb-4 text-sm">
              On 20 June 1860, the Chittagong Hill Tracts district was formed from the three hilly regions of Rangamati, Khagrachari and Bandarban. Before the creation of the district, its name was Karpas Mahal. Bandarban and Khagrachari were created as separate districts from the Chittagong Hill Tracts district in 1981 and 1983, respectively. <span className="text-[#0645ad] text-xs align-super">[ 1 ]</span>
            </p>

            <h3 className="font-bold mb-2">District's heritage (language and culture)</h3>
            <p className="mb-4 text-sm">
              If we examine the history of all the nations of the world, we see that each nation or people has a distinct lineage and history. The lives of the 13 tribes living in the Chittagong Hill Tracts are distinct, diverse, but simple. Among these ethnic groups, the Chakma, Tripura, and Marma are the successive majorities. <span className="text-[#0645ad] text-xs align-super">[ 5 ]</span>
            </p>

            <h3 className="font-bold mb-2">Naming <span className="text-[11px] text-[#0645ad] ml-1 font-sans font-normal cursor-pointer">[ Edit ]</span></h3>
            <p className="mb-4 text-sm">
              Khagrachari is the name of a river. Since there was a reed forest on the banks of the river, it was later cleared and a settlement was established, hence it has been known as Khagrachari ever since.
            </p>

            <h3 className="font-bold mb-2">Events of the Liberation War <span className="text-[11px] text-[#0645ad] ml-1 font-sans font-normal cursor-pointer">[ Edit ]</span></h3>
            <p className="mb-4 text-sm">
              In August 1971, 17 Pakistani soldiers were killed in a clash between the Pakistani army and freedom fighters in Mahamuni Para, Ramgarh Upazila. <span className="text-[#0645ad] text-xs align-super">[ 1 ]</span>
            </p>

            <h3 className="font-bold mb-2">Monuments of the Liberation War</h3>
            <ul className="list-disc pl-5 mb-6 text-sm">
              <li>Mass grave: 1</li>
              <li>Memorial plaque: 1</li>
              <li>Monument 2</li>
            </ul>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Administrative areas
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
              <div className="flex-1">
                <p className="mb-4 text-sm">
                  Khagrachhari district consists of 9 <span className="text-[#0645ad] cursor-pointer">upazilas</span>, 9 <span className="text-[#0645ad] cursor-pointer">thanas</span>, 3 <span className="text-[#0645ad] cursor-pointer">municipalities</span>, 38 <span className="text-[#0645ad] cursor-pointer">unions</span>, 121 <span className="text-[#0645ad] cursor-pointer">mouzas</span>, 1,381 <span className="text-[#0645ad] cursor-pointer">villages</span> and 1 parliamentary constituency. <span className="text-[#0645ad] text-xs align-super">[ 6 ]</span>
                </p>

                <h3 className="font-bold text-[#0645ad] text-[15px] mb-2">Upazilas <span className="text-[11px] text-[#0645ad] ml-1 font-sans font-normal cursor-pointer">[ Edit ]</span></h3>
                <p className="mb-4 text-sm">
                  There are a total of 9 upazilas in Khagrachhari district. The upazilas are:
                </p>

                <table className="w-full text-[12px] border-collapse border border-gray-400 mb-8 bg-[#f8f9fa]">
                  <thead>
                    <tr className="bg-[#eaecf0] text-center">
                      <th className="border border-gray-400 p-2 relative text-[#222]">Serial No.<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                      <th className="border border-gray-400 p-2 relative text-[#222]">Upazila<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                      <th className="border border-gray-400 p-2 relative text-[#222]">Area <span className="text-[#0645ad] text-[10px] align-super">[ 1 ]</span><br/>(in square<br/>kilometers)<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                      <th className="border border-gray-400 p-2 relative text-[#222]">Administrative<br/>police station<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                      <th className="border border-gray-400 p-2 relative text-[#222]">Areas covered<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminData.map((row, idx) => (
                      <tr key={idx} className="bg-white hover:bg-gray-50">
                        <td className="border border-gray-400 p-2 text-center text-[#222]">{row.id}</td>
                        <td className="border border-gray-400 p-2 text-[#0645ad] cursor-pointer">{row.upazila}</td>
                        <td className="border border-gray-400 p-2 text-center text-[#222]">{row.area}</td>
                        <td className="border border-gray-400 p-2 text-[#0645ad] cursor-pointer">{row.station}</td>
                        <td className="border border-gray-400 p-2 text-[#222]" dangerouslySetInnerHTML={{ __html: row.covered }}></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Map Image Block next to Administrative areas text */}
              <div className="w-full lg:w-[250px] shrink-0 mt-4 lg:mt-0">
                <div className="border border-gray-400 p-1 bg-white inline-block">
                  <div className="bg-gray-200 h-[250px] w-[240px] flex items-center justify-center text-gray-500 text-sm mb-1 border border-gray-300">
                    Khagrachhari District Map
                  </div>
                  <div className="text-[11px] text-gray-700 flex justify-between px-1">
                    <span>Khagrachhari District Upazila<br/>Geocode Map</span>
                    <span className="text-gray-500 cursor-pointer">◲</span>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Parliamentary seat
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <table className="w-full text-[13px] border-collapse border border-gray-400 mb-8 bg-[#f8f9fa] text-center">
              <thead>
                <tr className="bg-[#eaecf0]">
                  <th className="border border-gray-400 p-2 relative text-[#222]">Parliamentary<br/>seat<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                  <th className="border border-gray-400 p-2 relative text-[#222]">National constituency<br/><span className="text-[#0645ad] text-[10px] font-normal">[ 7 ]</span><span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                  <th className="border border-gray-400 p-2 relative text-[#222]">Member of Parliament<br/><span className="text-[#0645ad] text-[10px] font-normal">[ 8 ] [ 9 ] [ 10 ] [ 11 ] [ 12 ]</span><span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                  <th className="border border-gray-400 p-2 relative text-[#222]">Political party<span className="absolute right-1 text-[10px] text-gray-500">↕</span></th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white hover:bg-gray-50">
                  <td className="border border-gray-400 p-2 text-[#0645ad] cursor-pointer">298 Khagrachari Hill</td>
                  <td className="border border-gray-400 p-2 text-left">Khagrachhari District</td>
                  <td className="border border-gray-400 p-2 text-[#0645ad] cursor-pointer text-left">Wadud Bhuiyan</td>
                  <td className="border border-gray-400 p-2 text-[#0645ad] cursor-pointer text-left">Bangladesh Nationalist<br/>Party</td>
                </tr>
              </tbody>
            </table>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Education system
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              Khagrachhari district has a literacy rate of 44.07%. <span className="text-[#0645ad] text-[10px] align-super">[ 6 ]</span> The district has:
            </p>
            <ul className="list-disc pl-8 mb-4 text-sm leading-relaxed">
              <li>Colleges : 18 (2 government)</li>
              <li>Madrasahs : 13</li>
              <li>Secondary schools : 71 (5 government)</li>
              <li>Technical educational institutions : 1</li>
              <li>Textile Vocational Training Institute : 1</li>
              <li>Technical Training Center : 1</li>
              <li>Lower secondary schools : 22</li>
              <li>Primary schools : 551</li>
              <li>Ebtedayi Madrasahs : 22</li>
              <li>Kindergarten : 9</li>
            </ul>
            <p className="mb-4 text-[10px] text-[#0645ad] cursor-pointer">[ 6 ]</p>

            <h3 className="font-bold mb-2 text-[15px]">Educational institutions</h3>
            <p className="mb-2 text-sm italic">
              Main article: <span className="text-[#0645ad] cursor-pointer">List of educational institutions in Khagrachhari district</span>
            </p>
            <ul className="list-disc pl-8 mb-8 text-sm leading-relaxed text-[#0645ad]">
              <li className="cursor-pointer">Khagrachhari Government College</li>
              <li className="cursor-pointer">Khagrachhari Government Women's College</li>
              <li className="cursor-pointer">Ramgarh Government College</li>
              <li className="cursor-pointer">Dighinala Government College</li>
              <li className="cursor-pointer">Matiranga Government Degree College</li>
              <li className="cursor-pointer">Manikchhari Giri Maitree Government Degree College</li>
              <li className="cursor-pointer">Mahalchhari Government College</li>
              <li className="cursor-pointer">Panchhari Government Degree College</li>
              <li className="cursor-pointer">Guimaras Government College</li>
              <li className="cursor-pointer">Lakshmichari Government College</li>
              <li className="cursor-pointer">Khagrachhari Cantonment Public School and College</li>
              <li className="cursor-pointer">Khagrachhari Government High School</li>
              <li className="cursor-pointer">Khagrachhari Government Girls High School</li>
              <li className="cursor-pointer">Ramgarh Government High School</li>
              <li className="cursor-pointer">Dighinala Government High School</li>
              <li className="cursor-pointer">Rani Nihar Devi Government High School , Manikchari</li>
              <li className="cursor-pointer">Mahalchhari Government High School</li>
              <li className="cursor-pointer">Matiranga Government Model High School</li>
              <li className="cursor-pointer">Panchhari Government Model High School</li>
              <li className="cursor-pointer">Guimara Government Model High School</li>
              <li className="cursor-pointer">Lakshmichari Government Model High School</li>
            </ul>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Rivers
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-8 text-sm">
              The three main rivers of Khagrachhari district are <span className="text-[#0645ad] cursor-pointer">the Maini River</span>, <span className="text-[#0645ad] cursor-pointer">the Chengi River</span>, and <span className="text-[#0645ad] cursor-pointer">the Feni River</span>. <span className="text-[#0645ad] text-[10px] align-super">[ 13 ]</span>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Economy
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <h3 className="font-bold mb-2 text-[15px]">Agricultural resources</h3>
            <ul className="list-disc pl-8 mb-4 text-sm leading-relaxed">
              <li>Main crops: <span className="text-[#0645ad] cursor-pointer">Paddy</span>, <span className="text-[#0645ad] cursor-pointer">wheat</span>, <span className="text-[#0645ad] cursor-pointer">ginger</span>, <span className="text-[#0645ad] cursor-pointer">turmeric</span>, <span className="text-[#0645ad] cursor-pointer">maize</span>, <span className="text-[#0645ad] cursor-pointer">mustard</span>, <span className="text-[#0645ad] cursor-pointer">cotton</span>, <span className="text-[#0645ad] cursor-pointer">sugarcane</span>, vegetables, etc.</li>
              <li>Fruits: <span className="text-[#0645ad] cursor-pointer">Mango</span>, <span className="text-[#0645ad] cursor-pointer">jackfruit</span>, <span className="text-[#0645ad] cursor-pointer">pineapple</span>, <span className="text-[#0645ad] cursor-pointer">banana</span>, <span className="text-[#0645ad] cursor-pointer">papaya</span>, <span className="text-[#0645ad] cursor-pointer">guava</span>, <span className="text-[#0645ad] cursor-pointer">lemon</span>, <span className="text-[#0645ad] cursor-pointer">watermelon</span>, etc.</li>
            </ul>
            <h3 className="font-bold mb-2 text-[15px]">Mineral resources</h3>
            <p className="mb-4 text-sm">
              Gas (Semutang Gasfield, Manikchari)
            </p>
            <h3 className="font-bold mb-2 text-[15px]">Forest resources</h3>
            <p className="mb-8 text-sm">
              Teak, gamari, karai, garjan, chapalish, jarul, bamboo etc. <span className="text-[#0645ad] text-[10px] align-super">[ 14 ]</span>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Communication system
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-8 text-sm">
              The main road of communication in Khagrachhari district is the Chittagong-Khagrachhari highway. All types of vehicles can be used for communication. In addition, Khagrachhari can be reached directly from Dhaka via the Mirsarai-Ramgarh road. <span className="text-[#0645ad] text-[10px] align-super">[ 15 ]</span>
            </p>

            <h2 className="text-[1.5rem] font-serif border-b border-gray-300 pb-1 mb-3 mt-6 flex items-center">
              Language and culture
              <span className="text-[12px] text-[#0645ad] ml-2 font-sans font-normal cursor-pointer">[ Edit ]</span>
            </h2>
            <p className="mb-4 text-sm">
              <span className="text-[#0645ad] cursor-pointer">Bengali</span> is the official and spoken language. Local Bengalis are generally <span className="text-[#0645ad] cursor-pointer">from Chittagong</span>. The language is spoken by other tribes and small ethnic groups, including <span className="text-[#0645ad] cursor-pointer">Chakma</span>, <span className="text-[#0645ad] cursor-pointer">Marma</span>, <span className="text-[#0645ad] cursor-pointer">Kokbarak</span>, <span className="text-[#0645ad] cursor-pointer">Tanchangya</span>, etc. <span className="text-[#0645ad] text-[10px] align-super">[ 16 ]</span>
            </p>
            <p className="mb-8 text-sm">
              Notable among them are the Biju festival of the Chakmas, <span className="text-[#0645ad] cursor-pointer">the Sangrai</span> festival of the Marmas, and <span className="text-[#0645ad] cursor-pointer">the Baisuk</span> festival of the Tripuras. <span className="text-[#0645ad] text-[10px] align-super">[ 1 ]</span> In addition, people of each religion celebrate their own religious festivals.
            </p>

          </div>

          {/* Right Sidebar (Infobox & Pie Chart) */}
          <div className="lg:w-[30%]">
            {/* Infobox */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] text-[12px] p-2 mb-4">
              <div className="text-center font-bold text-[14px] bg-[#d5fdf4] py-1 border-b border-[#a2a9b1]">Khagrachari</div>
              <div className="text-center text-[#0645ad] py-1 border-b border-[#a2a9b1]">District</div>
              <div className="flex justify-center border-b border-[#a2a9b1] py-2">
                <div className="w-full text-center">
                  {/* Using a placeholder for the image to match the Wikipedia photo style */}
                  <div className="bg-gray-300 w-full h-[150px] flex items-center justify-center text-gray-500 mb-1 border border-gray-400">
                    Image placeholder
                  </div>
                  <div className="text-[11px]">View of Kanglak Hills, Khagrachari</div>
                </div>
              </div>
              <table className="w-full text-left border-collapse mt-2">
                <tbody>
                  <tr>
                    <td className="font-bold py-1 w-[45%]">Coordinates:</td>
                    <td className="py-1"><span className="text-[#0645ad]">23°2'30" N 91°59'40" E</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Country</td>
                    <td className="py-1"><span className="text-[#0645ad]">Bangladesh</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Category</td>
                    <td className="py-1"><span className="text-[#0645ad]">Chittagong Division</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Founding period</td>
                    <td className="py-1">November 7, 1983</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Parliamentary seat</td>
                    <td className="py-1"><span className="text-[#0645ad]">298 Khagrachari Hill</span></td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Government</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Member of Parliament</td>
                    <td className="py-1"><span className="text-[#0645ad]">Wadud Bhuiyan</span> (BNP)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• <span className="text-[#0645ad]">District Commissioner</span></td>
                    <td className="py-1">Md. Anwar Sadat</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Size</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">2,699.56 sq km (1,042.31 sq mi)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Population (2022)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">7,14,119</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Population density</td>
                    <td className="py-1">260/sq km (690/sq mi)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pt-2 align-top" colSpan={2}>Literacy rate</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1 pl-2">• Total</td>
                    <td className="py-1">44.07%</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Time zone</td>
                    <td className="py-1"><span className="text-[#0645ad]">BST</span> (UTC+6)</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1"><span className="text-[#0645ad]">Post code</span></td>
                    <td className="py-1">4400</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Administrative division code</td>
                    <td className="py-1">20 46</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-1">Website</td>
                    <td className="py-1"><span className="text-[#0645ad]">Official website</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pie Chart Box */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] text-[12px] p-2 mt-4 text-center">
              <div className="w-full h-[200px] mt-2 mb-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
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
                Religious beliefs of Khagrachhari- 2022 <span className="text-[#0645ad] text-xs align-super">[ 3 ]</span>
              </div>
              <div className="text-left inline-block">
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#006400] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Muslim</span> 46.59 (46.6%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#FFFF00] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Buddhist</span> 35.93 (35.9%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#FF8C00] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Hindu</span> 16.76 (16.8%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#0000FF] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Christian</span> 0.62 (0.62%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#808080] border border-black mr-2"></div>
                  <span>Other 0.1 (0.10%)</span>
                </div>
              </div>
            </div>

            {/* Ethnic Pie Chart Box */}
            <div className="border border-[#a2a9b1] bg-[#f8f9fa] text-[12px] p-2 mt-4 text-center">
              <div className="w-full h-[200px] mt-2 mb-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ethnicPieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                      stroke="#000"
                      strokeWidth={1}
                    >
                      {ethnicPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mb-2">
                Anthropological ethnic groups (2022) <span className="text-[#0645ad] text-xs align-super">[ 4 ]</span>
              </div>
              <div className="text-left inline-block">
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#008000] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Bengali</span> 51.08 (51.1%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#FFFF00] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Chakma</span> 24.53 (24.5%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#FFA500] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Tripura</span> 13.79 (13.8%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#0000FF] border border-black mr-2"></div>
                  <span className="text-[#0645ad] mr-1">Marma</span> 10.39 (10.4%)
                </div>
                <div className="flex items-center mb-1">
                  <div className="w-3 h-3 bg-[#000000] border border-black mr-2"></div>
                  <span>Other 0.22 (0.22%)</span>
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
