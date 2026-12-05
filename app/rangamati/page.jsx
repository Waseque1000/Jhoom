import DistrictProfile from "../components/DistrictProfile";
import district from "@/lib/districts/rangamati";

export const metadata = {
  title: `${district.bn} | Rangamati Hill District`,
  description: district.tagline,
};

export default function RangamatiPage() {
  return <DistrictProfile district={district} />;
}
