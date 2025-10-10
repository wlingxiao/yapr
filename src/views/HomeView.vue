<template>
  <main class="flex justify-center flex-col">
    <UFieldGroup>
      <UButton to="/?mode=daily" color="primary" variant="link">Daily</UButton>
      <UButton to="/?mode=weekly" color="primary" variant="link">Weekly</UButton>
      <UButton to="/?mode=monthly" color="primary" variant="link">Monthly</UButton>
      <UButton to="/?mode=rookie" color="primary" variant="link">Rookie</UButton>
    </UFieldGroup>
    <UFieldGroup>
      <UButton color="primary" @click="() => changeDay(-1)">前一天</UButton>
      <UPopover mode="click" arrow>
        <UButton color="neutral" variant="subtle" icon="i-lucide-calendar">
          {{ selectedDateRef }}
        </UButton>
        <template #content>
          <UCalendar v-model="selectedDateRef" />
        </template>
      </UPopover>
      <UButton color="primary" @click="() => changeDay(1)">后一天</UButton>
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
import { computed, ref, watchEffect } from 'vue'
import type { CalendarDate } from '@internationalized/date'
import { useFetch } from '@vueuse/core'
import { type RankingResult } from '../api'
import { useRoute, useRouter } from 'vue-router'

const selectedDateRef = ref<CalendarDate | null>(null)
const pageRef = ref<number>(1)
const route = useRoute()
const router = useRouter()

watchEffect(() => {
  router.push({ path: '/?1', query: { page: pageRef.value, date: selectedDateRef.value } })
})

function changeDay(day: number) {
  pageRef.value = 1
  selectedDateRef.value = selectedDateRef.value?.add({ days: day })
}

const url = computed(() => {
  let baseUrl = '/ranking.json?format=json&content=illust'
  const query = route.query
  if (query.mode) {
    baseUrl += `&mode=${query.mode}`
  }
  if (query.page) {
    baseUrl += `&page=${query.page}`
  }
  if (query.date) {
    baseUrl += `&p=${query.date}`
  }
  return baseUrl
})

const { data } = useFetch(url, { refetch: true }).get().json<RankingResult>()
</script>
