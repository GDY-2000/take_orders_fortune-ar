import alovaInstance from '../core/instance'
import type { ApiResponse } from '../type/common'

export function ttsVoice(data?: any) {
  // lovaInstance.Get<ApiResponse>('card/card/cardlist', { params: data })
  const config = {
    headers: {
      'X-Api-App-Id': 'api-key-20251017105318',
      'X-Api-Access-Key': 'db5f2191-fb0d-46c7-b86f-1486be13ef98',
      'X-Api-Resource-Id': 'seed-tts-2.0',
    },
  }
  const params = {
    req_params: {
      text: data.text,
      speaker: 'S_vXdghfJH1',
      model: 'seed-tts-2.0',
      audio_params: {
        format: 'mp3',
        sample_rate: 24000,
      },
    },
  }
  return alovaInstance.Post<ApiResponse>('https://openspeech.bytedance.com/api/v3/tts/unidirectional', params, config)
}
