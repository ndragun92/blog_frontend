import { createConfigForNuxt } from '@nuxt/eslint-config/flat'
import prettier from 'eslint-config-prettier'

export default createConfigForNuxt().append(prettier, {
  files: ['app/components/Logo.vue'],
  rules: { 'vue/multi-word-component-names': 'off' },
})
