<template>
  <UApp :toaster="{ position: 'bottom-right', duration: 1000 }">
    <UHeader class="mb-5" title="YAPR">
      <UNavigationMenu :items="items" />
    </UHeader>
    <UContainer class="bg-white shadow">
      <RouterView />
    </UContainer>
    <UFooter class="bg-white mt-5">
      <div>1212</div>
    </UFooter>
  </UApp>
</template>

<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'
import type { NavigationMenuItem } from '@nuxt/ui'
const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => {
  const mode = route.query.mode
  return [
    {
      label: 'Daily',
      to: '/?mode=daily',
      active: mode == undefined || mode == 'daily',
    },
    {
      label: 'Weekly',
      to: '/?mode=weekly',
      active: mode == 'weekly',
    },
    {
      label: 'Monthly',
      to: '/?mode=monthly',
      active: mode == 'monthly',
    },
    {
      label: 'Rookie',
      to: '/?mode=rookie',
      active: mode == 'rookie',
    },
  ]
})
</script>
