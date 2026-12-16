export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园小班暑假，20 篇夏日小日记：第一声蝉鸣、向日葵发芽、井水里的西瓜、雷雨、外婆家的院子、萤火虫、游泳池，还有开学前的那阵风。',
  semester: '幼儿园小班暑假',
  semesterCode: 'K1-SV',
  kindergarten: '星光国际幼儿园',
  className: '小一班',
  storyCount: 20,
  chapterCount: 4,
  friendCount: 5,
  baseUrl: 'https://zideer.github.io/joye-k1sv',
  repoName: 'joye-k1sv',
  ageRange: '4 岁 · 亲子共读',
  theme: '长长的夏天，慢慢长大。',
  motto: '暑假很长，蝉声很响，我在一点点长大。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

const published = {
  'K1-S1': 35,
  'K1-S2': 35,
  'K2-S1': 35
};

const semesterPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = code in published;
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? published[code] : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);

const summerVacation = {
  code: 'K1-SV',
  stage: '幼儿园',
  grade: '小班',
  semester: '小班暑假',
  status: 'done',
  stories: 20,
  note: '当前册'
};

const secondTermIndex = semesterPlan.findIndex((item) => item.code === 'K1-S2');

export const seriesPlan = [
  ...semesterPlan.slice(0, secondTermIndex + 1),
  summerVacation,
  ...semesterPlan.slice(secondTermIndex + 1)
];
