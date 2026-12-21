// 网站文字和导航在这里修改；颜色、圆角和字体在 src/styles/theme.css 修改。
export const site = {
  title: '不怡の小屋',
  author: '不怡大人',
  description: '欢迎来到不怡の小屋。',
  url: 'https://blog.unhappylord.cn',
  github: 'https://github.com/unhappylord',
  motto: '华风夏韵，洛水天依。',
};

export const navigation = [
  { label: '首页', href: '/' },
  { label: '项目', href: '/projects/' },
  { label: '归档', href: '/archive/' },
  { label: '说说', href: '/shuoshuo/' },
  { label: '相册', href: '/album/' },
  { label: '关于', href: '/about/' },
];

export interface Album {
  slug: string;
  title: string;
  date?: string;
  description?: string;
  cover?: string;
  photos: { src: string; caption?: string }[];
}

// 每个对象是一个相册集，photos 内放该相册的照片，按填写顺序展示。
// slug 使用不重复的英文、数字和短横线，对应 /album/slug/。
// cover 可选，未填写时使用第一张照片。图片路径对应 public 下的文件。
// date 可选，填写相册发布日期 YYYY-MM-DD，供首页选择最新相册。
export const albums: Album[] = [
  {
    "slug": "GINKA",
    "title": "GINKA",
    "date": "2026-12-20",
    "description": "",
    "cover": "/images/albums/GINKA/2.webp",
    "photos": [
      {
        "src": "/images/albums/GINKA/2.webp"
      },
      {
        "src": "/images/albums/GINKA/1.webp"
      },
      {
        "src": "/images/albums/GINKA/3.webp"
      },
      {
        "src": "/images/albums/GINKA/4.webp"
      },
      {
        "src": "/images/albums/GINKA/5.webp"
      },
      {
        "src": "/images/albums/GINKA/6.webp"
      },
      {
        "src": "/images/albums/GINKA/7.webp"
      },
      {
        "src": "/images/albums/GINKA/8.webp"
      },
      {
        "src": "/images/albums/GINKA/9.webp"
      },
      {
        "src": "/images/albums/GINKA/10.webp"
      },
      {
        "src": "/images/albums/GINKA/11.webp"
      },
      {
        "src": "/images/albums/GINKA/12.webp"
      },
      {
        "src": "/images/albums/GINKA/13.webp"
      },
      {
        "src": "/images/albums/GINKA/14.webp"
      },
      {
        "src": "/images/albums/GINKA/15.webp"
      },
      {
        "src": "/images/albums/GINKA/16.webp"
      },
      {
        "src": "/images/albums/GINKA/17.webp"
      },
      {
        "src": "/images/albums/GINKA/18.webp"
      }
    ]
  },
  {
    "slug": "aokana",
    "title": "苍之彼方的四重奏",
    "date": "2026-12-19",
    "description": "仰望天空，注视天空，答案就在那里",
    "cover": "/images/albums/苍之彼方的四重奏/9.webp",
    "photos": [
      {
        "src": "/images/albums/苍之彼方的四重奏/1.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/2.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/3.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/4.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/5.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/6.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/7.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/8.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/9.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/10.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/11.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/12.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/13.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/14.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/15.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/16.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/17.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/18.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/19.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/20.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/21.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/22.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/23.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/24.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/25.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/26.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/27.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/28.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/29.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/窗果1.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/窗果2.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/窗果3.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白1.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白2.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白3.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白4.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白5.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白6.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白7.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白8.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白9.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白10.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白11.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白12.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX1真白13.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲1.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲2.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲3.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲4.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲5.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲6.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲7.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲8.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲9.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲10.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲11.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲12.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲13.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲14.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲15.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲16.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲17.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲18.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲19.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲20.webp"
      },
      {
        "src": "/images/albums/苍之彼方的四重奏/EX2美咲21.webp"
      }
    ]
  },
  {
    "slug": "9-nine",
    "title": "9-nine",
    "date": "2026-12-19",
    "description": "",
    "cover": "/images/albums/9-nine/九1.webp",
    "photos": [
      {
        "src": "/images/albums/9-nine/九1.webp"
      },
      {
        "src": "/images/albums/9-nine/九3.webp"
      },
      {
        "src": "/images/albums/9-nine/九4.webp"
      },
      {
        "src": "/images/albums/9-nine/九6.webp"
      },
      {
        "src": "/images/albums/9-nine/九7.webp"
      },
      {
        "src": "/images/albums/9-nine/九8.webp"
      },
      {
        "src": "/images/albums/9-nine/九10.webp"
      },
      {
        "src": "/images/albums/9-nine/九11.webp"
      },
      {
        "src": "/images/albums/9-nine/九12.webp"
      },
      {
        "src": "/images/albums/9-nine/九13.webp"
      },
      {
        "src": "/images/albums/9-nine/九14.webp"
      },
      {
        "src": "/images/albums/9-nine/九15.webp"
      },
      {
        "src": "/images/albums/9-nine/九16.webp"
      },
      {
        "src": "/images/albums/9-nine/九17.webp"
      },
      {
        "src": "/images/albums/9-nine/天1.webp"
      },
      {
        "src": "/images/albums/9-nine/天2.webp"
      },
      {
        "src": "/images/albums/9-nine/天3.webp"
      },
      {
        "src": "/images/albums/9-nine/天4.webp"
      },
      {
        "src": "/images/albums/9-nine/天5.webp"
      },
      {
        "src": "/images/albums/9-nine/天6.webp"
      },
      {
        "src": "/images/albums/9-nine/天7.webp"
      },
      {
        "src": "/images/albums/9-nine/天8.webp"
      },
      {
        "src": "/images/albums/9-nine/天9.webp"
      },
      {
        "src": "/images/albums/9-nine/春1.webp"
      },
      {
        "src": "/images/albums/9-nine/春2.webp"
      },
      {
        "src": "/images/albums/9-nine/春3.webp"
      },
      {
        "src": "/images/albums/9-nine/春4.webp"
      },
      {
        "src": "/images/albums/9-nine/春5.webp"
      },
      {
        "src": "/images/albums/9-nine/春6.webp"
      },
      {
        "src": "/images/albums/9-nine/春7.webp"
      },
      {
        "src": "/images/albums/9-nine/春9.webp"
      },
      {
        "src": "/images/albums/9-nine/春10.webp"
      }
    ]
  },
  {
    "slug": "ATRI",
    "title": "ATRI",
    "date": "2026-12-18",
    "cover": "/images/albums/ATRI/14-1.webp",
    "description": "时间停止吧，你是多么美丽",
    "photos": [
      {
        "src": "/images/albums/ATRI/1.webp"
      },
      {
        "src": "/images/albums/ATRI/2.webp"
      },
      {
        "src": "/images/albums/ATRI/3.webp"
      },
      {
        "src": "/images/albums/ATRI/4-2.webp"
      },
      {
        "src": "/images/albums/ATRI/5.webp"
      },
      {
        "src": "/images/albums/ATRI/6.webp"
      },
      {
        "src": "/images/albums/ATRI/7-2.webp"
      },
      {
        "src": "/images/albums/ATRI/8.webp"
      },
      {
        "src": "/images/albums/ATRI/9-1.webp"
      },
      {
        "src": "/images/albums/ATRI/10.webp"
      },
      {
        "src": "/images/albums/ATRI/11-2.webp"
      },
      {
        "src": "/images/albums/ATRI/12.webp"
      },
      {
        "src": "/images/albums/ATRI/13.webp"
      },
      {
        "src": "/images/albums/ATRI/14-1.webp"
      },
      {
        "src": "/images/albums/ATRI/15.webp"
      },
      {
        "src": "/images/albums/ATRI/16.webp"
      },
      {
        "src": "/images/albums/ATRI/17.webp"
      },
      {
        "src": "/images/albums/ATRI/18.webp"
      },
      {
        "src": "/images/albums/ATRI/19.webp"
      },
      {
        "src": "/images/albums/ATRI/20.webp"
      },
      {
        "src": "/images/albums/ATRI/21.webp"
      },
      {
        "src": "/images/albums/ATRI/22.webp"
      },
      {
        "src": "/images/albums/ATRI/23.webp"
      },
      {
        "src": "/images/albums/ATRI/24.webp"
      }
    ]
  },
  {
    "slug": "summer-pockets",
    "title": "夏日口袋",
    "date": "2026-12-18",
    "description": "唯独那天残留在眼睑上的那道炫目光辉，我从未忘却。",
    "cover": "/images/albums/夏日口袋/白羽1.webp",
    "photos": [
      {
        "src": "/images/albums/夏日口袋/白羽1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽12.webp"
      },
      {
        "src": "/images/albums/夏日口袋/白羽13.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍12.webp"
      },
      {
        "src": "/images/albums/夏日口袋/苍13.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/䌷12.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/鸥11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/识12.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未11.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未12.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未13.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未14.webp"
      },
      {
        "src": "/images/albums/夏日口袋/羽未15.webp"
      },
      {
        "src": "/images/albums/夏日口袋/静久1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/静久2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/静久3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/静久4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/美希6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket2.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket3.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket4.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket5.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket6.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket7.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket8.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket9.webp"
      },
      {
        "src": "/images/albums/夏日口袋/Pocket10.webp"
      },
      {
        "src": "/images/albums/夏日口袋/暑假的日常1.webp"
      },
      {
        "src": "/images/albums/夏日口袋/唯独.jpg"
      }
    ]
  },
  {
    "slug": "stella-of-the-end",
    "title": "星之终途",
    "date": "2026-12-18",
    "description": "我把我的女儿，送到了未来。",
    "cover": "/images/albums/星之终途/21.webp",
    "photos": [
      {
        "src": "/images/albums/星之终途/1.webp"
      },
      {
        "src": "/images/albums/星之终途/2.webp"
      },
      {
        "src": "/images/albums/星之终途/3.webp"
      },
      {
        "src": "/images/albums/星之终途/4.webp"
      },
      {
        "src": "/images/albums/星之终途/5.webp"
      },
      {
        "src": "/images/albums/星之终途/6.webp"
      },
      {
        "src": "/images/albums/星之终途/7.webp"
      },
      {
        "src": "/images/albums/星之终途/8.webp"
      },
      {
        "src": "/images/albums/星之终途/10.webp"
      },
      {
        "src": "/images/albums/星之终途/11.webp"
      },
      {
        "src": "/images/albums/星之终途/12.webp"
      },
      {
        "src": "/images/albums/星之终途/12.3.webp"
      },
      {
        "src": "/images/albums/星之终途/13.2.webp"
      },
      {
        "src": "/images/albums/星之终途/14.webp"
      },
      {
        "src": "/images/albums/星之终途/15.webp"
      },
      {
        "src": "/images/albums/星之终途/16.4.webp"
      },
      {
        "src": "/images/albums/星之终途/17.webp"
      },
      {
        "src": "/images/albums/星之终途/18.webp"
      },
      {
        "src": "/images/albums/星之终途/19.webp"
      },
      {
        "src": "/images/albums/星之终途/20.webp"
      },
      {
        "src": "/images/albums/星之终途/21.webp"
      },
      {
        "src": "/images/albums/星之终途/22.2.webp"
      },
      {
        "src": "/images/albums/星之终途/23.webp"
      },
      {
        "src": "/images/albums/星之终途/后日谈1.webp"
      },
      {
        "src": "/images/albums/星之终途/后日谈2.webp"
      },
      {
        "src": "/images/albums/星之终途/后日谈3.webp"
      },
      {
        "src": "/images/albums/星之终途/文案1.png"
      }
    ]
  }
];

// 替换图片时使用 public/images 下的路径；留空时使用蓝白装饰背景。
export const themeImages = {
  wallpaper: '',
  themeArt: '/images/site/themeArt.jpg',
  avatar: '/images/site/avatar.jpg',
  lifePhoto: '/images/posts/acm-memory/lifePhoto.jpg',
};

// 按数组顺序循环播放；清空列表后使用上面的单张 wallpaper 或蓝白背景。
export const backgroundSlideshow = {
  images: [
    '/images/backgrounds/1.webp',
    '/images/backgrounds/2.webp',
    '/images/backgrounds/3.webp',
    '/images/backgrounds/4.webp',
    '/images/backgrounds/5.webp',
    '/images/backgrounds/6.jpg',
    '/images/backgrounds/7.jpg',
    '/images/backgrounds/8.jpeg',
    '/images/backgrounds/9.jpg',
  ],
  intervalMs: 12_000,
  fadeMs: 1_500,
};
