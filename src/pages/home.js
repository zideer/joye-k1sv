import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const coreIds = ['liwenyun', 'weijiayue', 'fangjiatong'];
const otherIds = ['yangyilu', 'zhangshenpu'];
const friendById = (id) => friends.find((friend) => friend.id === id);

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班</p>
      <h1 class="hero__title">暑假很长，<br /><span class="hero__name">蝉声很响。</span></h1>
      <p class="hero__subtitle">放假那天，米老师把一小包向日葵种子放进我的手心。妈妈带我坐慢火车去外婆家：井水、西瓜、萤火虫，还有一场把天空洗亮的雷雨。这个夏天，我要一天一天地过。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从暑假第一天读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>20</strong><span>篇夏日日记</span></div>
        <div><strong>4</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位小一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="暑假第一天的梧桐里小区，佳宜穿着夏装站在香樟树下仰头找蝉，脚边放着姜黄色小书包，阳光从树叶间漏下来" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 放假啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 小班暑假</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“知了——知了——”</p>
        <span>—— 于佳宜，4 岁</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假</p>
    <h2>从第一声蝉鸣，到开学前的第一颗星</h2>
    <p class="semester-intro__lead">7 月 22 日到 8 月 31 日。放假那天，米老师把一小包向日葵种子放进每个孩子的手心；开学前一晚，窗台上的那棵已经结了花苞。中间隔着的，是 20 个长长的、亮亮的夏日。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>7 月 — 8 月</p></div>
      <div><span>年龄</span><p>4 岁</p></div>
      <div><span>米老师的礼物</span><p>一小包向日葵种子</p></div>
      <div><span>大事件</span><p>外婆家的院子 · 暑假英雄榜</p></div>
    </div>
  </section>
