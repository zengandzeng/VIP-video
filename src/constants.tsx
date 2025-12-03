import { ParsingLine, SiteInfo } from './types';
import { MonitorPlay, Tv, Zap, Film, Video, Globe, Smartphone, Cast } from 'lucide-react';
import React from 'react';

// Real working parsing lines based on the user's request + simulated VIP lines
export const PARSING_LINES: ParsingLine[] = [
  { id: 'l1', name: '通用线路一 (推荐)', url: 'https://jx.xmflv.com/?url=', speed: 'Fast' },
  { id: 'l2', name: '通用线路二 (稳定)', url: 'https://jx.xmflv.cc/?url=', speed: 'Fast' },
  { id: 'l3', name: 'M3U8专用线路', url: 'https://jx.hls.one/?url=', speed: 'Normal' },
  { id: 'l4', name: 'B站/动漫线路', url: 'https://jx.dmflv.cc/?url=', speed: 'Fast' },
  { id: 'l5', name: '备用线路五', url: 'https://jx.77flv.cc/?url=', speed: 'Normal' },
  { id: 'l6', name: '备用线路六', url: 'https://jx.nnxv.cn/tv.php?url=', speed: 'Slow' },
  { id: 'l7', name: '云解析七', url: 'https://yparse.ik9.cc/index.php?url=', speed: 'Normal' },
  { id: 'vip1', name: '👑 会员极速专线 A', url: 'https://jx.nnsvip.cn/?url=', isVipOnly: true, speed: 'Fast' },
  { id: 'vip2', name: '👑 会员4K纯净线', url: 'https://jiexi.789jiexi.com/?url=', isVipOnly: true, speed: 'Fast' },
];

export const SUPPORTED_SITES: SiteInfo[] = [
  { name: '爱奇艺', url: 'https://www.iqiyi.com/', iconColor: 'text-green-500' },
  { name: '腾讯视频', url: 'https://v.qq.com/', iconColor: 'text-blue-500' },
  { name: '优酷', url: 'https://www.youku.com/', iconColor: 'text-blue-400' },
  { name: '芒果TV', url: 'https://www.mgtv.com/', iconColor: 'text-orange-500' },
  { name: '哔哩哔哩', url: 'https://www.bilibili.com/', iconColor: 'text-pink-400' },
  { name: '搜狐视频', url: 'https://tv.sohu.com/', iconColor: 'text-red-500' },
];

export const ICONS = {
    MonitorPlay, Tv, Zap, Film, Video, Globe, Smartphone, Cast
};