<template>
  <header class="nav">
    <div class="container nav-inner">
      <a href="#top" class="brand">
        <span class="brand-badge">E</span>
        <span>Eliel Barber</span>
      </a>
      <!-- Desktop nav -->
      <nav class="row nav-desktop" aria-label="Seções">
        <a href="#servicos" @click="close">Serviços</a>
        <a href="#galeria" @click="close">Galeria</a>
        <a href="#precos" @click="close">Preços</a>
        <a href="#avaliacoes" @click="close">Avaliações</a>
        <a href="#contato" class="chip" @click="close">Agendar</a>
      </nav>

      <!-- Mobile toggle -->
      <button class="menu-toggle" aria-label="Abrir menu" :aria-expanded="open ? 'true' : 'false'" @click="open = !open">
        <span :class="['bar', open && 'open']"></span>
        <span :class="['bar', open && 'open']"></span>
        <span :class="['bar', open && 'open']"></span>
      </button>
    </div>
    <!-- Mobile panel -->
    <Transition name="slide">
      <nav v-if="open" class="mobile-panel" aria-label="Seções mobile">
        <a href="#servicos" @click="close">Serviços</a>
        <a href="#galeria" @click="close">Galeria</a>
        <a href="#precos" @click="close">Preços</a>
        <a href="#avaliacoes" @click="close">Avaliações</a>
        <a href="#contato" class="chip" @click="close">Agendar</a>
      </nav>
    </Transition>
  </header>
  <div class="floating-cta">
    <a class="btn" :href="whatsUrl" target="_blank" rel="noopener">
      💬 WhatsApp
    </a>
    <a class="btn btn-outline" href="#contato">Agendar agora</a>
  </div>
  <span id="top" />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const close = () => (open.value = false)

const phone = "+5583999999999" // exemplo; substitua pelo real
const message = encodeURIComponent("Olá, Eliel! Gostaria de agendar um horário.")
const whatsUrl = `https://wa.me/${phone}?text=${message}`
</script>
