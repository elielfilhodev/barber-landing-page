<template>
  <section id="galeria" class="section" v-reveal>
    <div class="container">
      <h2 class="section-title">Galeria</h2>
      <p class="section-sub">Alguns resultados recentes do nosso trabalho.</p>
      <div class="gallery">
        <img v-reveal src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=800&auto=format&fit=crop" alt="Corte masculino 1" />
        <img v-reveal="100" src="https://cdn.pixabay.com/photo/2023/09/15/04/26/barber-8254067_1280.jpg" alt="Corte masculino 2" />
        <img v-reveal="200" src="https://cdn.pixabay.com/photo/2023/09/15/04/25/fashion-8254063_1280.jpg" alt="Barba desenhada" />
        <img v-reveal="300" src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop" alt="Acabamento navalha" />
        <img v-reveal src="https://cdn.pixabay.com/photo/2020/05/24/02/00/barber-shop-5212059_1280.jpg" alt="Fade baixo" />
        <img v-reveal="100" src="https://cdn.pixabay.com/photo/2020/05/14/12/37/barber-5194406_1280.jpg" alt="Fade alto" />
        <img v-reveal="200" src="https://media.istockphoto.com/id/1365608023/pt/foto/shot-of-a-handsome-young-barber-standing-alone-in-his-salon.webp?s=612x612&w=is&k=20&c=OS8YqodVb55rmOoViKpBgXbTH8DIwXZybMlak8Ua0rw=" alt="Corte moderno" />
        <img v-reveal="300" src="https://cdn.pixabay.com/photo/2019/02/25/13/35/barber-4019672_1280.jpg" alt="Produto aplicado" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>
