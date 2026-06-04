import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '진료 예약 도우미 | 서울 중앙 의원',
  description: 'AI 기반 진료 예약 자동화 시스템',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
