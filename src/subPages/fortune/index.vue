<script setup lang="ts">
import { ttsVoice } from '@/api/modules/fortune'

const { error: showError } = useGlobalToast()
definePage({
  name: 'collect-red-envelope',
  style: {
    navigationBarTitleText: '领取红包',
  },
})

const voiceText = ref('')

function submit() {
  if (!voiceText.value) {
    showError({
      msg: '请填写内容',
    })
  }
  else {
    ttsVoice({
      text: voiceText.value,
    }).then((result) => {
      console.log('result: ', result)
    }).catch((err) => {
      console.log('err: ', err)
    })
  }
}
</script>

<template>
  <view class="global-page">
    <view class="box-border h-full flex flex-col p-3">
      <view class="flex-1" />
      <view>
        <view class="overflow-hidden rounded-2">
          <wd-textarea v-model="voiceText" clearable show-word-limit :maxlength="200" placeholder="请填写内容" />
        </view>
        <view class="mt-2 rounded-2 bg-white">
          <view class="h-8 w-full flex justify-center">
            <wd-img v-if="true" custom-class="h-8 w-1/3" mode="widthFix" src="https://test-1313215796.cos.ap-beijing.myqcloud.com/fortune-ar/voice.png" :enable-preview="true" />
            <wd-img v-else custom-class="h-8 w-1/3" mode="widthFix" src="https://test-1313215796.cos.ap-beijing.myqcloud.com/fortune-ar/voice.gif" :enable-preview="true" />
          </view>

          <wd-button type="primary" block @click="submit">
            提交
          </wd-button>
        </view>
      </view>
    </view>
  </view>
</template>
