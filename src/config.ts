// 网站文字和导航在这里修改；颜色、圆角和字体在 src/styles/theme.css 修改。
export const site = {
  title: '不怡の小屋',
  author: '不怡大人',
  description: '欢迎来到不怡の小屋。',
  url: 'https://blog.unhappylord.cn',
  github: 'https://github.com/unhappylord',
  motto: '华风夏韵，洛水天依。',
};

export const categories = ['学习笔记', '生活记录'] as const;
export const navigation = [
  { label: '首页', href: '/' },
  { label: '项目', href: '/projects/' },
  { label: '文章', href: '/articles/' },
  { label: '生活', href: '/life/' },
  { label: '关于我', href: '/about/' },
];

// 替换图片时使用 public/images 下的路径；留空时使用蓝白装饰背景。
export const themeImages = {
  wallpaper: '',
  themeArt: '/images/themeArt.jpg',
  avatar: '/images/avatar.jpg',
  lifePhoto: '/images/lifePhoto.jpg',
};

// 按数组顺序循环播放；清空列表后使用上面的单张 wallpaper 或蓝白背景。
export const backgroundSlideshow = {
  images: [
    '/images/1.jpg',
    '/images/2.jpg',
    '/images/3.png',
    '/images/4.png',
    '/images/5.jpg',
    '/images/6.jpg',
    '/images/7.jpg',
    '/images/8.jpeg',
    '/images/9.jpg',
  ],
  intervalMs: 12_000,
  fadeMs: 1_500,
};
