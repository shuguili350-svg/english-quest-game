import type { Grade, VocabWord } from '../types'
import { grammarTopicByGrade } from './grammar'

function word(word: string, zh: string): VocabWord {
  return { word, zh, letters: word.toUpperCase().split('') }
}

/**
 * Content modelled on the requirements doc (第4-5节):
 * grade → theme → level, with vocabulary based on the 课标 distribution.
 * Each theme's first level is a spelling level; later levels mix in listening.
 */
const baseGrades: Grade[] = [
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
          {
            id: 'g1-animals-speak',
            name: '第4关：语音魔法阵',
            passScore: 60,
            mode: 'pronunciation',
            words: [word('cat', '猫'), word('dog', '狗'), word('bird', '鸟')],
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
          {
            id: 'g1-colors-2',
            name: '第2关：更多颜色',
            passScore: 60,
            words: [word('yellow', '黄色'), word('black', '黑色'), word('white', '白色')],
          },
        ],
      },
      {
        id: 'g1-numbers',
        name: '数字',
        levels: [
          {
            id: 'g1-numbers-1',
            name: '第1关：1-5',
            passScore: 60,
            words: [word('one', '一'), word('two', '二'), word('three', '三')],
          },
          {
            id: 'g1-numbers-2',
            name: '第2关：6-10',
            passScore: 60,
            words: [word('four', '四'), word('five', '五'), word('six', '六')],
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
        id: 'g2-family',
        name: '家庭成员',
        levels: [
          {
            id: 'g2-family-1',
            name: '第1关：家人',
            passScore: 60,
            words: [word('mom', '妈妈'), word('dad', '爸爸'), word('baby', '宝宝')],
          },
          {
            id: 'g2-family-2',
            name: '第2关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('mom', '妈妈'), word('dad', '爸爸'), word('baby', '宝宝')],
          },
        ],
      },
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
          {
            id: 'g2-fruits-2',
            name: '第2关：更多水果',
            passScore: 60,
            words: [word('pear', '梨'), word('peach', '桃子'), word('lemon', '柠檬')],
          },
        ],
      },
      {
        id: 'g2-body',
        name: '身体部位',
        levels: [
          {
            id: 'g2-body-1',
            name: '第1关：头部',
            passScore: 60,
            words: [word('eye', '眼睛'), word('ear', '耳朵'), word('nose', '鼻子')],
          },
        ],
      },
    ],
  },
  {
    id: 'g3',
    name: '三年级',
    topics: [
      {
        id: 'g3-weather',
        name: '天气',
        levels: [
          {
            id: 'g3-weather-1',
            name: '第1关：天气词',
            passScore: 60,
            words: [word('sunny', '晴朗'), word('rainy', '下雨'), word('windy', '有风')],
          },
          {
            id: 'g3-weather-2',
            name: '第2关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('sunny', '晴朗'), word('rainy', '下雨'), word('windy', '有风'), word('cloudy', '多云')],
          },
        ],
      },
      {
        id: 'g3-classroom',
        name: '教室物品',
        levels: [
          {
            id: 'g3-classroom-1',
            name: '第1关：文具',
            passScore: 60,
            words: [word('desk', '书桌'), word('book', '书'), word('pen', '钢笔')],
          },
          {
            id: 'g3-classroom-2',
            name: '第2关：更多文具',
            passScore: 60,
            words: [word('ruler', '尺子'), word('chair', '椅子'), word('bag', '书包')],
          },
        ],
      },
    ],
  },
  {
    id: 'g4',
    name: '四年级',
    topics: [
      {
        id: 'g4-jobs',
        name: '职业',
        levels: [
          {
            id: 'g4-jobs-1',
            name: '第1关：常见职业',
            passScore: 70,
            words: [word('teacher', '老师'), word('doctor', '医生'), word('farmer', '农民')],
          },
          {
            id: 'g4-jobs-2',
            name: '第2关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('teacher', '老师'), word('doctor', '医生'), word('farmer', '农民'), word('driver', '司机')],
          },
        ],
      },
      {
        id: 'g4-actions',
        name: '动作',
        levels: [
          {
            id: 'g4-actions-1',
            name: '第1关：运动动作',
            passScore: 70,
            words: [word('run', '跑'), word('jump', '跳'), word('swim', '游泳')],
          },
        ],
      },
    ],
  },
  {
    id: 'g5',
    name: '五年级',
    topics: [
      {
        id: 'g5-seasons',
        name: '季节',
        levels: [
          {
            id: 'g5-seasons-1',
            name: '第1关：四季',
            passScore: 70,
            words: [word('spring', '春天'), word('summer', '夏天'), word('autumn', '秋天'), word('winter', '冬天')],
          },
        ],
      },
      {
        id: 'g5-feelings',
        name: '情感',
        levels: [
          {
            id: 'g5-feelings-1',
            name: '第1关：心情',
            passScore: 70,
            words: [word('happy', '开心'), word('sad', '难过'), word('angry', '生气')],
          },
          {
            id: 'g5-feelings-2',
            name: '第2关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('happy', '开心'), word('sad', '难过'), word('angry', '生气'), word('tired', '疲倦')],
          },
        ],
      },
    ],
  },
]

// Append the grammar topic to each grade that has one (grades 3-5).
export const grades: Grade[] = baseGrades.map((grade) => {
  const grammarTopic = grammarTopicByGrade[grade.id]
  return grammarTopic ? { ...grade, topics: [...grade.topics, grammarTopic] } : grade
})
