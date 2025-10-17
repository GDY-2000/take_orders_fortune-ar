import alovaInstance from '../core/instance'
import type { ApiResponse } from '../type/common'

export function getHomeInfo(data?: any) {
  return alovaInstance.Get<ApiResponse>('card/index/index', data)
}
