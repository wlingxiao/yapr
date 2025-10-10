<template>
  <div :style="{ width: `240px` }">
    <UCard>
      <template #header>
        <div class="flex justify-between w-full">
          <span>{{ item.title }}</span>
          <span>#{{ item.rank }}</span>
        </div>
      </template>
      <OuterLink :href="outerUrl" class="relative">
        <img src="/Snipaste_2025-10-10_16-07-32.png" :alt="item.title" />
        <div class="absolute bottom-2.5 left-2.5 flex">
          <UButton icon="i-lucide-eye" size="md" color="neutral" variant="link">
            {{ item.view_count }}
          </UButton>
        </div>
        <div class="absolute bottom-2.5 right-2.5 flex">
          <UButton icon="i-lucide-thumbs-up" size="sm" color="neutral" variant="link">
            {{ item.rating_count }}
          </UButton>
        </div>
      </OuterLink>
      <template #footer>
        <div>
          <UBadge color="neutral" size="sm" v-for="i of item.tags" :key="i">{{ i }}</UBadge>
        </div>
        <div class="mt-3 flex justify-between">
          <UTooltip :text="item.user_name">
            <UAvatar size="md" :alt="item.user_name" src="/Snipaste_2025-10-10_16-17-15.png" />
          </UTooltip>
          <div class="flex flex-col text-xs">
            <span>10-08</span>
            <span>{{ item.width }}*{{ item.height }}</span>
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { type RankingItem } from '../api'

const props = defineProps<{ item: RankingItem }>()
const outerUrl = `https://www.pixiv.net/en/artworks/${props.item.illust_id}`
</script>