`;

const teacherFeature = () => {
  const teacher = friends[0];
  return `
    <section class="section teacher-feature" id="teacher-mi">
      <div class="teacher-feature__grid">
        <figure class="teacher-feature__portrait">
          <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
          <figcaption>米老师 · 小一班新班主任</figcaption>
        </figure>
        <div class="teacher-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>暑假里的班主任</p>
          <h2>她的声音，从手机里来</h2>
          <span class="tag" style="--tag-color:#C77B8B;--tag-soft:#FBE9EC">“米饭的米”</span>
          <p>放假那天，米老师把一小包向日葵种子放进每个孩子的手心，说：“九月带一张照片来。”暑假里，她不在教室里，可是她的声音一直在群里：提醒我们多喝水，提醒我们早睡早起，还提醒我们——去水边玩，一定要有大人陪着。何老师回幼儿园浇花的时候，会拍一张教室的照片发出来：小椅子摆得整整齐齐，等你们回来。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“水边一定要有大人在。”</p>
          </blockquote>
          <ul class="trait-list" aria-label="米老师的样子">
            <li>记得每个名字</li>
            <li>会发长长的语音</li>
            <li>把种子放进手心</li>
            <li>九月等我们回去</li>
          </ul>
          <a class="text-link" href="#/characters#teacher-mi">认识米老师 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="teacher-feature__note">${icon('leaf')} 米老师的样子一直很清楚：高高的马尾辫、米白色针织开衫、一枚小小的向日葵胸针。这个暑假，她在手机那一头，可她的声音没有放假。</p>
    </section>
  `;
};

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个四岁的小孩，把整个夏天装进口袋</h2>
        <p>她喜欢小书包、西瓜和画画。她想妈妈的时候会掉眼泪，害怕的时候会数三下。这个暑假，她学会了等一颗种子发芽，也学会了在电话里给朋友唱《小星星》。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 4 岁 · 小班暑假</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识小一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的好朋友们</p>
        <h2>五个人，五种小小的样子</h2>
        <p>他们不一样，所以在一起的时候，一天会变得长一点，也会变得好玩一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${coreIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <div class="classmates-strip">
      <div class="classmates-strip__head">
        <h3>同班的其他朋友</h3>
        <p>一个喜欢给娃娃看病，一个想当超级英雄。小一班的故事里，他们也在。</p>
      </div>
      <div class="character-grid character-grid--two">
        ${otherIds.map((id) => characterCard(friendById(id))).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>四个章节</p>
      <h2>小班暑假，分成四段小路</h2>
      <p>蝉声、井水、游泳池、开学前的风。每一段都有自己的天气和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>20 篇夏日日记</p>
        <h2>从蝉声到开学，一眼看见</h2>
        <p>从第一声“知了”，到八月最后一晚的第一颗星。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="20 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从第一声蝉鸣开始</strong>
        <p>如果你不知道从哪里读起，可以从暑假第一天，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最后的三篇</h3>
        <span>暑假快到尾声，我们已经在等开学</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const sunflowerFeature = () => {
  const sunflowerStories = [1, 2, 18, 19, 20].map((id) => getStoryById(id));
  return `
    <section class="section camping-feature" id="sunflower">
      <div class="camping-feature__banner">
        <img src="${asset('images/stories/02.webp')}" alt="家里的窗台上，佳宜蹲在花盆旁边，两片小小的向日葵叶子刚从土里冒出来，阳光落在叶子上" width="1536" height="1024" loading="lazy" />
        <div class="camping-feature__banner-text">
          <span class="camping-feature__badge">${icon('leaf')} 贯穿整个暑假 · 第 1、2、18、19、20 篇</span>
          <h2>一棵向日葵的夏天</h2>
          <p>放假那天，米老师把种子放进每个孩子的手心。佳宜把它种在窗台的花盆里：发芽、长叶、被台风吓过一次、结出花苞。它长得不快，可是一直在长。</p>
        </div>
      </div>
      <div class="camping-feature__body">
        <div class="camping-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>一条慢慢长大的线</p>
          <h3>从一颗种子，到一个握紧的小拳头</h3>
          <p>这不是五个小片段，是同一棵向日葵：种下去的那天，我在花盆边蹲了很久；它发芽的时候，只有两片小叶子；台风来的那天，我把它搬到地上；开学前，它结了一个花苞，像一个握紧的小拳头，慢慢地张开。</p>
          <a class="text-link" href="#/stories/2">读第 2 篇 ${icon('arrowRight')}</a>
        </div>
        <ol class="camping-steps">
          ${sunflowerStories
            .map(
              (story) => `<li>
                <a href="#/stories/${story.id}">
                  <span>${String(story.id).padStart(2, '0')}</span>
                  <strong>${escapeHTML(story.title)}</strong>
                  <small>${escapeHTML(story.summary.slice(0, 24))}…</small>
                </a>
              </li>`
            )
            .join('')}
        </ol>
        <p class="camping-feature__safety">${icon('sun')} 种花的手，先洗干净；搬花盆请大人帮忙，花盆比看起来重。向日葵喜太阳，浇水不要浇太多。</p>
      </div>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2024-07-22', title: '暑假第一天', text: '蝉在树上唱歌，米老师把向日葵种子放进每个手心。', href: '#/stories/1' },
    { date: '2024-07-24', title: '两片小叶子', text: '向日葵发芽了，像一个问号，从土里探出来。', href: '#/stories/2' },
    { date: '2024-08-03', title: '慢火车去外婆家', text: '青禾镇、一口井、一架葡萄，还有一只叫阿橘的猫。', href: '#/stories/6' },
    { date: '2024-08-11', title: '屋顶上的星星', text: '竹席铺在晒台上，北斗七星像一把勺子。', href: '#/stories/10' },
    { date: '2024-08-14', title: '第一朵水花', text: '浅水区的蓝，爸爸的手，还有水里“咕噜”的泡泡。', href: '#/stories/11' },
    { date: '2024-08-22', title: '暑假英雄榜', text: '张申浦贴了三颗星，他说还不够。', href: '#/stories/15' },
    { date: '2024-08-31', title: '明天，中班见', text: '游乐场、第一颗星，米老师说：“明天见。”', href: '#/stories/20' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假的时间线</p>
        <h2>从“知了——”，到“明天见”</h2>
        <p>一个四岁的小孩，走过一个长长的夏天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#5E8B7D' : '#B98A3E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const lifeGallery = () => {
  const scenes = [
    { src: 'images/decorations/camphor-tree.webp', label: '梧桐里小区', note: '香樟树下，蝉声从头顶落下来' },
    { src: 'images/decorations/window-sill.webp', label: '家里的窗台', note: '向日葵的花盆，贴着写了名字的小纸条' },
    { src: 'images/decorations/kitchen.webp', label: '厨房和冰箱', note: '半颗西瓜，盖着保鲜膜' },
    { src: 'images/decorations/grandma-yard.webp', label: '外婆家的院子', note: '葡萄架、竹椅，和一只打盹的橘猫' },
    { src: 'images/decorations/well.webp', label: '井边', note: '木盖一掀，凉气就上来了' },
    { src: 'images/decorations/desk.webp', label: '家里的书桌', note: '明信片、蜡笔，和一张要送给老师的照片' },
    { src: 'images/decorations/piano-room.webp', label: '李老师的琴房', note: '星期六上午，绿萝和一架黑色的钢琴' },
    { src: 'images/decorations/storm-window.webp', label: '阳台的窗', note: '胶带贴成米字，风雨在外面敲' },
    { src: 'images/decorations/playground.webp', label: '小区的游乐场', note: '滑梯、秋千，和傍晚亮起来的第一盏灯' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>暑假生活插画</p>
        <h2>一个四岁小孩的夏天，其实很小也很满</h2>
        <p>一棵树、一口井、一池水、一张小书桌。故事就发生在这些地方。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会想妈妈，会在游泳池边先站一会儿，会在台风夜给朋友唱歌，也会在开学前一晚说“有一点点紧张”。故事不急着讲道理，只把一个四岁小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、小一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从四岁小孩的小事出发</h3>
        <p>一次发错的语音、一颗还没发芽的种子、一双抖着的手。成长很少惊天动地，它更多藏在一个午睡、一句“你还好吗”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）和 K1-SV（小班暑假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${teacherFeature()}
        ${joyeIntro()}
        ${characterCards()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${sunflowerFeature()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
      </div>
    </div>
  `
};
