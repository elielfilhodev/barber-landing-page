<template>
  <section id="contato" class="section" v-reveal>
    <div class="container">
      <h2 class="section-title">Agendamento e Contato</h2>
      <p class="section-sub">Fale com a gente ou solicite seu horário.</p>
      <div class="grid-3">
        <div class="card" v-reveal>
          <h3>Horários</h3>
          <ul class="list">
            <li><span class="check">✓</span>Seg a Sex — 09:00 às 19:00</li>
            <li><span class="check">✓</span>Sábado — 09:00 às 14:00</li>
            <li><span class="check">✓</span>Domingo — Fechado</li>
          </ul>
        </div>
        <div class="card" v-reveal="100">
          <h3>Localização</h3>
          <p class="section-sub">Rua Exemplo, 123 — Centro, João Pessoa/PB</p>
          <iframe class="map" title="Mapa - Eliel Barber" loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.139948697879!2d-43.209372!3d-22.902780!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f5f5f5f5f5f%3A0xaaaaaaaaaaaaaaaa!2sBarbearia!5e0!3m2!1spt-BR!2sBR!4v1680000000000"></iframe>
        </div>
        <div class="card" v-reveal="200">
          <h3>Mande uma mensagem</h3>
          <form @submit.prevent="send">
            <div style="display:grid; gap:10px">
              <input class="input" v-model="name" name="name" placeholder="Seu nome" required />
              <input class="input" v-model="phoneInput" name="phone" placeholder="Telefone / WhatsApp" required />
              <textarea class="textarea" v-model="msg" name="message" placeholder="Mensagem"></textarea>
              <button class="btn" type="submit">Enviar pelo WhatsApp</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const phoneInput = ref('')
const msg = ref('Olá! Gostaria de agendar um horário.')
const phone = "+5583999999999" // WhatsApp destino (exemplo)

function send () {
  const text = encodeURIComponent(`Olá, sou ${name.value}. ${msg.value} Meu contato: ${phoneInput.value}`)
  const url = `https://wa.me/${phone}?text=${text}`
  window.open(url, '_blank')
}
</script>
