<template>
  <section id="avaliacoes" class="section" v-reveal>
    <div class="container">
      <h2 class="section-title">Avaliações</h2>
      <p class="section-sub">A opinião de quem já passou por aqui.</p>
      <div class="grid-3">
        <figure class="card" v-reveal>
          <blockquote>“Melhor barbearia da cidade! Atendimento excelente e corte impecável.”</blockquote>
          <figcaption style="margin-top:10px; color:#cbd5e1">— Gustavo M.</figcaption>
        </figure>
        <figure class="card" v-reveal="100">
          <blockquote>“Horário marcado e cumprido, ambiente limpo e confortável. Recomendo.”</blockquote>
          <figcaption style="margin-top:10px; color:#cbd5e1">— Rafael P.</figcaption>
        </figure>
        <figure class="card" v-reveal="200">
          <blockquote>“A barba fica perfeita, com acabamento na navalha. Volto sempre.”</blockquote>
          <figcaption style="margin-top:10px; color:#cbd5e1">— Daniel S.</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>
