// 网站文字和导航在这里修改；颜色、圆角和字体在 src/styles/theme.css 修改。
export const site = {
  title: '不怡大人的个人网站',
  author: '不怡大人',
  description: '记录学习的收获，也收藏生活里小小的美好。这里是不怡大人的个人网站。',
  url: 'https://unhappylord.github.io',
  github: 'https://github.com/unhappylord',
  motto: '慢慢学习，好好生活。',
};

export const categories = ['学习笔记', '生活记录'] as const;
export const navigation = [
  { label: '首页', href: '/' },
  { label: '文章归档', href: '/archive/' },
  { label: '关于我', href: '/about/' },
];
