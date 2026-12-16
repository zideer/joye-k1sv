import { friends, grownups, summerRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.id === 'joye' ? '20 篇日记，都是她写的' : `重点出场：第 ${friend.id === 'liwenyun' ? '13' : friend.id === 'weijiayue' ? '12' : friend.id === 'fangjiatong' ? '17' : friend.id === 'yangyilu' ? '14' : '15'} 篇`}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description: '认识于佳宜、米老师、李文允、魏佳悦、方嘉桐、杨依鹿、张申浦，以及暑假里的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班</p>
            <h1>小一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个写日记的小孩，五个一起过暑假的朋友，一位在手机里发语音的老师，还有每天在门口等他们的大人。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 6 位小朋友</span>
              <span>${icon('heart')} 3 位老师</span>
              <span>${icon('sun')} 小班暑假</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和小一班的朋友们">
            ${friends
              .slice(0, 4)
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 小一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是五个“完美小孩”。有人太安静，有人太着急，有人太在意裙子上的一个小水滴；放假的老师，也会在群里一条一条地提醒，说话慢慢的。</p>
          <p>但他们会把最后一块小鱼饼干分一半，会在朋友不开心的时候搬一把椅子坐在旁边，也会在放学门口，等一等走得慢的那个人。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teacher-mi-title" id="teacher-mi">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 小一班班主任</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>暑假里最想念的大人</p>
            <h2 id="teacher-mi-title">米老师：她的声音没有放假</h2>
            <p class="clover-rules__note">放假那天，米老师把一小包向日葵种子放进每个孩子的手心，说：“九月带一张照片来。”暑假里，她不在教室里，可是她的声音一直在群里：提醒大家多喝水、早睡早起，提醒大家——去水边玩，一定要有大人陪着。何老师回幼儿园浇花的时候，会拍一张教室的照片发出来：小椅子摆得整整齐齐，等你们回来。</p>
            <a class="text-link" href="#/stories/18">读《给米老师写一张明信片》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="小一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>爸爸会写出 Bug，妈妈会堵在路上，老师也会蹲下来，认真听一个四岁小孩把话说完。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/decorations/classroom.webp')}" alt="小一班的教室门口贴着一棵全班一起画的小树，门边挂着小书包" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 小一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>记在心里的小纸</p>
            <h2 id="class-rules-title">暑假的五条小约定</h2>
            <p class="clover-rules__note">这五条是米老师在语音里说的、妈妈和我一起记下来的。字是妈妈写的，图画是我配的。最后一条，是我自己想加的。</p>
            <ol class="rules-list">
              ${summerRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/18">读米老师的语音提醒 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、别着黄色星星发卡、背姜黄色小书包的小女孩" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 名字的故事</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>为什么叫于佳宜</p>
            <h2 id="name-title">“佳”是美好，“宜”是刚刚好</h2>
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是暑期体验课上老师听到“Joy”时写下来的。这是上学期那本日记里的第一篇；这个暑假，她在给米老师的明信片上，一笔一笔写下了自己的名字。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去上学期读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>窗台上的向日葵结了花苞，中班还有新的故事在等我们。现在，先把这 20 个夏日读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
