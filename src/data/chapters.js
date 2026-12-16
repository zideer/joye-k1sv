export const chapters = [
  {
    id: 1,
    title: '蝉声里的暑假',
    range: '01—05',
    storyIds: [1, 2, 3, 4, 5],
    dateRange: '7 月 22 日 — 7 月 31 日',
    theme: '放假了，夏天正式开场',
    intro:
      '散学典礼的铃声还在耳朵里，蝉已经在树上唱起来了。向日葵种子下了土，西瓜在冰箱里凉着，雷雨把天空洗得亮亮的。暑假的第一章，有好多声音。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '七月午后的梧桐里小区，佳宜穿着夏装站在香樟树下仰头找蝉，树叶间漏下亮亮的阳光',
    color: '#C4703E',
    soft: '#F9ECDF'
  },
  {
    id: 2,
    title: '外婆家的院子',
    range: '06—10',
    storyIds: [6, 7, 8, 9, 10],
    dateRange: '8 月 3 日 — 8 月 11 日',
    theme: '井水、葡萄架和萤火虫',
    intro:
      '慢火车把我和妈妈送到青禾镇。外婆家的院子里有一口井、一架葡萄和一把旧蒲扇。晚上的萤火虫像会飞的小星星，外婆说，看看就好，不要抓。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '夏夜的外婆家院子，葡萄架下挂着暖黄的灯，佳宜和外婆坐在竹椅上看萤火虫，橘猫蹲在脚边',
    color: '#6F8A63',
    soft: '#EDF2E8'
  },
  {
    id: 3,
    title: '水花和晚风',
    range: '11—15',
    storyIds: [11, 12, 13, 14, 15],
    dateRange: '8 月 14 日 — 8 月 22 日',
    theme: '游泳池、冰淇淋和夜市的灯',
    intro:
      '回到城里，夏天还没有走。游泳池的水花溅到脸上，冰淇淋化得比吃得快，李文允的手风琴里下起了小雨，夜市的棉花糖像一朵会发光的云。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '八月傍晚的城市，佳宜和朋友们在夜市里抬头看棉花糖，摊位上的小灯泡像一串串橘子，晚风把彩旗吹起来',
    color: '#5B84A8',
    soft: '#E8F1F8'
  },
  {
    id: 4,
    title: '开学前的风',
    range: '16—20',
    storyIds: [16, 17, 18, 19, 20],
    dateRange: '8 月 24 日 — 8 月 31 日',
    theme: '台风、明信片和擦亮的发卡',
    intro:
      '台风把树吹得弯下腰，也把夏天吹向了末尾。方嘉桐寄来一张画着大轮子的信，我给米老师画明信片，把小书包洗得香香的。八月的最后一个傍晚，所有朋友都来了。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '八月末的傍晚，佳宜坐在书桌前给米老师画明信片，窗外的向日葵开了，桌角放着黄色星星发卡',
    color: '#8B74A8',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
