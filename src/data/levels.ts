import type { Grade } from '../types'

function word(word: string, zh: string) {
  return { word, zh, letters: word.toUpperCase().split('') }
}

export const grades: Grade[] = [
  {
    id: 'g1',
    name: '一年级',
    topics: [
      {
        id: 'g1-animals',
        name: '动物',
        levels: [
          {
            id: 'g1-animals-1',
            name: '第1关：宠物',
            passScore: 60,
            words: [word('cat', '猫'), word('dog', '狗'), word('bird', '鸟')],
          },
          {
            id: 'g1-animals-2',
            name: '第2关：农场',
            passScore: 60,
            words: [word('cow', '牛'), word('pig', '猪'), word('duck', '鸭子')],
          },
          {
            id: 'g1-animals-listening',
            name: '第3关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('cat', '猫'), word('dog', '狗'), word('bird', '鸟'), word('cow', '牛')],
          },
        ],
      },
      {
        id: 'g1-colors',
        name: '颜色',
        levels: [
          {
            id: 'g1-colors-1',
            name: '第1关：基础颜色',
            passScore: 60,
            words: [word('red', '红色'), word('blue', '蓝色'), word('green', '绿色')],
          },
        ],
      },
    ],
  },
  {
    id: 'g2',
    name: '二年级',
    topics: [
      {
        id: 'g2-fruits',
        name: '水果',
        levels: [
          {
            id: 'g2-fruits-1',
            name: '第1关：常见水果',
            passScore: 60,
            words: [word('apple', '苹果'), word('banana', '香蕉'), word('grape', '葡萄')],
          },
        ],
      },
    ],
  },
]
