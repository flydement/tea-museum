/**
 * 清茗志 · 全球茶叶与茶点搭配库 V5 扩展包 (+16 款全球珍品名茶 & 38 组茶点搭配 & 2 组对比预设)
 * 重点补强韩国、东南亚、南美洲、大洋洲、欧洲、日本、台湾、南亚与非洲茶区
 * 自动合并至 window.TEA_LIBRARY 与 window.COMPARISON_PRESETS，保持零外部依赖。
 */
(() => {
  'use strict';

  const V5_TEAS = [
    {
      id: 'jeju-sejak-green',
      name: '济州细雀绿茶',
      enName: 'Jeju Sejak Korean Green Tea',
      category: '绿茶',
      region: '韩国',
      origin: '韩国 · 济州岛汉拿山南麓火山茶园',
      liquorColor: '#C5DF82',
      liquorRim: '#E5F2BE',
      liquorName: '澄澈嫩黄绿',
      appearance: '谷雨前后采摘的细嫩芽叶，呈微卷翠绿「雀舌」状，融合锅炒与轻蒸工艺。',
      aroma: '清新海风青草香、嫩栗香与淡雅紫菜鲜韵。',
      tasteProfile: ['清鲜', '甘甜'],
      tasteDesc: '兼具中国炒青的栗香与日本蒸青的鲜爽，入口甘醇柔滑，火山矿物质回甘清冽。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 3, astringency: 2, freshness: 5 },
      waterTemp: '70–75°C',
      tempValue: 73,
      teaware: '韩国手捏柴烧茶碗或白瓷小壶',
      steepTime: '45–60 秒',
      steepSchedule: [45, 55, 75, 100],
      brewRatio: '1:50 (3g / 150ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（3g 配 400ml 冰水冷藏 4 小时，鲜甜海苔栗香爆发）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春夏鲜饮最佳',
      beginnerFriendly: true,
      story: '「细雀」意为如幼雀舌尖般纤细的春芽，济州岛多孔火山玄武岩土壤与海风雾气造就其独一无二的清润矿石感。',
      brewSteps: [
        '沸水先倒入公道杯降温至 73°C 左右，避免高温烫出苦涩。',
        '温热茶壶后投入 3g 细雀绿茶，沿壶壁轻缓注水。',
        '静候 45 秒彻底沥干出汤，可连泡 3–4 道，第二泡栗香最盛。'
      ],
      drinkingAdvice: '低温慢泡最能释放鲜甜氨基酸，适合搭配清淡韩式茶果或坚果。',
      caffeine: '中',
      pairings: [
        {
          name: '济州黑芝麻茶食（Dasik）',
          type: '异域甜点',
          flavorTag: '炒芝麻香、蜂蜜微甜',
          sweetness: '微甜',
          texture: '绵密',
          temp: '常温',
          principle: '地域风土共振',
          reason: '韩国宫廷传统茶果，细腻入口即化的黑芝麻蜂蜜香与细雀绿茶的嫩栗鲜爽相映成趣。'
        },
        {
          name: '柑橘蜜渍糯米年糕',
          type: '异域甜点',
          flavorTag: '软糯米香、济州橘甜',
          sweetness: '微甜',
          texture: '软糯',
          temp: '常温',
          principle: '清甜平衡',
          reason: '济州岛特产橘香点亮米糕甜味，微涩绿茶汤正好收净糯米粘糯感。'
        },
        {
          name: '海盐烤松子脆片',
          type: '坚果轻食',
          flavorTag: '咸鲜酥脆、松子脂香',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '鲜香提味',
          reason: '轻咸松子油脂柔和托举绿茶的火山矿石回甘，愈品愈鲜。'
        }
      ]
    },
    {
      id: 'korean-yuzu-citron',
      name: '韩国蜂蜜柚子茶',
      enName: 'Korean Yuja-cha (Citron Honey Tea)',
      category: '花茶与调香',
      region: '韩国',
      origin: '韩国 · 全罗南道高兴郡黄金柚子产区',
      liquorColor: '#F2C94C',
      liquorRim: '#FCE8A6',
      liquorName: '明媚蜜金黄',
      appearance: '晶莹琥珀色蜂蜜中浸润着切丝黄金柚子皮与果肉，冲泡后舒展如金色丝带。',
      aroma: '明媚饱满的熟黄金柚精油香、洋槐花蜜香与微酸柑橘清香。',
      tasteProfile: ['果蜜', '甘甜', '清鲜'],
      tasteDesc: '入口酸甜圆润、果皮微苦回甘，润喉生津且天然 0 咖啡因，热饮暖身、冰饮消暑。',
      flavorRadar: { aroma: 5, sweetness: 5, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '65–75°C',
      tempValue: 70,
      teaware: '耐热玻璃杯与长柄搅拌勺',
      steepTime: '搅拌即饮（1 分钟）',
      steepSchedule: [60],
      brewRatio: '1:10 (25g 柚子蜜 / 250ml)',
      infusions: 1,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（加冰块与气泡水调制，清爽解暑胜过汽水）',
      bestTime: ['午后小憩', '晚间安神', '餐后解腻'],
      season: '四季皆宜，秋冬润喉绝佳',
      beginnerFriendly: true,
      story: '韩国全罗南道高兴郡日照充足、海风吹拂，当地黄金柚果皮厚实芳香，世代以蜂蜜糖渍保存，是韩国家庭四季常备的暖心果茶。',
      brewSteps: [
        '在玻璃杯中舀入 2 满勺（约 25g）黄金柚子蜂蜜果酱。',
        '冲入 250ml 70°C 温热水（切忌沸水以免破坏维C与蜂蜜花香）。',
        '轻柔搅拌均匀即可连同软糯柚子皮丝一同享用。'
      ],
      drinkingAdvice: '天然无咖啡因，换季咽喉干痒或深夜想喝甜饮时冲上一杯尤为舒畅。',
      caffeine: '无',
      pairings: [
        {
          name: '蜂蜜黄油杏仁脆饼',
          type: '西式烘焙',
          flavorTag: '焦糖黄油、香脆杏仁',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '果酸解腻',
          reason: '黄金柚子明亮的柑橘果酸轻松化解黄油杏仁的甜润厚重，清爽不腻。'
        },
        {
          name: '韩式肉桂蜂蜜药果（Yakgwa）',
          type: '异域甜点',
          flavorTag: '生姜肉桂、蜜糖酥润',
          sweetness: '浓甜',
          texture: '柔韧',
          temp: '常温',
          principle: '地域风土共振',
          reason: '韩国传统蜜糖点心药果浓郁厚实，配微酸清新的柚子茶正好平衡甜度。'
        }
      ]
    },
    {
      id: 'vietnamese-lotus-tea',
      name: '越南西湖莲花茶',
      enName: 'Vietnamese West Lake Lotus Tea (Trà Sen)',
      category: '花茶与调香',
      region: '东南亚',
      origin: '越南 · 河内西湖与太原省绿茶产区',
      liquorColor: '#DFC760',
      liquorRim: '#F5E8A8',
      liquorName: '明黄透亮',
      appearance: '细紧乌绿的太原绿茶历经七次以千朵西湖百叶莲花蕊窨制，干茶暗含清雅莲香。',
      aroma: '高洁脱俗的新鲜荷花瓣香、莲子芯微甘清气与清新茶香。',
      tasteProfile: ['花香', '清鲜', '甘甜'],
      tasteDesc: '入口先是一缕微苦清爽的绿茶骨，随即在喉间绽放出如临夏日荷塘般的沁甜莲花余韵。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 3, astringency: 2, freshness: 5 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '薄胎白瓷小壶或越南传统青花茶具',
      steepTime: '30–45 秒',
      steepSchedule: [30, 40, 60, 85],
      brewRatio: '1:35 (4g / 140ml)',
      infusions: 5,
      brewMethod: '功夫冲泡',
      coldBrew: '极佳（冷泡 5 小时莲花清气格外空灵，毫无涩感）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春夏赏荷季绝佳',
      beginnerFriendly: true,
      story: '被誉为越南「国茶」，传统工艺需采摘黎明初绽的河内西湖红莲，剥取白色「莲米」花蕊与绿茶层层交叠窨制逾两周，千朵莲花方成一斤茶。',
      brewSteps: [
        '温热白瓷茶壶与品茗杯，投入 4g 西湖莲花茶。',
        '以 82°C 热水轻柔注水，切忌滚水直冲以免闷熟莲香。',
        '30 秒出汤，先深嗅杯底留香再小口慢品，感受荷塘微风般的回甘。'
      ],
      drinkingAdvice: '香气空灵雅致，建议搭配清淡绿豆糕或原味坚果，切忌配重香料甜点掩盖莲韵。',
      caffeine: '中',
      pairings: [
        {
          name: '越南海阳古法绿豆糕',
          type: '异域甜点',
          flavorTag: '粉糯细腻、清甜豆香',
          sweetness: '中甜',
          texture: '绵密',
          temp: '常温',
          principle: '地域风土共振',
          reason: '河内茶馆经典绝配：入口即化如细雪的海阳绿豆糕，被清雅莲花茶汤一冲化作满口清甜。'
        },
        {
          name: '冰糖莲子百合酥',
          type: '中式糕点',
          flavorTag: '层酥清润、莲蓉微甜',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '花香共振',
          reason: '莲子蓉与西湖莲花茶同源同韵，酥皮微香令茶汤甘润度倍增。'
        },
        {
          name: '青柠海盐腰果仁',
          type: '坚果轻食',
          flavorTag: '咸鲜果香、酥脆坚果',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清鲜提亮',
          reason: '越南盛产饱满腰果，一抹青柠咸鲜能把莲花茶的甜尾韵衬得格外透亮。'
        }
      ]
    },
    {
      id: 'thai-cha-yen-black',
      name: '泰式手标香草红茶',
      enName: 'Thai Cha Yen Spiced Black Tea',
      category: '红茶',
      region: '东南亚',
      origin: '泰国 · 清莱高地红茶与天然香料拼配',
      liquorColor: '#C44516',
      liquorRim: '#F2934B',
      liquorName: '浓艳落日橙红',
      appearance: '深褐碎叶阿萨姆系高地红茶，拌入天然香草荚、八角与微烘罗望子果韵。',
      aroma: '浓郁迷人的香草奶油香、焦糖麦芽香与一丝柔和异域辛香。',
      tasteProfile: ['醇厚', '辛香/薄荷', '甘甜'],
      tasteDesc: '茶体厚重饱满、香气奔放，是风靡全球的泰式冰奶茶（Cha Yen）灵魂茶底，热泡加淡奶或纯饮皆风味强烈。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 5, astringency: 4, freshness: 2 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '泰式布滤袋或细网滤茶壶',
      steepTime: '3–4 分钟',
      steepSchedule: [180, 240],
      brewRatio: '1:50 (6g / 300ml)',
      infusions: 2,
      brewMethod: '煮茶/煎煮',
      coldBrew: '适合（浓泡滤渣后浇入满杯碎冰与炼乳淡奶，还原曼谷街头风味）',
      bestTime: ['午后小憩', '晨起提神'],
      season: '四季皆宜，夏日冰饮尤佳',
      beginnerFriendly: true,
      story: '自 1945 年曼谷街头茶铺流传至今的东南亚传奇，浓烈高地红茶与甜暖香草香料碰撞，遇上炼乳与冰块瞬间绽放出热带阳光感。',
      brewSteps: [
        '取 6g 泰式红茶置于细滤袋中，冲入 300ml 100°C 沸水焖泡 3–4 分钟。',
        '来回拉茶过滤两次使茶汤顺滑起泡，激发香草与红茶浓香。',
        '热饮可直接配少量鲜奶；或按泰式古法调入炼乳、淡奶并浇在满杯冰块上。'
      ],
      drinkingAdvice: '茶多酚与咖啡因浓度较高，推荐搭配椰香或热带水果甜点，下午提神极佳。',
      caffeine: '高',
      pairings: [
        {
          name: '泰式芒果椰浆糯米饭',
          type: '异域甜点',
          flavorTag: '浓醇椰浆、熟芒香甜',
          sweetness: '浓甜',
          texture: '软糯',
          temp: '常温',
          principle: '醇厚解腻',
          reason: '泰式红茶强劲的收敛单宁轻松切开浓厚椰浆与甜糯米，满口热带香气和谐交融。'
        },
        {
          name: '焦糖香蕉黄油吐司',
          type: '西式烘焙',
          flavorTag: '焦糖果甜、外脆内软',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '热食',
          principle: '香草共振',
          reason: '煎至焦香的香蕉与泰茶中的天然香草甜韵完美呼应，是极度治愈的午后组合。'
        }
      ]
    },
    {
      id: 'guayusa-amazon',
      name: '厄瓜多尔亚马逊瓜尤萨茶',
      enName: 'Ecuadorian Amazon Guayusa',
      category: '草本与地域特色',
      region: '南美洲',
      origin: '厄瓜多尔 · 亚马逊雨林纳波省高地',
      liquorColor: '#C57B2C',
      liquorRim: '#EBBA71',
      liquorName: '透亮琥珀金',
      appearance: '宽大柔韧的冬青科叶片切段，经自然阴干呈深橄榄绿至茶褐色。',
      aroma: '温暖洁净的雨林青草香、柔和麦芽木香与一丝淡淡甜草气息。',
      tasteProfile: ['甘甜', '清鲜', '醇厚'],
      tasteDesc: '被称为「夜守者之茶」，含天然咖啡因与 L-茶氨酸，提神力媲美咖啡却几乎零苦涩、柔和无心悸。',
      flavorRadar: { aroma: 3, sweetness: 4, body: 3, astringency: 1, freshness: 4 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '法压壶、玻璃壶或马克杯',
      steepTime: '4–6 分钟',
      steepSchedule: [240, 360],
      brewRatio: '1:100 (3g / 300ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冷泡 6 小时极其顺滑甘甜，运动前或夏日办公极佳）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '亚马逊基丘亚族原住民数千年来每逢黎明围火共饮瓜尤萨，他们称之为「带来清醒梦境的雨林圣叶」；比马黛茶更顺滑零涩感。',
      brewSteps: [
        '取 3g 瓜尤萨干叶投入玻璃杯或法压壶中。',
        '冲入 300ml 98°C 热水，加盖焖泡 5 分钟充分释放茶氨酸与可可碱。',
        '即使久泡也不会发苦发涩，纯饮顺口，加一片青柠或少许蜂蜜更显活泼。'
      ],
      drinkingAdvice: '含较高天然咖啡因但富含舒缓茶氨酸，非常适合替代黑咖啡作为专注工作或运动前的持久提神茶。',
      caffeine: '高',
      pairings: [
        {
          name: '厄瓜多尔 75% 单一产地黑巧',
          type: '西式烘焙',
          flavorTag: '花果可可、微苦回甘',
          sweetness: '低甜',
          texture: '绵密',
          temp: '常温',
          principle: '南美风土共振',
          reason: '厄瓜多尔同为顶级可可王国，瓜尤萨自带的天然可可碱与黑巧醇香无缝共鸣，提神又丝滑。'
        },
        {
          name: '海盐烤巴西坚果',
          type: '坚果轻食',
          flavorTag: '奶香酥脆、原味脂香',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清爽承托',
          reason: '同源亚马逊雨林的巴西坚果油脂丰盈，配顺滑甘甜的瓜尤萨茶相得益彰。'
        }
      ]
    },
    {
      id: 'argentine-roasted-mate',
      name: '阿根廷烘焙马黛茶',
      enName: 'Argentine Roasted Yerba Mate',
      category: '草本与地域特色',
      region: '南美洲',
      origin: '阿根廷 · 米西奥内斯省红土高原',
      liquorColor: '#8B3E16',
      liquorRim: '#CF7E48',
      liquorName: '深焦糖红褐',
      appearance: '经明火深焙的马黛叶与细梗，呈深焙咖啡豆般的乌褐色，散发浓郁烤可可气息。',
      aroma: '迷人的烘烤可可豆香、焦糖坚果香与温暖木质烟熏气。',
      tasteProfile: ['焙火/烟熏', '醇厚', '甘甜'],
      tasteDesc: '相较传统青马黛茶，深度烘焙彻底褪去青草苦味，呈现宛若轻盈美式咖啡与焙茶之间的焦香甘醇。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 4, astringency: 2, freshness: 2 },
      waterTemp: '85–95°C',
      tempValue: 90,
      teaware: '法压壶、手冲滤杯或葫芦吸管杯',
      steepTime: '3–4 分钟',
      steepSchedule: [180, 240],
      brewRatio: '1:60 (5g / 300ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '适合（冷萃后似冰滴拿铁基底，加燕麦奶极其惊艳）',
      bestTime: ['晨起提神', '餐后解腻', '午后小憩'],
      season: '秋冬最佳，四季皆宜',
      beginnerFriendly: true,
      story: '在南美街头深受咖啡爱好者喜爱的「焦糖风味马黛」，慢火烘焙将叶片中的多糖转化为温暖可可焦香，新手极易爱上。',
      brewSteps: [
        '法压壶中投入 5g 烘焙马黛茶，先注入少量温水润湿茶叶。',
        '冲入 300ml 90°C 热水，加盖静置 3 分半钟后缓压滤网。',
        '纯饮赏其焦糖可可韵，或按 2:1 兑入热牛奶做成「南美焦香拿铁」。'
      ],
      drinkingAdvice: '既能解烤肉大餐之腻，又能满足咖啡控的烘焙香气偏好，提神且不易伤胃。',
      caffeine: '高',
      pairings: [
        {
          name: '阿根廷牛奶焦糖夹心饼（Alfajor）',
          type: '异域甜点',
          flavorTag: '焦糖奶酱、椰丝松饼',
          sweetness: '浓甜',
          texture: '松软',
          temp: '常温',
          principle: '南美经典绝配',
          reason: '布宜诺斯艾利斯国民茶点！浓甜焦糖夹心饼遇上烘焙马黛的微苦焦香，甜度瞬间被收得恰到好处。'
        },
        {
          name: '烤榛子燕麦酥饼',
          type: '西式烘焙',
          flavorTag: '坚果烘烤、麦香酥脆',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '焙香共振',
          reason: '烤榛子与烘焙马黛茶的焦糖木质调同频叠加，越嚼越香。'
        }
      ]
    },
    {
      id: 'nz-manuka-kawakawa',
      name: '新西兰麦卢卡卡瓦叶茶',
      enName: 'New Zealand Manuka & Kawakawa Tisane',
      category: '草本与地域特色',
      region: '大洋洲',
      origin: '新西兰 · 南岛原始森林与海岸林地',
      liquorColor: '#D6AF46',
      liquorRim: '#F2DC8C',
      liquorName: '温润森林金黄',
      appearance: '心形卡瓦叶切段与细密麦卢卡嫩叶交织，干叶散发干净的森林木质与微辛草香。',
      aroma: '清新松木森林香、一丝柔和胡椒辛香与淡淡麦卢卡野蜜气息。',
      tasteProfile: ['辛香/薄荷', '清鲜', '甘甜'],
      tasteDesc: '天然 0 咖啡因，入口清爽微辛、喉间微暖回甜，仿佛漫步雨后新西兰原始蕨林。',
      flavorRadar: { aroma: 4, sweetness: 3, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '玻璃茶壶或陶瓷杯',
      steepTime: '4–5 分钟',
      steepSchedule: [240, 300],
      brewRatio: '1:100 (3g / 300ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '适合（冰镇后清凉草本感凸显，加一勺麦卢卡蜂蜜风味绝佳）',
      bestTime: ['餐后解腻', '晚间安神', '午后小憩'],
      season: '换季秋冬与雨后绝佳',
      beginnerFriendly: true,
      story: '毛利传统草药学（Rongoā Māori）中最受尊崇的两种原生植物——「森林药柜」卡瓦叶与麦卢卡叶强强联手，温润舒缓身心。',
      brewSteps: [
        '取 3g 麦卢卡卡瓦拼配干叶放入茶壶或滤茶杯。',
        '冲入 300ml 98°C 热水，加盖焖泡 4–5 分钟释放天然精油。',
        '可纯饮感受纯粹森林草韵，或调入半勺新西兰麦卢卡蜂蜜更添丝滑暖甜。'
      ],
      drinkingAdvice: '100% 不含咖啡因，饭后消食、降温受凉或晚间放松时饮用均极温和。',
      caffeine: '无',
      pairings: [
        {
          name: '新西兰麦卢卡蜂蜜奇异果挞',
          type: '西式烘焙',
          flavorTag: '酸甜鲜果、蜜香塔皮',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '冰凉',
          principle: '大洋洲风土共振',
          reason: '清甜微酸的黄金奇异果与草本微辛的卡瓦叶彼此提亮，宛若南半球的清新花园。'
        },
        {
          name: '澳新燕麦椰丝饼干（Anzac）',
          type: '西式烘焙',
          flavorTag: '焦糖燕麦、微脆椰香',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '暖香平衡',
          reason: '大洋洲家喻户晓的经典燕麦酥饼，遇上森林清香草本茶瞬间清爽解腻。'
        }
      ]
    },
    {
      id: 'greek-mountain-sideritis',
      name: '希腊高山铁草茶',
      enName: 'Greek Mountain Tea (Sideritis / Tsai tou Vounou)',
      category: '草本与地域特色',
      region: '欧洲',
      origin: '希腊 · 奥林匹斯山与克里特岛海拔 1200m 岩坡',
      liquorColor: '#E8CB67',
      liquorRim: '#F8E9AD',
      liquorName: '阳光浅金黄',
      appearance: '整枝带绒毛的银绿色花穗、茎叶晒干成束，充满地中海阳光田园美感。',
      aroma: '温暖柔和的野花蜜香、淡淡鼠尾草香、柑橘叶与一丝天然肉桂草香。',
      tasteProfile: ['花香', '甘甜', '清鲜'],
      tasteDesc: '天然 0 咖啡因，入口极其柔和圆润、微甜顺滑，带地中海山野花草的治愈暖意，完全不苦不涩。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 3, astringency: 1, freshness: 4 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '玻璃煮茶壶或大容量茶壶',
      steepTime: '5 分钟（轻煮 3 分钟更佳）',
      steepSchedule: [300, 360],
      brewRatio: '1:100 (3g 整枝 / 300ml)',
      infusions: 2,
      brewMethod: '煮茶/煎煮',
      coldBrew: '极佳（煮后放凉加鲜柠檬片与冰块，是雅典夏日极受欢迎的草本冰茶）',
      bestTime: ['晚间安神', '午后小憩', '餐后解腻'],
      season: '四季皆宜，秋冬暖身绝佳',
      beginnerFriendly: true,
      story: '自古希腊名医希波克拉底时代便流传至今的「牧羊人神茶」，仅野生或半野生于希腊高海拔石灰岩山坡，是地中海长寿饮食的标志性饮品。',
      brewSteps: [
        '取 2–3 枝完整铁草花穗轻折成段放入煮茶壶。',
        '加入 300ml 清水煮沸后转小火微煮 3 分钟，或沸水加盖焖泡 5 分钟。',
        '按希腊传统挤入几滴鲜柠檬并调入一茶匙百里香蜂蜜，满室地中海花香。'
      ],
      drinkingAdvice: '天然 0 咖啡因且极其养胃，深夜放松或换季调养时煮上一壶最为惬意。',
      caffeine: '无',
      pairings: [
        {
          name: '希腊开心果蜂蜜千层酥（Baklava）',
          type: '异域甜点',
          flavorTag: '蜜糖坚果、酥脆千层',
          sweetness: '浓甜',
          texture: '酥脆',
          temp: '常温',
          principle: '地中海风土绝配',
          reason: '极其香甜的开心果千层酥与清润柔滑的希腊高山铁草茶同源地中海，草本花香完美化解蜜糖厚重。'
        },
        {
          name: '百里香蜂蜜希腊酸奶杯',
          type: '坚果轻食',
          flavorTag: '浓稠微酸、核桃蜜香',
          sweetness: '微甜',
          texture: '滑嫩',
          temp: '冰凉',
          principle: '清润平衡',
          reason: '酸奶的微酸清爽与高山花草的暖甜相互衬托，轻盈无负担。'
        },
        {
          name: '迷迭香橄榄油海盐脆棒',
          type: '咸香茶点',
          flavorTag: '咸香酥脆、橄榄草香',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '草本共鸣',
          reason: '地中海迷迭香咸香脆棒与铁草茶的淡淡鼠尾草气息默契呼应，越嚼越有回甘。'
        }
      ]
    },
    {
      id: 'english-breakfast-blend',
      name: '英式经典早餐拼配红茶',
      enName: 'Traditional English Breakfast Blend',
      category: '红茶',
      region: '欧洲',
      origin: '英国拼配（阿萨姆 + 锡兰高地 + 肯尼亚红茶）',
      liquorColor: '#A62E18',
      liquorRim: '#DF7446',
      liquorName: '明亮红铜琥珀',
      appearance: '均匀紧细的乌褐红茶碎叶与条索拼配，色泽深邃，出汤迅速饱满。',
      aroma: '明朗醒神的麦芽烤吐司香、微甜焦糖与干爽木质茶香。',
      tasteProfile: ['醇厚', '甘甜'],
      tasteDesc: '集阿萨姆的厚重麦芽、锡兰的明快香气与肯尼亚的红艳茶骨于一身，口感挺拔有力，纯饮提神、加奶丝滑。',
      flavorRadar: { aroma: 4, sweetness: 3, body: 5, astringency: 4, freshness: 3 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '英式骨瓷茶壶与宽口马克杯',
      steepTime: '3–4 分钟',
      steepSchedule: [180, 240],
      brewRatio: '1:85 (3.5g / 300ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '不推荐（专为滚水热泡与鲜奶调饮设计的经典拼配）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '起源于 19 世纪苏格兰爱丁堡茶商为配搭丰盛英式早餐而创制的经典拼配，因维多利亚女王赞赏而风靡英伦乃至全球。',
      brewSteps: [
        '用滚水充分温热英式茶壶，投入 3.5g 早餐红茶。',
        '冲入 300ml 刚沸腾的活水，加盖焖泡 3 分钟（喜浓可至 4 分钟）。',
        '滤出茶汤，按个人喜好加入 1–2 勺温热全脂牛奶或一片鲜柠檬。'
      ],
      drinkingAdvice: '清晨唤醒大脑的黄金搭档，建议随早午餐一起享用，不建议空腹过浓饮用。',
      caffeine: '高',
      pairings: [
        {
          name: '英式黄油吐司配塞维利亚橙皮酱',
          type: '西式烘焙',
          flavorTag: '咸香黄油、微苦柑橘',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '热食',
          principle: '晨间经典绝配',
          reason: '英式早餐的灵魂拍档：焦脆黄油吐司与微苦甜橙酱被醇厚早餐茶瞬间平衡，元气满满。'
        },
        {
          name: '培根切达咸味司康',
          type: '咸香茶点',
          flavorTag: '咸香烟熏、松软奶酪',
          sweetness: '低甜',
          texture: '松软',
          temp: '热食',
          principle: '醇厚解腻',
          reason: '饱满单宁轻松收净培根与切达芝士的丰厚油脂，让咸味早午餐更显清爽利落。'
        },
        {
          name: '苏格兰黄油酥饼（Shortbread）',
          type: '西式烘焙',
          flavorTag: '纯粹浓奶香、入口松化',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '英伦茶室经典',
          reason: '高黄油含量的酥饼遇上温热英式奶茶，奶香叠加而丝毫不腻口。'
        }
      ]
    },
    {
      id: 'kyoto-kukicha',
      name: '京都玉露茎茶·雁音',
      enName: 'Kyoto Gyokuro Kukicha (Karigane)',
      category: '绿茶',
      region: '日本',
      origin: '日本 · 京都府宇治田原町',
      liquorColor: '#CBE38A',
      liquorRim: '#E8F4C4',
      liquorName: '澄亮浅玉绿',
      appearance: '由顶级玉露与煎茶精制时筛出的翠绿嫩茶梗组成，匀整修长如翡翠小枝。',
      aroma: '极其清甜干净的鲜嫩竹笋香、甘露海苔香与淡淡奶甜青气。',
      tasteProfile: ['清鲜', '甘甜'],
      tasteDesc: '茶梗中富含天然 L-茶氨酸而儿茶素与咖啡因含量更低，造就惊人的清甜鲜爽与近乎零苦涩的温柔口感。',
      flavorRadar: { aroma: 4, sweetness: 5, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '65–75°C',
      tempValue: 70,
      teaware: '日式常滑烧急须茶壶',
      steepTime: '45–60 秒',
      steepSchedule: [45, 30, 50],
      brewRatio: '1:40 (4g / 160ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（水出冷泡 3 小时即成甘甜如露的夏日玉露茎茶）',
      bestTime: ['午后小憩', '晨起提神', '晚间安神'],
      season: '春夏绝佳',
      beginnerFriendly: true,
      story: '京都将玉露与高级煎茶的嫩茎雅称为「雁音」，相传源自大雁落海衔枝歇脚的诗意典故，是京都茶人私藏的高性价比鲜甜秘宝。',
      brewSteps: [
        '水沸后经公道杯晾凉至 70°C 左右。',
        '急须茶壶投入 4g 雁音茎茶，注入 160ml 温水静待 45 秒。',
        '左右交替分汤至最后一滴「黄金滴」，第二泡只需 30 秒即可出汤。'
      ],
      drinkingAdvice: '咖啡因较普通绿茶低约三分之一且不伤胃，午后甚至傍晚都能安心享受顶级宇治鲜味。',
      caffeine: '低',
      pairings: [
        {
          name: '京都水羊羹（红豆凉糕）',
          type: '日式和菓子',
          flavorTag: '清甜滑润、细腻红豆',
          sweetness: '中甜',
          texture: '滑嫩',
          temp: '冰凉',
          principle: '甘鲜平衡',
          reason: '入口即化的冰凉水羊羹与清冽甘甜的雁音茎茶相融，毫无涩感干扰，尽显京都夏日雅韵。'
        },
        {
          name: '柚子盐烤仙贝米果',
          type: '咸香茶点',
          flavorTag: '酱香米脆、清雅柚盐',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '鲜味叠加',
          reason: '一抹柚子海盐的咸鲜能瞬间放大茶梗中的天然甘甜旨味。'
        }
      ]
    },
    {
      id: 'miyazaki-kamairicha',
      name: '宫崎古法釜炒茶',
      enName: 'Miyazaki Kamairicha (Pan-Fired Green)',
      category: '绿茶',
      region: '日本',
      origin: '日本 · 九州宫崎县五濑町高地',
      liquorColor: '#DFD874',
      liquorRim: '#F5F0B3',
      liquorName: '澄澈金黄绿',
      appearance: '不同于日本主流针形蒸青，叶片呈自然卷曲的「勾玉」颗粒状，泛起润泽翠绿。',
      aroma: '极其讨喜的「釜香」——烘烤板栗、淡淡奶糖与山野清风香气。',
      tasteProfile: ['清鲜', '甘甜', '焙火/烟熏'],
      tasteDesc: '仅占日本绿茶产量不足 1% 的珍稀古法铁锅炒青，毫无海苔青腥气，汤感清澈甘爽、焦香绕喉。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 3, astringency: 1, freshness: 4 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '白瓷急须壶或玻璃壶',
      steepTime: '45–60 秒',
      steepSchedule: [45, 35, 55, 80],
      brewRatio: '1:45 (4g / 180ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冷泡后勾玉茶的焦糖栗香依然清晰，清澈甘甜）',
      bestTime: ['晨起提神', '午后小憩', '餐后解腻'],
      season: '春夏秋皆宜',
      beginnerFriendly: true,
      story: '承袭明代自中国传入九州的铁锅炒青古法，五濑町高海拔山区至今坚守手工烧釜杀青，成就了风靡日本茶展的「幻之绿茶」。',
      brewSteps: [
        '取 4g 宫崎釜炒茶放入温热白瓷壶中，轻摇闻其独特暖釜焦香。',
        '冲入 180ml 82°C 热水，静置 45 秒后完全沥干出汤。',
        '汤色透亮如淡金，第二泡只需 35 秒，甘甜清爽不苦不涩。'
      ],
      drinkingAdvice: '若不习惯日本蒸青绿茶的海苔味，这款自带烤栗香的九州古法釜炒茶一定会让你惊艳。',
      caffeine: '中',
      pairings: [
        {
          name: '九州蜂蜜长崎蛋糕（Castella）',
          type: '日式和菓子',
          flavorTag: '蛋奶绵润、底面焦糖',
          sweetness: '中甜',
          texture: '松软',
          temp: '常温',
          principle: '地域风土共振',
          reason: '同源九州的经典风物！长崎蛋糕底部的粗砂糖焦香与釜炒茶的「釜香」天衣无缝。'
        },
        {
          name: '糖烤甘栗仁',
          type: '坚果轻食',
          flavorTag: '粉糯香甜、烘焙板栗',
          sweetness: '微甜',
          texture: '绵密',
          temp: '热食',
          principle: '焙香共振',
          reason: '天然栗香与铁锅炒青的焦香彼此呼应，一口板栗一口清茶格外满足。'
        }
      ]
    },
    {
      id: 'sun-moon-lake-assam',
      name: '日月潭阿萨姆红茶',
      enName: 'Sun Moon Lake Assam Black (TTES #8)',
      category: '红茶',
      region: '中国台湾',
      origin: '中国台湾 · 南投鱼池乡日月潭',
      liquorColor: '#B5381A',
      liquorRim: '#E68352',
      liquorName: '深邃宝石红',
      appearance: '条索匀长紧实、乌黑泛红褐光泽，经轻度揉捻保留大叶种饱满质感。',
      aroma: '温润甜美的焦糖麦芽香、熟龙眼蜜香与淡淡玫瑰木香。',
      tasteProfile: ['醇厚', '甘甜', '果蜜'],
      tasteDesc: '相较印度本土阿萨姆更为柔和甘润、收敛度细腻，入口滑顺带有台湾山林蜜韵，纯饮与鲜奶茶两相宜。',
      flavorRadar: { aroma: 4, sweetness: 5, body: 4, astringency: 2, freshness: 3 },
      waterTemp: '92–95°C',
      tempValue: 94,
      teaware: '白瓷盖碗或玻璃茶壶',
      steepTime: '20–40 秒（壶泡 2.5 分钟）',
      steepSchedule: [20, 25, 35, 50, 75],
      brewRatio: '1:30 (5g / 150ml)',
      infusions: 6,
      brewMethod: '功夫冲泡',
      coldBrew: '适合（冷泡 6 小时呈温柔蜂蜜麦芽甜，几乎零涩味）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '1925 年自印度阿萨姆引种至海拔 700 米的日月潭鱼池盆地，在湖雾与红壤滋养下演化出远比原产区更圆润甘甜的「台茶八号」。',
      brewSteps: [
        '白瓷盖碗温杯后投茶 5g，先嗅干茶的暖甜龙眼麦芽香。',
        '以 94°C 热水环壁缓注，第一泡 20 秒出汤，汤面泛起明亮金圈。',
        '若做台式鲜奶茶，可将茶水比调至 1:25 焖泡 3 分钟后兑入冰鲜奶。'
      ],
      drinkingAdvice: '与台茶十八号（红玉）的薄荷肉桂香不同，台茶八号主打纯粹圆润的麦芽蜜甜，老少皆宜。',
      caffeine: '中',
      pairings: [
        {
          name: '台中太阳饼（麦芽酥）',
          type: '中式糕点',
          flavorTag: '千层酥皮、软心麦芽',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '地域风土共振',
          reason: '太阳饼拉丝麦芽甜心与日月潭阿萨姆的天然麦芽蜜韵高度共鸣，温热茶汤让酥皮入口即化。'
        },
        {
          name: '黑糖珍珠戚风蛋糕',
          type: '西式烘焙',
          flavorTag: '绵软蛋香、焦甜黑糖',
          sweetness: '中甜',
          texture: '松软',
          temp: '常温',
          principle: '醇甜平衡',
          reason: '细密红茶单宁刚好平衡奶油与黑糖的丰盈甜感，宛若把一杯顶级台式奶茶吃进嘴里。'
        }
      ]
    },
    {
      id: 'muzha-tieguanyin',
      name: '木栅炭焙铁观音',
      enName: 'Muzha Charcoal-Roasted Tieguanyin',
      category: '乌龙茶',
      region: '中国台湾',
      origin: '中国台湾 · 台北文山区木栅猫空',
      liquorColor: '#C56A1E',
      liquorRim: '#EEA85C',
      liquorName: '澄亮深琥珀',
      appearance: '传统布球揉捻紧结成重实墨褐半球，经龙眼炭多次慢火复焙，散发沉稳火韵。',
      aroma: '深邃迷人的熟果焦糖香、龙眼炭焙香与标志性的微酸梅子韵（观音韵）。',
      tasteProfile: ['焙火/烟熏', '醇厚', '果蜜'],
      tasteDesc: '重发酵重焙火古法精制，入口醇厚甘润，中段泛起清爽微妙的熟果酸甜，喉韵深沉且极其耐泡。',
      flavorRadar: { aroma: 5, sweetness: 4, body: 5, astringency: 2, freshness: 3 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '朱泥紫砂壶或厚胎白瓷盖碗',
      steepTime: '25–45 秒',
      steepSchedule: [30, 25, 35, 50, 70, 95],
      brewRatio: '1:18 (7g / 125ml)',
      infusions: 8,
      brewMethod: '功夫冲泡',
      coldBrew: '适合（冷泡后焦糖熟果酸甜异常圆润，回甘持久）',
      bestTime: ['餐后解腻', '午后小憩', '晚间安神'],
      season: '秋冬雨夜最佳，四季皆宜',
      beginnerFriendly: false,
      story: '清光绪年间自福建安溪引种纯种「红心歪尾桃」至台北木栅猫空，坚守传统龙眼炭慢焙工艺，成就了与清香安溪铁观音截然不同的熟香古韵。',
      brewSteps: [
        '沸水充分烫壶温杯，投入 7g 木栅铁观音（约占壶底四分之一）。',
        '100°C 沸水高冲润茶 5 秒迅速倒出，唤醒重焙紧结茶球。',
        '第一泡 30 秒出汤，第二泡 25 秒，随后逐泡递加 15 秒，越泡熟果酸甜韵越迷人。'
      ],
      drinkingAdvice: '经充分炭火烘焙，茶性温和不刺激肠胃，咖啡因大幅降低，大餐后或微凉夜晚品饮极佳。',
      caffeine: '低',
      pairings: [
        {
          name: '台北乌豆沙蛋黄酥',
          type: '中式糕点',
          flavorTag: '咸香油润、绵密豆沙',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '重焙解腻',
          reason: '重炭焙乌龙的微果酸与厚重茶骨轻松化解咸蛋黄和猪油酥皮的丰腴，满口生津。'
        },
        {
          name: '古法炭焙龙眼干',
          type: '果干蜜饯',
          flavorTag: '烟熏蜜甜、软糯果肉',
          sweetness: '浓甜',
          texture: '柔韧',
          temp: '常温',
          principle: '焙香共振',
          reason: '龙眼炭焙出的茶汤遇上柴焙龙眼干，焦甜果香层层叠映，喉韵绵长。'
        },
        {
          name: '椒盐蒜香炭烤腰果',
          type: '咸香茶点',
          flavorTag: '咸香酥脆、烘焙坚果',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '咸甘提韵',
          reason: '猫空夜景茶馆人气小点，咸香脆感让木栅铁观音的回甘更加立体。'
        }
      ]
    },
    {
      id: 'nilgiri-frost-tea',
      name: '印度尼尔吉里冬霜红茶',
      enName: 'Nilgiri Winter Frost Black Tea',
      category: '红茶',
      region: '南亚',
      origin: '印度 · 南部泰米尔纳德邦蓝山高原（2000m+）',
      liquorColor: '#D66B27',
      liquorRim: '#F5B56E',
      liquorName: '亮丽金橘琥珀',
      appearance: '每年 12–1 月遭遇夜间轻霜后采制的珍稀嫩叶，卷曲褐绿夹带银毫。',
      aroma: '极其奔放清甜的紫罗兰花香、热带芭乐果香、蜜桃与一丝清凉桉树息。',
      tasteProfile: ['花香', '果蜜', '清鲜'],
      tasteDesc: '因冬夜霜冻促使叶片凝结高浓度糖分与芳香油，入口甘甜丝滑、几乎无涩感，誉为「南印度的香槟红茶」。',
      flavorRadar: { aroma: 5, sweetness: 5, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '88–92°C',
      tempValue: 90,
      teaware: '高透玻璃壶或白瓷品茗杯',
      steepTime: '2.5–3 分钟',
      steepSchedule: [150, 210],
      brewRatio: '1:100 (3g / 300ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（全球公认最不易「冷后浑」的冰红茶王者，冷泡清澈似蜜桃气泡水）',
      bestTime: ['午后小憩', '晨起提神'],
      season: '四季皆宜，春夏冰饮尤为惊艳',
      beginnerFriendly: true,
      story: '南印度「蓝山」尼尔吉里海拔逾两千米，每年仅在冬季寒霜降临的短短数周方能产出冬霜茶，产量稀少而风味如冰酒般甘芳。',
      brewSteps: [
        '温热玻璃茶壶后投入 3g 尼尔吉里冬霜红茶。',
        '冲入 300ml 90°C 热水（无需沸水），加盖焖泡 2 分半钟。',
        '建议纯饮切勿加奶，细细感受花果交织的清澈甜韵；冷泡 6 小时更是绝品。'
      ],
      drinkingAdvice: '毫无印度传统红茶的浓涩感，像果香乌龙般优雅清甜，强烈推荐纯饮或做冰红茶。',
      caffeine: '中',
      pairings: [
        {
          name: '白桃伯爵慕斯蛋糕',
          type: '西式烘焙',
          flavorTag: '清甜桃香、轻盈慕斯',
          sweetness: '微甜',
          texture: '滑嫩',
          temp: '冰凉',
          principle: '果香共振',
          reason: '冬霜茶天然的蜜桃芭乐果香与冰凉白桃慕斯双倍叠加，清爽优雅不厚重。'
        },
        {
          name: '香草覆盆子马卡龙',
          type: '西式烘焙',
          flavorTag: '酥壳脆甜、覆盆子果酸',
          sweetness: '浓甜',
          texture: '酥脆',
          temp: '常温',
          principle: '花果平衡',
          reason: '覆盆子微酸与香槟般清爽的冬霜茶汤一拍即合，轻松化解杏仁蛋白壳的浓甜。'
        }
      ]
    },
    {
      id: 'kenyan-purple-tea',
      name: '肯尼亚高地紫茶',
      enName: 'Kenyan Highland Purple Tea (TRFK 306)',
      category: '草本与地域特色',
      region: '非洲与中东',
      origin: '肯尼亚 · 东非大裂谷高地（1800–2200m）',
      liquorColor: '#B55B7E',
      liquorRim: '#E8A8C0',
      liquorName: '淡雅玫瑰紫红',
      appearance: '赤道强紫外线孕育出的天然紫红嫩芽叶，富含极高花青素（Anthocyanins）。',
      aroma: '清冽微甜的野生浆果香、木质青叶香与一丝淡雅花香。',
      tasteProfile: ['清鲜', '果蜜', '甘甜'],
      tasteDesc: '介于白茶与清香乌龙之间的轻盈口感，滴入几滴鲜柠檬后茶汤会瞬间由紫褐魔幻转变为绚丽粉红。',
      flavorRadar: { aroma: 4, sweetness: 4, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '透明玻璃壶（便于观赏变色奇景）',
      steepTime: '2–3 分钟',
      steepSchedule: [120, 160, 210],
      brewRatio: '1:80 (3g / 240ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冷泡加青柠或柠檬片瞬间幻化为粉紫宝石冷萃，颜值与口感双绝）',
      bestTime: ['午后小憩', '晨起提神'],
      season: '春夏绝佳，四季皆宜',
      beginnerFriendly: true,
      story: '由肯尼亚茶叶研究院历时 25 年在赤道高地培育出的天然富含花青素茶树珍品，抗氧化力出众且咖啡因远低于普通绿茶与红茶。',
      brewSteps: [
        '使用透明玻璃杯或壶，投入 3g 肯尼亚紫茶。',
        '冲入 240ml 82°C 热水，静置 2–3 分钟可见清透淡紫红茶汤。',
        '纯饮甘爽细腻；若滴入几滴鲜柠檬汁，花青素遇酸立刻呈现迷人玫瑰粉色。'
      ],
      drinkingAdvice: '咖啡因含量低且几乎不涩口，非常适合作为高颜值的午后抗氧化轻饮。',
      caffeine: '低',
      pairings: [
        {
          name: '蓝莓乳酪芝士挞',
          type: '西式烘焙',
          flavorTag: '酸甜浆果、柔滑乳酪',
          sweetness: '微甜',
          texture: '绵密',
          temp: '冰凉',
          principle: '浆果花青素共振',
          reason: '蓝莓果香与紫茶的野生浆果底韵天然呼应，轻盈茶汤完美收净乳酪绵密感。'
        },
        {
          name: '冻干无花果坚果脆片',
          type: '果干蜜饯',
          flavorTag: '酥脆微甜、籽香清雅',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清爽承托',
          reason: '自然清甜的果干脆片不抢紫茶精致的浆果花韵，轻盈又健康。'
        }
      ]
    },
    {
      id: 'anji-baicha',
      name: '安吉白茶',
      enName: 'Anji Bai Cha (Albino Green Tea)',
      category: '绿茶',
      region: '中国大陆',
      origin: '中国 · 浙江湖州安吉县溪龙乡',
      liquorColor: '#E5EEB5',
      liquorRim: '#F5F9DC',
      liquorName: '杏黄清澈',
      appearance: '形如凤羽、条直微展，鲜叶因低温白化呈玉白色，制干后呈嫩黄绿隐显翠脉。',
      aroma: '高洁嫩爽的嫩竹叶清香、兰花暗香与鲜甜豆乳鲜气。',
      tasteProfile: ['清鲜', '甘甜'],
      tasteDesc: '虽名「白茶」实为珍稀白化绿茶，氨基酸含量高达普通绿茶 2–3 倍，入口鲜甜如鸡汤般鲜爽且完全不苦涩。',
      flavorRadar: { aroma: 4, sweetness: 5, body: 3, astringency: 1, freshness: 5 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '高身透明玻璃杯（220ml）',
      steepTime: '1.5–2 分钟',
      steepSchedule: [90, 120, 150],
      brewRatio: '1:55 (4g / 220ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳（冷泡 4 小时鲜味氨基酸完全释放，甜润如山泉露水）',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春季明前鲜饮绝佳',
      beginnerFriendly: true,
      story: '源自安吉天荒坪深山一株百年古白茶母树，每年仅清明前后十余日因低温呈现「玉白叶、翠绿脉」奇观，是绿茶界极致的「鲜甜教科书」。',
      brewSteps: [
        '高玻璃杯温杯后先注三分之一 82°C 温水，再投入 4g 安吉白茶（中投法）。',
        '轻摇润叶 15 秒待玉白凤羽舒展，再沿杯壁注水至七分满。',
        '约 90 秒后茶芽亭亭悬浮即可品饮，留三分之一茶汤续水，满口鲜甜。'
      ],
      drinkingAdvice: '几乎零苦涩、鲜甜度极高，是绿茶新手与偏爱柔和鲜爽口感茶友的首选。',
      caffeine: '中',
      pairings: [
        {
          name: '安吉笋干鲜肉小酥饼',
          type: '咸香茶点',
          flavorTag: '咸鲜春笋、酥香层皮',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '热食',
          principle: '地域风土共振',
          reason: '安吉素称中国竹乡，鲜美春笋酥饼遇上氨基酸满满的安吉白茶，鲜味交织且酥皮丝毫不腻。'
        },
        {
          name: '江南清甜定胜糕',
          type: '中式糕点',
          flavorTag: '米香松软、细腻豆沙',
          sweetness: '微甜',
          texture: '松软',
          temp: '热食',
          principle: '甘鲜平衡',
          reason: '温热松软的江南米糕以清淡豆沙衬托安吉白茶的兰韵鲜甜，温润落胃。'
        }
      ]
    }
  ];

  const V5_PRESETS = [
    {
      id: 'east-asia-green-craft',
      title: '东亚绿茶工艺大赏',
      desc: '安吉白化绿茶、济州细雀、京都玉露茎茶与宫崎古法釜炒茶的鲜甜对决',
      teaIds: ['anji-baicha', 'jeju-sejak-green', 'kyoto-kukicha', 'miyazaki-kamairicha']
    },
    {
      id: 'global-herbal-rituals',
      title: '世界风土草本巡礼',
      desc: '希腊高山铁草、新西兰麦卢卡卡瓦、厄瓜多尔瓜尤萨与澳洲柠檬香桃木',
      teaIds: ['greek-mountain-sideritis', 'nz-manuka-kawakawa', 'guayusa-amazon', 'australian-lemon-myrtle']
    }
  ];

  if (Array.isArray(window.TEA_LIBRARY)) {
    const existingIds = new Set(window.TEA_LIBRARY.map((t) => t.id));
    V5_TEAS.forEach((tea) => {
      if (!existingIds.has(tea.id)) {
        window.TEA_LIBRARY.push(tea);
      }
    });
  }

  if (Array.isArray(window.COMPARISON_PRESETS)) {
    const existingPresetIds = new Set(window.COMPARISON_PRESETS.map((p) => p.id));
    V5_PRESETS.forEach((preset) => {
      if (!existingPresetIds.has(preset.id)) {
        window.COMPARISON_PRESETS.push(preset);
      }
    });
  }
})();
