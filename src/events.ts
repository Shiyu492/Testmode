import type { Event } from './types';

export const dummyEvents: Event[] = [
  // ========== 序章：末世爆发前 ==========

  // 末世爆发前5小时 - 选择庇护所
  {
    id: 'prologue_shelter_choice',
    title: '末世爆发前5小时 · 庇护所抉择',
    description: `时间紧迫，不足以囤积大量物资。由于你有着前世的记忆，你决定优先找一处带着物资的庇护所，这样最节省时间。

你记得有两处相对安全的地点，它们都能在末世中为你提供基本的生存保障。富豪的末世堡垒，还是军用级别的防御工事？`,
    category: 'survival',
    choices: [
      {
        id: 'shelter_villa',
        text: '前往山中别墅',
        statChanges: { supplies: 50, ammo: 5, humanity: 0 },
        nextEventId: 'prologue_villa_result',
        specialAction: 'set_shelter',
      },
      {
        id: 'shelter_bunker',
        text: '前往城郊防空洞',
        statChanges: { supplies: 40, ammo: 10, humanity: 0 },
        nextEventId: 'prologue_bunker_result',
        specialAction: 'set_shelter',
      },
    ],
  },

  // 山中别墅结果
  {
    id: 'prologue_villa_result',
    title: '山中别墅 · 末世堡垒',
    description: `这个别墅是一位富豪为应对紧急情况打造的末世堡垒。

四面环山的绝佳地理位置，别墅内配有发电机、冷库、过滤系统和水循环系统，环境舒适且温暖。外墙上也安装了电力防护系统，让这里成为真正的安全港湾。

院子内还有一台改装过的越野车，实为末世绝佳之选。冷库内有着足以生存一段时间的物资，和一把手枪作为防身之用。

你在末世中的第一个据点，已经准备就绪。`,
    category: 'survival',
    choices: [
      {
        id: 'villa_result_continue',
        text: '继续准备',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_preparation',
      },
    ],
  },

  // 城郊防空洞结果
  {
    id: 'prologue_bunker_result',
    title: '城郊防空洞 · 铜墙铁壁',
    description: `你选择了防空洞，里面环境虽然不算好，但应对末世的确是明智之举。

防空洞的外部全由水泥浇筑，里面包裹着厚重的金属，内部只配有简单的生活设施，但拥有电力与新风系统、净水器，并配备防毒通道。通道内有一台防弹的改装车。

防空洞的洞口隐蔽且配备金属密码门，不仅丧尸，没有你的允许人类也绝无进来的可能。你意外的在仓库里发现了一些冷藏食物和一把老式左轮手枪。

你在末世中的第一个据点，已经准备就绪。`,
    category: 'survival',
    choices: [
      {
        id: 'bunker_result_continue',
        text: '继续准备',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_preparation',
      },
    ],
  },

  // 末世爆发还有2小时 - 准备工作
  {
    id: 'prologue_preparation',
    title: '末世爆发前2小时 · 最后准备',
    description: `还有两个小时。你决定再做一些准备。

时间依然紧迫，你必须在有限的选项中做出选择。是囤积生存必需的食物，还是储备可能在关键时刻救命的药品？亦或是武装自己，以应对即将到来的混乱？`,
    category: 'survival',
    choices: [
      {
        id: 'prep_food',
        text: '继续囤积食物',
        statChanges: { supplies: 70, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_dog_encounter',
      },
      {
        id: 'prep_medicine',
        text: '购买一些药品',
        statChanges: { supplies: 40, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_dog_encounter',
        itemToAdd: '肾上腺素',
      },
      {
        id: 'prep_weapon',
        text: '购买一些武器',
        statChanges: { supplies: 0, ammo: 15, humanity: 0 },
        nextEventId: 'prologue_dog_encounter',
      },
    ],
  },

  // 遇到受伤的狗
  {
    id: 'prologue_dog_encounter',
    title: '末世爆发 · 惊变时刻',
    description: `你打算继续囤积一些必备品的时候，商场里传来一声惨叫。几只丧尸正在啃咬路人。

你知道，末世爆发了。

你急忙开车赶回庇护所。城市街道上已经乱作一团，尖叫声与嘶吼声冲击着你的神经。你走神时撞到了一只带着项圈的狗，看样子它无法行走了。

如果你现在直接走掉的话，它可能会丢失性命。`,
    category: 'crisis',
    choices: [
      {
        id: 'dog_rescue',
        text: '带回庇护所救治（消耗弹药击杀靠近的丧尸）',
        statChanges: { supplies: 0, ammo: -3, humanity: 10 },
        nextEventId: 'prologue_dog_result',
        specialAction: 'recruit_partner',
        partnerToRecruit: {
          id: 'lime',
          name: '莱姆',
          dailySupplyCost: 0,
          icon: '🐕',
          description: '忠诚的伙伴！庇护所里囤积了大量狗粮，不会消耗你的物资。',
        },
      },
      {
        id: 'dog_ignore',
        text: '无视它，继续前进',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'prologue_dog_ignored',
      },
      {
        id: 'dog_consume',
        text: '转化为10点物资',
        statChanges: { supplies: 10, ammo: 0, humanity: -30 },
        nextEventId: 'prologue_day1_start',
      },
    ],
  },

  // 带回狗狗结果
  {
    id: 'prologue_dog_result',
    title: '莱姆加入',
    description: `你回到庇护所后救治了狗狗。它受了不轻的伤，但所幸没有生命危险。

你给它起名"莱姆"，它将是你末世中最值得信任的伙伴。

或许是命中注定，在这绝望的世界里，你不再孤单。`,
    category: 'social',
    choices: [
      {
        id: 'dog_result_continue',
        text: '开始末世生存',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_day1_start',
      },
    ],
  },

  // 无视狗狗
  {
    id: 'prologue_dog_ignored',
    title: '抉择之后',
    description: `或许在平时你会找一家好一点的宠物医院救治它，但身处末世，莫名的仁慈就是对自己的残忍。

你没有做错什么。至少，你是这么告诉自己的。`,
    category: 'survival',
    choices: [
      {
        id: 'dog_ignored_continue',
        text: '回到庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'prologue_day1_start',
      },
    ],
  },

  // ========== 惊变第一天 ==========

  {
    id: 'prologue_day1_start',
    title: '惊变第一天 · 夜幕降临',
    description: `你在庇护所哪也没敢去。天黑了，你看着胳膊上的伤疤久久不能入睡。

这是上一世你在躲避尸潮时意外划伤的。为什么重生后还会存在？这真的是重生吗？

为了囤积物资有些仓促，你决定安全后找个时间调查一下。还有那个内心最大的谜题——为什么会爆发丧尸病毒？

面对接下来的末世，你也陷入复杂的情绪。一个声音在耳边低语……`,
    category: 'survival',
    choices: [
      {
        id: 'day1_philosophy_ruthless',
        text: '不择手段，活着比什么都重要',
        statChanges: { supplies: 0, ammo: 0, humanity: -10 },
        nextEventId: 'day1_end',
      },
      {
        id: 'day1_philosophy_humanity',
        text: '不要丧失人性，那与动物有什么区别',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'day1_end',
      },
      {
        id: 'day1_philosophy_truth',
        text: '真相比什么都重要，我要调查原因',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day1_end',
        flagToAdd: 'investigate_truth',
      },
    ],
  },

  {
    id: 'day1_end',
    title: '惊变第一天结束',
    description: `漫长的第一天终于结束了。

窗外传来远处的枪声和尖叫声，但你知道，在这庇护所里，你是安全的。

明天，新的一天将会带来新的挑战。而你，必须活下去——至少活到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day1_end_continue',
        text: '休息，等待第二天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_choice',
      },
    ],
  },

  // ========== 惊变第二天 ==========

  {
    id: 'day2_choice',
    title: '惊变第二天',
    description: `新的一天开始了。你在庇护所中醒来，阳光透过窗户洒进来。

昨天的记忆还很清晰——丧尸病毒爆发，城市陷入混乱。但至少你现在还活着。

是继续苟在庇护所里享受难得的安宁，还是外出探索寻找更多物资？又或者主动出击，清理附近的丧尸以绝后患？`,
    category: 'survival',
    choices: [
      {
        id: 'day2_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day2_stay_result',
      },
      {
        id: 'day2_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day2_explore',
      },
      {
        id: 'day2_clear_zombies',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day2_clear_result',
        specialAction: 'remove_flag',
        flagToRemove: 'zombies_cleared',
      },
    ],
  },

  {
    id: 'day2_stay_result',
    title: '第二天 · 难得的安宁',
    description: `庇护所很安全。你给自己煮了一份红烧牛肉面。

浓郁的香气弥漫在空气中，让你想起了末世前的生活。虽然只是方便食品，但在这末世中，已经是莫大的幸福了。

你感觉很好。`,
    category: 'survival',
    choices: [
      {
        id: 'day2_stay_continue',
        text: '等待第三天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_choice',
      },
    ],
  },

  {
    id: 'day2_clear_result',
    title: '第二天 · 清理丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周边巡逻，发现了几只在游荡的丧尸。你的枪法不错，它们还没来得及靠近就倒在了你的枪口下。

在清理过程中，你意外在丧尸身上发现了一个收音机。或许能收到一些有用的信息。`,
    category: 'combat',
    choices: [
      {
        id: 'day2_clear_continue',
        text: '收好收音机，等待第三天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_choice',
        itemToAdd: '收音机',
        flagToAdd: 'zombies_cleared',
      },
    ],
  },

  {
    id: 'day2_explore',
    title: '第二天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'explore_continue',
        text: '返回庇护所，等待第三天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_choice',
      },
    ],
  },

  // ========== 惊变第三天 ==========

  {
    id: 'day3_choice',
    title: '惊变第三天',
    description: `第三天了。末世的节奏你正在逐渐适应。

庇护所里的物资还算充足，但你也在考虑是否需要外出收集更多补给。

窗外，城市的废墟在晨光中显得格外萧瑟。`,
    category: 'survival',
    choices: [
      {
        id: 'day3_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day3_stay_result',
      },
      {
        id: 'day3_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_explore',
      },
      {
        id: 'day3_clear_zombies',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day3_clear_result',
        condition: (state) => !state.flags.includes('zombies_cleared'),
      },
      {
        id: 'day3_radio',
        text: '收听收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day3_radio_result',
        condition: (state) => state.inventory.includes('收音机'),
      },
    ],
  },

  {
    id: 'day3_stay_result',
    title: '第三天 · 难得的安宁',
    description: `庇护所很安全。你给自己煮了一份老坛酸菜面。

熟悉的酸辣味道让你的精神为之一振。虽然身处末世，但生活还要继续。

你感到很幸福。`,
    category: 'survival',
    choices: [
      {
        id: 'day3_stay_continue',
        text: '等待第四天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_choice',
      },
    ],
  },

  {
    id: 'day3_clear_result',
    title: '第三天 · 清理丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周边巡逻，发现了几只在游荡的丧尸。你的枪法不错，它们还没来得及靠近就倒在了你的枪口下。

在清理过程中，你意外在丧尸身上发现了一个收音机。或许能收到一些有用的信息。`,
    category: 'combat',
    choices: [
      {
        id: 'day3_clear_continue',
        text: '收好收音机，等待第四天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_choice',
        itemToAdd: '收音机',
        flagToAdd: 'zombies_cleared',
      },
    ],
  },

  {
    id: 'day3_radio_result',
    title: '第三天 · 收音机',
    description: `你打开了收音机，调试着频道。沙沙的杂音中，突然传来了一段播音：

"请人们保护好自己的安全，不要外出！！若打算外出，尽可能随时保留10颗以上的弹药，以防万一。约翰博士正在想办法制造丧尸病毒血清。请大家注意收听收音机，了解最新动态。"

约翰博士……血清……这个信息或许很重要。`,
    category: 'social',
    choices: [
      {
        id: 'day3_radio_continue',
        text: '记住这条信息，等待第四天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_choice',
        flagToAdd: 'knows_about_serum',
      },
    ],
  },

  {
    id: 'day3_explore',
    title: '第三天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day3_explore_continue',
        text: '返回庇护所，等待第四天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_choice',
      },
    ],
  },

  // ========== 惊变第四天 ==========

  {
    id: 'day4_choice',
    title: '惊变第四天',
    description: `第四天了。末世的节奏你正在逐渐适应。

庇护所里的物资还算充足，但你也在考虑是否需要外出收集更多补给。

窗外，城市的废墟在晨光中显得格外萧瑟。`,
    category: 'survival',
    choices: [
      {
        id: 'day4_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_stay_villa',
        condition: (state) => state.shelterType === 'villa',
      },
      {
        id: 'day4_stay_bunker',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: -5 },
        nextEventId: 'day4_stay_bunker_result',
        condition: (state) => state.shelterType === 'bunker',
      },
      {
        id: 'day4_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_explore',
      },
      {
        id: 'day4_clear_zombies',
        text: '清理附近丧尸（消耗5弹药）',
        statChanges: { supplies: 0, ammo: -5, humanity: 0 },
        nextEventId: 'day4_clear_result',
        condition: (state) => !state.flags.includes('zombies_cleared'),
      },
      {
        id: 'day4_radio',
        text: '收听收音机',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day4_radio_result',
        condition: (state) => state.inventory.includes('收音机'),
      },
    ],
  },

  // 第四天别墅留家 - 通往布莱克事件
  {
    id: 'day4_stay_villa',
    title: '第四天 · 别墅中的发现',
    description: `你决定今天留在庇护所休息。

在整理房间时，你注意到了一个以前没太在意的角落——别墅的地下室入口。

门上有一个奇怪符号，像是某种标记。你想起上一世的记忆，似乎听说过关于这个地方的一些传闻……`,
    category: 'survival',
    choices: [
      {
        id: 'day4_villa_explore_basement',
        text: '探索地下室',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'black_event_intro',
      },
      {
        id: 'day4_villa_ignore_basement',
        text: '暂时不理会',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_choice',
      },
    ],
  },

  // 第四天防空洞留家
  {
    id: 'day4_stay_bunker_result',
    title: '第四天 · 防空洞中的沉思',
    description: `你看着防空洞冰冷的水泥天花板，有些无聊，开始思考人生。

为什么会有丧尸病毒？为什么偏偏是现在？那些失踪的人去了哪里？

一系列的问题在你脑海中盘旋，你的心情逐渐变得沮丧。在这样的末世中，希望究竟在哪里？`,
    category: 'survival',
    choices: [
      {
        id: 'day4_bunker_continue',
        text: '振作精神，等待第五天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_choice',
      },
    ],
  },

  {
    id: 'day4_clear_result',
    title: '第四天 · 清理丧尸',
    description: `虽然庇护所很安全，但你不放心，决定清理掉附近的丧尸。

你小心翼翼地在周边巡逻，发现了几只在游荡的丧尸。你的枪法不错，它们还没来得及靠近就倒在了你的枪口下。

在清理过程中，你意外在丧尸身上发现了一个收音机。或许能收到一些有用的信息。`,
    category: 'combat',
    choices: [
      {
        id: 'day4_clear_continue',
        text: '收好收音机，等待第五天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_choice',
        itemToAdd: '收音机',
        flagToAdd: 'zombies_cleared',
      },
    ],
  },

  {
    id: 'day4_radio_result',
    title: '第四天 · 收音机',
    description: `你打开了收音机，调试着频道。沙沙的杂音中，突然传来了一段播音：

"请人们保护好自己的安全，不要外出！！尽可能随时保留10颗以上的弹药，以防万一。约翰博士正在想办法制造丧尸病毒血清，请大家注意收听收音机，了解最新动态。"

约翰博士……血清……这个信息或许很重要。`,
    category: 'social',
    choices: [
      {
        id: 'day4_radio_continue',
        text: '记住这条信息，等待第五天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_choice',
        flagToAdd: 'knows_about_serum',
      },
    ],
  },

  {
    id: 'day4_explore',
    title: '第四天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day4_explore_continue',
        text: '返回庇护所，等待第五天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_choice',
      },
    ],
  },

  // ========== 第五天及之后（示例继续）==========

  {
    id: 'day5_choice',
    title: '惊变第五天',
    description: `第五天了。你在庇护所中醒来，开始了新的一天。

末世的挑战还在继续，你需要做出选择来确保自己的生存。

物资是否还充足？弹药是否足够应对突发情况？这些都是你需要考虑的问题。`,
    category: 'survival',
    choices: [
      {
        id: 'day5_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day5_stay_result',
      },
      {
        id: 'day5_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day5_explore',
      },
    ],
  },

  {
    id: 'day5_stay_result',
    title: '第五天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day5_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_choice',
      },
    ],
  },

  {
    id: 'day5_explore',
    title: '第五天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day5_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_choice',
      },
    ],
  },

  {
    id: 'day6_choice',
    title: '惊变第六天',
    description: `第六天了。末世的挑战还在继续。

你已经逐渐适应了这种生活方式，但每一天依然充满未知。

你需要继续做出选择，确保自己的生存。记住，你的目标是生存到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day6_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day6_stay_result',
      },
      {
        id: 'day6_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day6_explore',
      },
    ],
  },

  {
    id: 'day6_stay_result',
    title: '第六天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day6_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_choice',
      },
    ],
  },

  {
    id: 'day6_explore',
    title: '第六天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day6_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_choice',
      },
    ],
  },

  {
    id: 'day7_choice',
    title: '惊变第七天',
    description: `第七天了。你已经在这个末世中生存了一周。

一周的时间，说长不长，说短不短。但对于大多数人来说，能活过一周已经是奇迹。

你需要继续做出选择，确保自己的生存。记住，你的目标是生存到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day7_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day7_stay_result',
      },
      {
        id: 'day7_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day7_explore',
      },
    ],
  },

  {
    id: 'day7_stay_result',
    title: '第七天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day7_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_choice',
      },
    ],
  },

  {
    id: 'day7_explore',
    title: '第七天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day7_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_choice',
      },
    ],
  },

  {
    id: 'day8_choice',
    title: '惊变第八天',
    description: `第八天了。末世的挑战还在继续。

你已经逐渐适应了这种生活方式，但每一天依然充满未知。

你需要继续做出选择，确保自己的生存。记住，你的目标是生存到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day8_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day8_stay_result',
      },
      {
        id: 'day8_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day8_explore',
      },
    ],
  },

  {
    id: 'day8_stay_result',
    title: '第八天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day8_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_choice',
      },
    ],
  },

  {
    id: 'day8_explore',
    title: '第八天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day8_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_choice',
      },
    ],
  },

  {
    id: 'day9_choice',
    title: '惊变第九天',
    description: `第九天了。末世的挑战还在继续。

你已经逐渐适应了这种生活方式，但每一天依然充满未知。

你需要继续做出选择，确保自己的生存。记住，你的目标是生存到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day9_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day9_stay_result',
      },
      {
        id: 'day9_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day9_explore',
      },
    ],
  },

  {
    id: 'day9_stay_result',
    title: '第九天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day9_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_choice',
      },
    ],
  },

  {
    id: 'day9_explore',
    title: '第九天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day9_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_choice',
      },
    ],
  },

  {
    id: 'day10_choice',
    title: '惊变第十天',
    description: `第十天了。你已经在这个末世中生存了十天。

十天的时间，说长不长，说短不短。但对于大多数人来说，能活过十天已经是奇迹。

你需要继续做出选择，确保自己的生存。记住，你的目标是生存到第80天。`,
    category: 'survival',
    choices: [
      {
        id: 'day10_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'day10_stay_result',
      },
      {
        id: 'day10_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day10_explore',
      },
    ],
  },

  {
    id: 'day10_stay_result',
    title: '第十天 · 难得的安宁',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'day10_stay_continue',
        text: '继续生存之路',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'generic_day',
      },
    ],
  },

  {
    id: 'day10_explore',
    title: '第十天 · 外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'day10_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'generic_day',
      },
    ],
  },

  // 通用的每日事件（用于第11天及之后）
  {
    id: 'generic_day',
    title: '末世中的又一天',
    description: `又一天过去了。

在这末世之中，能够平安度过每一天就是最大的幸运。你在庇护所中度过了平静的一天，为明天养精蓄锐。

明天又是新的一天，新的挑战在等待着你。`,
    category: 'survival',
    choices: [
      {
        id: 'generic_stay',
        text: '苟在家里',
        statChanges: { supplies: 0, ammo: 0, humanity: 5 },
        nextEventId: 'generic_day',
      },
      {
        id: 'generic_explore',
        text: '外出探索物资',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'generic_explore_result',
      },
    ],
  },

  {
    id: 'generic_explore_result',
    title: '外出探索',
    description: `你决定外出探索，看看附近有什么可用的物资。

你小心地走出庇护所，外面的世界比你想象的更加混乱。到处都是废弃的车辆和四处游荡的丧尸。

你必须谨慎行事，选择一个目标进行搜索。`,
    category: 'exploration',
    choices: [
      {
        id: 'generic_explore_continue',
        text: '返回庇护所',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'generic_day',
      },
    ],
  },
];

// Ending events
export const endingEvents: Event[] = [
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
        id: 'ending_hero_1',
        text: '开始新的旅程',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        ending: '人性的光辉',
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
        id: 'ending_lone_1',
        text: '继续前行',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        ending: '独行者',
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
        id: 'ending_sacrifice_1',
        text: '铭记',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'credits',
        ending: '牺牲',
      },
    ],
  },
];
