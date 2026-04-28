import type { Event } from './types';

export const endgameEvents: Event[] = [
  // ============================================================
  // 惊变第八十天 - 主分歧点
  // ============================================================
  {
    id: 'day80_choice',
    title: '惊变第八十天',
    description: `收音机里传来了约翰博士慌张的声音。

"滋滋，幸存者们你们好。我是约翰，科研基地遭到尸潮围攻，恐难抵挡。丧尸血清计划将会被搁置。请有能力的幸存者前往科研基地营救我。"

他在末世之前就是一个引领人类文明前进的科研人员。你知道，如果有人能解决末世危机的话，非他莫属，并且自身"重生"的秘密或许他也能帮忙调查。

但你最近发现了一个未被探索的大型超市，这几天终于弄到了可以进行搬运物资的卡车。如果把物资全部拿回来，或许这个末世就再也不会挨饿了。但再晚几天可能就会被其他人发现。

救，还是不救。`,
    category: 'crisis',
    choices: [
      {
        id: 'day80_save_john',
        text: '救（消耗30弹药）',
        statChanges: { supplies: 0, ammo: -30, humanity: 0 },
        nextEventId: 'day80_save_john_check_evelyn',
        specialAction: 'save_john',
      },
      {
        id: 'day80_not_save_john',
        text: '不救',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day80_not_save_john_check_evelyn',
        specialAction: 'not_save_john',
      },
    ],
  },

  // 不救约翰 - 无伊芙琳
  {
    id: 'day80_not_save_john_no_evelyn',
    title: '惊变第八十天 · 不救',
    description: `你做出了决定。重活一世，生命显得更加可贵，整个人类的命运不该加到你自己身上。

你想明白一切后，决定继续为了生存而战。

至于约翰博士...人类的命运，又与你何干呢？`,
    category: 'survival',
    choices: [
      {
        id: 'day80_not_save_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day80_supplies_exploration',
      },
    ],
  },

  // 不救约翰 - 有伊芙琳
  {
    id: 'day80_not_save_john_with_evelyn',
    title: '惊变第八十天 · 伊芙琳离去',
    description: `"看来我看错人了，人各有志，没办法，我想我们的合作到此为止了。"

伊芙琳有些失望，带着装备离开了庇护所。

"抱歉，我重活一世，不想当什么圣母。"

你看着伊芙琳走远，耸了耸肩，回到了庇护所。`,
    category: 'survival',
    choices: [
      {
        id: 'day80_evelyn_leaves_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day80_supplies_exploration',
        specialAction: 'remove_partner_evelyn',
        addEnding: '自私的胆小鬼',
      },
    ],
  },

  // 第80天物资探索（独狼线）
  {
    id: 'day80_supplies_exploration',
    title: '惊变第八十天 · 物资转移',
    description: `你驾驶那辆卡车开始了浩大的搬运工作，这个过程持续了数日。

你小心翼翼避开了其他幸存者的视线，最终将这足以百人生存的宝库搬回了自己的庇护所。

末世之下你将不再为物资所困扰。`,
    category: 'exploration',
    choices: [
      {
        id: 'day80_supplies_continue',
        text: '继续',
        statChanges: { supplies: 10000, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day85',
      },
    ],
  },

  // 救约翰 - 检查伊芙琳
  {
    id: 'day80_save_john_check_evelyn',
    title: '惊变第八十天 · 抉择',
    description: `你决定前往营救约翰博士。

伊芙琳恳请你一起前往营救博士："尼奥，我们应该去救博士。虽然你我合作不难生存，但人类文明恐怕难以延续。"

警告：接下来的选择影响着结局。`,
    category: 'crisis',
    choices: [
      {
        id: 'day80_with_evelyn',
        text: '与伊芙琳一同前往',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        requiredPartner: 'evelyn',
        nextEventId: 'day80_rescue_with_evelyn',
      },
      {
        id: 'day80_alone',
        text: '独自前往',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'day80_rescue_alone',
      },
    ],
  },

  // 独自救约翰（救世主线）
  {
    id: 'day80_rescue_alone',
    title: '惊变第八十天 · 独自营救',
    description: `你独自前往科研基地，在很远处就能看见里面密密麻麻的丧尸，有一部分正在疯狂的攻击基地的金属门。

基地位于南郊，本不应该存在如此数量的丧尸，不知为何会发生这种情况，感觉像是有组织的进攻一样。

你拿出前些天搜刮到的无线音箱，把声音调到最大后播放了音乐，以此引开了尸群，而你则潜入基地展开营救。

计划顺利进行，虽然与尸群缠斗很久，最终你还是带着博士和科研设备顺利逃离。`,
    category: 'combat',
    choices: [
      {
        id: 'day80_alone_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'savior_day80_infection',
      },
    ],
  },

  // 救世主线 - 感染
  {
    id: 'savior_day80_infection',
    title: '惊变第八十天 · 变异',
    description: `回去开车的路上，你发现腿部有一些痒，不知道什么时候你被丧尸咬中了。

趁着还没产生变异，你把博士带回了庇护所，并与他说了你"重生"的经历。

"尼奥，我会想办法救你的。"

约翰博士抽取了你的血液，用作研究，并把你捆绑在庇护所。

"你的身体里有一些奇怪的因子，这或许是你能"重生"的关键。"

你逐渐听不清博士的声音，越来越虚弱，随后感觉自己的身体正在消散……`,
    category: 'crisis',
    choices: [
      {
        id: 'savior_infection_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'savior_day85',
        addEnding: '救世主',
      },
    ],
  },

  // 伊芙琳同行 - 选择A
  {
    id: 'day80_rescue_with_evelyn',
    title: '惊变第八十天 · 营救行动',
    description: `你与伊芙琳一同前往科研基地，在很远处就能看见里面密密麻麻的丧尸，有一部分正在疯狂的攻击基地的金属门。

基地位于南郊，本不应该存在如此数量的丧尸，不知为何会发生这种情况，感觉像是有组织的进攻一样。

你引开了尸群，伊芙琳前往基地营救博士。计划顺利进行。伊芙琳与约翰抱着科研设备逃了出来。

但在接应伊芙琳的时候，出现了问题。一只体型巨大的丧尸击中了二人，二人被击飞在你两侧，身受重伤，尸群也逐渐逼近。

"别傻站着！快带着博士走！！"伊芙琳朝你大喊。

你知道，你只能选择二人其中之一进行营救了。`,
    category: 'combat',
    choices: [
      {
        id: 'day80_save_evelyn',
        text: '救伊芙琳（消耗10弹药）',
        statChanges: { supplies: 0, ammo: -10, humanity: 10 },
        nextEventId: 'adam_eve_day85',
        specialAction: 'save_evelyn',
      },
      {
        id: 'day80_save_john_choice',
        text: '救约翰（消耗10弹药）',
        statChanges: { supplies: 0, ammo: -10, humanity: 0 },
        nextEventId: 'savior_day85_with_partner',
        specialAction: 'save_john_sacrifice_evelyn',
        condition: (state) => !state.flags.includes('promise_badge'),
      },
      {
        id: 'day80_promise_choice',
        text: '"我不会让你死在我前面"（需拥有词条：承诺）',
        statChanges: { supplies: 0, ammo: 0, humanity: 30 },
        nextEventId: 'adam_eve_day85_promise',
        specialAction: 'promise_route',
        condition: (state) => state.flags.includes('promise_badge'),
      },
    ],
  },

  // ============================================================
  // 救世主线 - 结局序列
  // ============================================================
  {
    id: 'savior_day85',
    title: '惊变第八十五天',
    description: `你消失在了博士面前。

当他再回来时，只看到地上捆绑着的绳索，和一滩黑色的血迹。

博士以为你已经尸变离开了。

但他不知道的是——你重生了。

你再次醒来时，回到了末世爆发前的时刻。`,
    category: 'ending',
    choices: [
      {
        id: 'savior_day85_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'savior_day90',
      },
    ],
  },

  // 救世主线 - 救约翰放弃伊芙琳
  {
    id: 'savior_day85_with_partner',
    title: '惊变第八十五天 · 失去伊芙琳',
    description: `你知道此行的目的，如果博士因此而死，伊芙琳也绝对不会接受，这关乎着全人类，只能放下个人情感。

你忍痛跑向约翰，并带着他的设备一同逃跑，伊芙琳一直盯着你们，直到你与约翰上车，她才松了口气，放心的拉开了破片手雷的保险栓。

"轰~"

伊芙琳与那只巨大丧尸同归于尽。

你失去了伊芙琳，但获得了约翰博士。`,
    category: 'ending',
    choices: [
      {
        id: 'savior_day85_partner_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'savior_day90',
        specialAction: 'remove_partner_evelyn',
        addEnding: '伊芙琳',
      },
    ],
  },

  {
    id: 'savior_day90',
    title: '惊变第九十天',
    description: `约翰博士用你的血液研制出了丧尸病毒血清。

"虽然有了血清，但能制作的数量有限。"博士说道，"我们得召集所有幸存者，一起组建末世下第一个属于"人类"的城市。"

你带着博士去之前发现的超市里拿走了所有物资。

现在，是时候决定人类的未来了。`,
    category: 'survival',
    choices: [
      {
        id: 'savior_day90_supplies',
        text: '继续',
        statChanges: { supplies: 10000, ammo: 0, humanity: 0 },
        nextEventId: 'savior_day100_choice',
      },
    ],
  },

  {
    id: 'savior_day100_choice',
    title: '惊变第一百天',
    description: `博士看着你，等待你的决定。

"我们选择在哪里建立人类的新城市？"`,
    category: 'ending',
    choices: [
      {
        id: 'savior_high_walls',
        text: '高墙之内（别墅可选）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_savior_high_walls',
        condition: (state) => state.shelterType === 'villa',
      },
      {
        id: 'savior_high_walls_any',
        text: '高墙之内',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_savior_high_walls',
        condition: (state) => state.shelterType !== 'villa',
      },
      {
        id: 'savior_underground',
        text: '地底之城（防空洞可选）',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_savior_underground',
        condition: (state) => state.shelterType === 'bunker',
      },
      {
        id: 'savior_underground_any',
        text: '地底之城',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_savior_underground',
        condition: (state) => state.shelterType !== 'bunker',
      },
    ],
  },

  // 救世主结局 - 高墙之内
  {
    id: 'ending_savior_high_walls',
    title: '结局：高墙之内',
    description: `惊变100天，丧尸进化的越来越强大，甚至有一些已经具备了思考能力。

围绕着这所四面环山的别墅，所有幸存者开始建立一座十米高的城墙，越来越多的幸存者都聚集于此，尼奥把物资分给大家。

高墙内建立了温室种植农作物，山泉水经过过滤也可以饮用。自给自足。

随着约翰的研发，人类科技逐渐强大，尼奥在高墙外的大门上写了八个字：

高墙之内，丧尸禁行`,
    category: 'ending',
    choices: [
      {
        id: 'savior_high_walls_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '高墙之内',
      },
    ],
  },

  // 救世主结局 - 地底之城
  {
    id: 'ending_savior_underground',
    title: '结局：地底之城',
    description: `惊变100天，丧尸又一次发生了进化，甚至具备了思考能力。

尼奥与约翰在防空洞召集所有幸存者聚集在此，并开始了施工。

种植、研发、繁衍。

这里是丧尸之外只属于人类的地底之城，随着不断的发展，人们相信，终有一天会再次见到阳光。`,
    category: 'ending',
    choices: [
      {
        id: 'savior_underground_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '地底之城',
      },
    ],
  },

  // ============================================================
  // 亚当夏娃线 - 结局序列
  // ============================================================
  {
    id: 'adam_eve_day85',
    title: '惊变第八十五天',
    description: `你无法放弃你的伙伴伊芙琳，跑过去抱着她逃离了基地。

至于约翰，则在绝望中被丧尸啃食殆尽。

尸群仿佛对你们不感兴趣。约翰死后，大部分丧尸对你们停止了追逐，你与伊芙琳得以逃脱。

"为什么救我！你明明可以带着约翰逃走的！！"伊芙琳对你怒吼，她早就做好了赴死的准备。

"抱歉，我不是一个顾全大局的人，人类的命运或许很重要，但我无法看着伙伴牺牲在我眼前。"

伊芙琳愣愣的看着你，一时间不知道说什么好。眼神里的愤怒稍减，多了一丝莫名的情绪。`,
    category: 'survival',
    choices: [
      {
        id: 'adam_eve_day85_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 10 },
        nextEventId: 'adam_eve_day85_supplies',
      },
    ],
  },

  {
    id: 'adam_eve_day85_promise',
    title: '惊变第八十五天 · 承诺',
    description: `伊芙琳一时语塞，事已至此，她也没有什么更好的办法。

"接下来怎么办？"伊芙琳问你。

"像以前一样，一起生存，你和我。"你答。

伊芙琳转头看向正在开车的你，眼神里没有了愤怒，多了一丝莫名的情绪。

"恐怕不能完全和以前一样了。"

约翰死了，但你们还活着。`,
    category: 'survival',
    choices: [
      {
        id: 'adam_eve_day85_promise_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 30 },
        nextEventId: 'adam_eve_day85_supplies',
        specialAction: 'add_promise_badge',
      },
    ],
  },

  {
    id: 'adam_eve_day85_supplies',
    title: '惊变第八十五天 · 物资满仓',
    description: `约翰死了，你与伊芙琳开着卡车把超市里的物资全部搬回庇护所。

接下来很久，或许你们都不会为食物而发愁了。`,
    category: 'survival',
    choices: [
      {
        id: 'adam_eve_supplies_continue',
        text: '继续',
        statChanges: { supplies: 10000, ammo: 0, humanity: 0 },
        nextEventId: 'adam_eve_day90',
      },
    ],
  },

  {
    id: 'adam_eve_day90',
    title: '惊变第九十天',
    description: `你这几天都没有出门，而是与伊芙琳在家里放松，直到今天晚上，伊芙琳找到了你。

"喂，尼奥，我不是一个委婉的人，我觉得我们的关系应该进一步了。"

她直直地看着你，眼神中没有了往日的冷漠，取而代之的是一种从未见过的温柔。`,
    category: 'social',
    choices: [
      {
        id: 'adam_eve_confess',
        text: '同意',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'adam_eve_confess_result',
      },
      {
        id: 'adam_eve_reject',
        text: '拒绝',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'adam_eve_reject_result',
      },
    ],
  },

  {
    id: 'adam_eve_confess_result',
    title: '惊变第九十天 · 恋人',
    description: `"伊芙琳，这话本来该我先说的，我也喜欢你，从在商场的相遇，我就觉得你是一个很可靠的人。"

你诚恳地说。

"那还说啥了。我亲你就完事了呗！"

伊芙琳说完，便亲吻了你的脸颊。`,
    category: 'ending',
    choices: [
      {
        id: 'adam_eve_confess_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'adam_eve_day100',
        addEnding: '恋人',
      },
    ],
  },

  {
    id: 'adam_eve_reject_result',
    title: '惊变第九十天 · 末世生存守则',
    description: `"喂，伙计，清醒点。"

你拒绝了伊芙琳。

"你这是拒绝我了吗？"伊芙琳直爽地想要问明白。

"末世下，不要产生过多的情感，说不定哪天谁就突然死了。"

你冷静地回答，虽然语气温柔，但这话的确有些冰冷。

"我明白了。"

伊芙琳也没回话，自顾地回房间了。`,
    category: 'ending',
    choices: [
      {
        id: 'adam_eve_reject_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'adam_eve_day100',
        addEnding: '末世生存守则',
      },
    ],
  },

  {
    id: 'adam_eve_day100',
    title: '惊变第一百天',
    description: `尼奥今天外出探索了，想给伊芙琳带回来一些小礼物，但回到庇护所就发现了不对，大门敞开。

${/* Conditional: If player has Lime */ ''}

你急忙跑进去。

你看到一只丧尸直挺挺地站在房间里，伊芙琳恐惧地看向你："这TM怎么回事！"

丧尸回过头看向你，那丧尸正是你自己，它张开嘴巴，仿佛在试图说话。

"这是……必须……要做。"

它吃力的说完这句话，便以极快的速度冲向你，你还没从震惊中回过神，便被它咬伤。伊芙琳朝它连开数枪，但没能阻止它逃走。

你奄奄一息，即将尸变。

"照顾好……我们的家。"

你看着流泪的伊芙琳，说出这句话后，失去了意识。

你感觉到你的身影开始逐渐消失……`,
    category: 'ending',
    choices: [
      {
        id: 'adam_eve_day100_true_savior',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_adam_eve_true_savior',
        condition: (state) => state.achievedEndings.includes('恋人'),
      },
      {
        id: 'adam_eve_day100_neo_neo',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_adam_eve_neo_neo',
        condition: (state) => state.achievedEndings.includes('末世生存守则'),
      },
    ],
  },

  // 亚当夏娃结局 - 真正的救世主
  {
    id: 'ending_adam_eve_true_savior',
    title: '结局：真正的救世主',
    description: `惊变100天。

伊芙琳发现自己有了身孕，她独自一人在庇护所，直到孩子诞生。

她给孩子取名尼尔。

尼尔三岁时，便能把手中的物品收进空间，甚至进行小范围的跃迁。

伊芙琳知道，尼奥身上的秘密或许能在尼尔身上解开，而自己有了新的任务：打造救世主。`,
    category: 'ending',
    choices: [
      {
        id: 'true_savior_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '真正的救世主',
      },
    ],
  },

  // 亚当夏娃结局 - 尼奥与尼奥
  {
    id: 'ending_adam_eve_neo_neo',
    title: '结局：尼奥与尼奥',
    description: `惊变100天。

你成为丧尸已经一百天了。

你逐渐开始有了思想，也明白成为丧尸是人类的一种进化，你将自己称为新人类。

注定有一天，人类全部都会成为丧尸。

为了加速这个过程，你决定回到庇护所，在伊芙琳惊恐的目光中咬伤了还是人类的自己。

这是你第二次咬伤自己。

因果循环。`,
    category: 'ending',
    choices: [
      {
        id: 'neo_neo_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '尼奥与尼奥',
      },
    ],
  },

  // ============================================================
  // 独狼线 - 结局序列
  // ============================================================
  {
    id: 'lonewolf_day85',
    title: '惊变第八十五天',
    description: `你将超市的物资全部搬回了庇护所。

末世之下，你将不再为物资所困扰。

接下来，你打算如何度过这个末世？`,
    category: 'survival',
    choices: [
      {
        id: 'lonewolf_day85_villa',
        text: '改造别墅',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day85_villa_ending',
        condition: (state) => state.shelterType === 'villa',
      },
      {
        id: 'lonewolf_day85_bunker',
        text: '改造防空洞',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day85_bunker_ending',
        condition: (state) => state.shelterType === 'bunker',
      },
      {
        id: 'lonewolf_day85_default',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day85_generic',
      },
    ],
  },

  {
    id: 'lonewolf_day85_generic',
    title: '惊变第八十五天 · 独自生存',
    description: `你独自一人在末世中生存。

有了充足的物资，你有足够的时间来规划自己的未来。`,
    category: 'survival',
    choices: [
      {
        id: 'lonewolf_generic_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
      },
    ],
  },

  // 独狼结局 - 别墅线
  {
    id: 'lonewolf_day85_villa_ending',
    title: '惊变第八十五天 · 孤独堡垒',
    description: `你利用海量物资，对别墅进行了彻底的改造。

防御工程：你为别墅的防御系统进行了升级，别墅的制高点设置了瞭望哨，配备了高倍镜的步枪。门窗安装了自动喷火装置，只要有丧尸靠近，就会自动开启。

衣食无忧：你将所有的食物都安放到了冷库中，现在你贮藏有大量补充维生素的果蔬，补充蛋白质的牛羊肉，以及应急时的方便食品。

生活品质：你为自己打造了一个娱乐室，里面存放了在超市找到的书籍、游戏机、电影光盘。

现在的你已经有了绝对的防御，同时也能自给自足，除非必要，你绝不轻易下山。你的存在，对于外面那些幸存者来说，是一个遥不可及的传说。`,
    category: 'ending',
    choices: [
      {
        id: 'lonewolf_villa_evelyn',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
        condition: (state) => state.partners.some(p => p.id === 'evelyn'),
      },
      {
        id: 'lonewolf_villa_lime_dead',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
        condition: (state) => state.partners.some(p => p.id === 'lime') && state.flags.includes('lime_died'),
      },
      {
        id: 'lonewolf_villa_lime_alive',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
        condition: (state) => state.partners.some(p => p.id === 'lime') && !state.flags.includes('lime_died'),
      },
      {
        id: 'lonewolf_villa_no_partner',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
      },
    ],
  },

  // 独狼结局 - 防空洞线
  {
    id: 'lonewolf_day85_bunker_ending',
    title: '惊变第八十五天 · 地下王国',
    description: `在获得海量物资后，你将防空洞打造成了一个真正的地下王国。

防御工程：你只保留了一个出入口，要想进入这个防空洞，需要通过数道带有密码的门以及巧妙的陷阱。你将通风口隐蔽了起来，外人难以发现。

自给自足：你在这里建立了一个规模特别大的培育室，利用无土栽培技术和LED灯，你种植了大量的蘑菇和蔬菜，同时你建立了更复杂的循环系统，处理废水和空气。

生活品质：地下防空洞的空间非常开阔，你将里面的空间规划的井井有条，区域分明，甚至为了身体着想，你还设置了运动区和健身区。

你将自己和外界安全的隔绝开来，每当外面下起灰色的雪，你都庆幸自己身处这个温暖、安全且充实的地下王国。`,
    category: 'ending',
    choices: [
      {
        id: 'lonewolf_bunker_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'lonewolf_day100',
        addEnding: '地下王国',
      },
    ],
  },

  {
    id: 'lonewolf_day100',
    title: '惊变第一百天',
    description: `你已经适应了独自生存，相信自己已经战胜了末日。

直到那个下午。

有一只丧尸径直走向了你的庇护所大门。你感到十分的诧异，门口的警报器居然没有触发。

只有一种解释，这只丧尸知道密码，并输入了！

它没有向其他丧尸那样无意识的徘徊或冲撞，好像它是有明确目的一般找上了你。

它的脸上覆盖着一块肮脏的破布，将它的容貌完全隐藏。

你开枪驱逐它，可它并没有倒下或逃离。

你听到它吃力的发出了两个模糊不清的字：

"因……果……"

还没等你反应过来，它竟快速的冲了过来袭击了你。

你倒了下去，视线开始变得模糊，最后看到的是那个仿佛完成使命般转身离去的身影。

你感觉到你的身影开始逐渐消失……`,
    category: 'ending',
    choices: [
      {
        id: 'lonewolf_day100_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_neo_death',
      },
    ],
  },

  {
    id: 'ending_neo_death',
    title: '结局：尼奥之死',
    description: `惊变100天。

这一世，尼奥处心积虑的活着。但他还是走向了死亡。

在解脱那一刻，尼奥有一种感觉。这一切，冥冥之中好像是注定的。

但他有好多不明白，自己在这末世之下，到底在扮演什么角色？`,
    category: 'ending',
    choices: [
      {
        id: 'neo_death_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '尼奥之死',
      },
    ],
  },

  // ============================================================
  // 穿越者序列（Time Traveler）- 隐藏结局
  // 触发条件：achievedEndings.includes('穿越者')
  // ============================================================
  {
    id: 'timetraveler_day80',
    title: '惊变前6小时 · 丧尸尼奥',
    description: `你模模糊糊的出现在街上，感觉好像又一次重生了。

"呦，哥们，cos丧尸啊？"

街上有一些路人正奇怪的盯着你，但你有点看不清他们。

你打算过去求助……`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_bite_1',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day20',
        addEnding: '丧尸尼奥',
      },
      {
        id: 'timetraveler_bite_2',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day20',
      },
    ],
  },

  {
    id: 'timetraveler_day20',
    title: '惊变第二十天',
    description: `身边的丧尸很多，但他们不会攻击你。

你不知道怎么回事，身体好像有一些不听使唤。

面前有一个惊恐的盯着你的幸存者，你决定……`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day20_bite_1',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day60',
      },
      {
        id: 'timetraveler_day20_bite_2',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day60',
      },
    ],
  },

  {
    id: 'timetraveler_day60',
    title: '惊变第六十天',
    description: `你逐渐适应了新的身体，但思维还是模糊不清。

身边的丧尸仿佛都有些惧怕你，你发现自己能够指挥他们。

某天，你好像在街上看到了……自己。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day60_bite_1',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day60_escape',
      },
      {
        id: 'timetraveler_day60_bite_2',
        text: '撕咬',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day60_escape',
      },
    ],
  },

  {
    id: 'timetraveler_day60_escape',
    title: '惊变第六十天 · 逃离',
    description: `你强忍住冲动，逃离了此地。

但你的心中有一个声音在呼唤你——得去找约翰！他或许能救自己。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day60_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day80',
      },
    ],
  },

  {
    id: 'timetraveler_day80',
    title: '惊变第八十天 · 目睹',
    description: `你带着大量丧尸前往南郊的科研基地。

你目睹了自己救走约翰。

也又一次目睹了伊芙琳的死亡。

你的思维虽然呆滞，但还记得庇护所的路，于是你又蹒跚地前往了庇护所。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day80_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day85',
      },
    ],
  },

  {
    id: 'timetraveler_day85',
    title: '惊变第八十五天',
    description: `"救……我……"

你看着面前的约翰，忍住了撕咬的冲动。

约翰惊恐地看着你，但他没有逃跑。

或许他已经认出了你。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day85_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day90',
      },
    ],
  },

  {
    id: 'timetraveler_day90',
    title: '惊变第九十天 · 真相',
    description: `你迷迷糊糊的睁开眼睛，约翰正看着你。

"你醒了！你果然是特殊的存在。我用你的血液研制出了丧尸病毒血清！"

约翰兴奋的和你说，随后又疑惑：

"不过说来奇怪，十天前你尸变后，突然就消失了。五天后又突然出现在庇护所门外。你知道怎么回事吗？"`,

    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day90_dream',
        text: '我也不知道怎么回事。感觉做了一个很长的梦。',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day90_truth',
      },
      {
        id: 'timetraveler_day90_explain',
        text: '（拥有穿越者词条可选）我重生了。',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day90_truth_explained',
        condition: (state) => state.achievedEndings.includes('穿越者'),
      },
    ],
  },

  {
    id: 'timetraveler_day90_truth',
    title: '惊变第九十天 · 因果',
    description: `你心中疑惑，但也不清楚到底怎么回事。

约翰告诉你："我在你的体内发现了异常的因子。这种因子不仅能制作出丧尸血清，更能带给你超出人类的能力，我称之为异能。"

"原来，这末世竟因你而起。"`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_truth_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day100',
        addEnding: '因果',
        addEnding2: '异能',
      },
    ],
  },

  {
    id: 'timetraveler_day90_truth_explained',
    title: '惊变第九十天 · 穿越者的真相',
    description: `你苦笑。

约翰想救的你或许早已回到末世爆发前成为第一只丧尸去了。

"丧尸爆发的起因，或许我找到了。"

随后你与约翰交代了你的所有记忆。

约翰听完之后感叹道：

"我在你的体内发现了异常的因子。这种因子不仅能制作出丧尸血清，更能带给你超出人类的能力，我称之为异能。原来，这末世竟因你而起。"`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_explained_continue',
        text: '继续',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day100',
        addEnding: '因果',
        addEnding2: '异能',
      },
    ],
  },

  {
    id: 'timetraveler_day100',
    title: '惊变第一百天',
    description: `虽然有了血清，但能制作的数量有限。

你们决定召集所有幸存者，一起组建末世下第一个属于"人类"的城市。

你带着博士去之前发现的超市里拿走了所有物资。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_day100_continue',
        text: '继续',
        statChanges: { supplies: 10000, ammo: 0, humanity: 0 },
        nextEventId: 'timetraveler_day100_choice',
      },
    ],
  },

  {
    id: 'timetraveler_day100_choice',
    title: '惊变第一百天 · 选择',
    description: `约翰觉得庇护所的位置就足够优渥，可以以此延展，作为城市的地基。

你们将何去何从？`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_high_walls',
        text: '高墙之内',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_timetraveler_high_walls',
      },
      {
        id: 'timetraveler_underground',
        text: '地底之城',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'ending_timetraveler_underground',
      },
    ],
  },

  {
    id: 'ending_timetraveler_high_walls',
    title: '结局：高墙之内（穿越者）',
    description: `惊变100天。

丧尸进化的越来越强大，甚至有一些已经具备了思考能力。

围绕着这所四面环山的别墅，所有幸存者开始建立一座十米高的城墙，越来越多的幸存者都聚集于此。

高墙内建立了温室种植农作物，山泉水经过过滤也可以饮用。自给自足。

随着约翰的研发，人类科技逐渐强大。

你终于明白了自己的使命——你就是这一切的开始，也是这一切的终结。

轮回。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_high_walls_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '高墙之内',
      },
    ],
  },

  {
    id: 'ending_timetraveler_underground',
    title: '结局：地底之城（穿越者）',
    description: `惊变100天。

丧尸又一次发生了进化，甚至具备了思考能力。

你与约翰在防空洞召集所有幸存者聚集在此，并开始了施工。

种植、研发、繁衍。

这里是丧尸之外只属于人类的地底之城，随着不断的发展，人们相信，终有一天会再次见到阳光。

而你，作为时间的穿越者，见证着这一切。`,
    category: 'ending',
    choices: [
      {
        id: 'timetraveler_underground_ending',
        text: '结束',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: 'game_over',
        addEnding: '地底之城',
      },
    ],
  },
];

