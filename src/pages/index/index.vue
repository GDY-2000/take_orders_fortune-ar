<script setup lang="ts">
definePage({
  name: 'home',
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '首页',
  },
})
</script>

<template>
  <view class="global-bar">
    <view class="box-border h-full p-3">
      <view class="h-full overflow-hidden rounded-2">
        <wd-img custom-class="h-full w-full" src="https://test-1313215796.cos.ap-beijing.myqcloud.com/fortune-ar/bg.png" :enable-preview="true" />
      </view>
    </view>
  </view>
</template>
