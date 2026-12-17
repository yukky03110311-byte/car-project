export const metadata = { title: "【見本】株式会社エンジン", robots: { index: false } };

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
