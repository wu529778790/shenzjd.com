import type { SeoMeta } from '../types'

/**
 * 手动 SEO 覆盖表（键 = 帖子 ID，即 `/posts/<id>` 里的 id）。
 *
 * 自动推导的标题与摘要来自频道原文，个别帖子会和真实搜索意图错位。
 * 这里只做定点修正，不承担日常正文维护；清空即回到自动推导。
 */
export const POST_SEO_OVERRIDES: Record<string, SeoMeta> = {
  /**
   * GSC 2026-10-18~11-14：「品技」「品技论坛」「品技論壇」「品技网」「tekqart」
   * 合计 1336 展现 / 11 点击 / CTR 0.8% / 平均排名 6.3——全站最大漏损页。
   * 原自动标题是「…全攻略」长句，而这类查询要的是「地址/入口」，
   * 标题与摘要对齐意图后才有机会吃到排名 6 的点击。
   */
  3835: {
    title: '品技论坛（Tekqart）入口地址与 NS 游戏资源说明',
    text: '品技论坛 tekqart.org 是 Switch（NS）游戏资源分享社区，提供免费 NS 游戏下载与解锁资源。本页收录该论坛的最新入口地址，可直接跳转访问。',
  },
  /**
   * GSC 2026-11-29~12-26 一批「有曝光、排名 6-9、CTR 0-3%」的品牌词页：
   * 频道原文首行是功能描述（「谷歌扫码验证降级扩展」），不含用户实际搜索的
   * 产品名/域名（「google qr 自动降级短信助手」「telemetrycleaner」），
   * 或正文太短导致摘要退回站点兜底文案。逐条把标题对齐搜索词、补齐摘要。
   */
  9472: {
    title: '白鸟社官网入口 bainiaoshe.com：免费在线看番、漫画与轻小说',
    text: '白鸟社（bainiaoshe.com）是在线动漫、漫画与轻小说阅读网站，免费无广告，邮箱注册后可在电脑看番、手机看漫画，支持搜索分类、收藏与进度同步。',
  },
  2184: {
    title: 'Sleazy Fork（sleazyfork.org）：成人脚本、油猴用户脚本大全',
    text: 'Sleazy Fork（sleazyfork.org）是收录成人向用户脚本的站点，提供成人版油猴（Tampermonkey）脚本安装，可在浏览器中直接安装使用。',
  },
  7587: {
    title: '非线性列车官网入口 h.juij.fun：DLC 解锁、汉化与 Steam 折扣资源',
    text: '非线性列车（h.juij.fun）是游戏资源分享平台，提供正版游戏 DLC 解锁补丁、汉化资源、Steam/Epic 等平台折扣与限免信息，以及 OptiScaler、DLSS/FSR 等画质增强插件。',
  },
  9165: {
    title: 'Google QR 自动降级短信助手：谷歌扫码验证降级回短信验证码的 Chrome 扩展',
    text: 'Google QR SMS Helper 是开源 Chrome 扩展，可将 Google 桌面端强制的手机扫码验证降级回传统 6 位短信验证码流程，附 GitHub 仓库与安装说明。',
  },
  9740: {
    title: 'PikPak 增强大师（PikPak Enhancement Master）网页端增强脚本',
    text: 'PikPak 增强大师是适用于 PikPak 网页端的开源油猴增强脚本，桌面与移动设备均可用，附 GitHub 仓库与脚本安装地址。',
  },
  7898: {
    title: '皮卡丘的音乐站：开源免费在线音乐聚合搜索与播放工具',
    text: '皮卡丘的音乐站是开源免费的在线音乐搜索播放工具，聚合网易云音乐、QQ音乐、酷我、JOOX 等平台歌曲，支持在线试听、动态歌词与自定义播放列表。',
  },
  9070: {
    title: '小浣熊阅读（legado-ios）：免费开源 iOS/iPadOS 小说阅读器',
    text: '小浣熊阅读（legado-ios）是免费开源的 iOS/iPadOS 小说与电子书阅读器，基于 Swift/SwiftUI 开发，优先兼容阅读（Legado）书源，附 GitHub 项目地址。',
  },
  5913: {
    title: 'AiMaMi（aimami）：OpenAI Codex 开源桌面伴侣工具',
    text: 'AiMaMi（aimami）是专为 OpenAI Codex 打造的开源桌面伴侣工具，统一管理多文件中的账号、路由、会话与本地配置，支持多账号切换、插件市场与图片生成。',
  },
  9473: {
    title: 'GeZi 鸽子下载（gezi下载）：夸克、UC、阿里云盘、迅雷四网盘下载器',
    text: '鸽子下载（GeZi）是 Windows 桌面端四网盘下载器，支持夸克、UC、阿里云盘、迅雷云盘，可解析分享链接获取直链，支持多线程下载、边下边播、断点续传与多账号管理。',
  },
  9478: {
    title: 'Filament（play.liyue.io）：在线丝袜物理模拟互动网页',
    text: 'Filament 是在线互动网页，可用鼠标或手指拖动虚拟丝袜，观察布料拉伸、变形与破洞效果，支持切换材质、调整拉伸参数，并带有声音与触觉反馈。',
  },
  9059: {
    title: 'TelemetryCleaner：基于 Shizuku 的国产安卓隐私模块清理工具',
    text: 'TelemetryCleaner 是开源 Android 应用，基于 Shizuku 检测并管理国产安卓系统预装的隐私数据收集模块（如 SystemHelper、RegService 等），附 GitHub 地址。',
  },
  7598: {
    title: 'newBV：重构版 B 站第三方 Android TV 客户端',
    text: 'newBV 是基于 BV 重构的哔哩哔哩第三方 Android TV 客户端，采用 Jetpack Compose 开发，支持 Android 5.0 及以上，中国大陆地区不可用。',
  },
  8857: {
    title: '视野 Live（shijiao.xingpaste.com）：演唱会座位视角模拟网站',
    text: '视野 Live 是在线演唱会座位视角模拟网站，选好场馆和座位区域后，可通过 3D 视角提前查看坐在该位置看到的舞台效果。',
  },
}

export function getPostSeoOverride(id: string): SeoMeta | undefined {
  return Object.hasOwn(POST_SEO_OVERRIDES, id) ? POST_SEO_OVERRIDES[id] : undefined
}
