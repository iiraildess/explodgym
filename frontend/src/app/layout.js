import "./globals.css";

export const metadata = {
  title: {
    default: "Explod Gym | Academias em Floriano - PI",
    template: "Explod Gym | %s",
  },
  description:
    "Academias Explod Gym e Explod Gym 3 em Floriano - PI. Musculação, estrutura de ponta e horários flexíveis. Unidades no Cancela e no Centro.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Oswald:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