// ============================================================
// Ending Badge Scores
// ============================================================
export const ENDING_SCORES: Record<string, number> = {
  // Main ending badges
  '自私的胆小鬼': -350,
  '伊芙琳': 500,
  '承诺': 450,
  '救世主': 300,
  '丧尸尼奥': 150,
  '因果': 150,
  '异能': 300,
  '恋人': 300,
  '末世生存守则': 200,
  '真正的救世主': 0, // Uses multiplier 1.7
  '尼奥与尼奥': 0, // Uses multiplier 1.5
  '孤独堡垒': 500,
  '地下王国': 500,
  '尼奥之死': 0, // Uses multiplier 1.2

  // Grand ending multipliers
  '高墙之内': 2,
  '地底之城': 2,

  // Special badges
  '尽头': -300,
  '人性的光芒': 450,
  '末世之王': 300,
  '后来的伊芙琳': 400,
  '穿越者': 0, // This is a trigger badge, not a score badge
};

// ============================================================
// Grand Ending Multipliers
// ============================================================
export const GRAND_ENDING_MULTIPLIERS: Record<string, number> = {
  '高墙之内': 2,
  '地底之城': 2,
  '真正的救世主': 1.7,
  '尼奥与尼奥': 1.5,
  '尼奥之死': 1.2,
};

// ============================================================
// Calculate Final Score
// ============================================================
export function calculateFinalScore(
  humanity: number,
  achievedEndings: string[]
): number {
  let baseScore = humanity * 10;

  // Add ending badge scores
  for (const ending of achievedEndings) {
    if (ENDING_SCORES[ending] !== undefined) {
      baseScore += ENDING_SCORES[ending];
    }
  }

  // Find and apply grand ending multiplier
  let multiplier = 1;
  for (const ending of achievedEndings) {
    if (GRAND_ENDING_MULTIPLIERS[ending] !== undefined) {
      multiplier = GRAND_ENDING_MULTIPLIERS[ending];
      break;
    }
  }

  return Math.floor(baseScore * multiplier);
}

// ============================================================
// Get Rating
// ============================================================
export function getRating(score: number): string {
  if (score < 0) return 'X级';
  if (score < 1000) return 'C级';
  if (score < 2000) return 'B级';
  if (score < 3000) return 'A级';
  if (score < 5000) return 'S级';
  if (score < 7000) return 'SS级';
  return 'SSS级';
}
