// 브라우저에서 실행되는 컴포넌트 (클릭 이벤트를 다루기 때문)
"use client";

// 링크 한 개의 데이터 형태
import type { LinkItem } from "@/data/profile";

// count: 표시할 클릭 수, onClicked: 클릭 직후 화면의 숫자를 1 올리도록 부모에 알림
type Props = { link: LinkItem; count: number; onClicked: () => void };

// 링크 카드 한 장을 그리는 컴포넌트
export default function LinkCard({ link, count, onClicked }: Props) {
  // 카드를 눌렀을 때 실행되는 함수
  const handleClick = () => {
    // 서버로 보낼 내용: 어떤 링크를 눌렀는지
    const body = JSON.stringify({ id: link.id });
    // 페이지를 떠나도 전송되도록 sendBeacon을 먼저 시도하고, 성공 여부를 저장
    const sent =
      // 브라우저가 sendBeacon을 지원하는지 확인
      typeof navigator.sendBeacon === "function" &&
      // 클릭 기록 API로 JSON을 전송
      navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
    // sendBeacon이 안 되면 fetch로 대신 전송
    if (!sent) {
      // 클릭 기록 API 호출
      fetch("/api/click", {
        // 기록이므로 POST 방식
        method: "POST",
        // 본문이 JSON임을 알림
        headers: { "Content-Type": "application/json" },
        // 보낼 내용
        body,
        // 페이지 이동 중에도 요청이 끝까지 가도록 유지
        keepalive: true,
        // 전송 실패는 무시 (링크 이동을 막지 않음)
      }).catch(() => {});
    }
    // 화면의 클릭 수를 바로 1 올리도록 부모에 알림
    onClicked();
  };

  // mailto: 링크는 새 탭으로 열면 빈 탭이 남으므로 현재 탭에서 메일 앱을 띄움
  const isMail = link.url.startsWith("mailto:");

  // 카드 화면을 그려서 돌려줌
  return (
    // 카드 전체가 하나의 링크
    <a
      // 이동할 주소
      href={link.url}
      // 메일 링크가 아니면 새 탭에서 열기
      target={isMail ? undefined : "_blank"}
      // 새 탭에서 열 때 원래 페이지에 접근하지 못하게 하는 보안 설정
      rel={isMail ? undefined : "noopener noreferrer"}
      // 누르면 클릭 수 기록
      onClick={handleClick}
      // 글래스 카드 스타일: 반투명 흰 배경 + 흐림 효과 + 둥근 모서리 + 부드러운 그림자, 호버 시 살짝 밝아지고 1px 떠오름
      className="relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-14 py-[18px] text-[15px] font-semibold shadow-[0_1px_2px_rgba(120,70,40,0.04),0_10px_30px_-16px_rgba(120,70,40,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,70,40,0.05),0_14px_34px_-16px_rgba(120,70,40,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 active:scale-[0.99] motion-safe:hover:-translate-y-px dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_10px_30px_-16px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      {/* 제목은 카드 정중앙, 길면 말줄임(…) 처리 */}
      <span className="truncate">
        {/* 이모지가 있으면 제목 앞에 표시 */}
        {link.emoji && (
          // 이모지는 화면 낭독기가 읽지 않게 숨기고, 제목과 8px 띄움
          <span aria-hidden="true" className="mr-2">
            {/* 이모지 글자 */}
            {link.emoji}
          </span>
        )}
        {/* 링크 제목 */}
        {link.title}
      </span>
      {/* 클릭 수는 오른쪽 끝에 작은 회색 글자로 고정 (숫자 폭 고정) */}
      <span className="absolute right-6 text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500">
        {/* 천 단위 쉼표를 넣어 "1,234회" 형태로 표시 */}
        {count.toLocaleString()}회
      </span>
    </a>
  );
}
