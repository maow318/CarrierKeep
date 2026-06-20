import { getCarriers } from "@/lib/carriers";

export const prerender = true;

export function GET() {
  const carriers = getCarriers().map(({ editUrl, markdownPath, ...frontmatter }) => ({
    ...frontmatter,
    markdownPath,
    editUrl
  }));

  return new Response(JSON.stringify(carriers, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
