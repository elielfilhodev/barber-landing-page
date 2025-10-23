// Nuxt 3 configuration for Eliel's Barber landing page
export default defineNuxtConfig({
  pages: true,
  app: {
    head: {
      title: "Eliel Barber - Estilo e Precisão",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Barbearia do Eliel – cortes clássicos e modernos, barba e cuidados masculinos. Agende já seu horário!" },
        { name: "theme-color", content: "#111827" },
        { property: "og:title", content: "Eliel Barber - Estilo e Precisão" },
        { property: "og:description", content: "Cortes clássicos e modernos, barba e cuidados masculinos. Agende já!" },
        { property: "og:type", content: "website" }
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap" },
        { rel: "icon", href: "/favicon.ico" }
      ],
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Barbershop",
            name: "Eliel Barber",
            image: ["/social-card.png"],
            description: "Barbearia – cortes clássicos e modernos, barba e cuidados masculinos.",
            url: "https://example.com",
            telephone: "+55 83 99999-9999",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rua Exemplo, 123",
              addressLocality: "João Pessoa",
              addressRegion: "PB",
              postalCode: "00000-000",
              addressCountry: "BR"
            },
            openingHours: ["Mo-Fr 09:00-19:00", "Sa 09:00-14:00"],
            priceRange: "$$"
          })
        }
      ]
    }
  },
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2024-09-01"
});
