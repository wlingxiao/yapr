<template>
  <div :style="{ width: `280px` }">
    <UCard>
      <template #header>
        <div class="flex justify-between w-full">
          <span>{{ item.title }}</span>
          <span>#{{ item.rank }}</span>
        </div>
      </template>
      <OuterLink :href="outerUrl" class="relative flex justify-center">
        <img :src="illustUrl" :alt="item.title" />

        <!-- 浏览数和点赞数 -->
        <div class="absolute bottom-0 left-0 flex justify-between w-full">
          <UButton icon="i-lucide-eye" size="xs" color="neutral" variant="link">
            {{ item.view_count }}
          </UButton>
          <UButton icon="i-lucide-thumbs-up" size="xs" color="neutral" variant="link">
            {{ item.rating_count }}
          </UButton>
        </div>
      </OuterLink>
      <template #footer>
        <!-- Tag -->
        <div class="flex flex-wrap gap-0.5">
          <OuterLink v-for="i of item.tags" :key="i" :href="tagUrl(i)">
            <UBadge color="primary" size="sm">{{ i }}</UBadge>
          </OuterLink>
        </div>

        <OuterLink :href="userUrl">
          <div class="mt-3 flex justify-between">
            <UTooltip :text="item.user_name">
              <UAvatar size="md" :alt="item.user_name" :src="profileImageUrl" />
            </UTooltip>
            <div class="flex flex-col text-xs">
              <span>{{ uploadTime }}</span>
              <span>{{ item.width }}*{{ item.height }}</span>
            </div>
          </div>
        </OuterLink>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { type RankingItem } from '../api'
import dayjs from 'dayjs'
import { inject, type Ref, computed } from 'vue'

const props = defineProps<{ item: RankingItem }>()
const imageProxy = inject<Ref<string>>('imageProxy')

const uploadTime = dayjs.unix(props.item.illust_upload_timestamp).format('YYYY-MM-DD')
const outerUrl = `https://www.pixiv.net/en/artworks/${props.item.illust_id}`
const profileImageUrl = computed(() => {
  return props.item.profile_img.replace('https://i.pximg.net', imageProxy.value)
})
const illustUrl = computed(() => {
  return props.item.url.replace('https://i.pximg.net', imageProxy.value)
})

// const illustUrl = props.item.url.replace('i.pximg.net', imageProxy)
// const illustUrl = '/a.png'
const userUrl = `https://www.pixiv.net/en/users/${props.item.user_id}`

function tagUrl(tag: string): string {
  return `https://www.pixiv.net/en/tags/${tag}/artworks`
}
</script>
