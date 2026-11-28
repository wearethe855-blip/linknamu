// 브라우저에서 실행되는 컴포넌트 (상태와 fetch를 쓰기 때문)
"use client";

// 상태 저장(useState)과 화면 표시 후 작업(useEffect)용 React 훅
import { useEffect, useState } from "react";
// 링크 한 개의 데이터 형태
import type { LinkItem } from "@/data/profile";
// 링크 카드 한 장을 그리는 컴포넌트
import LinkCard from "@/components/LinkCard";

// 부모에게서 받는 값: 보여줄 링크 목록
type Props = { links: LinkItem[] };

// 링크 카드 목록과 각 링크의 클릭 수를 관리하는 컴포넌트
export default function LinkList({ links }: Props) {
  // 링크별 클릭 수 { 링크id: 숫자 }. 처음엔 비어 있어서 모두 0회로 표시
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져와 갱신
  useEffect(() => {
    // 응답이 오기 전에 화면을 떠났는지 표시하는 깃발
    let cancelled = false;
    // 클릭 수 조회 API 호출 (항상 최신 값을 받도록 캐시 사용 안 함)
    fetch("/api/click", { cache: "no-store" })
      // 응답이 정상이면 JSON으로 읽고, 아니면 빈 객체로 대신함
      .then((res) => (res.ok ? res.json() : {}))
      // 받은 값으로 클릭 수를 갱신
      .then((data: Record<string, number>) => {
        // 화면이 아직 떠 있을 때만 기존 값에 받은 값을 덮어씀
        if (!cancelled) setCounts((prev) => ({ ...prev, ...data }));
      })
      // 네트워크 오류는 무시 (화면에는 0회가 그대로 남음)
      .catch(() => {});
    // 화면을 떠날 때 깃발을 세워 늦게 온 응답을 무시
    return () => {
      // 이후 도착한 응답은 반영하지 않음
      cancelled = true;
    };
    // 빈 배열: 페이지가 처음 열릴 때 한 번만 실행
  }, []);

  // 카드를 누르면 화면의 클릭 수를 바로 1 올리는 함수
  const increment = (id: string) =>
    // 해당 링크의 기존 값(없으면 0)에 1을 더해 저장
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  // 카드 목록을 그려서 돌려줌
  return (
    // 카드를 세로로 쌓고 사이 간격을 16px로 둠
    <ul className="flex flex-col gap-4">
      {/* 링크마다 카드 한 장씩 만듦 */}
      {links.map((link) => (
        // 목록 항목 (key로 React가 각 카드를 구분)
        <li key={link.id}>
          {/* 카드에 링크 정보, 현재 클릭 수(없으면 0), 클릭 시 실행할 함수를 넘김 */}
          <LinkCard link={link} count={counts[link.id] ?? 0} onClicked={() => increment(link.id)} />
        </li>
      ))}
    </ul>
  );
}
