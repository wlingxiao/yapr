<template>
  <main class="flex justify-center flex-col">
    <div class="flex justify-center mt-5">
      <UFieldGroup>
        <UButton to="/?mode=daily" color="primary" variant="link">Daily</UButton>
        <UButton to="/?mode=weekly" color="primary" variant="link">Weekly</UButton>
        <UButton to="/?mode=monthly" color="primary" variant="link">Monthly</UButton>
        <UButton to="/?mode=rookie" color="primary" variant="link">Rookie</UButton>
      </UFieldGroup>
    </div>
    <div class="flex justify-center mt-5">
      <UFieldGroup>
        <UButton color="primary" @click="() => changeDay(-1)">前一天</UButton>
        <UPopover mode="click" arrow>
          <UButton color="neutral" variant="subtle" icon="i-lucide-calendar">
            {{ selectedDateRef ?? 'Select a date' }}
          </UButton>
          <template #content>
            <UCalendar v-model="selectedDateRef" :max-value="maxDate" />
          </template>
        </UPopover>
        <UButton color="primary" @click="() => changeDay(1)">后一天</UButton>
      </UFieldGroup>
    </div>
    <div
      class="bg-white p-[30px]"
      v-masonry
      item-selector=".item"
      column-width=".item"
      gutter="30"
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
    <div class="flex justify-center my-10">
      <UPagination v-model:page="pageRef" :total="100" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CalendarDate } from '@internationalized/date'
import { getLocalTimeZone, today } from '@internationalized/date'
import { useFetch } from '@vueuse/core'
import { type RankingResult } from '../api'
import { useRoute } from 'vue-router'
import dayjs from 'dayjs'

const maxDate = today(getLocalTimeZone()).subtract({ days: 1 })

const selectedDateRef = ref<CalendarDate | undefined>(undefined)

const pageRef = ref<number>(1)
const route = useRoute()

function changeDay(day: number) {
  pageRef.value = 1
  selectedDateRef.value = selectedDateRef.value?.add({ days: day })
}

const url = computed(() => {
  let baseUrl = '/api/ranking.php?format=json&content=illust'
  const query = route.query
  if (query.mode) {
    baseUrl += `&mode=${query.mode}`
  }
  if (pageRef.value) {
    baseUrl += `&p=${pageRef.value}`
  }
  if (selectedDateRef.value) {
    const dateStr = dayjs(selectedDateRef.value.toDate(getLocalTimeZone())).format('YYYYMMDD')
    baseUrl += `&date=${dateStr}`
  }
  return baseUrl
})

const { data } = useFetch(url, { refetch: true }).get().json<RankingResult>()
</script>
