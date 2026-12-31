/**
 * 清茗志 · 全球茶叶与茶点搭配库 V4 扩展包 (+16 款世界珍品名茶 & 36 组茶点搭配)
 * 新增「大洋洲」产区（总计 10 大世界茶区、72 款全球名茶、10 组精选对比预设）
 * 自动合并至 window.TEA_LIBRARY 与 window.COMPARISON_PRESETS，保持零外部依赖。
 */
(() => {
  'use strict';

  const V4_TEAS = [
    {
      id: 'taiping-houkui',
      name: '太平猴魁',
      enName: 'Taiping Houkui',
      category: '绿茶',
      region: '中国大陆',
      origin: '中国 · 安徽黄山猴坑村',
      liquorColor: '#D6E7A8',
      liquorRim: '#ECF4D2',
      liquorName: '嫩绿清亮',
      appearance: '两叶抱一芽，扁平挺直、魁伟匀整，叶面隐现网格纹，俗称「猴魁两头尖，不散不翘不卷边」。',
      aroma: '高爽清幽的野生兰花香（猴韵），伴随山林雾气感。',
      tasteProfile: ['清鲜', '花香', '甘甜'],
      tasteDesc: '入口清甜顺滑，兰香落水，鲜爽回甘持久且几乎无苦涩。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '高身透明玻璃杯（250ml）',
      steepTime: '2–3 分钟',
      steepSchedule: [120, 150, 180],
      brewRatio: '1:60 (4g / 240ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（3g 配 400ml 冷水冷藏 5 小时，兰香清冽甘甜）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春季鲜饮最佳',
      beginnerFriendly: true,
      story: '产自安徽黄山北麓新明乡猴坑一带高山幽谷，制茶时以竹篾轻压成形，叶片在长玻璃杯中亭亭玉立、宛若兰草舒展。',
      brewSteps: [
        '选用高身透明玻璃杯温杯，以便观赏长叶舒展的「凤凰三点头」奇景。',
        '先注三分之一 82°C 温水，再轻放入 4g 太平猴魁，避免折断叶尖。',
        '静置 20 秒润叶后沿杯壁注满八分水，2 分钟后即可品饮，留三分之一茶汤续水。'
      ],
      drinkingAdvice: '干茶叶片极长且酥脆，取茶与注水动作宜轻柔；适合清晨或午后独饮赏形。',
      caffeine: '中',
      pairings: [
        {
          name: '徽州桂花顶市酥',
          type: '中式糕点',
          flavorTag: '酥松微甜、芝麻桂花',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '地域风土共振',
          reason: '同源皖南徽州风物，顶市酥的轻盈芝麻香与猴魁的清幽兰香相映而不夺香。'
        },
        {
          name: '青提冰皮绿豆糕',
          type: '中式糕点',
          flavorTag: '清甜果香、凉润细腻',
          sweetness: '微甜',
          texture: '绵密',
          temp: '冰凉',
          principle: '清鲜相衬',
          reason: '青提果酸与细腻豆沙冰凉入口，令猴魁的兰花尾韵更显清冽通透。'
        }
      ]
    },
    {
      id: 'enshi-yulu',
      name: '恩施玉露',
      enName: 'Enshi Yulu (Steamed Green)',
      category: '绿茶',
      region: '中国大陆',
      origin: '中国 · 湖北恩施富硒茶区',
      liquorColor: '#A8D870',
      liquorRim: '#D2EEAD',
      liquorName: '嫩绿鲜翠',
      appearance: '条索紧细圆直如松针，色泽苍翠润绿，表面覆一层细密白毫。',
      aroma: '鲜嫩海苔青草香与嫩豌豆清香交织。',
      tasteProfile: ['清鲜', '甘甜'],
      tasteDesc: '中国罕见保留唐代「蒸青」古法的针形绿茶，汤感鲜甜爽口，回甘带着独特的青嫩鲜味。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 3, astringency: 2, freshness: 5 },
      waterTemp: '75–80°C',
      tempValue: 78,
      teaware: '白瓷盖碗或玻璃杯',
      steepTime: '30–50 秒',
      steepSchedule: [35, 45, 65, 90],
      brewRatio: '1:50 (3g / 150ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（蒸青工艺叶绿素与氨基酸丰富，冰滴冷泡鲜味爆发）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春夏皆宜',
      beginnerFriendly: true,
      story: '承袭陆羽《茶经》所载唐代蒸青工艺，因蒸汽杀青锁住叶绿素，呈现干茶绿、汤色绿、叶底绿的「三绿」美学。',
      brewSteps: [
        '水沸后晾凉至 78°C 左右，切忌滚水直冲以免烫熟嫩芽产生闷青味。',
        '采用上投或中投法：先注温水七分满，再投入 3g 恩施玉露。',
        '35 秒后茶针沉底舒展即可出汤，鲜爽如饮春日露水。'
      ],
      drinkingAdvice: '低温冲泡最能释放鲜甜氨基酸，空腹饮用时建议搭配清淡米糕或点心。',
      caffeine: '中',
      pairings: [
        {
          name: '咸蛋黄海苔米饼',
          type: '咸香茶点',
          flavorTag: '咸鲜酥脆、海苔微香',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '鲜味叠加',
          reason: '蒸青绿茶自带天然海苔旨味，搭配咸鲜海苔米饼让「鲜上加鲜」的层次立体展开。'
        },
        {
          name: '白玉豆沙大福',
          type: '日式和菓子',
          flavorTag: '软糯清甜、米香微弹',
          sweetness: '微甜',
          texture: '软糯',
          temp: '常温',
          principle: '甘鲜平衡',
          reason: '软糯白玉皮裹低糖豆沙，能温柔承托蒸青茶的爽利鲜感，收口干净绵甜。'
        }
      ]
    },
    {
      id: 'zhenghe-aged-shoumei',
      name: '政和七年陈老寿眉',
      enName: 'Zhenghe 7-Year Aged Shoumei White Tea',
      category: '白茶',
      region: '中国大陆',
      origin: '中国 · 福建南平政和县',
      liquorColor: '#C86D24',
      liquorRim: '#EEAF67',
      liquorName: '琥珀橙红',
      appearance: '压制松紧适度的老白茶饼，茶梗与宽厚叶片交错呈褐绿与深棕，干茶自带沉稳枣香。',
      aroma: '温润醇厚的陈年红枣香、淡淡药草香与木质蜜韵。',
      tasteProfile: ['甘甜', '醇厚'],
      tasteDesc: '「一年茶，三年药，七年宝」，经七年自然陈化后茶汤稠滑如米汤，甜润暖胃且毫无青涩。',
      flavorRadar: { aroma: 4, sweetness: 5, body: 5, astringency: 1, freshness: 2 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '陶壶、玻璃煮茶壶或白瓷盖碗',
      steepTime: '20–40 秒（可文火煮饮）',
      steepSchedule: [20, 25, 35, 50, 75],
      brewRatio: '1:25 (6g / 150ml，煮饮 6g / 600ml)',
      infusions: 10,
      brewMethod: '煮茶/煎煮',
      coldBrew: '不推荐（高温冲泡或煮饮方能释放丰厚枣香胶质）',
      bestTime: ['晚间安神', '午后小憩', '餐后解腻'],
      season: '秋冬寒日绝佳',
      beginnerFriendly: true,
      story: '福建政和白茶采用自然室内萎凋，陈放七年以上的寿眉茶饼内含果胶与可溶性糖丰沛，越煮越甜，是冬日围炉煮茶的灵魂主角。',
      brewSteps: [
        '撬取 6g 老寿眉茶饼投入壶中，100°C 沸水快速润茶 5 秒唤醒陈年茶底。',
        '前 5 泡可用盖碗功夫冲泡，每泡 20–35 秒出汤，感受清甜药枣香。',
        '泡至叶底舒展后转入陶壶加 600ml 清水，小火煮沸 3 分钟，茶汤如枣泥般醇滑甘甜。'
      ],
      drinkingAdvice: '咖啡因极低且性温润肺，晚间、秋冬或受凉时煮上一壶满室生暖，老少皆宜。',
      caffeine: '低',
      pairings: [
        {
          name: '古法红枣核桃派',
          type: '中式糕点',
          flavorTag: '软糯枣甜、酥脆核桃',
          sweetness: '中甜',
          texture: '柔韧',
          temp: '常温',
          principle: '枣香共振',
          reason: '老寿眉陈化出的天然枣香与红枣核桃派如出一辙，温润茶汤将核桃油脂化为绵长回甘。'
        },
        {
          name: '陈皮话梅蜜饯',
          type: '坚果轻食',
          flavorTag: '酸甜生津、微咸陈香',
          sweetness: '中甜',
          texture: '柔韧',
          temp: '常温',
          principle: '酸甘生津',
          reason: '微酸微咸的陈皮话梅能瞬间打开味蕾，令煮饮老白茶的醇厚甜润显得更加清亮。'
        }
      ]
    },
    {
      id: 'wanxi-huangdacha',
      name: '皖西黄大茶（锅巴香）',
      enName: 'Wanxi Huangdacha (Roasted Yellow Tea)',
      category: '黄茶',
      region: '中国大陆',
      origin: '中国 · 安徽六安金寨与霍山',
      liquorColor: '#D9942E',
      liquorRim: '#F2C978',
      liquorName: '深金黄透亮',
      appearance: '茶梗粗壮、叶片宽大成枝叶相连状，呈金黄褐色，经炭火老火拉老火足焙而成。',
      aroma: '辨识度极高的焦糖锅巴香、炒米香与熟板栗焙火暖香。',
      tasteProfile: ['焙火/烟熏', '甘甜', '醇厚'],
      tasteDesc: '不同于娇嫩芽茶，皖西黄大茶以「老火烘焙锅巴香」独步茶界，入口醇厚甘爽、极度解腻且越泡越甜。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 4, astringency: 1, freshness: 2 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '大容量玻璃壶、搪瓷缸或紫砂壶',
      steepTime: '1–2 分钟（耐泡可煮）',
      steepSchedule: [60, 90, 120, 180],
      brewRatio: '1:50 (5g / 250ml)',
      infusions: 6,
      brewMethod: '煮茶/煎煮',
      coldBrew: '适合（冷泡后焦糖炒米香清爽如日式玄米茶，极度解渴）',
      bestTime: ['餐后解腻', '午后小憩', '晚间安神'],
      season: '四季皆宜，秋冬尤佳',
      beginnerFriendly: true,
      story: '安徽大别山民间世代相传的「消食神茶」，因炭火高火慢焙产生迷人的焦香锅巴气，近年成为年轻茶友心中极具松弛感的宝藏口粮茶。',
      brewSteps: [
        '大壶或马克杯投入 5g 皖西黄大茶（保留茶梗，茶梗富含茶氨酸更甜润）。',
        '冲入 250ml 100°C 沸水，瞬间激发出扑鼻的焦糖锅巴与炒米暖香。',
        '静置 1–2 分钟即可大口畅饮，亦可直接加水文火煮饮 3 分钟。'
      ],
      drinkingAdvice: '粗老枝叶咖啡因含量很低且极其温和养胃，吃完火锅烧烤后来一大杯瞬间清爽。',
      caffeine: '低',
      pairings: [
        {
          name: '徽州椒盐核桃酥',
          type: '中式糕点',
          flavorTag: '咸甜坚果、酥松化渣',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '焙香共鸣',
          reason: '核桃烘焙香与黄大茶的锅巴焦香同频共振，一丝椒盐提鲜更衬茶汤回甘。'
        },
        {
          name: '金丝蜜枣蒸米糕',
          type: '中式糕点',
          flavorTag: '米香松软、温和枣甜',
          sweetness: '微甜',
          texture: '松软',
          temp: '热食',
          principle: '米香呼应',
          reason: '热乎松软的蒸米糕与炒米锅巴香茶汤相得益彰，温暖熨帖肠胃。'
        }
      ]
    },
    {
      id: 'dongding-oolong',
      name: '冻顶乌龙 · 中焙火',
      enName: 'Dong Ding Oolong',
      category: '乌龙茶',
      region: '中国台湾',
      origin: '中国台湾 · 南投鹿谷乡冻顶山',
      liquorColor: '#DF9B35',
      liquorRim: '#F4CD7E',
      liquorName: '金黄琥珀',
      appearance: '半球形紧结墨绿颗粒，表面油润隐带微焙火褐点。',
      aroma: '熟果蜜香、炒米焦糖香与兰花桂花复合香气。',
      tasteProfile: ['焙火/烟熏', '甘甜', '醇厚'],
      tasteDesc: '传统中发酵中焙火工艺造就「绿叶红镶边」，入口醇厚甘润，喉韵生津绵长，毫无青涩。',
      flavorRadar: { aroma: 5, sweetness: 5, body: 4, astringency: 2, freshness: 3 },
      waterTemp: '95°C',
      tempValue: 95,
      teaware: '朱泥紫砂壶或白瓷盖碗',
      steepTime: '20–40 秒',
      steepSchedule: [25, 20, 30, 45, 60, 80],
      brewRatio: '1:18 (7g / 125ml)',
      infusions: 7,
      brewMethod: '功夫冲泡',
      coldBrew: '适合（冷泡后焦糖蜜韵凸显，甘滑耐饮）',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '秋冬最佳，四季皆宜',
      beginnerFriendly: true,
      story: '相传清咸丰年间鹿谷举人林凤池赴闽应试带回青心乌龙茶苗植于冻顶山，历经百年炭焙演化为台湾最具代表性的熟香乌龙。',
      brewSteps: [
        '沸水烫壶温杯，投入 7g 冻顶乌龙（约占壶底一层半）。',
        '95°C 热水高冲润茶 5 秒即倒出，唤醒紧结茶球。',
        '第一泡 25 秒出汤，第二泡 20 秒，之后逐泡递增 10–15 秒。'
      ],
      drinkingAdvice: '中度焙火既暖胃又解腻，饭后或微凉午后品饮最为惬意。',
      caffeine: '中',
      pairings: [
        {
          name: '台湾土凤梨酥',
          type: '中式糕点',
          flavorTag: '酸甜果纤、奶香酥皮',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '果酸解腻',
          reason: '台湾经典茶点搭配：土凤梨的微酸纤维被冻顶的炭焙焦糖甜包裹，黄油酥皮瞬间爽口不腻。'
        },
        {
          name: '黑糖花生牛轧糖',
          type: '坚果轻食',
          flavorTag: '焦糖坚果、奶香柔韧',
          sweetness: '中甜',
          texture: '柔韧',
          temp: '常温',
          principle: '焙香叠加',
          reason: '烤花生与黑糖的焦香和冻顶乌龙的焙火韵无缝衔接，越嚼越香。'
        }
      ]
    },
    {
      id: 'yashixiang-dancong',
      name: '凤凰单丛 · 鸭屎香',
      enName: 'Fenghuang Dancong (Ya Shi Xiang)',
      category: '乌龙茶',
      region: '中国大陆',
      origin: '中国 · 广东潮州凤凰山乌岽村',
      liquorColor: '#E5A83A',
      liquorRim: '#F6D68B',
      liquorName: '澄黄油亮',
      appearance: '条索粗壮紧结、乌褐油润，干茶隐约泛起银花蜜香。',
      aroma: '高扬奔放的金银花香、杏仁奶香与山野花蜜香。',
      tasteProfile: ['花香', '果蜜', '醇厚'],
      tasteDesc: '香入茶汤，入口鲜甜醇爽，带有独特山韵与回甘，饮后齿颊留香极久。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 4, astringency: 2, freshness: 4 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '薄胎白瓷潮汕盖碗（100ml）',
      steepTime: '5–15 秒快出汤',
      steepSchedule: [6, 8, 12, 18, 28, 45],
      brewRatio: '1:15 (7g / 105ml)',
      infusions: 8,
      brewMethod: '功夫冲泡',
      coldBrew: '极佳（手打柠檬茶界顶流基底，纯冷泡 6 小时亦花香四溢）',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '四季皆宜',
      beginnerFriendly: false,
      story: '本名「银花香」，相传茶农因怕绝佳茶树被盗，谎称其种在「鸭屎土」里味不佳，反倒让这个诙谐昵称红遍全球茶界。',
      brewSteps: [
        '采用潮汕功夫茶法：薄胎白瓷盖碗沸水温烫后投茶 7g。',
        '100°C 沸水沿盖碗边缘定点低冲，切忌高冲直击茶心以免苦涩。',
        '前 3 泡务必 5–10 秒快出汤、沥干茶底，每一泡都能体验高扬花香。'
      ],
      drinkingAdvice: '高香乌龙极讲究「快出汤」，切勿闷泡；若做冷泡则完全无涩感，新手也能轻松驾驭。',
      caffeine: '高',
      pairings: [
        {
          name: '潮汕腐乳饼',
          type: '咸香茶点',
          flavorTag: '咸甜酒香、酥皮蒜香',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '潮汕功夫绝配',
          reason: '潮汕茶桌灵魂搭档，咸甜浓郁的南乳饼风味被高香单丛的茶韵瞬间提亮，满口生香。'
        },
        {
          name: '绿豆爽酥饼（朥饼）',
          type: '中式糕点',
          flavorTag: '绵密豆香、轻甜酥润',
          sweetness: '中甜',
          texture: '绵密',
          temp: '常温',
          principle: '香韵平衡',
          reason: '绵密清甜的绿豆馅柔化单丛微涩茶骨，凸显金银花般的蜜甜回甘。'
        }
      ]
    },
    {
      id: 'zhangping-shuixian',
      name: '漳平水仙（纸包方饼）',
      enName: 'Zhangping Shuixian Tea Cake',
      category: '乌龙茶',
      region: '中国大陆',
      origin: '中国 · 福建龙岩漳平南洋镇',
      liquorColor: '#ECC44F',
      liquorRim: '#F9E39D',
      liquorName: '金黄清透',
      appearance: '乌龙茶中独一无二的紧压方形小茶饼，以白绵纸手工包裹，每块约 8–10g。',
      aroma: '幽雅清甜的建兰花香与桂花香，清香型鲜灵、炭焙型醇甜。',
      tasteProfile: ['花香', '甘甜', '清鲜'],
      tasteDesc: '汤感清润绵软、花香落水，耐泡度极高，叶片舒展后完整肥厚。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 3, astringency: 1, freshness: 4 },
      waterTemp: '95–100°C',
      tempValue: 97,
      teaware: '白瓷盖碗（120ml）',
      steepTime: '20–40 秒',
      steepSchedule: [30, 20, 25, 35, 50, 70],
      brewRatio: '1 块方饼 (8g / 130ml)',
      infusions: 8,
      brewMethod: '功夫冲泡',
      coldBrew: '极佳（整块投入 500ml 冷水瓶过夜，清甜兰香极其迷人）',
      bestTime: ['午后小憩', '晨起提神'],
      season: '春夏秋皆宜',
      beginnerFriendly: true,
      story: '中国传统乌龙茶中唯一的紧压茶，由木模手工压制并用白纸定型，拆纸投茶本身就充满仪式感。',
      brewSteps: [
        '拆开白绵纸，将整块 8g 方形茶饼直接放入温热的白瓷盖碗（无需掰碎）。',
        '100°C 沸水浸润 8 秒倒出洗茶，让紧压茶饼初步松散。',
        '第一泡闷 30 秒待茶饼散开，第二泡起 20 秒出汤，兰香层层绽放。'
      ],
      drinkingAdvice: '一泡一块定量精准，极适合出差旅行或办公室功夫泡，完全不用纠结称重。',
      caffeine: '中',
      pairings: [
        {
          name: '闽南贡糖（花生酥）',
          type: '坚果轻食',
          flavorTag: '香酥花生、麦芽轻甜',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '酥香化甘',
          reason: '入口即化的花生贡糖遇上清润兰花汤，甜腻感瞬间消散，留下满口坚果花香。'
        },
        {
          name: '桂花马蹄爽糕',
          type: '中式糕点',
          flavorTag: '清甜弹润、爽脆马蹄',
          sweetness: '微甜',
          texture: '弹润',
          temp: '冰凉',
          principle: '清香叠映',
          reason: '马蹄糕的爽脆与桂花甜息，和漳平水仙清灵优雅的兰韵相得益彰。'
        }
      ]
    },
    {
      id: 'lapsang-souchong-smoked',
      name: '正山小种（传统松烟）',
      enName: 'Traditional Smoked Lapsang Souchong',
      category: '红茶',
      region: '中国大陆',
      origin: '中国 · 福建武夷山桐木关',
      liquorColor: '#B5381A',
      liquorRim: '#E27A4E',
      liquorName: '深琥珀红亮',
      appearance: '条索肥实紧结，色泽乌黑油润，干茶即散发迷人的马尾松烟与桂圆干香。',
      aroma: '辨识度极高的松木熏香、桂圆干甜香与冬日壁炉气息。',
      tasteProfile: ['焙火/烟熏', '醇厚', '甘甜'],
      tasteDesc: '世界红茶鼻祖的经典古法风貌，入口顺滑如丝，松烟香落水化为绵甜桂圆汤韵，冬日饮之通体生暖。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 5, astringency: 2, freshness: 2 },
      waterTemp: '95°C',
      tempValue: 95,
      teaware: '白瓷盖碗或英式瓷壶',
      steepTime: '15–30 秒（壶泡 3 分钟）',
      steepSchedule: [15, 20, 30, 45, 65],
      brewRatio: '1:25 (5g / 125ml)',
      infusions: 6,
      brewMethod: '功夫冲泡',
      coldBrew: '不推荐（高温方能激发出醇厚松烟与桂圆甜韵）',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '秋冬寒日绝佳',
      beginnerFriendly: false,
      story: '17 世纪自武夷桐木关远渡重洋传入欧洲，开创世界红茶先河；传统青楼以马尾松柴明火熏焙，赋予它如单一麦芽威士忌般的迷人烟熏质感。',
      brewSteps: [
        '温热盖碗后投入 5g 传统烟熏小种，可先深嗅干茶的松木桂圆香。',
        '95°C 热水环壁注水，前两泡 15–20 秒出汤，汤色橙红透亮带金圈。',
        '亦可按英式喝法壶泡 3 分钟后加一勺全脂牛奶，呈现绝妙烟熏奶茶风味。'
      ],
      drinkingAdvice: '风味个性鲜明，钟爱烟熏威士忌、黑巧克力或重烘焙咖啡的茶友一喝倾心。',
      caffeine: '中',
      pairings: [
        {
          name: '海盐黑巧布朗尼',
          type: '西式烘焙',
          flavorTag: '浓醇可可、微咸焦香',
          sweetness: '中甜',
          texture: '绵密',
          temp: '热食',
          principle: '浓郁碰撞',
          reason: '70% 黑巧的苦甜油脂与松烟桂圆汤形成宛若威士忌配雪茄般的奢华风味张力。'
        },
        {
          name: '烟熏切达芝士脆饼',
          type: '咸香茶点',
          flavorTag: '咸香奶酪、烘烤麦香',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '烟熏共振',
          reason: '咸香熟芝士与松烟红茶在口腔中产生惊人的鲜美化学反应，极其解馋。'
        }
      ]
    },
    {
      id: 'ceylon-dimbula',
      name: '锡兰汀布拉高地红茶',
      enName: 'Ceylon Dimbula High-Grown',
      category: '红茶',
      region: '南亚',
      origin: '斯里兰卡 · 中央高地汀布拉（1200–1600m）',
      liquorColor: '#C8471E',
      liquorRim: '#EF9653',
      liquorName: '明亮红宝石',
      appearance: 'BOP/OP 匀整乌褐细条索，干茶洁净富有光泽。',
      aroma: '明朗清新的玫瑰花香、柑橘皮香与干净麦芽气息。',
      tasteProfile: ['果蜜', '花香', '醇厚'],
      tasteDesc: '斯里兰卡西部高地名产，茶体均衡挺拔，收敛感明快爽利，收口干脆回甘。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 4, astringency: 3, freshness: 4 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '骨瓷茶壶',
      steepTime: '3 分钟',
      steepSchedule: [180, 240],
      brewRatio: '1:100 (3g / 300ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（高地茶不易冷后浑，做冰柠檬红茶清澈透亮）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '每年 1–3 月干燥季风吹拂汀布拉山谷时采制的冬季季风茶，被公认为最能代表锡兰红茶「优雅与平衡」的教科书级单品。',
      brewSteps: [
        '预热骨瓷壶，投入 3g 汀布拉红茶。',
        '冲入 300ml 刚刚沸腾的含氧活水，加盖焖泡 3 分钟激发「茶叶片跳跃」。',
        '滤出茶汤，纯饮赏其玫瑰果韵，或加一片黄柠檬/鲜奶皆极出色。'
      ],
      drinkingAdvice: '全能型西式下午茶基底：纯饮、柠檬茶、冰红茶或轻奶茶无一不精。',
      caffeine: '高',
      pairings: [
        {
          name: '维多利亚海绵蛋糕',
          type: '西式烘焙',
          flavorTag: '蛋奶松软、树莓果酱',
          sweetness: '中甜',
          texture: '松软',
          temp: '常温',
          principle: '英式下午茶典范',
          reason: '汀布拉红茶明快的收敛度完美切开奶油与树莓酱的甜润，呈现最纯正的英伦午后体验。'
        },
        {
          name: '黄油焦糖苹果派',
          type: '西式烘焙',
          flavorTag: '肉桂果酸、焦香派皮',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '热食',
          principle: '果香提亮',
          reason: '热苹果派的酸甜果香与锡兰高地红茶的柑橘尾调相得益彰，丝毫不觉厚重。'
        }
      ]
    },
    {
      id: 'assam-second-flush',
      name: '阿萨姆二摘金毫红茶',
      enName: 'Assam Second Flush (TGFOP)',
      category: '红茶',
      region: '南亚',
      origin: '印度 · 东北部布拉马普特拉河谷',
      liquorColor: '#9E2A14',
      liquorRim: '#D6673A',
      liquorName: '浓艳琥珀深红',
      appearance: '粗壮深褐条索间点缀大量璀璨金黄茶毫（Golden Tips）。',
      aroma: '浓郁饱满的麦芽甜香、焦糖蜂蜜与熟李子果干香。',
      tasteProfile: ['醇厚', '甘甜', '果蜜'],
      tasteDesc: '夏摘二摘（Second Flush）品质最盛，茶汤浓稠厚实如天鹅绒，麦芽甜感与强劲茶气并存。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 5, astringency: 4, freshness: 2 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '厚壁陶瓷茶壶或煮奶锅',
      steepTime: '3–4 分钟',
      steepSchedule: [210, 270],
      brewRatio: '1:80 (4g / 320ml)',
      infusions: 2,
      brewMethod: '煮茶/煎煮',
      coldBrew: '不推荐（建议热泡或制成浓郁丝滑奶茶）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '秋冬最佳',
      beginnerFriendly: true,
      story: '作为世界知名大叶种红茶产区，阿萨姆二摘金毫是英式早餐茶与顶级港式/台式奶茶不可或缺的灵魂骨架。',
      brewSteps: [
        '温壶后投入 4g 阿萨姆二摘金毫，注入 320ml 100°C 沸水。',
        '加盖焖泡 3 分半钟，让浓厚的麦芽精华完全析出。',
        '纯饮提神力十足；加入 1:3 温热鲜奶与少许红糖，即是教科书级醇厚奶茶。'
      ],
      drinkingAdvice: '咖啡因含量较高，建议上午或午后早些时候饮用，搭配含奶或高油脂烘焙点心尤为惊艳。',
      caffeine: '高',
      pairings: [
        {
          name: '英式葡萄干司康配凝脂奶油',
          type: '西式烘焙',
          flavorTag: '浓醇奶香、果干微甜',
          sweetness: '中甜',
          texture: '松软',
          temp: '热食',
          principle: '醇厚解腻',
          reason: '阿萨姆饱满的单宁与麦芽厚度能够稳稳托住浓厚的凝脂奶油与黄油司康。'
        },
        {
          name: '法式焦糖肉桂可颂',
          type: '西式烘焙',
          flavorTag: '千层酥脆、焦糖黄油',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '热食',
          principle: '晨间唤醒',
          reason: '浓醇热阿萨姆配刚出炉的千层酥可颂，黄油香与麦芽茶香碰撞出极致满足感。'
        }
      ]
    },
    {
      id: 'bingdao-raw-puerh',
      name: '冰岛古树普洱生茶',
      enName: 'Bingdao Ancient Tree Raw Pu-erh',
      category: '黑茶',
      region: '中国大陆',
      origin: '中国 · 云南临沧勐库冰岛村',
      liquorColor: '#EBC85A',
      liquorRim: '#F9E6A4',
      liquorName: '金黄油润',
      appearance: '条索肥壮墨绿显毫，紧压茶饼松紧适度，芽叶肥厚饱满。',
      aroma: '清冽高雅的冰糖甜香、野生兰花香与蜜梨果香。',
      tasteProfile: ['甘甜', '清鲜', '花香'],
      tasteDesc: '入口即甜几乎无苦，标志性的「冰糖韵」直透喉底，饮后两颊迅速生津、清凉感持久。',
      flavorRadar: { aroma: 5, sweetness: 5, body: 4, astringency: 2, freshness: 5 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '白瓷盖碗（140ml）',
      steepTime: '10–20 秒',
      steepSchedule: [10, 12, 15, 20, 30, 45, 65],
      brewRatio: '1:20 (7g / 140ml)',
      infusions: 12,
      brewMethod: '功夫冲泡',
      coldBrew: '适合（冷泡后冰糖甜韵柔和，完全不苦涩）',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '四季皆宜',
      beginnerFriendly: false,
      story: '勐库大叶种中的传奇山头，「冰岛」系傣语「扁岛」音译，意为「用竹篱笆做寨门的地方」，以独步茶林的冰糖甜韵闻名。',
      brewSteps: [
        '撬取 7g 完整条索投入温热的白瓷盖碗。',
        '98°C 热水沿杯壁轻柔注水润茶 5 秒迅速倒出。',
        '前五泡 10–18 秒快出汤，可连泡十余道，尾水依旧清甜如冰糖水。'
      ],
      drinkingAdvice: '新制生普茶气较足，切忌空腹暴饮，先吃一两块清淡坚果或小点再品鉴最佳。',
      caffeine: '高',
      pairings: [
        {
          name: '云南鲜烤核桃仁',
          type: '坚果轻食',
          flavorTag: '原味脂香、清脆微甜',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '垫腹衬韵',
          reason: '原味烤核桃不抢山头花蜜香，坚果油脂又能温柔护胃并凸显冰糖生津感。'
        },
        {
          name: '无糖原味米花糖',
          type: '中式糕点',
          flavorTag: '稻米焦香、轻脆微甜',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清淡承托',
          reason: '极简米香不干扰顶级古树茶的细腻山野气韵，适合长时段功夫慢品。'
        }
      ]
    },
    {
      id: 'guangxi-liubao',
      name: '广西梧州六堡茶 · 陈香',
      enName: 'Guangxi Aged Liubao Dark Tea',
      category: '黑茶',
      region: '中国大陆',
      origin: '中国 · 广西梧州苍梧六堡镇',
      liquorColor: '#7C2014',
      liquorRim: '#B94D33',
      liquorName: '红浓陈亮',
      appearance: '条索黑褐油润，陈年佳品偶见细密金黄色「金花」（冠突散囊菌）。',
      aroma: '标志性的槟榔香、陈年木质香与淡淡松烟参香。',
      tasteProfile: ['醇厚', '甘甜', '焙火/烟熏'],
      tasteDesc: '以「红、浓、陈、醇」四绝著称，汤感爽滑稠厚，饮后微汗舒畅、极其祛湿解腻。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 5, astringency: 1, freshness: 2 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '紫砂壶、坭兴陶壶或煮茶壶',
      steepTime: '15–30 秒（可煮饮）',
      steepSchedule: [15, 20, 30, 45, 65, 90],
      brewRatio: '1:20 (7g / 140ml)',
      infusions: 10,
      brewMethod: '煮茶/煎煮',
      coldBrew: '不推荐（高温冲泡或文火慢煮方能释放陈年槟榔香）',
      bestTime: ['餐后解腻', '晚间安神'],
      season: '潮湿梅雨季与秋冬极佳',
      beginnerFriendly: true,
      story: '历史上沿「茶船古道」远销南洋的侨销名茶，岭南与马来西亚矿工世代饮之以祛暑湿、消食积，越陈越香。',
      brewSteps: [
        '坭兴陶壶或紫砂壶温热后投茶 7g，沸水快速洗茶两遍醒茶。',
        '100°C 沸水高冲，前几泡 15–25 秒出汤，汤色红浓透亮似琥珀。',
        '泡至 6 泡后可将茶底转入陶壶加 600ml 水文火煮沸 3 分钟，陈韵更醇滑。'
      ],
      drinkingAdvice: '经渥堆陈化茶性温和不伤胃，大餐油腻后或阴雨潮湿天喝上一壶尤为舒坦。',
      caffeine: '低',
      pairings: [
        {
          name: '广式陈皮豆沙月饼',
          type: '中式糕点',
          flavorTag: '绵密陈皮、浓甜豆沙',
          sweetness: '浓甜',
          texture: '绵密',
          temp: '常温',
          principle: '陈香解腻',
          reason: '岭南茶点绝配：厚重陈醇的六堡茶轻松化解广式月饼的油润甜腻，陈皮香与槟榔香层层交织。'
        },
        {
          name: '南洋斑斓椰丝卷',
          type: '异域甜点',
          flavorTag: '椰糖清甜、斑斓软韧',
          sweetness: '中甜',
          texture: '软糯',
          temp: '常温',
          principle: '南洋风味羁绊',
          reason: '重现茶船古道的南洋茶楼记忆，焦甜椰丝遇上红浓六堡，温润无比。'
        }
      ]
    },
    {
      id: 'osmanthus-jiuqu-hongmei',
      name: '桂花九曲红梅',
      enName: 'Osmanthus Jiuqu Hongmei',
      category: '花茶与调香',
      region: '中国大陆',
      origin: '中国 · 浙江杭州西湖双浦镇',
      liquorColor: '#C43E20',
      liquorRim: '#EB8B56',
      liquorName: '红艳明亮',
      appearance: '细若鱼钩的乌润红茶条索中点缀金黄满觉陇丹桂花瓣。',
      aroma: '高扬甜美的新鲜桂花香与红茶焦糖薯香交融。',
      tasteProfile: ['花香', '甘甜', '果蜜'],
      tasteDesc: '西湖唯一传统名优红茶与满觉陇金桂窨制，入口柔滑甜润，秋意满口生香。',
      flavorRadar: { aroma: 5, sweetness: 5, body: 3, astringency: 1, freshness: 4 },
      waterTemp: '88–92°C',
      tempValue: 90,
      teaware: '白瓷盖碗或玻璃壶',
      steepTime: '20–40 秒',
      steepSchedule: [20, 30, 45, 65],
      brewRatio: '1:40 (4g / 160ml)',
      infusions: 5,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冷泡 5 小时桂花香清甜不腻，如饮秋日桂花露）',
      bestTime: ['午后小憩', '晨起提神'],
      season: '秋季绝佳，四季皆宜',
      beginnerFriendly: true,
      story: '杭州素有「绿有龙井，红有九曲」之美誉；当细腻鲜甜的九曲红梅邂逅西湖满觉陇秋桂，便凝结成江南最诗意的一盏秋茶。',
      brewSteps: [
        '白瓷盖碗或玻璃壶温杯后投茶 4g。',
        '水温控制在 90°C 左右环壁注水，避免沸水灼伤娇嫩桂花香气。',
        '20–30 秒即可出汤，满室桂花甜香扑鼻。'
      ],
      drinkingAdvice: '自带天然蜂蜜桂花甜感，几乎零涩味，是花茶与红茶爱好者的双重福音。',
      caffeine: '中',
      pairings: [
        {
          name: '江南桂花糖藕',
          type: '中式糕点',
          flavorTag: '糯米软糯、桂蜜清甜',
          sweetness: '中甜',
          texture: '软糯',
          temp: '常温',
          principle: '江南秋韵共鸣',
          reason: '糯米藕的软糯蜜甜与温热桂花红茶形成完美呼应，茶汤恰到好处地收净蜜糖粘腻感。'
        },
        {
          name: '杭州龙井茶酥',
          type: '中式糕点',
          flavorTag: '清香酥皮、微甜豆沙',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '西湖双绝',
          reason: '绿茶清香茶酥配红茶桂花香，一红一绿在舌尖谱出西湖风雅二重奏。'
        }
      ]
    },
    {
      id: 'ceylon-cinnamon-orange',
      name: '锡兰肉桂香橙红茶',
      enName: 'Ceylon Cinnamon Orange Spice Tea',
      category: '花茶与调香',
      region: '南亚',
      origin: '斯里兰卡 · 南部产区拼配',
      liquorColor: '#C5481E',
      liquorRim: '#EF9758',
      liquorName: '暖橙红亮',
      appearance: '乌褐锡兰红茶中拌入斯里兰卡锡兰真肉桂碎、风干甜橙皮与丁香花蕾。',
      aroma: '温暖香甜的肉桂木香与明快阳光甜橙精油香。',
      tasteProfile: ['辛香/薄荷', '果蜜', '甘甜'],
      tasteDesc: '入口先是明亮柑橘果香，随即展开锡兰真肉桂的柔和辛甜暖意，无辣口刺激。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 4, astringency: 2, freshness: 3 },
      waterTemp: '95–100°C',
      tempValue: 96,
      teaware: '玻璃茶壶或马克杯',
      steepTime: '3–4 分钟',
      steepSchedule: [180, 240],
      brewRatio: '1:80 (4g / 320ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '适合（加冰块与鲜橙片做成秋冬/夏日香料冰茶）',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '秋冬节日氛围绝佳',
      beginnerFriendly: true,
      story: '斯里兰卡不仅是红茶王国，更是全球顶级「锡兰真肉桂」故乡，甜橙与肉桂交织出如同圣诞集市般的幸福暖香。',
      brewSteps: [
        '将 4g 调香茶置于滤网中，冲入 320ml 96°C 热水。',
        '加盖焖泡 3 分钟，让肉桂精油与甜橙皮香充分融入茶汤。',
        '可直接热饮，或加一小勺蜂蜜与鲜橙片做成暖身热果茶。'
      ],
      drinkingAdvice: '肉桂自带天然甜感，无需额外加糖也十分顺口，手脚冰凉的秋冬午后饮用极佳。',
      caffeine: '中',
      pairings: [
        {
          name: '瑞典肉桂卷（Kanelbulle）',
          type: '西式烘焙',
          flavorTag: '松软黄油、肉桂豆蔻',
          sweetness: '中甜',
          texture: '松软',
          temp: '热食',
          principle: '香料加乘',
          reason: '热乎乎的肉桂卷配甜橙肉桂茶，香料暖意层层叠加，橙香让黄油面包更显轻盈。'
        },
        {
          name: '糖渍橙皮黑巧条',
          type: '西式烘焙',
          flavorTag: '微苦可可、柑橘蜜饯',
          sweetness: '中甜',
          texture: '柔韧',
          temp: '常温',
          principle: '柑橘共鸣',
          reason: '橙皮果香与茶中甜橙精确对接，黑巧微苦更衬托出肉桂的柔和回甜。'
        }
      ]
    },
    {
      id: 'australian-lemon-myrtle',
      name: '澳洲柠檬香桃木茶',
      enName: 'Australian Lemon Myrtle Tisane',
      category: '草本与地域特色',
      region: '大洋洲',
      origin: '澳大利亚 · 昆士兰亚热带雨林',
      liquorColor: '#DCE87E',
      liquorRim: '#F2F7BD',
      liquorName: '澄澈嫩黄绿',
      appearance: '翠绿舒展的香桃木叶片切段，干叶揉搓即释放极其清透的天然柠檬醛香气。',
      aroma: '比鲜柠檬更清甜纯粹的柠檬马鞭草与雨林青叶香，毫无尖锐酸感。',
      tasteProfile: ['清鲜', '甘甜', '辛香/薄荷'],
      tasteDesc: '天然 0 咖啡因，入口极其清新爽朗，带着柔和薄荷般的凉意与自然回甜。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 2, astringency: 1, freshness: 5 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '玻璃茶壶或马克杯',
      steepTime: '4–5 分钟',
      steepSchedule: [240, 300],
      brewRatio: '1:100 (3g / 300ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冰镇后加苏打水与青柠，是零糖天然雨林气泡茶）',
      bestTime: ['餐后解腻', '晚间安神', '午后小憩'],
      season: '春夏消暑与餐后绝佳',
      beginnerFriendly: true,
      story: '被誉为「柠檬草本女王」，是澳大利亚原住民传承数千年的雨林圣叶，其天然柠檬醛含量高达 90% 以上，香气清澈令人一闻难忘。',
      brewSteps: [
        '取 3g 柠檬香桃木干叶放入玻璃杯或壶中。',
        '冲入 300ml 98°C 热水，加盖焖泡 4–5 分钟锁住挥发性柑橘芳香。',
        '热饮舒缓助消化，放凉加冰块饮用则瞬间驱散暑气。'
      ],
      drinkingAdvice: '完全不含咖啡因且几乎零酸度，对胃部温和友好，深夜或运动后补水皆宜。',
      caffeine: '无',
      pairings: [
        {
          name: '澳洲夏威夷果白巧曲奇',
          type: '西式烘焙',
          flavorTag: '坚果奶香、酥脆香甜',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '大洋洲风物绝配',
          reason: '同源澳洲本土风物，香脆夏威夷果与白巧的甜润被清新柠檬香桃木瞬间点亮不腻。'
        },
        {
          name: '百香果奇亚籽酸奶杯',
          type: '咸香茶点',
          flavorTag: '热带果酸、清爽滑嫩',
          sweetness: '微甜',
          texture: '滑嫩',
          temp: '冰凉',
          principle: '清爽共振',
          reason: '轻盈低负担的午后组合，热带果香与雨林柠檬叶带来满口活力。'
        }
      ]
    },
    {
      id: 'south-african-honeybush',
      name: '南非蜂蜜灌木茶',
      enName: 'South African Honeybush',
      category: '草本与地域特色',
      region: '非洲与中东',
      origin: '南非 · 东开普省海岸山脉',
      liquorColor: '#CE5922',
      liquorRim: '#F2A366',
      liquorName: '暖橘琥珀红',
      appearance: '红褐色细碎茎叶，干茶散发自然野花蜜与杏干香气。',
      aroma: '温暖柔和的野蜂蜜香、熟杏干香与淡淡花蜜气息。',
      tasteProfile: ['果蜜', '甘甜'],
      tasteDesc: '南非路易波士的「甜蜜姐妹」，天然 0 咖啡因、极低单宁，比路易波士更显花蜜甜润，久泡绝不发涩。',
      flavorRadar: { aroma: 4, sweetness: 5, body: 3, astringency: 1, freshness: 3 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '细密滤网玻璃壶或陶壶',
      steepTime: '5–7 分钟（可煮饮）',
      steepSchedule: [300, 360],
      brewRatio: '1:80 (4g / 320ml)',
      infusions: 3,
      brewMethod: '煮茶/煎煮',
      coldBrew: '极佳（冷泡过夜呈自然蜜桃橘红，孩童与孕妇亦可安心饮用）',
      bestTime: ['晚间安神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '因灌木花期满山飘散如真实蜂蜜般的甜香而得名，仅生长于南非南端狭窄海岸带，是珍稀的零咖啡因舒缓草本。',
      brewSteps: [
        '使用细密茶滤，投入 4g 蜂蜜灌木茶并冲入 100°C 沸水。',
        '加盖耐心焖泡 5–7 分钟，或直接小火煮 3 分钟让天然蜜甜完全释放。',
        '纯饮自带蜂蜜甜韵，加一勺燕麦奶即成无咖啡因晚安蜜香奶茶。'
      ],
      drinkingAdvice: '100% 无咖啡因且低单宁，任何时段（包括睡前）都能放心畅饮，久泡依然甘甜顺滑。',
      caffeine: '无',
      pairings: [
        {
          name: '蜂蜜燕麦蔓越莓能量棒',
          type: '坚果轻食',
          flavorTag: '谷物蜜香、微酸果干',
          sweetness: '微甜',
          texture: '柔韧',
          temp: '常温',
          principle: '蜜韵共振',
          reason: '燕麦谷香与蔓越莓微酸把蜂蜜灌木茶的自然甜感衬托得更加丰润饱满。'
        },
        {
          name: '烤杏仁蜂蜜马德琳',
          type: '西式烘焙',
          flavorTag: '温润黄油、花蜜贝壳',
          sweetness: '微甜',
          texture: '松软',
          temp: '常温',
          principle: '温柔安神',
          reason: '松软温润的蜂蜜马德琳配零因蜜香热茶，是深夜阅读或放松时的绝佳治愈组合。'
        }
      ]
    }
  ];

  const V4_PRESETS = [
    {
      id: 'global-milk-tea-bases',
      title: '世界顶级奶茶基底巡礼',
      desc: '阿萨姆二摘、锡兰汀布拉、传统松烟小种与印度玛萨拉的醇厚对决',
      teaIds: ['assam-second-flush', 'ceylon-dimbula', 'lapsang-souchong-smoked', 'masala-chai']
    },
    {
      id: 'eastern-zen-oolongs',
      title: '海峡两岸乌龙四韵',
      desc: '潮州鸭屎香、漳平水仙方饼、台湾冻顶乌龙与武夷老枞水仙横评',
      teaIds: ['yashixiang-dancong', 'zhangping-shuixian', 'dongding-oolong', 'wuyi-laocong-shuixian']
    }
  ];

  if (Array.isArray(window.TEA_LIBRARY)) {
    const existingIds = new Set(window.TEA_LIBRARY.map((t) => t.id));
    V4_TEAS.forEach((tea) => {
      if (!existingIds.has(tea.id)) {
        window.TEA_LIBRARY.push(tea);
      }
    });
  }

  if (Array.isArray(window.COMPARISON_PRESETS)) {
    const existingPresetIds = new Set(window.COMPARISON_PRESETS.map((p) => p.id));
    V4_PRESETS.forEach((preset) => {
      if (!existingPresetIds.has(preset.id)) {
        window.COMPARISON_PRESETS.push(preset);
      }
    });
  }
})();
