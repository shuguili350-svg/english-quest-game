import type { Grade, VocabWord } from '../types'
import { grammarTopicByGrade } from './grammar'
import { getWordEmoji } from './emoji'

function word(word: string, zh: string): VocabWord {
  return { word, zh, letters: word.toUpperCase().split(''), emoji: getWordEmoji(word) }
}

/**
 * Content modelled on the requirements doc (第4-5节):
 * grade → theme → level, with vocabulary based on the 课标 distribution.
 * Level counts per topic follow the doc's averages (5 / 6 / 7 for grade
 * bands 1-2 / 3-4 / 5), totalling ~162 levels across 28 topics (includes
 * topics aligned with 广州小学英语教材常见主题: greetings, toys, clothes,
 * transport, days of week, sports, shopping).
 * Each theme's last level is a listening review; earlier levels are spelling.
 * Some topics also include a 'matching' (记忆翻牌) level where the word
 * subset has visually distinct emoji.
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
            id: 'g1-animals-3',
            name: '第3关：野生动物',
            passScore: 60,
            words: [word('lion', '狮子'), word('tiger', '老虎'), word('monkey', '猴子')],
          },
          {
            id: 'g1-animals-listening',
            name: '第4关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('cat', '猫'), word('dog', '狗'), word('bird', '鸟'), word('cow', '牛')],
          },
          {
            id: 'g1-animals-speak',
            name: '第5关：语音魔法阵',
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
          {
            id: 'g1-colors-3',
            name: '第3关：彩虹颜色',
            passScore: 60,
            words: [word('purple', '紫色'), word('orange', '橙色'), word('pink', '粉色')],
          },
          {
            id: 'g1-colors-4',
            name: '第4关：自然颜色',
            passScore: 60,
            words: [word('brown', '棕色'), word('gray', '灰色')],
          },
          {
            id: 'g1-colors-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('red', '红色'), word('blue', '蓝色'), word('green', '绿色'), word('purple', '紫色')],
          },
        ],
      },
      {
        id: 'g1-numbers',
        name: '数字',
        levels: [
          {
            id: 'g1-numbers-1',
            name: '第1关：1-3',
            passScore: 60,
            words: [word('one', '一'), word('two', '二'), word('three', '三')],
          },
          {
            id: 'g1-numbers-2',
            name: '第2关：4-6',
            passScore: 60,
            words: [word('four', '四'), word('five', '五'), word('six', '六')],
          },
          {
            id: 'g1-numbers-3',
            name: '第3关：7-10',
            passScore: 60,
            words: [word('seven', '七'), word('eight', '八'), word('nine', '九'), word('ten', '十')],
          },
          {
            id: 'g1-numbers-4',
            name: '第4关：11-13',
            passScore: 60,
            words: [word('eleven', '十一'), word('twelve', '十二'), word('thirteen', '十三')],
          },
          {
            id: 'g1-numbers-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('one', '一'), word('two', '二'), word('three', '三'), word('four', '四'), word('five', '五')],
          },
        ],
      },
      {
        id: 'g1-greetings',
        name: '问候语',
        levels: [
          {
            id: 'g1-greetings-1',
            name: '第1关：见面问候',
            passScore: 60,
            words: [word('hello', '你好'), word('hi', '嗨'), word('bye', '再见')],
          },
          {
            id: 'g1-greetings-2',
            name: '第2关：礼貌用语',
            passScore: 60,
            words: [word('please', '请'), word('thanks', '谢谢'), word('sorry', '对不起')],
          },
          {
            id: 'g1-greetings-3',
            name: '第3关：记忆翻牌',
            passScore: 60,
            mode: 'matching',
            words: [word('hello', '你好'), word('hi', '嗨'), word('bye', '再见'), word('please', '请')],
          },
          {
            id: 'g1-greetings-listening',
            name: '第4关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('hello', '你好'), word('hi', '嗨'), word('bye', '再见'), word('please', '请'), word('thanks', '谢谢')],
          },
          {
            id: 'g1-greetings-speak',
            name: '第5关：语音魔法阵',
            passScore: 60,
            mode: 'pronunciation',
            words: [word('hello', '你好'), word('please', '请'), word('thanks', '谢谢')],
          },
        ],
      },
      {
        id: 'g1-toys',
        name: '玩具',
        levels: [
          {
            id: 'g1-toys-1',
            name: '第1关：常见玩具',
            passScore: 60,
            words: [word('ball', '球'), word('doll', '玩偶'), word('kite', '风筝')],
          },
          {
            id: 'g1-toys-2',
            name: '第2关：更多玩具',
            passScore: 60,
            words: [word('robot', '机器人'), word('car', '小汽车'), word('balloon', '气球')],
          },
          {
            id: 'g1-toys-3',
            name: '第3关：记忆翻牌',
            passScore: 60,
            mode: 'matching',
            words: [word('ball', '球'), word('doll', '玩偶'), word('kite', '风筝'), word('robot', '机器人')],
          },
          {
            id: 'g1-toys-listening',
            name: '第4关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('ball', '球'), word('doll', '玩偶'), word('kite', '风筝'), word('robot', '机器人'), word('car', '小汽车')],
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
            name: '第2关：兄弟姐妹',
            passScore: 60,
            words: [word('sister', '姐妹'), word('brother', '兄弟')],
          },
          {
            id: 'g2-family-3',
            name: '第3关：祖辈',
            passScore: 60,
            words: [word('grandma', '奶奶'), word('grandpa', '爷爷')],
          },
          {
            id: 'g2-family-4',
            name: '第4关：亲戚',
            passScore: 60,
            words: [word('aunt', '阿姨'), word('uncle', '叔叔'), word('cousin', '表亲')],
          },
          {
            id: 'g2-family-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('mom', '妈妈'), word('dad', '爸爸'), word('baby', '宝宝'), word('sister', '姐妹'), word('brother', '兄弟')],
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
          {
            id: 'g2-fruits-3',
            name: '第3关：夏日水果',
            passScore: 60,
            words: [word('orange', '橙子'), word('watermelon', '西瓜'), word('strawberry', '草莓')],
          },
          {
            id: 'g2-fruits-4',
            name: '第4关：更多滋味',
            passScore: 60,
            words: [word('mango', '芒果'), word('cherry', '樱桃')],
          },
          {
            id: 'g2-fruits-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('apple', '苹果'), word('banana', '香蕉'), word('grape', '葡萄'), word('pear', '梨'), word('orange', '橙子')],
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
          {
            id: 'g2-body-2',
            name: '第2关：手脚',
            passScore: 60,
            words: [word('mouth', '嘴巴'), word('hand', '手'), word('foot', '脚')],
          },
          {
            id: 'g2-body-3',
            name: '第3关：四肢',
            passScore: 60,
            words: [word('head', '头'), word('arm', '胳膊'), word('leg', '腿')],
          },
          {
            id: 'g2-body-4',
            name: '第4关：更多部位',
            passScore: 60,
            words: [word('finger', '手指'), word('hair', '头发')],
          },
          {
            id: 'g2-body-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('eye', '眼睛'), word('ear', '耳朵'), word('nose', '鼻子'), word('mouth', '嘴巴'), word('hand', '手')],
          },
        ],
      },
      {
        id: 'g2-food',
        name: '食物',
        levels: [
          {
            id: 'g2-food-1',
            name: '第1关：日常食物',
            passScore: 60,
            words: [word('bread', '面包'), word('milk', '牛奶'), word('egg', '鸡蛋')],
          },
          {
            id: 'g2-food-2',
            name: '第2关：餐桌饮品',
            passScore: 60,
            words: [word('rice', '米饭'), word('water', '水'), word('juice', '果汁')],
          },
          {
            id: 'g2-food-3',
            name: '第3关：美味佳肴',
            passScore: 60,
            words: [word('noodles', '面条'), word('soup', '汤'), word('cake', '蛋糕')],
          },
          {
            id: 'g2-food-4',
            name: '第4关：零食与蔬菜',
            passScore: 60,
            words: [word('candy', '糖果'), word('fish', '鱼'), word('vegetable', '蔬菜')],
          },
          {
            id: 'g2-food-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('bread', '面包'), word('milk', '牛奶'), word('egg', '鸡蛋'), word('rice', '米饭'), word('water', '水')],
          },
        ],
      },
      {
        id: 'g2-clothes',
        name: '服装',
        levels: [
          {
            id: 'g2-clothes-1',
            name: '第1关：日常衣物',
            passScore: 60,
            words: [word('shirt', '衬衫'), word('pants', '裤子'), word('shoes', '鞋子')],
          },
          {
            id: 'g2-clothes-2',
            name: '第2关：更多衣物',
            passScore: 60,
            words: [word('hat', '帽子'), word('skirt', '裙子'), word('socks', '袜子')],
          },
          {
            id: 'g2-clothes-3',
            name: '第3关：四季穿搭',
            passScore: 60,
            words: [word('dress', '连衣裙'), word('coat', '外套')],
          },
          {
            id: 'g2-clothes-4',
            name: '第4关：记忆翻牌',
            passScore: 60,
            mode: 'matching',
            words: [word('shirt', '衬衫'), word('pants', '裤子'), word('hat', '帽子'), word('socks', '袜子')],
          },
          {
            id: 'g2-clothes-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('shirt', '衬衫'), word('pants', '裤子'), word('shoes', '鞋子'), word('hat', '帽子'), word('skirt', '裙子')],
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
            name: '第2关：更多天气',
            passScore: 60,
            words: [word('cloudy', '多云'), word('snowy', '下雪'), word('foggy', '有雾')],
          },
          {
            id: 'g3-weather-3',
            name: '第3关：冷暖感受',
            passScore: 60,
            words: [word('hot', '热'), word('cold', '冷'), word('warm', '温暖'), word('cool', '凉爽')],
          },
          {
            id: 'g3-weather-4',
            name: '第4关：自然现象',
            passScore: 60,
            words: [word('storm', '暴风雨'), word('rainbow', '彩虹')],
          },
          {
            id: 'g3-weather-5',
            name: '第5关：雷雨天',
            passScore: 60,
            words: [word('thunder', '雷'), word('lightning', '闪电')],
          },
          {
            id: 'g3-weather-listening',
            name: '第6关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('sunny', '晴朗'), word('rainy', '下雨'), word('windy', '有风'), word('cloudy', '多云'), word('hot', '热')],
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
          {
            id: 'g3-classroom-3',
            name: '第3关：书写工具',
            passScore: 60,
            words: [word('pencil', '铅笔'), word('eraser', '橡皮'), word('crayon', '蜡笔')],
          },
          {
            id: 'g3-classroom-4',
            name: '第4关：手工用品',
            passScore: 60,
            words: [word('scissors', '剪刀'), word('glue', '胶水')],
          },
          {
            id: 'g3-classroom-5',
            name: '第5关：教室设施',
            passScore: 60,
            words: [word('blackboard', '黑板'), word('window', '窗户'), word('door', '门')],
          },
          {
            id: 'g3-classroom-listening',
            name: '第6关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('desk', '书桌'), word('book', '书'), word('pen', '钢笔'), word('ruler', '尺子'), word('chair', '椅子')],
          },
        ],
      },
      {
        id: 'g3-time',
        name: '时间',
        levels: [
          {
            id: 'g3-time-1',
            name: '第1关：一天的时刻',
            passScore: 60,
            words: [word('morning', '早上'), word('afternoon', '下午'), word('evening', '晚上'), word('night', '夜晚')],
          },
          {
            id: 'g3-time-2',
            name: '第2关：日期词',
            passScore: 60,
            words: [word('today', '今天'), word('tomorrow', '明天'), word('yesterday', '昨天')],
          },
          {
            id: 'g3-time-3',
            name: '第3关：时间单位',
            passScore: 60,
            words: [word('week', '星期'), word('month', '月'), word('year', '年')],
          },
          {
            id: 'g3-time-4',
            name: '第4关：钟表词汇',
            passScore: 60,
            words: [word('hour', '小时'), word('minute', '分钟'), word('second', '秒')],
          },
          {
            id: 'g3-time-5',
            name: '第5关：日历词汇',
            passScore: 60,
            words: [word('day', '天'), word('date', '日期')],
          },
          {
            id: 'g3-time-listening',
            name: '第6关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('morning', '早上'), word('afternoon', '下午'), word('evening', '晚上'), word('night', '夜晚'), word('today', '今天')],
          },
        ],
      },
      {
        id: 'g3-transport',
        name: '交通工具',
        levels: [
          {
            id: 'g3-transport-1',
            name: '第1关：上学交通',
            passScore: 60,
            words: [word('bus', '公交车'), word('bike', '自行车'), word('train', '火车')],
          },
          {
            id: 'g3-transport-2',
            name: '第2关：出行方式',
            passScore: 60,
            words: [word('plane', '飞机'), word('boat', '小船'), word('taxi', '出租车')],
          },
          {
            id: 'g3-transport-3',
            name: '第3关：更多交通',
            passScore: 60,
            words: [word('ship', '轮船'), word('truck', '卡车')],
          },
          {
            id: 'g3-transport-4',
            name: '第4关：记忆翻牌',
            passScore: 60,
            mode: 'matching',
            words: [word('bus', '公交车'), word('bike', '自行车'), word('train', '火车'), word('plane', '飞机')],
          },
          {
            id: 'g3-transport-speak',
            name: '第5关：语音魔法阵',
            passScore: 60,
            mode: 'pronunciation',
            words: [word('bus', '公交车'), word('bike', '自行车'), word('train', '火车')],
          },
          {
            id: 'g3-transport-listening',
            name: '第6关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('bus', '公交车'), word('bike', '自行车'), word('train', '火车'), word('plane', '飞机'), word('boat', '小船')],
          },
        ],
      },
      {
        id: 'g3-days',
        name: '星期',
        levels: [
          {
            id: 'g3-days-1',
            name: '第1关：星期一到三',
            passScore: 60,
            words: [word('monday', '星期一'), word('tuesday', '星期二'), word('wednesday', '星期三')],
          },
          {
            id: 'g3-days-2',
            name: '第2关：星期四到五',
            passScore: 60,
            words: [word('thursday', '星期四'), word('friday', '星期五')],
          },
          {
            id: 'g3-days-3',
            name: '第3关：周末',
            passScore: 60,
            words: [word('saturday', '星期六'), word('sunday', '星期天')],
          },
          {
            id: 'g3-days-speak',
            name: '第4关：语音魔法阵',
            passScore: 60,
            mode: 'pronunciation',
            words: [word('monday', '星期一'), word('tuesday', '星期二'), word('wednesday', '星期三')],
          },
          {
            id: 'g3-days-listening',
            name: '第5关：声音侦探社',
            passScore: 60,
            mode: 'listening',
            words: [word('monday', '星期一'), word('tuesday', '星期二'), word('wednesday', '星期三'), word('thursday', '星期四'), word('friday', '星期五')],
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
            name: '第2关：公共服务职业',
            passScore: 70,
            words: [word('driver', '司机'), word('nurse', '护士'), word('police', '警察')],
          },
          {
            id: 'g4-jobs-3',
            name: '第3关：才艺职业',
            passScore: 70,
            words: [word('cook', '厨师'), word('artist', '艺术家'), word('singer', '歌手')],
          },
          {
            id: 'g4-jobs-4',
            name: '第4关：技术职业',
            passScore: 70,
            words: [word('worker', '工人'), word('engineer', '工程师')],
          },
          {
            id: 'g4-jobs-5',
            name: '第5关：更多职业',
            passScore: 70,
            words: [word('pilot', '飞行员'), word('dancer', '舞蹈家')],
          },
          {
            id: 'g4-jobs-listening',
            name: '第6关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('teacher', '老师'), word('doctor', '医生'), word('farmer', '农民'), word('driver', '司机'), word('nurse', '护士')],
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
          {
            id: 'g4-actions-2',
            name: '第2关：才艺动作',
            passScore: 70,
            words: [word('walk', '走'), word('sing', '唱歌'), word('dance', '跳舞')],
          },
          {
            id: 'g4-actions-3',
            name: '第3关：学习动作',
            passScore: 70,
            words: [word('read', '读'), word('write', '写'), word('draw', '画画')],
          },
          {
            id: 'g4-actions-4',
            name: '第4关：日常动作',
            passScore: 70,
            words: [word('eat', '吃'), word('drink', '喝'), word('sleep', '睡觉')],
          },
          {
            id: 'g4-actions-5',
            name: '第5关：户外动作',
            passScore: 70,
            words: [word('climb', '爬'), word('fly', '飞'), word('ride', '骑')],
          },
          {
            id: 'g4-actions-listening',
            name: '第6关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('run', '跑'), word('jump', '跳'), word('swim', '游泳'), word('walk', '走'), word('sing', '唱歌')],
          },
        ],
      },
      {
        id: 'g4-place',
        name: '地点',
        levels: [
          {
            id: 'g4-place-1',
            name: '第1关：常见地点',
            passScore: 70,
            words: [word('school', '学校'), word('park', '公园'), word('hospital', '医院')],
          },
          {
            id: 'g4-place-2',
            name: '第2关：公共场所',
            passScore: 70,
            words: [word('library', '图书馆'), word('zoo', '动物园'), word('museum', '博物馆')],
          },
          {
            id: 'g4-place-3',
            name: '第3关：购物休闲',
            passScore: 70,
            words: [word('supermarket', '超市'), word('restaurant', '餐厅'), word('cinema', '电影院')],
          },
          {
            id: 'g4-place-4',
            name: '第4关：交通场所',
            passScore: 70,
            words: [word('bank', '银行'), word('station', '车站')],
          },
          {
            id: 'g4-place-5',
            name: '第5关：户外场所',
            passScore: 70,
            words: [word('farm', '农场'), word('beach', '海滩')],
          },
          {
            id: 'g4-place-listening',
            name: '第6关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('school', '学校'), word('park', '公园'), word('hospital', '医院'), word('library', '图书馆'), word('zoo', '动物园')],
          },
        ],
      },
      {
        id: 'g4-sports',
        name: '运动',
        levels: [
          {
            id: 'g4-sports-1',
            name: '第1关：球类运动',
            passScore: 70,
            words: [word('badminton', '羽毛球'), word('volleyball', '排球'), word('tennis', '网球')],
          },
          {
            id: 'g4-sports-2',
            name: '第2关：户外运动',
            passScore: 70,
            words: [word('golf', '高尔夫球'), word('skating', '滑冰'), word('surfing', '冲浪')],
          },
          {
            id: 'g4-sports-3',
            name: '第3关：记忆翻牌',
            passScore: 70,
            mode: 'matching',
            words: [word('badminton', '羽毛球'), word('volleyball', '排球'), word('tennis', '网球'), word('golf', '高尔夫球')],
          },
          {
            id: 'g4-sports-speak',
            name: '第4关：语音魔法阵',
            passScore: 70,
            mode: 'pronunciation',
            words: [word('badminton', '羽毛球'), word('volleyball', '排球'), word('tennis', '网球')],
          },
          {
            id: 'g4-sports-listening',
            name: '第5关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('badminton', '羽毛球'), word('volleyball', '排球'), word('tennis', '网球'), word('golf', '高尔夫球'), word('skating', '滑冰')],
          },
        ],
      },
      {
        id: 'g4-shopping',
        name: '购物',
        levels: [
          {
            id: 'g4-shopping-1',
            name: '第1关：商店与价格',
            passScore: 70,
            words: [word('shop', '商店'), word('money', '钱'), word('price', '价格')],
          },
          {
            id: 'g4-shopping-2',
            name: '第2关：买卖动作',
            passScore: 70,
            words: [word('buy', '买'), word('sell', '卖'), word('pay', '付钱')],
          },
          {
            id: 'g4-shopping-3',
            name: '第3关：贵与便宜',
            passScore: 70,
            words: [word('cheap', '便宜'), word('expensive', '昂贵')],
          },
          {
            id: 'g4-shopping-4',
            name: '第4关：记忆翻牌',
            passScore: 70,
            mode: 'matching',
            words: [word('shop', '商店'), word('money', '钱'), word('buy', '买'), word('price', '价格')],
          },
          {
            id: 'g4-shopping-listening',
            name: '第5关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('shop', '商店'), word('money', '钱'), word('price', '价格'), word('buy', '买'), word('sell', '卖')],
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
          {
            id: 'g5-seasons-2',
            name: '第2关：四季感受',
            passScore: 70,
            words: [word('hot', '热'), word('cold', '冷'), word('warm', '温暖'), word('cool', '凉爽')],
          },
          {
            id: 'g5-seasons-3',
            name: '第3关：季节景象',
            passScore: 70,
            words: [word('leaves', '树叶'), word('snow', '雪'), word('sun', '太阳')],
          },
          {
            id: 'g5-seasons-4',
            name: '第4关：假期词汇',
            passScore: 70,
            words: [word('holiday', '假期'), word('semester', '学期')],
          },
          {
            id: 'g5-seasons-5',
            name: '第5关：丰收季',
            passScore: 70,
            words: [word('harvest', '收获'), word('bloom', '开花')],
          },
          {
            id: 'g5-seasons-6',
            name: '第6关：户外活动',
            passScore: 70,
            words: [word('picnic', '野餐'), word('kite', '风筝')],
          },
          {
            id: 'g5-seasons-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('spring', '春天'), word('summer', '夏天'), word('autumn', '秋天'), word('winter', '冬天'), word('hot', '热')],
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
            name: '第2关：更多情绪',
            passScore: 70,
            words: [word('tired', '疲倦'), word('excited', '兴奋'), word('scared', '害怕')],
          },
          {
            id: 'g5-feelings-3',
            name: '第3关：复杂情绪',
            passScore: 70,
            words: [word('surprised', '惊讶'), word('worried', '担心'), word('bored', '无聊')],
          },
          {
            id: 'g5-feelings-4',
            name: '第4关：情绪表达',
            passScore: 70,
            words: [word('proud', '骄傲'), word('nervous', '紧张')],
          },
          {
            id: 'g5-feelings-5',
            name: '第5关：内心感受',
            passScore: 70,
            words: [word('lonely', '孤独'), word('confused', '困惑')],
          },
          {
            id: 'g5-feelings-6',
            name: '第6关：积极心态',
            passScore: 70,
            words: [word('calm', '平静'), word('confident', '自信')],
          },
          {
            id: 'g5-feelings-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('happy', '开心'), word('sad', '难过'), word('angry', '生气'), word('tired', '疲倦'), word('excited', '兴奋')],
          },
        ],
      },
      {
        id: 'g5-festivals',
        name: '节日',
        levels: [
          {
            id: 'g5-festivals-1',
            name: '第1关：传统节日',
            passScore: 70,
            words: [word('festival', '节日'), word('birthday', '生日'), word('holiday', '假期')],
          },
          {
            id: 'g5-festivals-2',
            name: '第2关：庆祝用品',
            passScore: 70,
            words: [word('present', '礼物'), word('card', '贺卡'), word('cake', '蛋糕')],
          },
          {
            id: 'g5-festivals-3',
            name: '第3关：节日气氛',
            passScore: 70,
            words: [word('celebrate', '庆祝'), word('lantern', '灯笼'), word('firework', '烟花')],
          },
          {
            id: 'g5-festivals-4',
            name: '第4关：派对装饰',
            passScore: 70,
            words: [word('candle', '蜡烛'), word('balloon', '气球'), word('gift', '礼物')],
          },
          {
            id: 'g5-festivals-5',
            name: '第5关：庆典活动',
            passScore: 70,
            words: [word('parade', '游行'), word('costume', '服装')],
          },
          {
            id: 'g5-festivals-6',
            name: '第6关：传统文化',
            passScore: 70,
            words: [word('celebration', '庆典'), word('tradition', '传统')],
          },
          {
            id: 'g5-festivals-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('festival', '节日'), word('birthday', '生日'), word('holiday', '假期'), word('present', '礼物'), word('lantern', '灯笼')],
          },
        ],
      },
      {
        id: 'g5-directions',
        name: '方位',
        levels: [
          {
            id: 'g5-directions-1',
            name: '第1关：方向词',
            passScore: 70,
            words: [word('up', '上'), word('down', '下'), word('left', '左'), word('right', '右')],
          },
          {
            id: 'g5-directions-2',
            name: '第2关：相对位置',
            passScore: 70,
            words: [word('front', '前'), word('behind', '后'), word('beside', '旁边')],
          },
          {
            id: 'g5-directions-3',
            name: '第3关：远近位置',
            passScore: 70,
            words: [word('between', '之间'), word('near', '附近'), word('far', '远')],
          },
          {
            id: 'g5-directions-4',
            name: '第4关：南北方向',
            passScore: 70,
            words: [word('north', '北'), word('south', '南')],
          },
          {
            id: 'g5-directions-5',
            name: '第5关：东西方向',
            passScore: 70,
            words: [word('east', '东'), word('west', '西')],
          },
          {
            id: 'g5-directions-6',
            name: '第6关：内外位置',
            passScore: 70,
            words: [word('inside', '里面'), word('outside', '外面')],
          },
          {
            id: 'g5-directions-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('up', '上'), word('down', '下'), word('left', '左'), word('right', '右'), word('front', '前'), word('behind', '后')],
          },
        ],
      },
      {
        id: 'g5-personality',
        name: '性格',
        levels: [
          {
            id: 'g5-personality-1',
            name: '第1关：性格词',
            passScore: 70,
            words: [word('kind', '善良'), word('brave', '勇敢'), word('smart', '聪明'), word('shy', '害羞')],
          },
          {
            id: 'g5-personality-2',
            name: '第2关：待人接物',
            passScore: 70,
            words: [word('honest', '诚实'), word('friendly', '友好'), word('polite', '礼貌')],
          },
          {
            id: 'g5-personality-3',
            name: '第3关：处事态度',
            passScore: 70,
            words: [word('funny', '有趣'), word('serious', '认真'), word('patient', '耐心')],
          },
          {
            id: 'g5-personality-4',
            name: '第4关：做事方式',
            passScore: 70,
            words: [word('careful', '细心'), word('careless', '粗心')],
          },
          {
            id: 'g5-personality-5',
            name: '第5关：性情对比',
            passScore: 70,
            words: [word('active', '活泼'), word('quiet', '安静')],
          },
          {
            id: 'g5-personality-6',
            name: '第6关：更多性格',
            passScore: 70,
            words: [word('generous', '慷慨'), word('curious', '好奇')],
          },
          {
            id: 'g5-personality-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('kind', '善良'), word('brave', '勇敢'), word('smart', '聪明'), word('shy', '害羞'), word('honest', '诚实'), word('friendly', '友好')],
          },
        ],
      },
      {
        id: 'g5-compound',
        name: '复合词',
        levels: [
          {
            id: 'g5-compound-1',
            name: '第1关：生活复合词',
            passScore: 70,
            words: [word('classroom', '教室'), word('basketball', '篮球'), word('snowman', '雪人'), word('sunflower', '向日葵')],
          },
          {
            id: 'g5-compound-2',
            name: '第2关：随身物品',
            passScore: 70,
            words: [word('toothbrush', '牙刷'), word('raincoat', '雨衣'), word('sunglasses', '太阳镜')],
          },
          {
            id: 'g5-compound-3',
            name: '第3关：家庭称呼',
            passScore: 70,
            words: [word('grandmother', '祖母'), word('grandfather', '祖父')],
          },
          {
            id: 'g5-compound-4',
            name: '第4关：时间复合词',
            passScore: 70,
            words: [word('weekday', '工作日'), word('daytime', '白天')],
          },
          {
            id: 'g5-compound-5',
            name: '第5关：球类运动',
            passScore: 70,
            words: [word('football', '足球'), word('baseball', '棒球')],
          },
          {
            id: 'g5-compound-6',
            name: '第6关：房间名称',
            passScore: 70,
            words: [word('bedroom', '卧室'), word('bathroom', '浴室'), word('playground', '操场')],
          },
          {
            id: 'g5-compound-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('classroom', '教室'), word('basketball', '篮球'), word('snowman', '雪人'), word('toothbrush', '牙刷'), word('bedroom', '卧室')],
          },
        ],
      },
      {
        id: 'g5-abstract',
        name: '抽象概念',
        levels: [
          {
            id: 'g5-abstract-1',
            name: '第1关：抽象词汇',
            passScore: 70,
            words: [word('idea', '想法'), word('dream', '梦想'), word('peace', '和平'), word('hope', '希望')],
          },
          {
            id: 'g5-abstract-2',
            name: '第2关：内在品质',
            passScore: 70,
            words: [word('freedom', '自由'), word('courage', '勇气'), word('wisdom', '智慧')],
          },
          {
            id: 'g5-abstract-3',
            name: '第3关：价值观',
            passScore: 70,
            words: [word('truth', '真相'), word('justice', '正义')],
          },
          {
            id: 'g5-abstract-4',
            name: '第4关：美好品德',
            passScore: 70,
            words: [word('kindness', '善良'), word('patience', '耐心')],
          },
          {
            id: 'g5-abstract-5',
            name: '第5关：人生感受',
            passScore: 70,
            words: [word('happiness', '幸福'), word('friendship', '友谊')],
          },
          {
            id: 'g5-abstract-6',
            name: '第6关：创造思维',
            passScore: 70,
            words: [word('imagination', '想象力'), word('creativity', '创造力')],
          },
          {
            id: 'g5-abstract-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('idea', '想法'), word('dream', '梦想'), word('peace', '和平'), word('hope', '希望'), word('freedom', '自由'), word('courage', '勇气')],
          },
        ],
      },
      {
        id: 'g5-daily',
        name: '日常话题',
        levels: [
          {
            id: 'g5-daily-1',
            name: '第1关：日常生活',
            passScore: 70,
            words: [word('breakfast', '早餐'), word('homework', '作业'), word('weekend', '周末'), word('hobby', '爱好')],
          },
          {
            id: 'g5-daily-2',
            name: '第2关：一日三餐',
            passScore: 70,
            words: [word('lunch', '午餐'), word('dinner', '晚餐'), word('snack', '零食')],
          },
          {
            id: 'g5-daily-3',
            name: '第3关：兴趣爱好',
            passScore: 70,
            words: [word('exercise', '锻炼'), word('reading', '阅读')],
          },
          {
            id: 'g5-daily-4',
            name: '第4关：家务琐事',
            passScore: 70,
            words: [word('shopping', '购物'), word('cleaning', '打扫')],
          },
          {
            id: 'g5-daily-5',
            name: '第5关：休闲活动',
            passScore: 70,
            words: [word('traveling', '旅行'), word('cooking', '烹饪')],
          },
          {
            id: 'g5-daily-6',
            name: '第6关：放松时光',
            passScore: 70,
            words: [word('chatting', '聊天'), word('relaxing', '放松')],
          },
          {
            id: 'g5-daily-listening',
            name: '第7关：声音侦探社',
            passScore: 70,
            mode: 'listening',
            words: [word('breakfast', '早餐'), word('homework', '作业'), word('weekend', '周末'), word('hobby', '爱好'), word('lunch', '午餐'), word('dinner', '晚餐')],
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
