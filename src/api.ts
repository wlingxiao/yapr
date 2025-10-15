export type RankingResult = {
  mode: string
  contents: RankingItem[]
}

export type RankingItem = {
  illust_id: number
  title: string
  url: string
  width: number
  height: number
  tags: string[]
  rank: number
  mask_reason: string | undefined
  user_name: string
  profile_img: string
  view_count: number
  illust_upload_timestamp: number
  date: string
  user_id: number
  rating_count: number
}
