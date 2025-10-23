<template>
  <section id="servicos" class="section" v-reveal>
    <div class="container">
      <h2 class="section-title">Serviços</h2>
      <p class="section-sub">Qualidade em cada detalhe — do clássico ao moderno.</p>
      <div class="grid-3">
        <div class="card" v-reveal="100">
          <h3>Corte Masculino</h3>
          <p class="section-sub">Tesoura e máquina, finalização profissional.</p>
          <p class="price">R$ 45</p>
        </div>
        <div class="card" v-reveal="200">
          <h3>Barba Completa</h3>
          <p class="section-sub">Desenho, navalha e toalha quente.</p>
          <p class="price">R$ 35</p>
        </div>
        <div class="card" v-reveal="300">
          <h3>Combo Corte + Barba</h3>
          <p class="section-sub">Experiência completa com desconto.</p>
          <p class="price">R$ 70</p>
        </div>
      </div>
      <div class="grid-3" style="margin-top:16px">
        <div class="card" v-reveal="100">
          <h3>Acabamento</h3>
          <p class="section-sub">Linha, costeleta e pescoço.</p>
          <p class="price">R$ 20</p>
        </div>
        <div class="card" v-reveal="200">
          <h3>Camuflagem</h3>
          <p class="section-sub">Disfarce de fios brancos.</p>
          <p class="price">R$ 60</p>
        </div>
        <div class="card" v-reveal="300">
          <h3>Sobrancelha</h3>
          <p class="section-sub">Limpeza e alinhamento.</p>
          <p class="price">R$ 15</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>
