import { linkIds } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

// 링크 클릭 1회 기록: POST /api/clicks  { "id": "github" }
export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return Response.json({ error: "MongoDB가 설정되지 않았습니다." }, { status: 503 });
  }

  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !linkIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    await incrementClick(id);
  } catch (error) {
    console.error("클릭 기록 실패", error);
    return Response.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
  return new Response(null, { status: 204 });
}

// 링크별 클릭 수 조회: GET /api/clicks
export async function GET() {
  if (!isMongoConfigured()) {
    return Response.json({ error: "MongoDB가 설정되지 않았습니다." }, { status: 503 });
  }
  try {
    return Response.json(await getClickCounts());
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
