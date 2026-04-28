import type { Event } from './types';

// ============================================================
// 100天生存 - Chunk 1: 序章 至 第四天
// ============================================================

export const events100day: Event[] = [
  // ============================================================
  // 序章：重生
  // ============================================================
  {
    id: 'prologue_rebirth',
    title: '序章：重生',
    description: `上一世，丧尸病毒爆发。你苟延残喘地生存到正好一个月时，遭遇亲人背叛。
尸潮把你追堵在绝境，你为了不被感染，跳下悬崖结束了生命。

没想到你重生了，回到了丧尸病毒爆发前的6小时。

冥冥之中有一种直觉——"一定要生存到第80天。"

这一世，你将把你失去的全部拿回来。`,
    category: 'survival',
    choices: [
      {
        id: 'prologue_start',
        text: '开始新的人生',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_shelter_choice',
      },
    ],
  },

  // ============================================================
  // 序章：选择庇护所（末世爆发前5小时）
  // ============================================================
  {
    id: 'prologue_shelter_choice',
    title: '末世爆发前5小时 · 庇护所选择',
    description: `时间紧迫，不足以囤积大量物资。由于你有着前世的记忆，你决定优先找一处带着物资的庇护所，这样最节省时间。

你记得有两处相对安全的地点，请选择其中一处：`,
    category: 'survival',
    choices: [
      {
        id: 'shelter_villa',
        text: '山中别墅',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'shelter_villa_result',
        specialAction: 'set_shelter',
      },
      {
        id: 'shelter_bunker',
        text: '城郊的防空洞',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'shelter_bunker_result',
        specialAction: 'set_shelter',
      },
    ],
  },

  // 山中别墅结果
  {
    id: 'shelter_villa_result',
    title: '山中别墅',
    description: `这个别墅是一位富豪为应对紧急情况打造的末世堡垒，四面环山。

别墅内配有发电机、冷库、过滤系统、水循环系统，环境舒适且温暖。外墙上也安装了电力防护系统。

院子内还有一台改装过的越野车，实为末世绝佳之选。

别墅的冷库内有着足以生存一段时间的物资，和一把手枪。`,
    category: 'survival',
    choices: [
      {
        id: 'shelter_villa_continue',
        text: '继续',
        statChanges: { supplies: 50, ammo: 5, humanity: 0 },
        nextEventId: 'prologue_preparation',
      },
    ],
  },

  // 防空洞结果
  {
    id: 'shelter_bunker_result',
    title: '城郊的防空洞',
    description: `你选择了防空洞，里面环境虽然不算好，但应对末世的确是明智之举。

防空洞的外部全由水泥浇筑，里面包裹着厚重的金属。内部只配有简单的生活设施，但拥有电力与新风系统、净水器，并配备防毒通道。

通道内有一台防弹的改装车。防空洞的洞口隐蔽且配备金属密码门，不仅丧尸，没有你的允许人类也绝无进来的可能。

你意外的在仓库里发现了一些冷藏食物和一把老式左轮手枪。`,
    category: 'survival',
    choices: [
      {
        id: 'shelter_bunker_continue',
        text: '继续',
        statChanges: { supplies: 40, ammo: 10, humanity: 0 },
        nextEventId: 'prologue_preparation',
      },
    ],
  },

  // ============================================================
  // 序章：末世爆发前2小时 - 准备工作
  // ============================================================
  {
    id: 'prologue_preparation',
    title: '末世爆发前2小时 · 最后准备',
    description: `你决定再做一些准备……`,
    category: 'survival',
    choices: [
      {
        id: 'prep_food',
        text: '继续囤积食物',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prep_food_result',
      },
      {
        id: 'prep_medicine',
        text: '购买一些药品',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prep_medicine_result',
      },
      {
        id: 'prep_weapon',
        text: '购买一些武器',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prep_weapon_result',
      },
    ],
  },

  {
    id: 'prep_food_result',
    title: '囤积食物',
    description: `你购买了大量的马铃薯、白菜等易贮藏的蔬菜，又买了大量的方便面、压缩饼干等方便食品。

时间紧迫，肉食你只选择了高蛋白的牛肉，又买了一些补充维生素的水果。

你把物资全部放进了冷库内。这些食物，至少足够你在末世生存很久。`,
    category: 'survival',
    choices: [
      {
        id: 'prep_done',
        text: '继续',
        statChanges: { supplies: 70, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_outbreak',
      },
    ],
  },

  {
    id: 'prep_medicine_result',
    title: '购买药品',
    description: `你购买了各种药物，也包括了人体所需的微量元素、维生素等。

甚至，你搞来了一针肾上腺素。这东西关键时刻能救你的命。

【获得物品：肾上腺素】
效果：使用后，下一次选择免疫所有消耗`,
    category: 'survival',
    choices: [
      {
        id: 'prep_done',
        text: '继续',
        statChanges: { supplies: 40, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_outbreak',
        specialAction: 'add_item',
        itemToAdd: '肾上腺素',
      },
    ],
  },

  {
    id: 'prep_weapon_result',
    title: '购买武器',
    description: `你在黑市上购买了到一把猎枪和大量弹药。

你始终认为，拳头才是硬道理。`,
    category: 'survival',
    choices: [
      {
        id: 'prep_done',
        text: '继续',
        statChanges: { supplies: 0, ammo: 15, humanity: 0 },
        nextEventId: 'prologue_outbreak',
      },
    ],
  },

  // ============================================================
  // 序章：末世爆发 - 狗狗事件
  // ============================================================
  {
    id: 'prologue_outbreak',
    title: '末世爆发',
    description: `你打算继续囤积一些必备品的时候，商场里传来一声惨叫。几只丧尸正在啃咬路人。

你知道，末世爆发了。你急忙开车赶回庇护所。

城市街道上已经乱作一团，尖叫声与嘶吼声冲击着你的神经。

你走神时撞到了一只带着项圈的狗，看样子它无法行走了。

如果你现在直接走掉的话，它可能会丢失性命……`,
    category: 'survival',
    choices: [
      {
        id: 'dog_rescue',
        text: '带回庇护所救治（消耗弹药-3解决丧尸）',
        statChanges: { supplies: 0, ammo: -3, humanity: 0 },
        nextEventId: 'dog_rescue_result',
      },
      {
        id: 'dog_ignore',
        text: '无视它',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'dog_ignore_result',
      },
      {
        id: 'dog_convert',
        text: '转化为10点物资',
        statChanges: { supplies: 0, ammo: 0, humanity: -30 },
        nextEventId: 'dog_convert_result',
      },
    ],
  },

  {
    id: 'dog_rescue_result',
    title: '救助莱姆',
    description: `你击退了几只靠近的丧尸，小心翼翼地将受伤的狗狗抱上车。

你回到庇护所后救治了它，并给它起名"莱姆"。

它将是你末世中最值得信任的伙伴。`,
    category: 'survival',
    choices: [
      {
        id: 'dog_rescue_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day1_intro',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'lime',
          name: '莱姆',
          dailySupplyCost: 0,
          icon: '🐕',
          description: '忠诚的伙伴！庇护所里囤积了大量狗粮，因此不会消耗你的物资。',
        },
      },
    ],
  },

  {
    id: 'dog_ignore_result',
    title: '无视',
    description: `或许在平时你会找一家好一点的宠物医院救治它，但身处末世，莫名的仁慈就是对自己的残忍。

你认为自己没做错什么。`,
    category: 'survival',
    choices: [
      {
        id: 'dog_ignore_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day1_intro',
      },
    ],
  },

  {
    id: 'dog_convert_result',
    title: '转化物资',
    description: `末世到来，我不吃它，它也活不了。

你经历过一次末世，知道不能用正常的道德标准评判自己。

这不是狗，这是储备粮。如果这是一只鸡，你还会犹豫吗？

你在它可怜的眼神中结束了它的痛苦。`,
    category: 'survival',
    choices: [
      {
        id: 'dog_convert_continue',
        text: '继续',
        statChanges: { supplies: 10, ammo: 0, humanity: 0 },
        nextEventId: 'day1_intro',
      },
    ],
  },

  // ============================================================
  // 惊变第一天
  // ============================================================
  {
    id: 'day1_intro',
    title: '惊变第一天',
    description: `你在庇护所哪也没敢去。天黑了，你看着胳膊上的伤疤久久不能入睡。

这是上一世你在躲避尸潮时意外划伤的。为什么重生后还会存在？这真的是重生吗？

为了囤积物资有些仓促，你决定安全后找个时间调查一下。

还有那个内心最大的谜题——为什么会爆发丧尸病毒？

面对接下来的末世，你也陷入复杂的情绪。一个声音告诉你……`,
    category: 'survival',
    choices: [
      {
        id: 'day1_ruthless',
        text: '不择手段，活着比什么都重要',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'day1_ruthless_result',
      },
      {
        id: 'day1_humanity',
        text: '不要丧失人性，那与动物有什么区别',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day1_humanity_result',
      },
      {
        id: 'day1_truth',
        text: '真相比什么都重要，我要调查原因',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day1_truth_result',
      },
    ],
  },

  {
    id: 'day1_ruthless_result',
    title: '惊变第一天 · 抉择',
    description: `你告诉自己，这一世不会再犯同样的错误。

为了活下去，什么都可以牺牲。

这是末世的生存法则。`,
    category: 'survival',
    choices: [
      {
        id: 'day1_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_intro',
      },
    ],
  },

  {
    id: 'day1_humanity_result',
    title: '惊变第一天 · 抉择',
    description: `你告诫自己，无论发生什么，都不能丧失作为人的底线。

那与动物有什么区别？

你坚信，人性是黑暗中最后的光。`,
    category: 'survival',
    choices: [
      {
        id: 'day1_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_intro',
      },
    ],
  },

  {
    id: 'day1_truth_result',
    title: '惊变第一天 · 抉择',
    description: `你决定要找出真相。

你记得上一世死亡是末世爆发的一个月整。

到时候一定要再去悬崖看看——那里也许藏着你需要的答案。`,
    category: 'survival',
    choices: [
      {
        id: 'day1_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_intro',
      },
    ],
  },

  // ============================================================
  // 惊变第二天（消耗5物资）
  // ============================================================
  {
    id: 'day2_intro',
    title: '惊变第二天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day2_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day2_clear',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_clear',
      },
    ],
  },

  {
    id: 'day2_stay_result',
    title: '惊变第二天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。

你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day2_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day3_intro',
      },
    ],
  },

  // 清理丧尸事件（第二天）
  {
    id: 'day2_clear',
    title: '清理附近丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周围巡查，发现了几只在游荡的丧尸。你瞄准、射击……

清理完毕后，你在丧尸身上获得了一个收音机。

【获得物品：收音机】
效果：可以收听最新消息，了解外界动态`,
    category: 'combat',
    choices: [
      {
        id: 'day2_clear_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day3_intro',
        specialAction: 'add_item',
        itemToAdd: '收音机',
      },
    ],
  },

  // 探索物资事件
  {
    id: 'day2_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

准备就绪，你踏上了探索的旅程。在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: 'day2_explore_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home', // Don't advance day, just show location select
      },
    ],
  },

  // ============================================================
  // 惊变第三天（消耗5物资）
  // ============================================================
  {
    id: 'day3_intro',
    title: '惊变第三天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day3_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day3_clear',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_clear',
      },
      {
        id: 'day3_radio',
        text: '收听收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        requiredItem: '收音机',
        nextEventId: 'day3_radio',
      },
    ],
  },

  {
    id: 'day3_stay_result',
    title: '惊变第三天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。

你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day3_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day4_intro',
      },
    ],
  },

  // 清理丧尸事件（第三天）
  {
    id: 'day3_clear',
    title: '清理附近丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周围巡查，发现了几只在游荡的丧尸。你瞄准、射击……

清理完毕后，你在丧尸身上获得了一个收音机。

【获得物品：收音机】
效果：可以收听最新消息，了解外界动态`,
    category: 'combat',
    choices: [
      {
        id: 'day3_clear_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day4_intro',
        specialAction: 'add_item',
        itemToAdd: '收音机',
      },
    ],
  },

  // 收听收音机事件（第三天）
  {
    id: 'day3_radio',
    title: '收听收音机',
    description: `你打开收音机，仔细聆听……

"请人们保护好自己的安全，不要外出！！若打算外出，尽可能随时保留10颗以上的弹药，以防万一。"

"约翰博士正在想办法制造丧尸病毒血清。请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day3_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_intro',
      },
    ],
  },

  // 探索物资事件（第三天）
  {
    id: 'day3_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: 'day3_explore_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第四天（消耗5物资）
  // ============================================================
  {
    id: 'day4_intro',
    title: '惊变第四天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day4_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_stay',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day4_clear',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_clear',
      },
      {
        id: 'day4_radio',
        text: '收听收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        requiredItem: '收音机',
        nextEventId: 'day4_radio',
      },
    ],
  },

  // 苟在家里（第四天 - 根据庇护所类型有不同结果）
  {
    id: 'day4_stay',
    title: '惊变第四天 · 苟在家里',
    description: `你决定今天留在庇护所休息。

庇护所的环境让你感到一丝安心……`,
    category: 'survival',
    choices: [
      {
        id: 'day4_stay_villa',
        text: '探索别墅周围',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_event_intro',
      },
      {
        id: 'day4_stay_bunker',
        text: '休息',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day4_stay_bunker_result',
      },
    ],
  },

  {
    id: 'day4_stay_bunker_result',
    title: '惊变第四天 · 防空洞',
    description: `你看着防空洞的天花板，有些无聊，开始思考人生。

末世的残酷让你心情沮丧。

但你知道，活着就是希望。`,
    category: 'survival',
    choices: [
      {
        id: 'day4_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  // 清理丧尸事件（第四天）
  {
    id: 'day4_clear',
    title: '清理附近丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周围巡查，发现了几只在游荡的丧尸。你瞄准、射击……

清理完毕后，你在丧尸身上获得了一个收音机。

【获得物品：收音机】
效果：可以收听最新消息，了解外界动态`,
    category: 'combat',
    choices: [
      {
        id: 'day4_clear_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day5_intro',
        specialAction: 'add_item',
        itemToAdd: '收音机',
      },
    ],
  },

  // 收听收音机事件（第四天）
  {
    id: 'day4_radio',
    title: '收听收音机',
    description: `你打开收音机，仔细聆听……

"请人们保护好自己的安全，不要外出！！"

"请人们保护好自己的安全，不要外出！！尽可能随时保留10颗以上的弹药，以防万一。"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day4_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  // 探索物资事件（第四天）
  {
    id: 'day4_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: 'day4_explore_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 布莱克事件入口（别墅特有）
  // ============================================================
  {
    id: 'black_event_intro',
    title: '惊变第四天 · 意外发现',
    description: `你在别墅周围探索时，发现了一处隐蔽的山洞入口。

洞口被茂密的灌木丛遮盖，如果不仔细查看很难发现。洞口处有一些奇怪的痕迹——看起来像是有人最近进出过。

这在末世中意味着什么？可能是其他幸存者，也可能是危险……`,
    category: 'exploration',
    choices: [
      {
        id: 'black_event_enter',
        text: '进入山洞探索',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_event_1',
      },
      {
        id: 'black_event_leave',
        text: '暂时离开，记下位置',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  {
    id: 'black_event_1',
    title: '布莱克事件 · 第一章',
    description: `你小心翼翼地进入山洞。

洞穴内部比你想象的要宽敞得多。沿着潮湿的石壁前进，你发现了一些生活痕迹——熄灭的篝火、散落的罐头包装、还有一张简陋的地图。

地图上标注着几个地点，其中一个用红笔圈了出来：距离这里约两公里的一处废弃研究所。

正当你仔细研究地图时，身后传来了脚步声……`,
    category: 'exploration',
    choices: [
      {
        id: 'black_event_hide',
        text: '躲藏起来，观察来人',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'black_event_2a',
      },
      {
        id: 'black_event_confront',
        text: '主动现身，与对方对峙',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'black_event_2b',
      },
    ],
  },

  {
    id: 'black_event_2a',
    title: '布莱克事件 · 隐藏的观察',
    description: `你迅速躲到一块巨石后面，屏住呼吸。

来人是一个中年男人，穿着破旧的军装，背着一个沉重的背包。他的脸上有一道可怕的伤疤，但眼神中却透着一丝疲惫。

"出来吧，"他突然说道，"我看到你了。"

他的声音沙哑，但并没有恶意。"我不是你的敌人。我是布莱克，曾经是一名研究员……这个末世的真相，我或许知道一些。"`,
    category: 'social',
    choices: [
      {
        id: 'black_event_talk',
        text: '与他交谈',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'black_event_3',
      },
      {
        id: 'black_event_escape',
        text: '趁他不备悄悄离开',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  {
    id: 'black_event_2b',
    title: '布莱克事件 · 对峙',
    description: `你转过身去，迎上来人。

那是一个中年男人，穿着破旧的军装。他的脸上有一道可怕的伤疤，但眼神中透着一丝警惕。

"你是谁？"你问道。

"我叫布莱克，"他缓缓说道，"我曾经是一名研究员……如果你想知道这个末世的真相，我可以告诉你。但首先，我得确认你不是那些东西。"`,
    category: 'social',
    choices: [
      {
        id: 'black_event_cooperate',
        text: '表示愿意合作',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_event_3',
      },
      {
        id: 'black_event_refuse',
        text: '拒绝，转身离开',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  {
    id: 'black_event_3',
    title: '布莱克事件 · 真相',
    description: `布莱克深吸一口气，开始讲述他的故事。

"这场丧尸病毒……不是自然产生的。它是一场阴谋。"

"我在那家研究所工作过。那是一个名为'普罗米修斯计划'的秘密项目。军方想要制造一种生物武器，结果失控了。"

"病毒的源头就在那座废弃的研究所里。如果能找到原始样本，也许能制造出血清……"

他从背包里拿出一份文件。"这是我能给你的最后线索。接下来怎么做，由你决定。"`,
    category: 'survival',
    choices: [
      {
        id: 'black_event_accept',
        text: '接受任务，寻找研究所',
        statChanges: { supplies: 10, ammo: 5, humanity: 10 },
        nextEventId: 'black_event_end',
      },
      {
        id: 'black_event_decline',
        text: '婉拒，专注于生存',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  {
    id: 'black_event_end',
    title: '布莱克事件 · 新的线索',
    description: `布莱克点点头，似乎对你的选择很满意。

"你是个聪明人。记住，研究所在北方两公里处。那里的情况很危险，但如果能拿到原始样本……"

"希望你能成功。这个世界需要像你这样的人。"

布莱克消失在洞穴深处，留下了你一人和那份关于"普罗米修斯计划"的文件。

你获得了重要线索：废弃研究所的位置。

现在，你需要做出决定——是继续生存之路，还是追寻真相？`,
    category: 'survival',
    choices: [
      {
        id: 'black_event_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_intro',
      },
    ],
  },

  // ============================================================
  // 惊变第五天 - 入口（根据庇护所类型分支）
  // ============================================================
  {
    id: 'day5_intro',
    title: '惊变第五天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day5_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_stay',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day5_clear',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_clear',
      },
      {
        id: 'day5_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_radio',
      },
    ],
  },

  {
    id: 'day5_stay',
    title: '惊变第五天 · 苟在家里',
    description: `你为了犒劳自己，给自己做了一份珍藏的意大利面，美味在你口腔迸发。

你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day5_stay_villa',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'black_home_invasion',
      },
      {
        id: 'day5_stay_bunker',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day5_bunker_luna',
      },
    ],
  },

  {
    id: 'day5_clear',
    title: '清理附近丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你在丧尸身上获得了一个收音机。

【获得物品：收音机】`,
    category: 'combat',
    choices: [
      {
        id: 'day5_clear_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day5_stay',
        specialAction: 'add_item',
        itemToAdd: '收音机',
      },
    ],
  },

  {
    id: 'day5_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"若打算外出，尽可能随时保留10颗以上的弹药，以防万一。"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day5_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_stay',
      },
    ],
  },

  {
    id: 'day5_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: 'day5_explore_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 布莱克事件 - 别墅入侵分支（完整版）
  // ============================================================
  {
    id: 'black_home_invasion',
    title: '布莱克事件 · 不速之客',
    description: `你打算犒劳自己一下，煎了一份牛排。

别墅的房门却突然被打开了，一个陌生的男人惊讶地看着正在吃牛排的你。

他有些狼狈，略微紧张地问你：

"伙计，这是我的房子，你怎么在这里？"`,
    category: 'social',
    choices: [
      {
        id: 'black_invasion_a_agree',
        text: '同意——虽然物资是我的，但庇护所毕竟是他的',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_agree',
      },
      {
        id: 'black_invasion_a_disagree',
        text: '不同意——我的物资不够两个人生存，庇护所也不会有两个人存在',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_b',
      },
    ],
  },

  {
    id: 'black_invasion_agree',
    title: '布莱克事件 · 妥协',
    description: `你同意了。他友好地与你握手，并告诉了你他的名字——布莱克。

为了表示诚意，他把所有弹药与物资交由你保管。

"我们可以一起在这里生存下去。"布莱克说道。

你接受了这位新的伙伴。`,
    category: 'social',
    choices: [
      {
        id: 'black_agree_continue',
        text: '继续',
        statChanges: { supplies: 10, ammo: 5, humanity: 5 },
        nextEventId: 'day6_intro',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'black',
          name: '布莱克',
          dailySupplyCost: 10,
          icon: '🧔',
          description: '一位富豪，别墅庇护所的主人，看起来很和善，但总觉得他的眼神里有一丝随时都可能爆发的狠辣。',
        },
      },
    ],
  },

  {
    id: 'black_invasion_b',
    title: '布莱克事件 · 对峙',
    description: `你摇了摇头："抱歉，我无法归还房子。如果末世结束，我愿意承担一切后果。但现在请你离开。"

陌生的男人摇了摇头，声音逐渐变冷，手摸向后腰：

"真的没得商量了吗？"`,
    category: 'combat',
    choices: [
      {
        id: 'black_b_fight',
        text: '与其进行搏斗',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_b_fight',
      },
      {
        id: 'black_b_dog',
        text: '叫莱姆一起战斗（需要拥有伙伴：莱姆）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_b_dog',
      },
      {
        id: 'black_b_shoot',
        text: '掏枪（消耗8点弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_b_shoot',
      },
      {
        id: 'black_b_surrender',
        text: '投降——大哥我闹玩呢，欢迎回家',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_home_invasion',
      },
    ],
  },

  {
    id: 'black_invasion_b_fight',
    title: '布莱克事件 · 搏斗',
    description: `你在他掏枪之前扔出了牛排，转移了他的注意力。

你趁机与其扭打在一起。

最终你制服了他。没收了他的枪。但你也受了很严重的伤。`,
    category: 'combat',
    choices: [
      {
        id: 'black_fight_continue',
        text: '继续',
        statChanges: { supplies: -10, ammo: 5, humanity: 0 },
        nextEventId: 'black_invasion_c',
      },
    ],
  },

  {
    id: 'black_invasion_b_dog',
    title: '布莱克事件 · 莱姆参战',
    description: `你吹了个口哨。男人有些疑惑之时，莱姆扑到了他的身上。

你趁机制服了他。没收了他的枪。`,
    category: 'combat',
    choices: [
      {
        id: 'black_dog_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 5, humanity: 0 },
        nextEventId: 'black_invasion_c',
      },
    ],
  },

  {
    id: 'black_invasion_b_shoot',
    title: '布莱克事件 · 致命一击',
    description: `你先他一步掏出随身携带的枪，一枪结果了他。

他没想到你如此狠辣与果决。

带着怨恨的眼神看着你，缓缓地倒了下去。

你在他身上搜索到一把枪。`,
    category: 'combat',
    choices: [
      {
        id: 'black_shoot_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 5, humanity: -20 },
        nextEventId: 'black_invasion_e',
      },
    ],
  },

  {
    id: 'black_invasion_c',
    title: '布莱克事件 · 审讯',
    description: `你看着被你制服的男人，得知了他的名字叫做布莱克。

他连连求饶，并发誓不会再来打扰你，求你放过他。

你必须做出决定……`,
    category: 'social',
    choices: [
      {
        id: 'black_c_forgive',
        text: '得饶人处且饶人——放他一马',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_d',
      },
      {
        id: 'black_c_kill',
        text: '绝不给自己留后患',
        statChanges: { supplies: 0, ammo: 0, humanity: -20 },
        nextEventId: 'black_invasion_e',
      },
    ],
  },

  {
    id: 'black_invasion_d',
    title: '布莱克事件 · 背叛',
    description: `你放过了他，他连连道谢，屁滚尿流地跑走了。

晚上你休息的时候，突然感觉一阵头晕目眩。

布莱克出现在你面前。

"蠢货，庇护所的新风系统安装了内置迷烟。当然了，你肯定不会知道的。去死吧。"

你疏忽了。毕竟是他的房子，他怎么可能善罢甘休，你一时的心善害了你自己。

你懊悔的想着，真是给重生者丢脸了。

"砰砰砰砰"几声枪响打破了夜晚的宁静……`,
    category: 'crisis',
    choices: [
      {
        id: 'black_d_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_invasion_near_death',
      },
    ],
  },

  {
    id: 'black_invasion_near_death',
    title: '濒死状态',
    description: `你陷入了濒死状态……

幸好你的身体还撑得住。你勉强逃脱了。

但代价是消耗了30点物资来维持生命。`,
    category: 'crisis',
    choices: [
      {
        id: 'black_near_death_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_intro',
        specialAction: 'near_death',
      },
    ],
  },

  {
    id: 'black_invasion_e',
    title: '布莱克事件 · 终结',
    description: `他失去了生命体征。

你叹息一声。甩出脑中那些复杂的道德情绪。

看着他，你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'black_e_bury',
        text: '在院中安葬',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'black_invasion_buried',
        ending: '别墅的主人',
      },
      {
        id: 'black_e_convert',
        text: '转化为30点物资',
        statChanges: { supplies: 30, ammo: 0, humanity: -30 },
        nextEventId: 'day6_intro',
        ending: '底线',
      },
    ],
  },

  {
    id: 'black_invasion_buried',
    title: '布莱克事件 · 安葬',
    description: `你将他安葬在院中。也算是让他"住"在这儿了。

如果可能的话，你实在不想这样做。你对他鞠了一躬，深深的表达了歉意。

你觉得自己这种形式主义有些虚伪，但这些也提醒着你：你是一名人类。

【获得结局词条：别墅的主人】
【分数：+250，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'black_buried_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_intro',
      },
    ],
  },

  // ============================================================
  // 惊变第五天（防空洞特有事件入口）
  // ============================================================
  {
    id: 'day5_bunker_luna',
    title: '惊变第五天 · 露娜事件',
    description: `今天外面正下着冰冷的雨，你正打算出门。

金属门外传来了急促，且微弱的哀求声：

"救命啊，我知道里面有人…有东西在追我们…"

你用防空洞的潜望镜看到门外是一对母女。老母亲浑身湿透，脸色惨白。她倒在女儿的怀里已经奄奄一息，不知道是否被感染。

她的女儿看起来和你差不多年纪，长得很漂亮，正跪在那里哭着向你求救。

远处似乎有黑色的身影在朝这里蹒跚而来。

你知道开门会意味着风险，于是你决定……`,
    category: 'crisis',
    choices: [
      {
        id: 'luna_open_door',
        text: '开门接纳',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_event_a',
      },
      {
        id: 'luna_cold_reject',
        text: '冷酷驱逐',
        statChanges: { supplies: 0, ammo: -1, humanity: -10 },
        nextEventId: 'luna_event_rejected',
      },
    ],
  },

  {
    id: 'luna_event_a',
    title: '露娜事件 · 抉择',
    description: `你无法对一对无助的母女硬起心肠，你迅速开门让二人进入防空洞避难。

女生不断的向你道谢，你决定赶紧查看她母亲的伤势……

老母亲此刻双眼浑浊，呼吸急促，她的左臂有一处被衣物简单包扎着伤口。伤口边缘泛着不自然的黑青色。

凭着上一世的经验，你知道这是感染的晚期症状，变异即将发生。

眼前这位老母亲马上就会变成一具行尸走肉。

此时，你必须立刻做出决定：`,
    category: 'crisis',
    choices: [
      {
        id: 'luna_kill_mother',
        text: '当机立断，在变异前终结老母亲（消耗1弹药）',
        statChanges: { supplies: 0, ammo: -1, humanity: 0 },
        nextEventId: 'luna_event_b',
      },
      {
        id: 'luna_isolate_mother',
        text: '时间还够，先将母亲隔离',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_event_c',
      },
    ],
  },

  {
    id: 'luna_event_b',
    title: '露娜事件 · 愤怒的女儿',
    description: `你一把推开哭泣的女子，对准老母亲的额头，在她还未变异之前结果了她。

可你刚刚在一个女儿面前杀死她的母亲，她愤怒的掏出身后的匕首对准了你。

"她已经没救了。下一秒就可能变成丧尸攻击我们，你也想死吗？"

可眼前的女生已经歇斯底里了，根本不听你的解释。`,
    category: 'combat',
    choices: [
      {
        id: 'luna_kill_daughter_1',
        text: '不识好歹，陪你妈妈去吧（消耗1弹药）',
        statChanges: { supplies: 0, ammo: -1, humanity: -10 },
        nextEventId: 'luna_event_d',
      },
      {
        id: 'luna_kill_daughter_3',
        text: '越想越气，连开三枪',
        statChanges: { supplies: 0, ammo: -3, humanity: -10 },
        nextEventId: 'luna_event_d_ammo',
      },
    ],
  },

  {
    id: 'luna_event_d',
    title: '露娜事件 · 母女双亡',
    description: `你明明救了她，她居然还这样做，于是你一枪结果了她的生命。

你甚至认为自己一时心软放她们进来都是错的，平白给自己增加了麻烦。

看着躺在地上的母女二人，你心中不免有些感慨，怎么处理呢？`,
    category: 'survival',
    choices: [
      {
        id: 'luna_throw_out',
        text: '扔出去',
        statChanges: { supplies: 0, ammo: 5, humanity: 0 },
        nextEventId: 'day6_intro',
      },
      {
        id: 'luna_bury_2',
        text: '埋葬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_intro',
      },
      {
        id: 'luna_convert_2',
        text: '转化为物资',
        statChanges: { supplies: 30, ammo: 0, humanity: -30 },
        nextEventId: 'day6_intro',
        ending: '底线',
      },
    ],
  },

  {
    id: 'luna_event_d_ammo',
    title: '露娜事件 · 母女双亡',
    description: `"砰砰砰"你连开三枪，结果了她的生命。

随后把她与她妈妈的尸体扔到了外面。任由冷冽的雨点拍在她们的身上。

你心里发誓，再遇到这种情况绝不心软了。

回来的路上你捡到了5发弹药。`,
    category: 'survival',
    choices: [
      {
        id: 'luna_d_ammo_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 5, humanity: 0 },
        nextEventId: 'day6_intro',
      },
    ],
  },

  {
    id: 'luna_event_c',
    title: '露娜事件 · 隔离',
    description: `你看着泪眼婆娑的女生说道："你母亲很快就会变异，我们需要把她隔离在这里，这也是我能给她最后的尊严，也是我们能活下去的办法。"

你不顾女孩的哀求，将老母亲关到防空洞的密室里，将她绑住后，锁上了门。

密室内传来令人毛骨悚然的抓挠声和低沉的嘶吼声。她的母亲开始向丧尸转化了。

此刻露娜才相信了你的说法。

"你说得对…"她的声音沙哑而平静，"她…已经不存在了。"

露娜希望能亲自送她妈妈最后一程，你答应了她的要求。随后和露娜一起埋葬了她的母亲。

而关于露娜……`,
    category: 'social',
    choices: [
      {
        id: 'luna_accept',
        text: '接纳她作为同伴',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'luna_joined',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'luna',
          name: '露娜',
          dailySupplyCost: 5,
          icon: '👩',
          description: '一位善良的女孩，可能会为你在末世中生存带来一丝人性的温暖。',
        },
      },
      {
        id: 'luna_send_away',
        text: '你的物资不够两个人生存，送她离开（消耗物资10）',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'luna_sent_away',
        ending: '末世女王',
      },
    ],
  },

  {
    id: 'luna_joined',
    title: '露娜事件 · 新的同伴',
    description: `露娜深深的看了你一眼，她心中暗发誓，绝不会辜负你这么善良的人。

她成为了你末世中重要的伙伴。`,
    category: 'social',
    choices: [
      {
        id: 'luna_joined_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_intro',
      },
    ],
  },

  {
    id: 'luna_sent_away',
    title: '露娜事件 · 离别',
    description: `你坦言自己的物资并不够两个人生存，她在这里躲了一夜后你送她离开了。

临走时，你给她拿了一些物资。她感激地看着你，随后启程。

她的脚步很坚毅，但一个女孩在这末世又能坚持多久呢……`,
    category: 'survival',
    choices: [
      {
        id: 'luna_sent_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_intro',
      },
    ],
  },

  {
    id: 'luna_event_rejected',
    title: '露娜事件 · 拒绝',
    description: `你用对讲机冷冰冰的告诉她们："立刻离开，否则我将采取极端措施！"

你朝外面空地开了一枪，枪声在雨夜中格外刺耳。

门外的哀求声似乎变成了绝望的哭泣和渐行渐远的脚步声。

你知道，迎接她们的结局注定是死亡。但末世中，死亡的人可并不止这对母女。

你整理了心情，随后继续出门探索物资。`,
    category: 'survival',
    choices: [
      {
        id: 'luna_rejected_continue',
        text: '选择区域探索',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
    ],
  },

  // ============================================================
  // 惊变第六天（占位符）
  // ============================================================
  {
    id: 'day6_intro',
    title: '惊变第六天',
    description: `新的一天开始了。

末世的生存还在继续……`,
    category: 'survival',
    choices: [
      {
        id: 'day6_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_stay_result',
      },
      {
        id: 'day6_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day6_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_radio',
      },
    ],
  },

  {
    id: 'day6_stay_result',
    title: '惊变第六天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day6_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day7_intro',
      },
    ],
  },

  {
    id: 'day6_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day6_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_intro',
      },
    ],
  },
  {
    id: 'day7_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第七天（占位符）
  // ============================================================
  {
    id: 'day7_intro',
    title: '惊变第七天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day7_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day7_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_radio',
      },
    ],
  },

  {
    id: 'day7_stay_result',
    title: '惊变第七天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day7_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day8_intro',
      },
    ],
  },

  {
    id: 'day7_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day7_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_intro',
      },
    ],
  },
  {
    id: 'day8_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第八天（占位符）
  // ============================================================
  {
    id: 'day8_intro',
    title: '惊变第八天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day8_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day8_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_radio',
      },
    ],
  },

  {
    id: 'day8_stay_result',
    title: '惊变第八天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day8_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day9_intro',
      },
    ],
  },

  {
    id: 'day8_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day8_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_intro',
      },
    ],
  },
  {
    id: 'day9_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第九天（占位符）
  // ============================================================
  {
    id: 'day9_intro',
    title: '惊变第九天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day9_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day9_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_radio',
      },
    ],
  },

  {
    id: 'day9_stay_result',
    title: '惊变第九天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day9_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day10_intro',
      },
    ],
  },

  {
    id: 'day9_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day9_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_intro',
      },
    ],
  },
  {
    id: 'day10_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第十天（物资消耗增加至10）
  // ============================================================
  {
    id: 'day10_intro',
    title: '惊变第十天',
    description: `转眼间末世开启已经十天了。

目前全球电力系统瘫痪，失去人类的操作。大部分地区发生了爆炸，甚至核泄漏等事件，这导致天空也变得异常起来。

好在你的庇护所足够安全。只要物资充足，目前的生存就能得到保障。

今天你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day10_stay',
        text: '苟在家里（新事件，仅今天）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_stay',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day10_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_radio',
      },
    ],
  },

  {
    id: 'day10_stay',
    title: '惊变第十天 · 苟在家里',
    description: `你今天不打算出门，仔细地检查了庇护所内部构造。

庇护所的环境让你感到一丝安心……`,
    category: 'survival',
    choices: [
      {
        id: 'day10_stay_villa',
        text: '探索别墅',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_villa_event',
      },
      {
        id: 'day10_stay_bunker',
        text: '在防空洞休息',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_bunker_event',
      },
    ],
  },

  {
    id: 'day10_villa_event',
    title: '惊变第十天 · 别墅探索',
    description: `你仔细地检查了别墅内部构造。没有任何问题。

但你在某个衣柜发现了暗格，里面有一把霰弹枪和一些压缩饼干。`,
    category: 'survival',
    choices: [
      {
        id: 'day10_villa_continue',
        text: '继续',
        statChanges: { supplies: 30, ammo: 10, humanity: 0 },
        nextEventId: 'day10_villa_black_check',
      },
    ],
  },

  {
    id: 'day10_villa_black_check',
    title: '惊变第十天 · 布莱克',
    description: `你扭头看向身旁的布莱克，他有些尴尬。

你心中也开始若有所思……`,
    category: 'social',
    choices: [
      {
        id: 'day10_black_confront',
        text: '质问他',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_black_talk',
      },
      {
        id: 'day10_black_ignore',
        text: '暂时不问',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day11_intro',
      },
    ],
  },

  {
    id: 'day10_black_talk',
    title: '惊变第十天 · 布莱克的秘密',
    description: `"你到底是谁？"你质问道。

布莱克沉默了一会儿，缓缓开口：

"我确实是这别墅的主人……但这别墅当初为什么建在这里，我自己也不完全清楚。我父亲留下的东西，或许比我们想象的更复杂。"

"普罗米修斯计划……我父亲的遗物中有一些文件，或许对你有用。"

他递给你一份泛黄的文件，上面写着"普罗米修斯计划 - 第二阶段"。`,
    category: 'social',
    choices: [
      {
        id: 'day10_black_accept',
        text: '接受文件',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day11_intro',
      },
      {
        id: 'day10_black_refuse',
        text: '拒绝',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day11_intro',
      },
    ],
  },

  {
    id: 'day10_bunker_event',
    title: '惊变第十天 · 防空洞建设',
    description: `你今天不打算出门，而是在防空洞打造了培育室。

你种植了一些能快速生长的菌类，为接下来的物资储备做了准备。`,
    category: 'survival',
    choices: [
      {
        id: 'day10_bunker_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_bunker_luna_check',
      },
    ],
  },

  {
    id: 'day10_bunker_luna_check',
    title: '惊变第十天 · 露娜',
    description: `你一直在辛勤劳作，露娜见帮不上忙，只好偶尔帮你擦擦额头的汗水。

你与她不经意的对视，她有些脸红……`,
    category: 'social',
    choices: [
      {
        id: 'day10_luna_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day11_intro',
      },
    ],
  },

  {
    id: 'day10_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"若打算外出，尽可能随时保留10颗以上的弹药，以防万一。"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day10_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day11_intro',
      },
    ],
  },
  {
    id: 'day11_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十一天（占位符）
  // ============================================================
  {
    id: 'day11_intro',
    title: '惊变第十一天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day11_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day11_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day11_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day11_radio',
      },
    ],
  },

  {
    id: 'day11_stay_result',
    title: '惊变第十一天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day11_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day12_intro',
      },
    ],
  },

  {
    id: 'day11_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day11_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day12_intro',
      },
    ],
  },
  {
    id: 'day12_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十二天（占位符）
  // ============================================================
  {
    id: 'day12_intro',
    title: '惊变第十二天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day12_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day12_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day12_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day12_radio',
      },
    ],
  },

  {
    id: 'day12_stay_result',
    title: '惊变第十二天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day12_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day13_intro',
      },
    ],
  },

  {
    id: 'day12_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day12_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day13_intro',
      },
    ],
  },
  {
    id: 'day13_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十三天（占位符）
  // ============================================================
  {
    id: 'day13_intro',
    title: '惊变第十三天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day13_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day13_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day13_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day13_radio',
      },
    ],
  },

  {
    id: 'day13_stay_result',
    title: '惊变第十三天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day13_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day14_intro',
      },
    ],
  },

  {
    id: 'day13_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day13_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day14_intro',
      },
    ],
  },
  {
    id: 'day14_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十四天（占位符）
  // ============================================================
  {
    id: 'day14_intro',
    title: '惊变第十四天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day14_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day14_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day14_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day14_radio',
      },
    ],
  },

  {
    id: 'day14_stay_result',
    title: '惊变第十四天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day14_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day15_intro',
      },
    ],
  },

  {
    id: 'day14_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day14_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day15_intro',
      },
    ],
  },
  {
    id: 'day15_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第十五天
  // ============================================================
  {
    id: 'day15_intro',
    title: '惊变第十五天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day15_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day15_stay',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day15_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day15_radio',
      },
    ],
  },

  {
    id: 'day15_stay',
    title: '惊变第十五天 · 苟在家里',
    description: `你决定休息一天，睡了一个大觉。

末世下紧张压抑的心情也有些放松了下来。`,
    category: 'survival',
    choices: [
      {
        id: 'day15_stay_basic',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day15_partner_check',
      },
    ],
  },

  {
    id: 'day15_partner_check',
    title: '惊变第十五天 · 伙伴互动',
    description: `休息的时候，你想起了身边的伙伴们……`,
    category: 'social',
    choices: [
      {
        id: 'day15_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day16_intro',
      },
    ],
  },

  {
    id: 'day15_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"若打算外出，尽可能随时保留10颗以上的弹药，以防万一。"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day15_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day16_intro',
      },
    ],
  },
  {
    id: 'day17_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十六天（占位符）
  // ============================================================
  {
    id: 'day16_intro',
    title: '惊变第十六天',
    description: `新的一天开始了。

末世的生存还在继续……

【待续】`,
    category: 'survival',
    choices: [
      {
        id: 'day16_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day17_intro',
      },
    ],
  },

  // ============================================================
  // 第十六天（占位符）
  // ============================================================
  {
    id: 'day17_intro',
    title: '惊变第十七天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day17_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day17_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day17_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day17_radio',
      },
    ],
  },

  {
    id: 'day17_stay_result',
    title: '惊变第十七天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day17_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day18_intro',
      },
    ],
  },

  {
    id: 'day17_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day17_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day18_intro',
      },
    ],
  },
  {
    id: 'day18_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十八天（占位符）
  // ============================================================
  {
    id: 'day18_intro',
    title: '惊变第十八天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day18_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day18_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day18_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day18_radio',
      },
    ],
  },

  {
    id: 'day18_stay_result',
    title: '惊变第十八天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day18_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day19_intro',
      },
    ],
  },

  {
    id: 'day18_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day18_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day19_intro',
      },
    ],
  },
  {
    id: 'day19_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第十九天（占位符）
  // ============================================================
  {
    id: 'day19_intro',
    title: '惊变第十九天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day19_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day19_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day19_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day19_radio',
      },
    ],
  },

  {
    id: 'day19_stay_result',
    title: '惊变第十九天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day19_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day20_intro',
      },
    ],
  },

  {
    id: 'day19_radio',
    title: '收听收音机',
    description: `"请人们保护好自己的安全，不要外出！！"

"约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"`,
    category: 'survival',
    choices: [
      {
        id: 'day19_radio_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day20_intro',
      },
    ],
  },
  {
    id: 'day20_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第二十天
  // ============================================================
  {
    id: 'day20_intro',
    title: '惊变第二十天',
    description: `人类的适应速度总是很快的。

根据前世记忆，你知道今天开始郊外会存在一个"黎明者营地"，那里面可以置换弹药或物资，甚至可以通过游戏赢得一些物资。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day20_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day20_stay_result',
      },
      {
        id: 'day20_lime_event',
        text: '外出探索物资（伙伴有莱姆触发新事件）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lime_event_intro',
      },
      {
        id: 'day20_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day20_stay_result',
    title: '惊变第二十天 · 苟在家里',
    description: `你看着庇护所的天花板，有些无聊，开始思考人生。

结果emo了，心情沮丧。`,
    category: 'survival',
    choices: [
      {
        id: 'day20_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day21_intro',
      },
    ],
  },

  // ============================================================
  // 黎明者营地（固定事件）
  // ============================================================
  {
    id: 'dawn_camp',
    title: '黎明者营地',
    description: `你来到了黎明者营地。

这是一个由十多名幸存者在某个天台上组成的据点，易守难攻。

很多幸存者都会来此交易物资。这里可以置换弹药或物资，甚至可以通过游戏赢得一些物资。

你想做什么？`,
    category: 'social',
    choices: [
      {
        id: 'dawn_trade_supplies',
        text: '物资交换弹药（10物资 → 5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
        specialAction: 'trade_supplies_ammo',
      },
      {
        id: 'dawn_trade_ammo',
        text: '弹药交换物资（5弹药 → 10物资）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
        specialAction: 'trade_ammo_supplies',
      },
      {
        id: 'dawn_dice_game',
        text: '"以大搏小"游戏（押注10物资）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp_dice_result',
        specialAction: 'dice_game',
      },
      {
        id: 'dawn_roulette_game',
        text: '"我和你赌命！"游戏（50天后开启）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp_roulette',
      },
      {
        id: 'dawn_go_home',
        text: '回家',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day20_return_home',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'dawn_camp_dice_result',
    title: '黎明者营地 · 以大搏小',
    description: `🎲 你掷出了骰子...

（骰子结果将在选择后显示）

如果四个骰子点数都不同，你获胜！将获得押注的一半作为奖励，押注返还。
如果出现重复点数，你输了，押注将被扣除。`,
    category: 'social',
    choices: [
      {
        id: 'dawn_dice_back',
        text: '返回',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'dawn_camp_roulette',
    title: '黎明者营地 · 赌命游戏',
    description: `这个游戏极其危险！！

玩法：双方参与人员持一把左轮手枪，弹夹内只有一发子弹。双方依次对自己开枪，出现数字4则命中。命中者直接死亡，无法跳过。

警告：若非活不下去，建议不要尝试！！

获胜者奖励100物资。

失败将获得结局词条《我不是主角》`,
    category: 'social',
    choices: [
      {
        id: 'dawn_roulette_accept',
        text: '接受挑战',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp_roulette_result',
      },
      {
        id: 'dawn_roulette_back',
        text: '算了，还是保命要紧',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'dawn_camp_roulette_result',
    title: '黎明者营地 · 赌命',
    description: `你决定赌命……

左轮手枪在你手中发出清脆的咔嗒声。

你扣动扳机……

砰！！

【系统提示：赌命游戏风险极高，建议玩家谨慎选择】`,
    category: 'social',
    choices: [
      {
        id: 'dawn_roulette_result_continue',
        text: '继续',
        statChanges: { supplies: 100, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
        ending: '赌命成功',
      },
    ],
  },

  {
    id: 'day20_return_home',
    title: '惊变第二十天 · 回家',
    description: `你回到了庇护所。

今天还可以做其他事情……`,
    category: 'survival',
    choices: [
      {
        id: 'day20_return_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day20_stay_result',
      },
      {
        id: 'day20_return_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
    ],
  },
  {
    id: 'day21_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 莱姆事件
  // ============================================================
  {
    id: 'lime_event_intro',
    title: '莱姆事件 · 探索',
    description: `你最近探查到两处物资偏多的地点，但有一些危险。

你决定带着莱姆一同前往。

你想去哪里？`,
    category: 'exploration',
    choices: [
      {
        id: 'lime_event_police',
        text: '偏远的警局',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lime_event_police_result',
      },
      {
        id: 'lime_event_supermarket',
        text: '丧尸偏多的超市（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lime_event_supermarket_result',
      },
    ],
  },

  {
    id: 'lime_event_police_result',
    title: '莱姆事件 · 警局',
    description: `终于到了警察局。

莱姆好像对这里特别熟悉。

你在警局搜索到5弹药，你看到了一张照片。一名警长与莱姆的合影。

原来莱姆之前居然是……你想起撞到它那天，它好像脖子上带着项圈。`,
    category: 'exploration',
    choices: [
      {
        id: 'lime_event_police_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 5, humanity: 0 },
        nextEventId: 'lime_event_a',
      },
    ],
  },

  {
    id: 'lime_event_supermarket_result',
    title: '莱姆事件 · 超市',
    description: `你猜的没错，超市里面有几只丧尸。

你结果了它们，并在超市搜索到一些水果罐头。

这可是硬货！`,
    category: 'combat',
    choices: [
      {
        id: 'lime_event_supermarket_continue',
        text: '继续',
        statChanges: { supplies: 30, ammo: -5, humanity: 0 },
        nextEventId: 'lime_event_a',
      },
    ],
  },

  {
    id: 'lime_event_a',
    title: '莱姆事件 · 火海',
    description: `回去的路上，你发现某住宅区燃起了大火，并传来了小女孩的哭声。

你停下车打算观察一下。这时莱姆跳下了车，冲进了火海。

看着莱姆本能的救人反应，你确定了莱姆之前的身份。

附近一个丧尸都没有，于是你急忙跟过去。

大堂里有一个八九岁的小女孩，莱姆也被困在某处火海中。

火势蔓延的很快，你只能救一个……`,
    category: 'crisis',
    choices: [
      {
        id: 'lime_event_save_lime',
        text: '救莱姆',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lime_event_save_lime_result',
      },
      {
        id: 'lime_event_save_girl',
        text: '救小女孩',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lime_event_save_girl_result',
      },
    ],
  },

  {
    id: 'lime_event_save_lime_result',
    title: '莱姆事件 · 救了莱姆',
    description: `你快速冲向莱姆，带着它逃离了火海。

女孩突然怒吼起来。你回头一看，它张开了血盆大口，不甘心地怒瞪着你。

你心中大惊，丧尸居然会利用人性布置陷阱！

你加速逃离。

回去的路上，你看着莱姆。心中不禁想到如果你当时放弃了它将会面临什么后果……

你与莱姆的感情更好了。`,
    category: 'survival',
    choices: [
      {
        id: 'lime_event_lime_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 15 },
        nextEventId: 'day21_intro',
        ending: '伙伴',
      },
    ],
  },

  {
    id: 'lime_event_save_girl_result',
    title: '莱姆事件 · 救了女孩',
    description: `人命关天，你快速冲向小女孩，并抱起了她。

至于莱姆，你相信它能自己逃出来。

小女孩被你抱起后就没了哭声，你好奇的看了一眼，它诡异的看着你，忽然张开了血盆大口。

你来不及反应，好在莱姆飞扑过来，撞开了你怀中的小丧尸。

你暗暗心惊，这丧尸怎么这么聪明！这在前一世从未遇到过。

莱姆与小丧尸撕咬在一起，但逐渐不敌，你急忙补枪，终于解决了小丧尸，但莱姆也咽气了。

这是你在两次末世中，第一次流泪。

你很自责，你将永远铭记莱姆，和今天。`,
    category: 'crisis',
    choices: [
      {
        id: 'lime_event_girl_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: 10 },
        nextEventId: 'lime_event_girl_aftermath',
        specialAction: 'remove_partner',
      },
    ],
  },

  {
    id: 'lime_event_girl_aftermath',
    title: '莱姆事件 · 离别',
    description: `你安葬了莱姆，回到了避难所。

失去了这位忠诚的伙伴……`,
    category: 'survival',
    choices: [
      {
        id: 'lime_event_aftermath_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day21_intro',
      },
    ],
  },

  // ============================================================
  // 第二十一天至二十四天（占位符）
  // ============================================================
  {
    id: 'day21_intro',
    title: '惊变第二十一天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day21_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day21_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day21_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day21_stay_result',
    title: '惊变第二十一天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day21_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day22_intro',
      },
    ],
  },
  {
    id: 'day22_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day22_intro',
    title: '惊变第二十二天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day22_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day22_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day22_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day22_stay_result',
    title: '惊变第二十二天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day22_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day23_intro',
      },
    ],
  },
  {
    id: 'day23_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day23_intro',
    title: '惊变第二十三天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day23_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day23_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day23_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day23_stay_result',
    title: '惊变第二十三天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day23_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day24_intro',
      },
    ],
  },
  {
    id: 'day24_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day24_intro',
    title: '惊变第二十四天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day24_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day24_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day24_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day24_stay_result',
    title: '惊变第二十四天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day24_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day25_intro',
      },
    ],
  },
  {
    id: 'day25_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第二十五天
  // ============================================================
  {
    id: 'day25_intro',
    title: '惊变第二十五天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day25_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day25_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day25_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day25_stay_result',
    title: '惊变第二十五天 · 苟在家里',
    description: `你在庇护所翻到了一部缓存了几部电视剧的手机。

你看了一整天。`,
    category: 'survival',
    choices: [
      {
        id: 'day25_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day26_intro',
      },
    ],
  },
  {
    id: 'day26_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第二十六至二十九天（占位符）
  // ============================================================
  {
    id: 'day26_intro',
    title: '惊变第二十六天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day26_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day26_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day26_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day26_stay_result',
    title: '惊变第二十六天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day26_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day27_intro',
      },
    ],
  },
  {
    id: 'day27_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day27_intro',
    title: '惊变第二十七天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day27_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day27_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day27_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day27_stay_result',
    title: '惊变第二十七天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day27_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day28_intro',
      },
    ],
  },
  {
    id: 'day28_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day28_intro',
    title: '惊变第二十八天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day28_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day28_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day28_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day28_stay_result',
    title: '惊变第二十八天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day28_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day29_intro',
      },
    ],
  },
  {
    id: 'day29_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day29_intro',
    title: '惊变第二十九天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day29_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day29_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day29_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day29_stay_result',
    title: '惊变第二十九天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day29_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day30_intro',
      },
    ],
  },
  {
    id: 'day30_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第三十天（重要节点）
  // ============================================================
  {
    id: 'day30_intro',
    title: '惊变第三十天',
    description: `一个月。

上一世的你物资紧缺，也死在了今天。

你心中一直有颗怀疑的种子——你的"重生"到底是怎么回事。

你决定去探索一番，调查真相。`,
    category: 'survival',
    choices: [
      {
        id: 'day30_cliff',
        text: '前往悬崖（消耗弹药5）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day30_cliff_event',
      },
      {
        id: 'day30_home',
        text: '前往上一世的家（消耗弹药3）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day30_home_event',
      },
      {
        id: 'day30_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day30_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day30_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day30_cliff_event',
    title: '第三十天 · 悬崖',
    description: `你驾车来到上一世跳崖的位置。

发现有很多丧尸正在追赶一个人。你定睛一看——那人居然是"你"。

"你"绝望地看着尸群，随后跳下悬崖。

你大声呐喊想要阻止，但"你"还是跳了下去。

呐喊声吸引了一部分丧尸，你废了好大力气才解决掉它们，但后方的尸潮又即将涌来。

看着跳崖的自己，你突然想到了什么……`,
    category: 'survival',
    choices: [
      {
        id: 'day30_cliff_hide',
        text: '躲避尸潮，前往悬崖下调查（消耗10物资）',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day30_cliff_investigate',
      },
      {
        id: 'day30_cliff_charge',
        text: '穿越尸潮，回上一世家中调查（消耗5弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day30_cliff_charge_result',
      },
    ],
  },

  {
    id: 'day30_cliff_investigate',
    title: '第三十天 · 悬崖下',
    description: `你为了躲避尸潮，废了很大力气来到悬崖下方。

但并没有发现你的尸体。

按照正常逻辑来讲，这个"你"应该是回到丧尸爆发的6小时前了。

这就是你之前所谓的"重生"……

不，这根本不是重生，这是穿越！

你在悬崖下方休息了一夜，等尸潮散去，返回了庇护所。`,
    category: 'survival',
    choices: [
      {
        id: 'day30_cliff_continue',
        text: '继续',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'day30_end',
        ending: '穿越者',
      },
    ],
  },

  {
    id: 'day30_cliff_charge_result',
    title: '第三十天 · 穿越',
    description: `你冒险穿过尸潮，回到上一世的家中。

坑害你的亲人不可置信的看着你，似乎不敢相信你还活着，话都没说直接朝你动手。

你怕错失线索，没有直接结果他们，而是用枪让他们失去了行动能力，而后逼问他们事情的经过。

和上一世如出一辙。他们为了物资坑害你，引来了尸潮。他们认为你现在本应正在被尸潮追赶，十死无生，不知道为什么会突然出现在这里。

你心中明悟——刚才见到的跳崖的"你"，现在应该是穿越回到丧尸爆发的6小时前了。

这就是你之前所谓的"重生"……不，这是穿越！

你还是结果了他们，给自己报了仇，并带走了所有物资。`,
    category: 'survival',
    choices: [
      {
        id: 'day30_charge_continue',
        text: '继续',
        statChanges: { supplies: 25, ammo: -5, humanity: 0 },
        nextEventId: 'day30_end',
        ending: '复仇者',
      },
      {
        id: 'day30_charge_continue_both',
        text: '继续（获得双结局）',
        statChanges: { supplies: 25, ammo: -5, humanity: 0 },
        nextEventId: 'day30_end',
        ending: '穿越者',
      },
    ],
  },

  {
    id: 'day30_home_event',
    title: '第三十天 · 上一世的家',
    description: `你回到上一世的家中。

坑害你的三个亲人不可置信的看着你。

在你心中疑惑之时，他们忽地向你发起攻击。

你匆忙回应，用枪结果了三人。

其中一人临亡前呢喃：你不是……应该在……

你一头雾水，这一世为什么他们会突然对你动手。

你在房间内调查了好久，并没有发现什么线索，但你带走了所有的物资。`,
    category: 'survival',
    choices: [
      {
        id: 'day30_home_continue',
        text: '继续',
        statChanges: { supplies: 25, ammo: -3, humanity: 0 },
        nextEventId: 'day30_end',
        ending: '复仇者',
      },
    ],
  },

  {
    id: 'day30_stay_result',
    title: '第三十天 · 苟在家里',
    description: `你心里明明有很多疑惑要去调查，但就是懒得动。

仿佛世界上的一切都与你无关。

你真是一名合格的死宅啊。`,
    category: 'survival',
    choices: [
      {
        id: 'day30_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 30 },
        nextEventId: 'day31_intro',
      },
    ],
  },
  {
    id: 'day32_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day30_end',
    title: '第三十天 · 真相',
    description: `一个月过去了。

你终于明白了真相——你不是重生，而是穿越。

你在这个世界遇到了另外一个自己。

无论如何，你必须继续生存下去……

【继续你的末世生存之旅】`,
    category: 'survival',
    choices: [
      {
        id: 'day30_end_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day31_intro',
      },
    ],
  },

  // ============================================================
  // 第三十二天（占位符）
  // ============================================================
  {
    id: 'day32_intro',
    title: '惊变第三十二天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day32_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day32_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day32_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day32_stay_result',
    title: '惊变第三十二天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day32_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day33_intro',
      },
    ],
  },
  {
    id: 'day33_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第三十三天（占位符）
  // ============================================================
  {
    id: 'day33_intro',
    title: '惊变第三十三天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day33_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day33_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day33_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day33_stay_result',
    title: '惊变第三十三天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day33_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day34_intro',
      },
    ],
  },
  {
    id: 'day34_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第三十四天（占位符）
  // ============================================================
  {
    id: 'day34_intro',
    title: '惊变第三十四天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day34_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day34_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day34_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day34_stay_result',
    title: '惊变第三十四天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day34_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day35_intro',
      },
    ],
  },
  {
    id: 'day36_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第三十五天
  // ============================================================
  {
    id: 'day35_intro',
    title: '惊变第三十五天',
    description: `随着人类秩序的失控，污染导致天空下起了灰色的雪。

丧尸也变得更加难以解决，似乎他们在进化。接下来的生存会变得更加艰难。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day35_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day35_stay_result',
      },
      {
        id: 'day35_explore',
        text: '外出探索物资（新事件仅35-45天）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_intro',
      },
      {
        id: 'day35_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
      {
        id: 'day35_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day35_radio',
      },
    ],
  },

  {
    id: 'day35_stay_result',
    title: '惊变第三十五天 · 苟在家里',
    description: `冥冥中有一个声音告诉你，不能再这么宅下去了，该努力了！！`,
    category: 'survival',
    choices: [
      {
        id: 'day35_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day36_intro',
      },
    ],
  },

  {
    id: 'day35_radio',
    title: '收音机 · 空投预告',
    description: `"滋滋，有关部门在坐标192.163处投放了物资空投。幸存者可前往获取。"

"前往时请务必备好弹药。市民们请努力生存。约翰博士正在研发血清。"

是否按照坐标前往？`,
    category: 'survival',
    choices: [
      {
        id: 'day35_radio_yes',
        text: '是（消耗10-20弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_event',
      },
      {
        id: 'day35_radio_no',
        text: '否',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day35_intro',
      },
    ],
  },

  {
    id: 'day35_explore_result',
    title: '外出探索物资',
    description: `你决定外出探索物资。

【探索区域选择】`,
    category: 'exploration',
    choices: [
      {
        id: 'day35_explore_factory',
        text: '探索工厂',
        statChanges: { supplies: 30, ammo: 5, humanity: 0 },
        nextEventId: 'day36_intro',
      },
      {
        id: 'day35_explore_school',
        text: '探索学校',
        statChanges: { supplies: 15, ammo: 0, humanity: 10 },
        nextEventId: 'day36_intro',
      },
      {
        id: 'day35_explore_military',
        text: '探索军事基地',
        statChanges: { supplies: 20, ammo: 15, humanity: -10 },
        nextEventId: 'day36_intro',
      },
    ],
  },

  // ============================================================
  // 伊芙琳事件
  // ============================================================
  {
    id: 'eve_event_intro',
    title: '伊芙琳事件 · 商场',
    description: `你认为目前弹药充沛，实力足够，于是决定去最危险的商场探索物资。

果然，你得到了大量的物资与药品。

临走时，你不慎弄响了商场的警报器，大量丧尸被声音吸引。

你飞速逃离，但商场内的另一处传来了枪响——一个女人被大群丧尸围在绝境。

你知道，是因为你弄响警报器害的。

你决定……`,
    category: 'crisis',
    choices: [
      {
        id: 'eve_rescue',
        text: '前往营救',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_rescue',
      },
      {
        id: 'eve_ignore',
        text: '视而不见',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_ignore',
      },
    ],
  },

  {
    id: 'eve_event_rescue',
    title: '伊芙琳事件 · 营救',
    description: `你暗叹倒霉，但还是过去帮忙。

刚搜刮的物资也遗失了不少。

面前还有至少10只丧尸，你看了看自己的弹药，你决定帮助她击杀……`,
    category: 'combat',
    choices: [
      {
        id: 'eve_kill_3',
        text: '击杀3只丧尸（消耗3弹药，获得6弹药）',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_combat_3',
      },
      {
        id: 'eve_kill_5',
        text: '击杀5只丧尸（消耗5弹药，获得10弹药）',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_combat_5',
      },
      {
        id: 'eve_kill_10',
        text: '击杀10只丧尸（消耗10弹药，获得20弹药）',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_combat_10',
      },
    ],
  },

  {
    id: 'eve_event_combat_3',
    title: '伊芙琳事件 · 战斗结束',
    description: `"感谢帮忙。"解决了丧尸后，女人给你扔过来几个弹夹。

"周末愉快。"临走时，她和你打招呼，随后开着她的改装越野车扬长而去。

你获得了弹药。`,
    category: 'survival',
    choices: [
      {
        id: 'eve_combat_3_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 6, humanity: 0 },
        nextEventId: 'eve_event_a2',
      },
    ],
  },

  {
    id: 'eve_event_combat_5',
    title: '伊芙琳事件 · 战斗结束',
    description: `"感谢帮忙。"解决了丧尸后，女人给你扔过来几个弹夹。

"周末愉快。"临走时，她和你打招呼，随后开着她的改装越野车扬长而去。

你获得了弹药。`,
    category: 'survival',
    choices: [
      {
        id: 'eve_combat_5_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 10, humanity: 0 },
        nextEventId: 'eve_event_a2',
      },
    ],
  },

  {
    id: 'eve_event_combat_10',
    title: '伊芙琳事件 · 战斗结束',
    description: `"感谢帮忙。"解决了丧尸后，女人给你扔过来几个弹夹。

"周末愉快。"临走时，她和你打招呼，随后开着她的改装越野车扬长而去。

你获得了弹药。`,
    category: 'survival',
    choices: [
      {
        id: 'eve_combat_10_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 20, humanity: 0 },
        nextEventId: 'eve_event_a2',
      },
    ],
  },

  {
    id: 'eve_event_ignore',
    title: '伊芙琳事件 · 视而不见',
    description: `那女人注意到了你，见你准备逃离，把丧尸引到了你这面。

你只好帮忙击杀丧尸。`,
    category: 'combat',
    choices: [
      {
        id: 'eve_ignore_fight',
        text: '战斗（消耗5弹药）',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'eve_event_ignore_result',
      },
    ],
  },

  {
    id: 'eve_event_ignore_result',
    title: '伊芙琳事件 · 战斗结束',
    description: `"感谢帮忙。"解决了丧尸后，女人给你扔过来几个弹夹。

"周末愉快。"临走时，她和你打招呼，随后开着她的改装越野车扬长而去。`,
    category: 'survival',
    choices: [
      {
        id: 'eve_ignore_result_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 5, humanity: 0 },
        nextEventId: 'eve_event_a2',
      },
    ],
  },

  {
    id: 'eve_event_a2',
    title: '伊芙琳事件 · 伊芙琳',
    description: `"感谢帮忙了。"商场安全区外，女人感谢道。

你们交谈后得知，女人名叫伊芙琳，是一名流浪者，也就是开车到处搜刮物资，吃住全在车上的人。

你见女人身手了得，于是……`,
    category: 'social',
    choices: [
      {
        id: 'eve_invite',
        text: '邀请成为伙伴',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_a3',
      },
      {
        id: 'eve_ask_gear',
        text: '问她要一些装备',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_gear_only',
      },
    ],
  },

  {
    id: 'eve_event_gear_only',
    title: '伊芙琳事件 · 分别',
    description: `她很豪爽，大方的答应了你的请求，送了你一把自动步枪。

"周末愉快。"临走时，伊芙琳和你打招呼，随后开着她的改装越野车扬长而去。

你认为她是一个可靠的人，但总感觉不会再见面了。`,
    category: 'social',
    choices: [
      {
        id: 'eve_gear_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 20, humanity: 0 },
        nextEventId: 'eve_event_missed',
      },
    ],
  },

  {
    id: 'eve_event_missed',
    title: '伊芙琳事件 · 错过',
    description: `你失去了一个可能成为伙伴的人。

【获得结局词条：错过的伙伴】
【某天，我遇到了一个看起来很可靠的人，如果在末世一定要选择同伴的话，我想我会选择她——伊芙琳】
【分数：+200，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'eve_missed_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_end',
        ending: '错过的伙伴',
      },
    ],
  },

  {
    id: 'eve_event_a3',
    title: '伊芙琳事件 · 邀请',
    description: `"成为你的伙伴吗？这能为我带来什么好处？"伊芙琳问道。`,
    category: 'social',
    choices: [
      {
        id: 'eve_promise_equal',
        text: '没有人真的喜欢当一名流浪者。不是吗？',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_promise',
      },
      {
        id: 'eve_promise_protect',
        text: '我不会让你死在我前面',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_promise_protect',
      },
      {
        id: 'eve_promise_reborn',
        text: '我是重生者',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_reborn',
      },
    ],
  },

  {
    id: 'eve_event_promise',
    title: '伊芙琳事件 · 承诺',
    description: `"但也没人真的喜欢寄人篱下。不是吗？"伊芙琳反问。

"我保证，我们的一切都是平等的。"你向伊芙琳承诺。

伊芙琳犹豫了一会，点了点头。

"希望我的直觉没出错，你是一个可靠的伙伴。"

她同意了。`,
    category: 'social',
    choices: [
      {
        id: 'eve_promise_continue',
        text: '继续',
        statChanges: { supplies: 10, ammo: 20, humanity: 0 },
        nextEventId: 'eve_event_joined',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'evelyn',
          name: '伊芙琳',
          dailySupplyCost: 10,
          icon: '🔥',
          description: '如果可以死的很帅的话，我愿意付出生命，无意义的生存与丧尸并无区别。——伊芙琳',
        },
      },
    ],
  },

  {
    id: 'eve_event_promise_protect',
    title: '伊芙琳事件 · 保护',
    description: `"那可一言为定了。"伊芙琳把物资交给你，与你一同回到庇护所。

你成功招募了伊芙琳作为伙伴。`,
    category: 'social',
    choices: [
      {
        id: 'eve_protect_continue',
        text: '继续',
        statChanges: { supplies: 10, ammo: 20, humanity: 0 },
        nextEventId: 'eve_event_joined',
        specialAction: 'recruit_partner',
        flagToAdd: '承诺',
        partnerToRecruit: {
          id: 'evelyn',
          name: '伊芙琳',
          dailySupplyCost: 10,
          icon: '🔥',
          description: '如果可以死的很帅的话，我愿意付出生命，无意义的生存与丧尸并无区别。——伊芙琳',
        },
      },
    ],
  },

  {
    id: 'eve_event_reborn',
    title: '伊芙琳事件 · 重生者',
    description: `"噗嗤！"你语出惊人，伊芙琳被你逗笑了。

你无奈耸耸肩，表示你说的是事实。

"还是算了吧，流浪的生活挺好的。"伊芙琳拒绝了你。

"你不相信吗？"你不甘心的问。

"我相信，但重生者这三个字，听起来就很危险，小说里的重生者，身边总会死掉一些配角。感觉我会成为其中之一呢！"

"周末愉快，再次感谢你的出手相助。"

临走时，伊芙琳和你打招呼，随后开着她的改装越野车扬长而去。`,
    category: 'social',
    choices: [
      {
        id: 'eve_reborn_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_missed',
      },
    ],
  },

  {
    id: 'eve_event_joined',
    title: '伊芙琳事件 · 新伙伴',
    description: `伊芙琳正式成为了你的伙伴！

【获得物资+10，弹药+20】
【伊芙琳：每开启新的一天消耗物资+10】

"如果可以死的很帅的话，我愿意付出生命，无意义的生存与丧尸并无区别。"——伊芙琳`,
    category: 'social',
    choices: [
      {
        id: 'eve_joined_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_end',
      },
    ],
  },

  {
    id: 'eve_event_end',
    title: '伊芙琳事件 · 结束',
    description: `伊芙琳事件告一段落。

你继续在末世中生存……`,
    category: 'survival',
    choices: [
      {
        id: 'eve_end_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day36_intro',
      },
    ],
  },

  // ============================================================
  // 空投事件
  // ============================================================
  {
    id: 'airdrop_event',
    title: '空投事件',
    description: `你按照收音机播报的坐标位置，前往了物资投放处。

这里聚集了大量的丧尸，有一只丧尸眼睛里甚至闪烁着红光。

看来想把物资全部拿走可能不是特别容易……`,
    category: 'combat',
    choices: [
      {
        id: 'airdrop_partial',
        text: '量力而行，解决部分丧尸，拿走部分物资（消耗弹药10）',
        statChanges: { supplies: 0, ammo: -10, humanity: 0 },
        nextEventId: 'airdrop_partial_result',
      },
      {
        id: 'airdrop_all',
        text: '不计后果，解决所有丧尸，拿走全部物资（消耗弹药20）',
        statChanges: { supplies: 0, ammo: -20, humanity: 0 },
        nextEventId: 'airdrop_all_result',
      },
      {
        id: 'airdrop_leave',
        text: '改天再来',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day35_intro',
      },
    ],
  },

  {
    id: 'airdrop_partial_result',
    title: '空投事件 · 部分物资',
    description: `小命要紧。你谋定而动，快速的解决了几只丧尸后，在空投中摸了一些物资，随后从容逃离。

没成想那只红色眼睛的丧尸居然喷射出一种粘液击中了你。

你的皮肤快速被腐蚀，疼的你冷汗直冒。

好在你没有被贪婪冲昏头脑。`,
    category: 'survival',
    choices: [
      {
        id: 'airdrop_partial_continue',
        text: '继续',
        statChanges: { supplies: 30, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_check',
      },
    ],
  },

  {
    id: 'airdrop_all_result',
    title: '空投事件 · 全部物资',
    description: `撑死胆大的饿死胆小的，你直接开枪扫射，打算解决掉所有丧尸。

没成想那只红色眼睛的丧尸居然喷射出一种粘液击中了你，你的皮肤快速被腐蚀，疼的你冷汗直冒。

你不甘心，冒着死亡的风险把空投箱放在了车上，又是一阵枪声过后，你惊险逃离。

但全身大面积的伤痕让你无法进行下一次的行动。`,
    category: 'survival',
    choices: [
      {
        id: 'airdrop_all_continue',
        text: '继续',
        statChanges: { supplies: 60, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_steal',
      },
    ],
  },

  {
    id: 'airdrop_black_check',
    title: '空投事件 · 布莱克',
    description: `回到家后，布莱克见你伤势严重，便打算主动照顾你。

你决定……`,
    category: 'social',
    choices: [
      {
        id: 'airdrop_black_accept',
        text: '同意',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_accept_result',
      },
      {
        id: 'airdrop_black_refuse',
        text: '拒绝',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_refuse_result',
      },
    ],
  },

  {
    id: 'airdrop_black_accept_result',
    title: '空投事件 · 信任',
    description: `你的确需要照顾。布莱克帮你上药，并主动揽下明天外出探索物资的任务。

你感动不已，心想这小子并不是一无是处。

上完药后你感到特别疲惫，没一会就睡着了……`,
    category: 'survival',
    choices: [
      {
        id: 'airdrop_black_sleep',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_betray',
      },
    ],
  },

  {
    id: 'airdrop_black_betray',
    title: '空投事件 · 背叛',
    description: `等你醒来，你发现伤势已经差不多痊愈了。

你的身上有一张字条：

"尼奥，你是一个善良的人。我本来想直接结果你，但你对我这么信任，我心软了。我拿走了一半的物资，也找好了新的庇护所，别墅留给你了。最后奉劝你：末世之下还是要多一些心机，不要当一个善良的圣母。愿你我接下来都能在末世活下去且再无相见之日。"`,
    category: 'crisis',
    choices: [
      {
        id: 'airdrop_black_betray_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 20 },
        nextEventId: 'eve_event_end',
        specialAction: 'remove_partner',
        ending: '布莱克',
      },
    ],
  },

  {
    id: 'airdrop_black_refuse_result',
    title: '空投事件 · 警觉',
    description: `你谢绝了布莱克的好意，心中感到奇怪，他怎么突然这么殷勤。

于是有所防备。

果然，晚上你的房门被悄悄打开了。布莱克拿着枪二话不说对着床上进行扫射。

好在机敏的你提前躲在了衣柜。

趁布莱克没回过神，你一枪击中了他的心脏。`,
    category: 'combat',
    choices: [
      {
        id: 'airdrop_black_kill',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_black_death',
      },
    ],
  },

  {
    id: 'airdrop_black_death',
    title: '空投事件 · 布莱克之死',
    description: `"尼奥，对不起。你善良地接纳了我，而我却背叛了你。没想到你一直对我有所防备，那为什么当初还要留下我呢？你真是一个矛盾的人。呵呵。"

说完这些，布莱克咽气了。

如果再一次重生，尼奥还会选择留下布莱克吗？应该不会了。

【失去伙伴：布莱克】
【获得结局词条：布莱克之死】
【布莱克并不死于尼奥，而是死于心狠手辣的自己】
【分数：+350，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'airdrop_black_death_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_end',
        specialAction: 'remove_partner',
        ending: '布莱克之死',
      },
    ],
  },

  {
    id: 'airdrop_black_steal',
    title: '空投事件 · 布莱克逃离',
    description: `碍于尼奥看起来很强大，布莱克"委曲求全"的与尼奥一同生活在别墅里。

但布莱克一直在等机会，等一个可以杀死尼奥夺回本就属于自己的别墅的机会。

终于，他在阳台上看着远处奄奄一息往家赶的尼奥，知道自己的机会来了。

"砰！"一声枪响打破了山腰的宁静。

尼奥不可置信的看着自己的肩膀处，又看向了阳台上的布莱克，急忙重新上车，驾车逃离。

"可惜了，没能杀死他。"布莱克暗叹。

等尼奥养好伤势，重新回到别墅时，布莱克与物资早已不见了踪影。

【失去伙伴：布莱克】
【物资固定剩余60】
【获得结局词条：布莱克】
【分数：+250，仅用于结算】`,
    category: 'crisis',
    choices: [
      {
        id: 'airdrop_black_steal_continue',
        text: '继续',
        statChanges: { supplies: 60, ammo: 0, humanity: 0 },
        nextEventId: 'eve_event_end',
        specialAction: 'remove_partner',
        ending: '布莱克',
      },
    ],
  },

  // ============================================================
  // 第三十六天（占位符）
  // ============================================================
  {
    id: 'day36_intro',
    title: '惊变第三十六天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day36_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day36_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day36_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day36_stay_result',
    title: '惊变第三十六天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day36_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day37_intro',
      },
    ],
  },
  {
    id: 'day37_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第三十七天（占位符）
  // ============================================================
  {
    id: 'day37_intro',
    title: '惊变第三十七天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day37_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day37_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day37_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day37_stay_result',
    title: '惊变第三十七天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day37_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day38_intro',
      },
    ],
  },
  {
    id: 'day39_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第三十八天（防空洞特有 - 露娜事件）
  // ============================================================
  {
    id: 'day38_intro',
    title: '惊变第三十八天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day38_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day38_stay_result',
      },
      {
        id: 'day38_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_day38_event',
      },
      {
        id: 'day38_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day38_stay_result',
    title: '惊变第三十八天 · 苟在家里',
    description: `你决定休息一天。

庇护所很安全，你感觉很平静。`,
    category: 'survival',
    choices: [
      {
        id: 'day38_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day39_intro',
      },
    ],
  },

  {
    id: 'luna_day38_event',
    title: '露娜事件 · 军事基地',
    description: `这天你打算去不远处的军事基地探索，那里丧尸密布，但可能获得很多弹药。

由于有些危险，露娜也同你一起前往。

大部分丧尸都处于休眠状态，只需要小心翼翼的不发出声音，就没问题。

你们在仓库里发现了一些子弹，甚至还有一颗手雷。

【获得弹药+30】

你们没注意到的角落，一只身体很小但嘴巴却异常巨大的丧尸不知何时惊醒。

它用巨大的嘴巴发出了刺耳的尖叫声，响彻整个基地。

"跑！"你当机立断，全力奔跑。

基地内丧尸的密度很大，这一嗓子与尸潮无异。

露娜速度没有你快，被你拉在了后面。

再这样下去，迟早被丧尸追上……`,
    category: 'crisis',
    choices: [
      {
        id: 'luna_day38_cover',
        text: '开枪吸引火力，保护露娜（消耗20弹药）',
        statChanges: { supplies: 0, ammo: -20, humanity: 0 },
        nextEventId: 'luna_day38_a',
      },
      {
        id: 'luna_day38_carry',
        text: '抱着露娜逃跑（消耗10弹药）',
        statChanges: { supplies: 0, ammo: -10, humanity: 0 },
        nextEventId: 'luna_day38_b',
      },
      {
        id: 'luna_day38_abandon',
        text: '不管了',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_day38_abandon_result',
      },
    ],
  },

  {
    id: 'luna_day38_a',
    title: '露娜事件 · 掩护',
    description: `你停下逃跑的脚步，回头开枪。

"快跑！我掩护你！"你大声朝露娜喊道。

露娜也不矫情，没一会就超过了你。

丧尸越聚越多，其中一只丧尸吐出了一条长长的舌头，缠绕住你的脚踝。

你猝不及防，失去重心摔倒在地，你即将被丧尸围起来。

"轰~"一颗手雷炸响，是露娜回来救你了。`,
    category: 'combat',
    choices: [
      {
        id: 'luna_day38_a_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_day38_a_result',
      },
    ],
  },

  {
    id: 'luna_day38_a_result',
    title: '露娜事件 · 劫后余生',
    description: `"今天真的差点栽在这里了。"你们劫后余生，回去的路上你不禁感叹。

"尼奥，我们这也算同生共死了，对嘛？"露娜坐在副驾驶看着窗外那已经不能称为风景的"风景"。

"当然了，露娜，多亏了你救了我。"你感激道。

"尼奥，我想求你一件事情。"

你知道露娜有些喜欢你，可能是要说一些奇怪的话，不由紧张起来。

"什么事情？"

"能不能把我和妈妈葬在一起，我想妈妈了。"

你这才注意到，露娜的肩膀一直在流血，还有丧尸的咬痕……`,
    category: 'survival',
    choices: [
      {
        id: 'luna_day38_a_accept',
        text: '"好……"',
        statChanges: { supplies: 0, ammo: 0, humanity: 50 },
        nextEventId: 'luna_day38_a_end',
        specialAction: 'remove_partner',
        ending: '露娜和妈妈',
      },
    ],
  },

  {
    id: 'luna_day38_a_end',
    title: '露娜事件 · 离别',
    description: `你把露娜和她妈妈埋葬在了一起，正如在防空洞门口二人刚来时那般。

【失去伙伴：露娜】
【人性值+50】
【获得结局词条：露娜和妈妈】
【分数：+350，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'luna_day38_a_end_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day39_intro',
      },
    ],
  },

  {
    id: 'luna_day38_b',
    title: '露娜事件 · 逃跑',
    description: `你抱起露娜，但想法过于天真了。

你也只是勉强比丧尸快一点，更何况抱着一个人了，你们逐渐被丧尸追上。

露娜焦急的说："快放下我自己逃走，不然都走不了了！"`,
    category: 'crisis',
    choices: [
      {
        id: 'luna_day38_b_drop',
        text: '放下露娜自己逃走',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_day38_b_drop_result',
      },
      {
        id: 'luna_day38_b_die',
        text: '要死一起死',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'luna_day38_b_die_result',
      },
    ],
  },

  {
    id: 'luna_day38_b_drop_result',
    title: '露娜事件 · 放手',
    description: `你知道现在不是客气的时候了，不然都走不了，于是你放下了露娜。

"露娜，对不起。"你内疚道。

"从我和妈妈来到防空洞开始，你已经为我做了很多了。"露娜摸了摸你的脸庞。

你不再理会，忍痛头也不回的逃走了。

"尼奥，一直以来谢谢你。好好活着。"

露娜看着你走远的身影，喃喃道。

【失去伙伴：露娜】
【人性值+10】
【获得结局词条：好好活着】
【分数：+200，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'luna_day38_b_drop_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day39_intro',
        specialAction: 'remove_partner',
        ending: '好好活着',
      },
    ],
  },

  {
    id: 'luna_day38_b_die_result',
    title: '露娜事件 · 同生共死',
    description: `"要死一起死，我不会丢下你的。"你坚定的告诉露娜，并做好了赴死的准备。

露娜见你如此坚定，眼角有些湿润。

"尼奥，从相识到现在，你为我做的够多了。"随即摇了摇头用力的挣脱了你的怀抱。

她不顾你的阻拦，跑向尸群的方向，拉开了刚搜到那颗手雷的保险栓。

"轰！"巨大的爆炸声吸引了尸群的注意，你得以逃脱。

"尼奥，我喜欢你。"

你仿佛听到了露娜在你耳边低语。

【失去伙伴：露娜】
【人性值+30】
【获得结局词条：露娜的低语】
【分数：+350，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'luna_day38_b_die_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 30 },
        nextEventId: 'day39_intro',
        specialAction: 'remove_partner',
        ending: '露娜的低语',
      },
    ],
  },

  {
    id: 'luna_day38_abandon_result',
    title: '露娜事件 · 独自逃离',
    description: `你知道回去可能两个人都跑不掉，只好自顾自的继续撤离。

你越过基地的铁丝网，到达了安全的位置后回头查看。

露娜的生存意志很强，距离你也不算太远，但一只速度异常的丧尸逐渐逼近露娜。

"露娜！快点！！加油！！"你着急呐喊，并用枪试图逼退丧尸。

距离你10米左右的范围时，露娜脸上露出了一丝放松。

突然，后面一只丧尸像蜥蜴一样吐出超长的舌头，缠绕住露娜的脚踝。

露娜摔倒，随后被向后拖拽。

"露娜！！"你无力的嘶吼！

"好好活着。"露娜勉强挤出一丝微笑，强装镇定的交代你。

随后，被丧尸分食。

【失去伙伴：露娜】
【人性值-10】
【获得结局词条：好好活着】
【分数：+200，仅用于结算】`,
    category: 'survival',
    choices: [
      {
        id: 'luna_day38_abandon_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: -5, humanity: -10 },
        nextEventId: 'day39_intro',
        specialAction: 'remove_partner',
        ending: '好好活着',
      },
    ],
  },

  // ============================================================
  // 第三十九天（占位符）
  // ============================================================
  {
    id: 'day39_intro',
    title: '惊变第三十九天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day39_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day39_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day39_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day39_stay_result',
    title: '惊变第三十九天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day39_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day40_intro',
      },
    ],
  },
  {
    id: 'day40_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第四十天
  // ============================================================
  {
    id: 'day40_intro',
    title: '惊变第四十天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day40_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day40_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day40_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
      {
        id: 'day40_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day40_radio',
      },
    ],
  },

  {
    id: 'day40_stay_result',
    title: '惊变第四十天 · 苟在家里',
    description: `不要再休息了呀！动起来啊！你在末世呢！！`,
    category: 'survival',
    choices: [
      {
        id: 'day40_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day41_intro',
      },
    ],
  },

  {
    id: 'day40_radio',
    title: '收音机 · 空投预告',
    description: `"滋滋，有关部门在坐标192.163处投放了物资空投，幸存者可前往获取。"

"前往时请务必备好弹药。市民们请努力生存，约翰博士正在研发血清。"

是否按照坐标前往？`,
    category: 'survival',
    choices: [
      {
        id: 'day40_radio_yes',
        text: '是（消耗10~20弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_event',
      },
      {
        id: 'day40_radio_no',
        text: '否',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day40_intro',
      },
    ],
  },
  {
    id: 'day41_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 第四十一天至四十四天（占位符）
  // ============================================================
  {
    id: 'day41_intro',
    title: '惊变第四十一天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day41_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day41_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day41_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day41_stay_result',
    title: '惊变第四十一天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day41_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day42_intro',
      },
    ],
  },
  {
    id: 'day42_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day42_intro',
    title: '惊变第四十二天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day42_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day42_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day42_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day42_stay_result',
    title: '惊变第四十二天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day42_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day43_intro',
      },
    ],
  },
  {
    id: 'day43_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day43_intro',
    title: '惊变第四十三天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day43_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day43_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day43_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day43_stay_result',
    title: '惊变第四十三天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day43_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day44_intro',
      },
    ],
  },
  {
    id: 'day44_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  {
    id: 'day44_intro',
    title: '惊变第四十四天',
    description: `新的一天开始了。`,
    category: 'survival',
    choices: [
      {
        id: 'day44_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day44_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day44_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day44_stay_result',
    title: '惊变第四十四天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day44_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day45_intro',
      },
    ],
  },
  {
    id: 'day46_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 惊变第四十五天
  // ============================================================
  {
    id: 'day45_intro',
    title: '惊变第四十五天',
    description: `新的一天开始了。

你决定……`,
    category: 'survival',
    choices: [
      {
        id: 'day45_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day45_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day45_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
      {
        id: 'day45_radio',
        text: '收听收音机',
        requiredItem: '收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day45_radio',
      },
    ],
  },

  {
    id: 'day45_stay_result',
    title: '惊变第四十五天 · 苟在家里',
    description: `大哥，别睡了，出去探索一番吧……`,
    category: 'survival',
    choices: [
      {
        id: 'day45_stay_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day46_intro',
      },
    ],
  },

  {
    id: 'day45_radio',
    title: '收音机 · 空投预告',
    description: `"滋滋，有关部门在坐标192.163处投放了物资空投，幸存者可前往获取。"

"前往时请务必备好弹药。市民们请努力生存，约翰博士正在研发血清。"

是否按照坐标前往？`,
    category: 'survival',
    choices: [
      {
        id: 'day45_radio_yes',
        text: '是（消耗10~20弹药）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'airdrop_event',
      },
      {
        id: 'day45_radio_no',
        text: '否',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day45_intro',
      },
    ],
  },

  {
    id: 'day45_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

【探索区域选择】`,
    category: 'exploration',
    choices: [
      {
        id: 'day45_explore_evelyn',
        text: '与伊芙琳一起探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day45_evelyn_explore',
      },
      {
        id: 'day45_explore_factory',
        text: '探索工厂',
        statChanges: { supplies: 30, ammo: 5, humanity: 0 },
        nextEventId: 'day46_intro',
      },
      {
        id: 'day45_explore_school',
        text: '探索学校',
        statChanges: { supplies: 15, ammo: 0, humanity: 10 },
        nextEventId: 'day46_intro',
      },
      {
        id: 'day45_explore_military',
        text: '探索军事基地',
        statChanges: { supplies: 20, ammo: 15, humanity: -10 },
        nextEventId: 'day46_intro',
      },
    ],
  },

  {
    id: 'day45_evelyn_explore',
    title: '与伊芙琳一起探索',
    description: `你和伊芙琳一起外出探索物资。

伊芙琳的身手让你感到安心，你们顺利地找到了大量物资。

"配合得不错。"伊芙琳笑着说。`,
    category: 'exploration',
    choices: [
      {
        id: 'day45_evelyn_continue',
        text: '继续',
        statChanges: { supplies: 40, ammo: 10, humanity: 5 },
        nextEventId: 'day46_intro',
      },
    ],
  },

  // ============================================================
  // 第四十六天起（继续生存）
  // ============================================================
  {
    id: 'day46_intro',
    title: '惊变第四十六天',
    description: `新的一天开始了。

末世的生存还在继续……`,
    category: 'survival',
    choices: [
      {
        id: 'day46_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day46_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day46_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp',
      },
    ],
  },

  {
    id: 'day46_stay_result',
    title: '惊变第四十六天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day46_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day46_intro',
      },
    ],
  },
  {
    id: 'day51_explore',
    title: '外出探索物资',
    description: `你决定冒险外出探索附近的物资。

在这片废墟中，有九个区域你可以探索，选择一个区域进行深入调查。`,
    category: 'exploration',
    choices: [
      {
        id: '_location',
        text: '选择探索区域',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
        specialAction: 'return_home',
      },
    ],
  },

  // ============================================================
  // 英雄营地（克里斯线）
  // ============================================================
  {
    id: 'hero_camp',
    title: '黎明者营地',
    description: `经过艰难的旅程，你终于抵达了传说中的"黎明者营地"。

这是一个由幸存者自发建立的社区，坐落在一座废弃的工厂内。围墙上站着手持武器的守卫，门口有人检查来往的人群。

一位留着络腮胡的中年男人拦住了你。他自称是老马，是这里的守门人。

"我们这里不欢迎陌生人。"他上下打量着你，"但如果你愿意帮忙做件事，或许可以给你一个机会。"`,
    category: 'social',
    choices: [
      {
        id: 'hero_camp_accept',
        text: '愿意帮忙',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'hero_camp_task',
        specialAction: 'add_flag',
        flagToAdd: 'hero_camp_trust',
      },
      {
        id: 'hero_camp_refuse',
        text: '拒绝并离开',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day46_intro',
      },
      {
        id: 'hero_camp_fight',
        text: '强行闯入',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'hero_camp_fight_result',
        specialAction: 'game_over',
      },
    ],
  },

  {
    id: 'hero_camp_task',
    title: '营地的请求',
    description: `老马带你来到一张地图前。

"我们的水源被污染了，"他指着地图上的一处标记，"我们知道附近有一家医院，里面可能有药品和净化设备。但那条路被变异体占领了……"

他看着你："你看起来是个能打的人。帮我们清理那条路，拿到净化设备，我们就接纳你成为营地的一员。"

营地里看起来物资丰富，而且有更多的人——这可能是末世中难得的净土。`,
    category: 'combat',
    choices: [
      {
        id: 'hero_camp_accept_task',
        text: '接受任务',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'hero_camp_mission',
        specialAction: 'add_flag',
        flagToAdd: 'hero_camp_mission',
      },
      {
        id: 'hero_camp_negotiate',
        text: '要求更多报酬',
        statChanges: { supplies: 20, ammo: 5, humanity: 0 },
        nextEventId: 'hero_camp_mission',
        specialAction: 'add_flag',
        flagToAdd: 'hero_camp_mission',
      },
      {
        id: 'hero_camp_decline_task',
        text: '改变主意，不参与',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day46_intro',
      },
    ],
  },

  {
    id: 'hero_camp_mission',
    title: '医院突袭',
    description: `你带着老马提供的简易武器，独自前往那座废弃医院。

医院的大门紧闭，周围散布着变异体的尸体。你小心翼翼地潜入，发现这里的变异体比想象中更多——它们似乎被什么东西吸引着，不断向医院内部聚集。

你穿过走廊，来到药剂室。在角落里，你发现了一个幸存者——一个年轻的女医生，她躲在一个药品柜后面，浑身颤抖。

"求求你……带我离开这里……"她哽咽着说。

但你也注意到她手边的那台医疗设备——正是营地需要的净化装置。`,
    category: 'crisis',
    choices: [
      {
        id: 'hero_camp_rescue_all',
        text: '带上她和设备一起撤退',
        statChanges: { supplies: 0, ammo: -10, humanity: 15 },
        nextEventId: 'hero_camp_success',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'serena',
          name: '塞蕾娜',
          dailySupplyCost: 5,
          icon: '👩‍⚕️',
          description: '医生，掌握医疗技术',
        },
      },
      {
        id: 'hero_camp_take_device',
        text: '只拿设备，不管她',
        statChanges: { supplies: 20, ammo: 0, humanity: -15 },
        nextEventId: 'hero_camp_success',
      },
      {
        id: 'hero_camp_leave_all',
        text: '放弃任务，直接撤退',
        statChanges: { supplies: 0, ammo: -5, humanity: -5 },
        nextEventId: 'hero_camp_failure',
      },
    ],
  },

  {
    id: 'hero_camp_success',
    title: '任务完成',
    description: `你带着净化设备回到了营地。

老马接过设备，眼中满是感激。"你做到了！"他拍了拍你的肩膀，"从现在起，你就是黎明者的一员了。"

营地里的幸存者们为你欢呼。你获得了一个温暖的住处，还有可靠的食物来源。

更重要的是，你终于找到了属于自己的归属。`,
    category: 'survival',
    choices: [
      {
        id: 'hero_camp_join',
        text: '成为黎明者的一员',
        statChanges: { supplies: 30, ammo: 10, humanity: 10 },
        nextEventId: 'dawn_camp_residence',
        specialAction: 'add_flag',
        flagToAdd: 'dawn_camp_member',
      },
    ],
  },

  {
    id: 'hero_camp_failure',
    title: '任务失败',
    description: `你空手回到营地，老马的脸色很难看。

"你让我失望了，"他的声音冰冷，"算了，你走吧。我们这里不需要你这样的人。"

你被赶出了营地。但这次经历让你明白——在末世中，能力和人性同样重要。`,
    category: 'survival',
    choices: [
      {
        id: 'hero_camp_leave',
        text: '离开营地',
        statChanges: { supplies: -10, ammo: 0, humanity: 0 },
        nextEventId: 'day46_intro',
      },
    ],
  },

  {
    id: 'dawn_camp_residence',
    title: '黎明者营地 · 新生活',
    description: `你在营地安顿下来，开始了新的生活。

每天，你都会参与营地的巡逻和建设。这里有医生（塞蕾娜），有战士，还有普通的幸存者。你们互相扶持，共同面对末世的挑战。

老马有时候会找你喝酒，聊聊过去的事。他说他曾经是个工程师，末世爆发前正在建造一座地下避难所。

"如果一切顺利，"他望着远方，"也许有一天我们能重建文明……"

这是末世中难得的宁静时光。`,
    category: 'social',
    choices: [
      {
        id: 'dawn_camp_work',
        text: '参与营地建设',
        statChanges: { supplies: 10, ammo: 5, humanity: 5 },
        nextEventId: 'day50_intro',
      },
      {
        id: 'dawn_camp_talk',
        text: '和老马深谈',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'dawn_camp_secret',
      },
      {
        id: 'dawn_camp_explore',
        text: '探索营地周边',
        statChanges: { supplies: 15, ammo: 5, humanity: 0 },
        nextEventId: 'day50_intro',
      },
    ],
  },

  {
    id: 'dawn_camp_secret',
    title: '老马的故事',
    description: `夜深了，老马给你倒了一杯浊酒。

"你知道这场灾难是怎么来的吗？"他的声音低沉，"我不该告诉你这些，但我觉得你有权利知道。"

他压低了声音："末世爆发前，我在建造一座地下避难所。那是我参与过的最大的秘密项目……"

"病毒的源头，不是自然界。"他看着你的眼睛，"是人——是某些人故意释放的。"

"但我也在避难所里发现了些东西……也许能逆转这一切。我还没来得及调查，你可以去看看。"

他从口袋里掏出一张地图，标注了一个地下设施的位置。`,
    category: 'social',
    choices: [
      {
        id: 'dawn_camp_investigate',
        text: '接受地图，前往调查',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'underground_facility',
        specialAction: 'add_flag',
        flagToAdd: 'know_truth',
      },
      {
        id: 'dawn_camp_ignore',
        text: '当作没听到，继续生活',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day50_intro',
      },
    ],
  },

  {
    id: 'underground_facility',
    title: '地下设施',
    description: `你按照地图，来到城市边缘一处废弃的工厂。

表面上这里只是个废弃的工厂，但地下藏着更深的秘密。你找到了通往地下的入口，沿着楼梯向下走去。

空气越来越冷，灯光越来越暗。最后，你来到了一扇巨大的金属门前——上面印着一个你从未见过的标志。

门没有锁。你推开门，映入眼帘的是一个巨大的实验室。

各种设备还在运转，墙上贴满了研究文件。角落里，一台超级计算机的屏幕上，还闪烁着微弱的光……`,
    category: 'exploration',
    choices: [
      {
        id: 'underground_computer',
        text: '调查计算机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'underground_truth',
      },
      {
        id: 'underground_files',
        text: '搜查研究文件',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'underground_files',
      },
      {
        id: 'underground_lab',
        text: '探索实验室深处',
        statChanges: { supplies: 0, ammo: -10, humanity: 0 },
        nextEventId: 'underground_lab_end',
      },
    ],
  },

  {
    id: 'underground_truth',
    title: '真相',
    description: `你坐在计算机前，调出了最后的研究日志。

日志记录了一切：
- 病毒是某制药公司研制的生物武器
- 泄露是一次"意外"，但高层的决策加速了传播
- 在病毒爆发前，已有人研发出血清，但被故意封存
- 最后一个研究员的日志写着："希望后人能找到这里，找到血清配方，拯救这个世界。"

你翻到最后一个文件——那是一份完整的血清配方和制造流程。

你找到了终结这场灾难的希望。`,
    category: 'survival',
    choices: [
      {
        id: 'underground_share',
        text: '带着真相回到营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 20 },
        nextEventId: 'day50_intro',
        specialAction: 'add_flag',
        flagToAdd: 'has_serum_formula',
      },
      {
        id: 'underground_hide',
        text: '隐藏真相，为自己所用',
        statChanges: { supplies: 0, ammo: 0, humanity: -20 },
        nextEventId: 'day50_intro',
        specialAction: 'add_flag',
        flagToAdd: 'has_serum_formula',
      },
    ],
  },

  {
    id: 'underground_files',
    title: '研究文件',
    description: `你翻阅着墙上的研究文件。

大部分都是专业术语，你看不太懂。但你注意到一些关键词："基因改造"、"宿主"、"抗体"……

还有一份文件被特别标注着——"血清研究"。但内容已经被撕掉了，只留下一句话：

"血清配方已转移至主服务器。"

计算机，也许那里有线索。`,
    category: 'exploration',
    choices: [
      {
        id: 'underground_to_computer',
        text: '去调查计算机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'underground_truth',
      },
    ],
  },

  {
    id: 'underground_lab_end',
    title: '实验室深处',
    description: `你继续向实验室深处走去。

这里越来越黑，空气也越来越稀薄。突然，你听到了脚步声——是变异体！但不是普通的变异体，而是……某种更强大的东西。

一个身影从黑暗中走出。那是一个人形变异体，但它的眼睛还保留着人类的理智。

"你……找到这里了……"它用嘶哑的声音说，"我……曾经也是研究员……"

"病毒的解药……就在……"它倒在地上，"对不起……"

在你面前的是一个曾经的人类，一个为了拯救世界而牺牲自己的科学家。`,
    category: 'combat',
    choices: [
      {
        id: 'underground_tribute',
        text: '向他致敬，然后带走他身上的物品',
        statChanges: { supplies: 30, ammo: 10, humanity: 10 },
        nextEventId: 'underground_truth',
      },
      {
        id: 'underground_honor',
        text: '安葬他，然后离开',
        statChanges: { supplies: 0, ammo: 0, humanity: 15 },
        nextEventId: 'underground_truth',
      },
    ],
  },

  // ============================================================
  // 第五十天（结局分歧点）
  // ============================================================
  {
    id: 'day50_intro',
    title: '惊变第五十天',
    description: `第五十天。

你已经在这个末世中存活了整整五十天。从最初的惶恐不安，到现在的坚韧不拔——你已经不是当初那个普通人了。

但真正的问题来了：接下来该怎么办？

继续苟活？还是做点什么？`,
    category: 'survival',
    choices: [
      {
        id: 'day50_stay',
        text: '继续苟活',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day50_stay_result',
      },
      {
        id: 'day50_investigate',
        text: '调查病毒的真相',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day50_investigate_result',
        condition: (state) => state.flags.includes('know_truth'),
      },
      {
        id: 'day50_hero',
        text: '成为英雄，帮助更多人',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day50_hero_result',
        condition: (state) => state.flags.includes('dawn_camp_member'),
      },
    ],
  },

  {
    id: 'day50_stay_result',
    title: '第五十天 · 抉择',
    description: `你继续在庇护所里苟活。

一天又一天，物资越来越少，弹药也快见底了。孤独、恐惧、无力……这些情绪逐渐吞噬着你。

第五十天结束时，你在窗前发呆，想着过去和未来。

"还要这样继续多久？"你问自己。`,
    category: 'survival',
    choices: [
      {
        id: 'day50_continue_hiding',
        text: '继续等待，希望有奇迹',
        statChanges: { supplies: -20, ammo: 0, humanity: -10 },
        nextEventId: 'day51_intro',
      },
      {
        id: 'day50_change',
        text: '是时候做出改变了',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day50_change_event',
      },
    ],
  },

  {
    id: 'day50_change_event',
    title: '改变的时刻',
    description: `你走出庇护所，深吸一口气。

外面的世界依然是废墟——但也有一些变化。你注意到远处的天空中，有飞机飞过。也许还有其他幸存者，还有其他社区……

你决定不再坐以待毙。

无论是为了自己，还是为了那些还活着的人——你都要做点什么。`,
    category: 'survival',
    choices: [
      {
        id: 'day50_find_camp',
        text: '寻找幸存者营地',
        statChanges: { supplies: -10, ammo: -5, humanity: 5 },
        nextEventId: 'hero_camp',
      },
      {
        id: 'day50_explore',
        text: '继续探索，寻找物资',
        statChanges: { supplies: 15, ammo: 5, humanity: 0 },
        nextEventId: 'day51_intro',
      },
    ],
  },

  {
    id: 'day50_investigate_result',
    title: '调查的线索',
    description: `你开始深入调查病毒的真相。

根据之前掌握的信息，你找到了几家可能与病毒研究相关的机构。每一处废墟都可能藏着线索……

但时间不多了。物资在消耗，变异体在增多。你必须尽快找到答案。`,
    category: 'exploration',
    choices: [
      {
        id: 'day50_investigate_continue',
        text: '继续深入调查',
        statChanges: { supplies: -15, ammo: -5, humanity: 5 },
        nextEventId: 'investigation_climax',
      },
      {
        id: 'day50_investigate_giveup',
        text: '放弃调查，保全自己',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'day51_intro',
      },
    ],
  },

  {
    id: 'investigation_climax',
    title: '调查高潮',
    description: `你终于找到了关键证据。

在一座废弃的研究所里，你发现了一份完整的研究报告——病毒的制造者、释放者，以及……解药的存在。

解药是真的。而且已经有幸存者开始生产了。

如果你能找到他们，也许一切都能改变……`,
    category: 'survival',
    choices: [
      {
        id: 'investigation_share',
        text: '将真相公之于众',
        statChanges: { supplies: 0, ammo: 0, humanity: 20 },
        nextEventId: 'day51_intro',
        specialAction: 'add_flag',
        flagToAdd: 'truth_revealed',
      },
      {
        id: 'investigation_use',
        text: '带着解药独自行动',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'day51_intro',
      },
    ],
  },

  {
    id: 'day50_hero_result',
    title: '成为英雄',
    description: `你决定不再只是苟活——你要成为末世中的英雄。

你开始在营地周围救助幸存者，帮助建立防线，分享你的物资和弹药。慢慢地，你的名字开始在附近传开……

"那个从一开始就活下来的人"、"末世中的灯塔"……

你的行动给了更多人希望。`,
    category: 'social',
    choices: [
      {
        id: 'day50_hero_continue',
        text: '继续帮助更多人',
        statChanges: { supplies: 0, ammo: -10, humanity: 15 },
        nextEventId: 'day51_intro',
      },
      {
        id: 'day50_hero_build',
        text: '建立更强大的社区',
        statChanges: { supplies: 10, ammo: 5, humanity: 10 },
        nextEventId: 'day51_intro',
        specialAction: 'add_flag',
        flagToAdd: 'community_built',
      },
    ],
  },

  // ============================================================
  // 第五十一天起（重复生存模式）
  // ============================================================
  {
    id: 'day51_intro',
    title: '惊变第五十一天',
    description: `新的一天开始了。

末世的生存还在继续……但你已经不再是当初那个迷茫的人了。`,
    category: 'survival',
    choices: [
      {
        id: 'day51_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day51_stay_result',
      },
      {
        id: '',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'explore_location_select',
      },
      {
        id: 'day51_dawn_camp',
        text: '前往黎明者营地',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'dawn_camp_residence',
        condition: (state) => state.flags.includes('dawn_camp_member'),
      },
    ],
  },

  {
    id: 'day51_stay_result',
    title: '惊变第五十一天 · 苟在家里',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。你感觉很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day51_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day51_intro',
      },
    ],
    },

  {
    id: 'day80_choice',
    title: '惊变第八十天',
    description: `第八十天。

你做到了。你在末世中存活了整整八十天。

但这一天的意义远不止于此。你记得上一世，正是在这个月整——你被亲人背叛，被尸潮追堵在悬崖边，最终选择了跳崖结束生命。

现在，你有机会改变一切。

脑海中有一个声音在低语……`,
    category: 'survival',
    choices: [
      {
        id: 'day80_prevent_betrayal',
        text: '阻止背叛',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day80_prevent_betrayal_event',
      },
      {
        id: 'day80_forgive',
        text: '选择宽恕',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day80_forgive_event',
      },
      {
        id: 'day80_ignore',
        text: '不再纠结过去',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day80_ignore_event',
      },
    ],
  },

  {
    id: 'day80_prevent_betrayal_event',
    title: '第八十天 · 阻止背叛',
    description: `你找到了那个曾经背叛你的人。

"是你……"你看着他们，心中没有愤怒，只有一种奇异的平静。

他们看到你，眼中满是惊恐——他们以为你早就死了。

"我知道你做过什么。"你的声音很轻，"但我也知道，是什么让你做出那个选择。"

在这个末世中，每个人都在为了生存挣扎。你选择给他们一个解释的机会……然后决定是否原谅。`,
    category: 'survival',
    choices: [
      {
        id: 'day80_execute_betrayer',
        text: '处决背叛者',
        statChanges: { supplies: 0, ammo: 0, humanity: -20 },
        nextEventId: 'ending_ruthless',
      },
      {
        id: 'day80_sp_betrayer',
        text: '原谅并给予物资',
        statChanges: { supplies: -30, ammo: 0, humanity: 20 },
        nextEventId: 'ending_hero',
      },
    ],
  },

  {
    id: 'day80_forgive_event',
    title: '第八十天 · 选择宽恕',
    description: `你找到那个人，但这次你没有选择复仇。

"在末世里，每个人都在为了生存挣扎。"你对自己说，"包括我。"

你给了他们一些物资，然后转身离开。

在那一刻，你感觉到心中的枷锁松开了。或许这就是真正的解脱。`,
    category: 'survival',
    choices: [
      {
        id: 'day80_forgive_continue',
        text: '继续前行',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day80_cliff_event',
      },
    ],
  },

  {
    id: 'day80_ignore_event',
    title: '第八十天 · 不再纠结过去',
    description: `你决定不再纠结于过去。

过去的已经过去了。现在的你，只想活下去。

你继续探索，继续收集物资，继续在这个残酷的世界中前进。
但有时，夜深人静的时候，你会想起那个悬崖……那个跳下去的身影……`,
    category: 'survival',
    choices: [
      {
        id: 'day80_ignore_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_lone',
      },
    ],
  },

  {
    id: 'day80_cliff_event',
    title: '第八十天 · 悬崖',
    description: `你来到那个悬崖边。

上一世，你在这里结束了自己的生命。尸潮在身后咆哮，前方是无尽的深渊。你选择跳下去……

但现在，你回来了。

站在悬崖边，看着下方的深渊。你知道，如果你想，你完全可以再次跳下去。

但你已经不是当初那个绝望的人了。`,
    category: 'survival',
    choices: [
      {
        id: 'day80_jump',
        text: '跳下去',
        statChanges: { supplies: 0, ammo: 0, humanity: -50 },
        nextEventId: 'ending_ruthless',
      },
      {
        id: 'day80_leave',
        text: '转身离开',
        statChanges: { supplies: 0, ammo: 0, humanity: 20 },
        nextEventId: 'ending_hero',
      },
    ],
  },

  // ============================================================
  // 结局事件
  // ============================================================
  {
    id: 'ending_ruthless',
    title: '结局：冷酷的生存者',
    description: `你在这个末世中存活了下来。

但代价是什么？

你失去了人性。你杀死了背叛者，甚至那些无辜的人。你变得冷酷、高效、不择手段。

第100天，你站在废墟之上，看着远方升起的信号弹。

你活了下来。但你已经不再是人类了。`,
    category: 'ending',
    choices: [
      {
        id: 'ending_ruthless_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        addEnding: '冷酷的生存者',
      },
    ],
  },

  {
    id: 'ending_hero',
    title: '结局：人性的光辉',
    description: `第100天。

你站在避难所的废墟上，看着远处升起的信号弹——那是其他幸存者营地的求救信号。

你已经不再是当初那个独自逃生的普通人。在这一百天里，你救助了无数生命，成为了幸存者口中的传奇。

人性没有在末日中消亡，它在你身上得到了延续。

你的故事将被后人传颂——在这个世界上，希望从未熄灭。`,
    category: 'ending',
    choices: [
      {
        id: 'ending_hero_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        addEnding: '人性的光辉',
      },
    ],
  },

  {
    id: 'ending_lone',
    title: '结局：独行者',
    description: `第100天。

你独自站在山顶，俯瞰着这座曾经繁华的城市。

一百天的孤独旅程磨砺了你的意志，但也夺走了你心中某些柔软的东西。你变得冷漠、高效、不择手段。

你活了下来。但当你照镜子时，你不确定那里面站着的人，是否还是你。

或许这就是末日的代价——不是肉体的死亡，而是人性的消亡。`,
    category: 'ending',
    choices: [
      {
        id: 'ending_lone_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        addEnding: '独行者',
      },
    ],
  },

  {
    id: 'ending_sacrifice',
    title: '结局：牺牲',
    description: `第99天。

当那群变异体冲向避难所的入口时，你知道自己没有足够的时间让所有人撤离。

你做出了选择。

"带他们走！"你吼道，把最后一枚手雷塞进变异体群中。

爆炸的火光照亮了整个夜空。在生命的最后一刻，你看到了幸存者们逃离的背影——他们会活下去。

这就够了。`,
    category: 'ending',
    choices: [
      {
        id: 'ending_sacrifice_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        addEnding: '牺牲',
      },
    ],
  },

  // ============================================================
  // 穿越者特殊路线（需要先获得穿越者词条）
  // ============================================================
  {
    id: 'timetraveler_day80',
    title: '惊变第八十天（穿越者）',
    description: `第八十天。

你——作为穿越者的你——再次站在这个时间节点。

你记得一切。上一次的末世、背叛、悬崖……以及重生。

这一次，你有了不同的视角。你看到了那些你曾经忽视的可能性，那些你可以改变的时刻。

但你也知道，有些事情是注定无法改变的……或者说，改变它们需要付出巨大的代价。`,
    category: 'survival',
    choices: [
      {
        id: 'timetraveler_day80_attempt',
        text: '尝试改变命运',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_attempt_event',
      },
      {
        id: 'timetraveler_day80_accept',
        text: '接受这个轮回',
        statChanges: { supplies: 0, ammo: 0, humanity: 15 },
        nextEventId: 'timetraveler_accept_event',
      },
    ],
  },

  {
    id: 'timetraveler_attempt_event',
    title: '穿越者 · 改变命运',
    description: `你尝试改变那个注定的背叛。

你找到了那个人，警告他们，甚至试图阻止某些事件的发生。

但命运是残酷的。

你发现，无论你如何努力，某些事情总是会以某种方式发生。历史在重演，而你只是舞台上的一个演员。

但这不是白费的。因为你的努力，有些人活了下来，有些悲剧没有发生。

也许这就是最好的结局。`,
    category: 'survival',
    choices: [
      {
        id: 'timetraveler_attempt_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'ending_hero',
      },
    ],
  },

  {
    id: 'timetraveler_accept_event',
    title: '穿越者 · 接受轮回',
    description: `你选择接受这一切。

不是放弃，而是理解。你意识到，重要的不是改变命运，而是如何在命运中保持自己。

你不再试图改变过去。你只是活着，做好每一个选择，珍惜每一个相遇。

第100天，你站在悬崖边——不是跳下去，而是看着日出。

你已经超越了轮回。`,
    category: 'survival',
    choices: [
      {
        id: 'timetraveler_accept_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 20 },
        nextEventId: 'ending_hero',
        addEnding: '穿越者',
      },
    ],
  },

  // ============================================================
  // 约翰博士与伊芙琳事件链
  // ============================================================
  {
    id: 'john_rescue_event',
    title: '约翰博士的困境',
    description: `在探索过程中，你发现了一个实验室的废墟。

里面有一个男人——一个疲惫但眼神坚定的中年男人。他的左臂上缠着染血的绷带，但他的手中还握着一份文件。

"我是约翰博士。"他喘息着说，"我一直在研究丧尸病毒……但我的助手伊芙琳为了保护我，被丧尸围困了……"

他看向你，眼中满是绝望和希望。

"求求你……救救她……我可以告诉你关于病毒的真相……"`,
    category: 'crisis',
    choices: [
      {
        id: 'john_rescue_evelyn',
        text: '答应去救伊芙琳',
        statChanges: { supplies: 0, ammo: -10, humanity: 15 },
        nextEventId: 'john_rescue_evelyn_event',
        specialAction: 'save_john',
      },
      {
        id: 'john_not_rescue',
        text: '拒绝冒险',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'john_not_rescue_event',
        specialAction: 'not_save_john',
      },
    ],
  },

  {
    id: 'john_rescue_evelyn_event',
    title: '救援伊芙琳',
    description: `你冒着危险深入丧尸围困的区域。

伊芙琳——一个年轻的女人——被围困在一栋建筑的二层。她的腿受伤了，但她的眼神中有着不屈的光芒。

"你是来救我的？"她惊讶地问。

你点了点头，用枪声吸引丧尸的注意力，为她开辟了一条逃生通道。

当你把她带回约翰博士身边时，博士热泪盈眶。

"谢谢你……"他握住你的手，"作为回报，我会告诉你病毒的真相……还有制造血清的方法……"`,
    category: 'crisis',
    choices: [
      {
        id: 'john_rescue_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'john_truth_event',
      },
    ],
  },

  {
    id: 'john_not_rescue_event',
    title: '拒绝救援',
    description: `你摇了摇头。

"抱歉，我帮不了你。"你说，转身离开。

约翰博士看着你的背影，眼中闪过一丝失望。但他没有阻拦你。

你走开了，但心中有些沉重。这个末世中，你做出了无数选择——有些是对的，有些……

你继续前进，试图不去想那些被你抛下的人。`,
    category: 'survival',
    choices: [
      {
        id: 'john_not_rescue_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day50_intro',
      },
    ],
  },

  {
    id: 'john_truth_event',
    title: '病毒的真相',
    description: `约翰博士坐在你对面，开始讲述。

"这场灾难不是意外。"他的声音低沉，"是我……是我们实验室制造的。"

他停顿了一下，似乎在回忆什么痛苦的事情。

"我们想制造一种生物武器……但一切都失控了。病毒从实验室泄漏，然后……然后就变成了这样。"

他抬起头，眼中满是愧疚和决心。

"但我可以制造血清。如果给我时间和资源，我可以终结这场灾难。"

你意识到，你手中握着的可能是拯救世界的钥匙。`,
    category: 'crisis',
    choices: [
      {
        id: 'john_truth_continue',
        text: '帮助约翰博士',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'serum_research_event',
        addEnding: '知晓真相',
      },
      {
        id: 'john_truth_doubt',
        text: '保持怀疑',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'john_truth_doubt_event',
      },
    ],
  },

  {
    id: 'john_truth_doubt_event',
    title: '怀疑',
    description: `你看着约翰博士，心中充满疑虑。

他说的是真的吗？还是只是一个疯狂的科学家在自我安慰？

"我知道你不信任我。"约翰博士说，"但这是真的。我可以用我的生命担保。"

他递给你一份文件——上面记录着病毒的基因序列和可能的解决方案。

"无论你相信与否，这是事实。"`,
    category: 'crisis',
    choices: [
      {
        id: 'john_truth_doubt_accept',
        text: '接受真相',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'serum_research_event',
        addEnding: '知晓真相',
      },
      {
        id: 'john_truth_doubt_refuse',
        text: '继续怀疑',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day50_intro',
      },
    ],
  },

  {
    id: 'serum_research_event',
    title: '血清研发',
    description: `在接下来的日子里，你帮助约翰博士收集血清研发所需的材料。

伊芙琳也在帮助你们——她的医学知识对研究至关重要。

终于，在第70天，约翰博士完成了血清的研发。

"成功了！"他激动地说，"我们可以拯救世界了！"

但就在这时，警报响起——一大波尸潮正在向你们袭来。

"血清……必须送到安全的地方……"约翰博士虚弱地说，他的身体已经支撑不住了。`,
    category: 'crisis',
    choices: [
      {
        id: 'serum_deliver',
        text: '带着血清突围',
        statChanges: { supplies: -20, ammo: -20, humanity: 15 },
        nextEventId: 'serum_deliver_event',
      },
      {
        id: 'serum_wait',
        text: '坚守等待救援',
        statChanges: { supplies: 0, ammo: -10, humanity: 5 },
        nextEventId: 'serum_wait_event',
      },
    ],
  },

  {
    id: 'serum_deliver_event',
    title: '突破',
    description: `你拿着血清，冲入尸潮之中。

子弹在你身边呼啸，丧尸在身后咆哮。你不知道自己能坚持多久——但你必须活下去，为了这个世界。

你杀出一条血路，将血清送到了最近的幸存者营地。

那里的人们欢呼起来。他们知道，有了这管血清，末日就可能结束了。

你的名字将被载入史册。`,
    category: 'ending',
    choices: [
      {
        id: 'serum_deliver_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_hero',
        addEnding: '拯救世界',
      },
    ],
  },

  {
    id: 'serum_wait_event',
    title: '坚守',
    description: `你选择了坚守。

弹药越来越少，丧尸越来越多。约翰博士用身体挡在你面前——他中了几次咬伤，但仍然站着。

"带着血清走……"他喘息着说，"不要管我……"

你看着他倒下，心中充满了悲伤和愤怒。但你不能停下——血清必须送达。

你冲出去，带着血清，带着约翰博士的遗愿，带着人类的希望。`,
    category: 'ending',
    choices: [
      {
        id: 'serum_wait_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_hero',
        addEnding: '牺牲与希望',
      },
    ],
  },
];

