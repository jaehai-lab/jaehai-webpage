import type { Metadata } from 'next';
import './globals.css';

import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ReactQueryProvider } from '@/app/providers';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import env from '@/config/env.json';

export const metadata: Metadata = {
  metadataBase: new URL(env.site_url),
  title: `${env.title} - 이재하 ${env.role}`,
  description:
    'MLDevOps Engineer 이재하(Jaehai)의 기술 블로그와 이력서. 인프라, Kubernetes, 모델 서빙을 다룹니다.',
  ...(env.naver_site_verification && {
    verification: { other: { 'naver-site-verification': env.naver_site_verification } },
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Header />
          <main>
            <ReactQueryProvider>{children}</ReactQueryProvider>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
