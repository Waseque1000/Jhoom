import DistrictProfile from "../components/DistrictProfile";
import district from "@/lib/districts/khagrachhari";

export const metadata = {
  title: `${district.bn} | Khagrachhari Hill District`,
  description: district.tagline,
};

export default function KhagrachhariPage() {
  return <DistrictProfile district={district} />;
}
