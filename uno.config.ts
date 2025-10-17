import { presetUni } from '@uni-helper/unocss-preset-uni'
import {
  defineConfig,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  // 新增 rules 数组，放入自定义工具类规则
  rules: [
    // 自定义 global-page 类，对应目标 height 计算样式
    ['global-bar', {
      height: 'calc(100vh - var(--window-top) - 50px - var(--window-bottom))',
    }],
    ['global-page', {
      height: 'calc(100vh - var(--window-top) - var(--window-bottom))',
    }],
  ],
  presets: [
    presetUni({
      attributify: {
        prefixedOnly: true,
      },
    }),
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
      // HBuilderX 必须针对要使用的 Collections 做异步导入
      // collections: {
      //   carbon: () => import('@iconify-json/carbon/icons.json').then(i => i.default),
      // },
    }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
