"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = { link: LinkItem; initialCount?: number };

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    // 페이지를 떠나도 전송되도록 sendBeacon 우선 사용
    const body = JSON.stringify({ id: link.id });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
    if (count !== undefined) setCount(count + 1);
  };

  // mailto: 링크는 새 탭으로 열면 빈 탭이 남으므로 현재 탭에서 메일 앱을 띄움
  const isMail = link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      onClick={handleClick}
      className="relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-14 py-[18px] text-[15px] font-semibold shadow-[0_1px_2px_rgba(120,70,40,0.04),0_10px_30px_-16px_rgba(120,70,40,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,70,40,0.05),0_14px_34px_-16px_rgba(120,70,40,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 active:scale-[0.99] motion-safe:hover:-translate-y-px dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_10px_30px_-16px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      {/* 제목은 카드 정중앙, 클릭 수는 오른쪽 끝에 고정 */}
      <span className="truncate">
        {link.emoji && (
          <span aria-hidden="true" className="mr-2">
            {link.emoji}
          </span>
        )}
        {link.title}
      </span>
      {count !== undefined && (
        <span className="absolute right-6 text-xs font-normal text-stone-400 dark:text-stone-500">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
