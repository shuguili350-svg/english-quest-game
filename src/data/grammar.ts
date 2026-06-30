import type { Topic } from '../types'

/**
 * Grammar topics modelled on 第5节 语法知识点分布:
 * grade 3 (be 动词/单复数), grade 4 (一般现在时/There be), grade 5 (比较级/疑问句).
 * Each grammar level carries `questions` instead of `words`.
 */

export const grammarTopicByGrade: Record<string, Topic> = {
  g3: {
    id: 'g3-grammar',
    name: '语法闯关地图',
    levels: [
      {
        id: 'g3-grammar-be',
        name: '第1关：be 动词',
        passScore: 60,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: 'I ___ a student.',
            zh: '我是一名学生。',
            options: ['am', 'is', 'are'],
            answer: 'am',
            explanation: '第一人称 I 用 am。',
          },
          {
            prompt: 'She ___ my teacher.',
            zh: '她是我的老师。',
            options: ['am', 'is', 'are'],
            answer: 'is',
            explanation: '第三人称单数 she 用 is。',
          },
          {
            prompt: 'They ___ my friends.',
            zh: '他们是我的朋友。',
            options: ['am', 'is', 'are'],
            answer: 'are',
            explanation: '复数主语 they 用 are。',
          },
        ],
      },
      {
        id: 'g3-grammar-plural',
        name: '第2关：名词单复数',
        passScore: 60,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: 'I have two ___.',
            zh: '我有两只猫。',
            options: ['cat', 'cats', 'cates'],
            answer: 'cats',
            explanation: '复数名词加 -s。',
          },
          {
            prompt: 'There are three ___.',
            zh: '有三个盒子。',
            options: ['boxs', 'boxes', 'box'],
            answer: 'boxes',
            explanation: '以 x 结尾的名词复数加 -es。',
          },
        ],
      },
    ],
  },
  g4: {
    id: 'g4-grammar',
    name: '语法闯关地图',
    levels: [
      {
        id: 'g4-grammar-present',
        name: '第1关：一般现在时',
        passScore: 70,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: 'He ___ football every day.',
            zh: '他每天踢足球。',
            options: ['play', 'plays', 'playing'],
            answer: 'plays',
            explanation: '第三人称单数动词加 -s。',
          },
          {
            prompt: 'I ___ apples.',
            zh: '我喜欢苹果。',
            options: ['like', 'likes', 'liking'],
            answer: 'like',
            explanation: '第一人称用动词原形。',
          },
        ],
      },
      {
        id: 'g4-grammar-therebe',
        name: '第2关：There be 句型',
        passScore: 70,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: 'There ___ a book on the desk.',
            zh: '桌上有一本书。',
            options: ['is', 'are', 'am'],
            answer: 'is',
            explanation: '单数用 There is。',
          },
          {
            prompt: 'There ___ many students.',
            zh: '有许多学生。',
            options: ['is', 'are', 'be'],
            answer: 'are',
            explanation: '复数用 There are。',
          },
        ],
      },
    ],
  },
  g5: {
    id: 'g5-grammar',
    name: '语法闯关地图',
    levels: [
      {
        id: 'g5-grammar-comparative',
        name: '第1关：形容词比较级',
        passScore: 70,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: 'Tom is ___ than Jim.',
            zh: '汤姆比吉姆高。',
            options: ['tall', 'taller', 'tallest'],
            answer: 'taller',
            explanation: '比较级加 -er，后接 than。',
          },
          {
            prompt: 'This box is ___ than that one.',
            zh: '这个盒子比那个大。',
            options: ['big', 'bigger', 'biggest'],
            answer: 'bigger',
            explanation: '重读闭音节双写末尾字母再加 -er。',
          },
        ],
      },
      {
        id: 'g5-grammar-question',
        name: '第2关：特殊疑问句',
        passScore: 70,
        mode: 'grammar',
        words: [],
        questions: [
          {
            prompt: '___ are you? — I am fine.',
            zh: '你好吗？——我很好。',
            options: ['What', 'How', 'Where'],
            answer: 'How',
            explanation: '询问状态用 How。',
          },
          {
            prompt: '___ is my book? — On the desk.',
            zh: '我的书在哪里？——在桌上。',
            options: ['What', 'Who', 'Where'],
            answer: 'Where',
            explanation: '询问地点用 Where。',
          },
        ],
      },
    ],
  },
}
