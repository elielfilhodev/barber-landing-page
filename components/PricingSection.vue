<template>
  <section id="precos" class="section" v-reveal>
    <div class="container">
      <h2 class="section-title">Planos e Preços</h2>
      <p class="section-sub">Escolha o que combina com você.</p>
      <div class="grid-3">
        <div class="card" v-reveal>
          <h3>Essencial</h3>
          <ul class="list">
            <li><span class="check">✓</span>Corte masculino</li>
            <li><span class="check">✓</span>Finalização</li>
          </ul>
          <p class="price" style="margin-top:10px">R$ 45</p>
        </div>
        <div class="card" style="border-color:#334155" v-reveal="100">
          <h3>Premium</h3>
          <ul class="list">
            <li><span class="check">✓</span>Corte + Barba</li>
            <li><span class="check">✓</span>Hidratação</li>
          </ul>
          <p class="price" style="margin-top:10px">R$ 90</p>
        </div>
        <div class="card" v-reveal="200">
          <h3>Mensal</h3>
          <ul class="list">
            <li><span class="check">✓</span>4 cortes/mês</li>
            <li><span class="check">✓</span>Desconto em serviços</li>
          </ul>
          <p class="price" style="margin-top:10px">R$ 160</p>
        </div>
      </div>
      <div style="margin-top:18px" v-reveal="300">
        <a :href="whatsUrl" target="_blank" rel="noopener" class="btn">Agendar agora</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const phone = "+5583999999999"
const message = encodeURIComponent("Quero saber mais sobre os planos.")
const whatsUrl = `https://wa.me/${phone}?text=${message}`
</script>
