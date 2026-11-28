// JSON 응답을 만들어 주는 Next.js 도우미
import { NextResponse } from "next/server";
// 등록된 링크 목록 (존재하는 링크 id인지 확인할 때 사용)
import { profile } from "@/data/profile";
// 클릭 수 조회/저장에 쓰는 DB 함수들
import { getClickCounts, getClicksCollection, isDbConfigured } from "@/lib/mongodb";

// 이 API는 매 요청마다 새로 실행되도록 설정 (결과를 캐시하지 않음)
export const dynamic = "force-dynamic";

// GET /api/click : 모든 링크의 클릭 수를 { 링크id: 숫자 } 로 돌려줌
export async function GET() {
  // DB에서 읽은 클릭 수를 그대로 JSON으로 응답
  return NextResponse.json(await getClickCounts());
}

// POST /api/click : 클릭 1회 기록, 요청 본문은 { id: "링크id" }
export async function POST(req: Request) {
  // 요청 본문에서 꺼낼 링크 id (형식을 아직 모르므로 unknown)
  let id: unknown;
  // 본문이 올바른 JSON이 아닐 수 있으므로 감쌈
  try {
    // 본문 JSON에서 id 값을 꺼냄
    ({ id } = await req.json());
  } catch {
    // JSON이 아니면 400(잘못된 요청)으로 응답
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }

  // id가 문자열이 아니거나 profile.ts에 없는 링크면 거절 (아무 값이나 DB에 쌓이는 것 방지)
  if (typeof id !== "string" || !profile.links.some((l) => l.id === id)) {
    // 400(잘못된 요청)으로 응답
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }
  // DB 접속 주소가 없으면 기록할 수 없음
  if (!isDbConfigured) {
    // 503(서비스 사용 불가)으로 응답
    return NextResponse.json({ ok: false, reason: "DB 미설정" }, { status: 503 });
  }

  // DB 오류에 대비해 감쌈
  try {
    // clicks 컬렉션에서 해당 링크 문서를 찾아 count를 1 올림
    await (await getClicksCollection()).updateOne(
      // 찾을 조건: _id 가 이 링크 id인 문서
      { _id: id },
      // count 값을 1 증가
      { $inc: { count: 1 } },
      // 문서가 없으면 새로 만듦 (첫 클릭이면 count: 1 로 생성)
      { upsert: true }
    );
    // 성공 응답
    return NextResponse.json({ ok: true });
  } catch (err) {
    // 실패 원인을 서버 로그에 남김
    console.error("클릭 기록 실패:", err);
    // 500(서버 오류)으로 응답
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
