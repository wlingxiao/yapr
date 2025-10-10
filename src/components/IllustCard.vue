<template>
  <div :style="{ width: `240px` }">
    <UCard>
      <template #header>
        {{ item.title }}
      </template>
      {{ item.rank }}
      <template #footer>
        {{ item.rating_count }}
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { type RankingItem } from '../api'

defineProps<{ item: RankingItem }>()
</script>
