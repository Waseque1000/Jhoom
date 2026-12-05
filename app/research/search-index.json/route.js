import { getSearchIndex } from "@/lib/research";

// Built once at build time and served as a static file.
export const dynamic = "force-static";

export function GET() {
  return Response.json(getSearchIndex());
}
