<template>
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <div class="row" style="margin-bottom:12px">
          <span class="chip" v-reveal>✂️ Estilo • Precisão • Atendimento premium</span>
        </div>
        <h1 v-reveal="100">Seu novo visual começa aqui.</h1>
        <p v-reveal="200">Na Eliel Barber você encontra cortes clássicos e modernos, barba bem feita e um atendimento que respeita seu tempo e seu estilo.</p>
        <div class="hero-cta" v-reveal="300">
          <a :href="whatsUrl" target="_blank" rel="noopener" class="btn">Agendar pelo WhatsApp</a>
          <a href="#servicos" class="btn btn-outline">Conhecer serviços</a>
        </div>
        <div class="row" style="margin-top:22px" v-reveal="400">
          <div class="hero-card"><strong>⭐ 4.9</strong> (200+ avaliações)</div>
          <div class="hero-card">⏱️ Atendimento pontual</div>
          <div class="hero-card">📍 Localização central</div>
        </div>
      </div>
      <div v-reveal>
        <img src="https://media.istockphoto.com/id/1472388969/pt/foto/smiling-barber-and-customer-in-the-barbershop-watching-a-video-on-a-smartphone.webp?s=612x612&w=is&k=20&c=d0jPKFjrokRpvL3ibS2PlvW9TfAyROmw3HKuI7TrquU=" alt="Corte de cabelo masculino moderno" style="border-radius: var(--radius); border: 1px solid #1f2937;" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const phone = "+5583999999999"
const message = encodeURIComponent("Olá, Eliel! Quero agendar um horário.")
const whatsUrl = `https://wa.me/${phone}?text=${message}`
</script>
