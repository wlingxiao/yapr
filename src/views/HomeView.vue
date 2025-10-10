<template>
  <main class="flex justify-center flex-col">
    <UFieldGroup>
      <UButton color="secondary" @click="() => changeDay(-1)">前一天</UButton>
      <UPopover mode="click" arrow>
        <UButton color="neutral" variant="subtle" icon="i-lucide-calendar">
          {{ selectedDateRef }}
        </UButton>
        <template #content>
          <UCalendar v-model="selectedDateRef" />
        </template>
      </UPopover>
      <UButton color="secondary" @click="() => changeDay(1)">后一天</UButton>
    </UFieldGroup>
    <div
      class="bg-white p-[20px]"
      v-masonry
      item-selector=".item"
      column-width=".item"
      gutter="10"
      v-if="data"
    >
      <IllustCard
        v-masonry-tile
        class="item mt-5"
        v-for="i of data.contents"
        :key="i.illust_id"
        :item="i"
      />
    </div>
    <div v-else>Loading</div>
    <div>
      <UPagination v-model:page="pageRef" :total="100" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CalendarDate } from '@internationalized/date'
import { useFetch } from '@vueuse/core'
import { type RankingResult } from '../api'

const selectedDateRef = ref<CalendarDate | null>(null)
const pageRef = ref<number>(1)

function changeDay(day: number) {
  pageRef.value = 1
  selectedDateRef.value = selectedDateRef.value?.add({ days: day })
}

const url = computed(() => {
  const baseUrl = `/ranking.json?format=json&content=illust&mode=daily&p=${pageRef.value}`
  if (!selectedDateRef.value) {
    return baseUrl
  }
  return `${baseUrl}&date=${selectedDateRef.value}`
})

const { data } = useFetch(url, { refetch: true }).get().json<RankingResult>()
</script>
