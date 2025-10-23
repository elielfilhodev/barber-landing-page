import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay
      el.classList.add('reveal')
      if (delay) el.setAttribute('data-reveal-delay', String(delay))

      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 })

      io.observe(el)
    }
  })
})

