<template>
  <div class="flex flex-col items-center">
    <div v-show="isFetching">Loading</div>

    <!-- 日期选择 -->
    <div class="mt-5">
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

    <!-- 内容 -->
    <div class="w-full">
      <div v-masonry item-selector=".item" column-width=".item" gutter="30" v-if="data">
        <IllustCard
          v-masonry-tile
          class="item mt-5"
          v-for="i of data.contents"
          :key="i.illust_id"
          :item="i"
        />
      </div>
    </div>

    <div class="my-10">
      <UPagination v-model:page="pageRef" :total="100" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CalendarDate } from '@internationalized/date'
import { getLocalTimeZone, today } from '@internationalized/date'
import { useFetch, OnFetchErrorContext } from '@vueuse/core'

import { type RankingResult } from '../api'
import { useRoute } from 'vue-router'
import dayjs from 'dayjs'

const maxDate = today(getLocalTimeZone()).subtract({ days: -31 })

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

const toast = useToast()

const { data, isFetching } = useFetch(url, {
  refetch: true,
  onFetchError(ctx: OnFetchErrorContext) {
    if (ctx.response && ctx.response.status !== 200) {
      toast.add({
        title: 'Error',
        description: ctx.error.message,
        color: 'error',
      })
    }
    return ctx
  },
})
  .get()
  .json<RankingResult>()
</script>
