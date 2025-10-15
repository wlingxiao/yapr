<template>
  <UApp :toaster="{ position: 'bottom-right', duration: 3000 }">
    <UHeader class="mb-5" title="YAPR">
      <UNavigationMenu :items="items" />
      <template #right>
        <UFieldGroup>
          <UInput
            type="text"
            v-model="imageProxyRef"
            :placeholder="`图片代理: ${imageProxyProvideRef}`"
          />
          <UButton color="primary" @click="modifyImageProxy">修改</UButton>
        </UFieldGroup>
      </template>
    </UHeader>

    <UMain>
      <UContainer class="bg-white shadow">
        <RouterView />
      </UContainer>
    </UMain>

    <UFooter class="bg-white mt-5">
      <template #left>
        <p class="text-muted text-sm">VERSION: {{ gitCommitHash }}</p>
      </template>

      <UNavigationMenu :items="bottomNavLinks" variant="link" />

      <template #right>
        <UButton
          icon="i-simple-icons:github"
          color="neutral"
          variant="ghost"
          to="https://github.com/wlingxiao/yapr"
          target="_blank"
          aria-label="GitHub"
        />
      </template>
    </UFooter>
  </UApp>
</template>

<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import { computed, ref, provide } from 'vue'
import type { NavigationMenuItem } from '@nuxt/ui'
import { gitCommitHash } from '@/utils'
import { useLocalStorage } from '@vueuse/core'

const defaultImageProxy = 'https://i.yuki.sh'
const route = useRoute()
const imageProxyProvideRef = useLocalStorage<string>('image-proxy', defaultImageProxy)
const imageProxyRef = ref<string | undefined>()

provide('imageProxy', imageProxyProvideRef)

function modifyImageProxy() {
  let value = imageProxyRef.value
  if (!value) {
    value = defaultImageProxy
  }

  if (value.startsWith('http')) {
    imageProxyProvideRef.value = value
  } else {
    imageProxyProvideRef.value = 'https://' + value
  }
}

const items = computed<NavigationMenuItem[]>(() => {
  const mode = route.query.mode
  return [
    {
      label: 'Daily',
      to: '/?mode=daily',
      active: mode === undefined || mode === 'daily',
    },
    {
      label: 'Weekly',
      to: '/?mode=weekly',
      active: mode === 'weekly',
    },
    {
      label: 'Monthly',
      to: '/?mode=monthly',
      active: mode === 'monthly',
    },
    {
      label: 'Rookie',
      to: '/?mode=rookie',
      active: mode === 'rookie',
    },
  ]
})

const bottomNavLinks: NavigationMenuItem[] = [
  {
    label: 'Simple Tools',
    to: 'https://go.nuxt.com/figma-ui',
    target: '_blank',
  },
]
</script>
