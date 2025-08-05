export const metadata = {
  title: 'SalvaStore - Your All In One Store',
  description: 'Full Functioning ShoppingUi',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
