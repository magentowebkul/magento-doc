import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { defineClientConfig } from 'vuepress/client'

import GuideScreenshot from './components/GuideScreenshot.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('GuideScreenshot', GuideScreenshot)
  },
  setup() {
    const route = useRoute()
    function placeSearch() {
      const sidebar = document.querySelector('.vp-sidebar')
      const search = document.querySelector('.vp-navbar .search-box')
      if (sidebar && search) sidebar.prepend(search)
    }
    onMounted(placeSearch)
    watch(() => route.path, placeSearch, { flush: 'post' })
  },
})
