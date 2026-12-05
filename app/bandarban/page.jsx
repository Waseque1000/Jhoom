import DistrictProfile from "../components/DistrictProfile";
import district from "@/lib/districts/bandarban";

export const metadata = {
  title: `${district.bn} | Bandarban Hill District`,
  description: district.tagline,
};

export default function BandarbanPage() {
  return <DistrictProfile district={district} />;
}
