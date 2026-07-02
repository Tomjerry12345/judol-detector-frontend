import './globals.css'

export const metadata = {
  title: 'JudolScan — Judol Link Detector',
  description: 'Context-Aware ML detector untuk mendeteksi situs judi online',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
