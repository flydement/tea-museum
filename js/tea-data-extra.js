/**
 * 清茗志 · V3 全球典藏茶品与茶点扩充包 (+16 款世界名茶，总计 56 款茶品 / 130+ 组茶点搭配)
 * 自动合并至 window.TEA_LIBRARY 与 window.COMPARISON_PRESETS
 */
(() => {
  'use strict';

  const EXTRA_TEAS = [
    /* ===================== 绿茶 (+2) ===================== */
    {
      id: 'xinyang-maojian',
      name: '信阳毛尖',
      enName: 'Xinyang Maojian',
      category: '绿茶',
      region: '中国大陆',
      origin: '中国 · 河南信阳车云山、集云山',
      liquorColor: '#C9DF8B',
      liquorRim: '#EAF3C9',
      liquorName: '嫩绿清澈',
      appearance: '细、圆、光、直、多白毫，色泽翠绿匀整，是中国北方最具代表性的传统名优绿茶。',
      aroma: '高扬持久的熟板栗香与清新春草嫩芽香气。',
      tasteProfile: ['清鲜', '甘甜', '醇厚'],
      tasteDesc: '比江南绿茶更显浓爽饱满，入口鲜活劲道，随即转为厚实的甘甜回韵。',
      flavorRadar: { freshness: 5, aroma: 4, sweetness: 4, body: 3, astringency: 2 },
      waterTemp: '80–85°C',
      tempValue: 82,
      teaware: '高身透明玻璃杯 / 白瓷盖碗',
      steepTime: '35–50 秒',
      steepSchedule: [40, 50, 65, 85],
      brewRatio: '1:50 (3g / 150ml)',
      infusions: 4,
      brewMethod: '杯泡/壶泡',
      coldBrew: '适合 · 3g 配 450ml 冷水冷藏 5 小时，鲜甜浓爽、板栗清韵明显。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春夏佳饮',
      beginnerFriendly: true,
      story: '大别山北麓高寒云雾滋养出芽叶肥厚的信阳茶，经传统生锅杀青与熟锅理条，造就「浓而不苦、鲜而回甘」的北方名绿。',
      brewSteps: [
        '采用中投法：玻璃杯先注 1/3 约 82°C 温水，投入 3 克信阳毛尖轻摇润茶。',
        '沿杯壁缓注热水至七分满，静置约 40 秒待白毫舒展、嫩绿茶汤透亮。',
        '小口慢啜感受浓爽鲜活的熟栗香，留 1/3 茶汤续水。'
      ],
      drinkingAdvice: '适合偏好茶味较足、鲜爽带劲的绿茶爱好者，上午提神效果极佳。',
      caffeine: '中',
      pairings: [
        {
          name: '河南花生糕',
          type: '中式糕点',
          flavorTag: '坚果清甜',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '中原风土绝配',
          reason: '入口即化的多层花生糖酥带着浓郁坚果甜香，信阳毛尖鲜爽劲道的茶汤能迅速化开甜腻，凸显熟栗余韵。'
        },
        {
          name: '五香烤南瓜子仁',
          type: '坚果轻食',
          flavorTag: '咸香酥脆',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清鲜提香',
          reason: '微咸香脆的南瓜子仁轻巧衬托绿茶的鲜爽感，适合日常办公佐茶。'
        },
        {
          name: '清炒板栗仁酥球',
          type: '中式糕点',
          flavorTag: '清甜绵润',
          sweetness: '微甜',
          texture: '绵密',
          temp: '常温',
          principle: '栗香共振',
          reason: '板栗泥的天然甜糯与信阳毛尖标志性的熟板栗香高度呼应。'
        }
      ]
    },
    {
      id: 'uji-genmaicha',
      name: '京都宇治玄米茶',
      enName: 'Kyoto Uji Genmaicha',
      category: '绿茶',
      region: '日本',
      origin: '日本 · 京都府宇治市',
      liquorColor: '#D6D97C',
      liquorRim: '#F0F1C2',
      liquorName: '明亮黄绿',
      appearance: '翠绿日式煎茶与金黄烘烤糙米（玄米）及雪白爆米花米粒均匀拼配，极具治愈感。',
      aroma: '扑面而来的温暖炒米焦香、爆米花甜香与清爽绿茶青韵交融。',
      tasteProfile: ['焙火/烟熏', '清鲜', '甘甜'],
      tasteDesc: '滋味轻盈柔和、几乎零苦涩，炒米谷香与绿茶鲜味平衡得恰到好处，老少皆宜。',
      flavorRadar: { freshness: 4, aroma: 5, sweetness: 4, body: 3, astringency: 1 },
      waterTemp: '85–90°C',
      tempValue: 88,
      teaware: '日式急须壶 / 马克滤茶杯',
      steepTime: '30–45 秒',
      steepSchedule: [35, 30, 45],
      brewRatio: '1:50 (4g / 200ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳 · 5g 配 500ml 冷水冷藏 4 小时，冰凉清脆的炒米香格外解暑。',
      bestTime: ['餐后解腻', '午后小憩', '晚间安神'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '因拼配了约一半比例的烘烤糙米，玄米茶的咖啡因含量远低于普通绿茶，是日本家庭佐餐与轻松下午茶的常备茶。',
      brewSteps: [
        '急须壶或滤杯投入 4 克玄米茶，注意均匀舀取茶叶与炒米。',
        '注入 88°C 热水，短时间浸泡 30–40 秒迅速激发高扬炒米焦香。',
        '彻底滤出茶汤，避免久泡令煎茶发涩；二泡可沸水快出 25 秒。'
      ],
      drinkingAdvice: '咖啡因含量低、温和不伤胃，非常适合搭配日式料理、轻食餐后解腻或傍晚休闲饮用。',
      caffeine: '低',
      pairings: [
        {
          name: '炙烤酱油团子（みたらし団子）',
          type: '日式和菓子',
          flavorTag: '咸甜平衡',
          sweetness: '微甜',
          texture: '软糯',
          temp: '热食',
          principle: '焦香糯米共振',
          reason: '微焦炙烤的糯米团子淋上甜咸酱油芡汁，与玄米茶的烘烤米香宛如天作之合，治愈满分。'
        },
        {
          name: '黑糖黄豆粉蕨饼',
          type: '日式和菓子',
          flavorTag: '坚果焦糖',
          sweetness: '微甜',
          texture: '弹润',
          temp: '冰凉',
          principle: '谷香清凉平衡',
          reason: '炒香黄豆粉与玄米炒米香同属温暖谷物调，冰凉滑嫩的蕨饼让整体口感轻盈灵动。'
        }
      ]
    },

    /* ===================== 白茶 (+1) ===================== */
    {
      id: 'aged-baimudan-cake',
      name: '陈年老白牡丹饼',
      enName: 'Aged White Peony Cake',
      category: '白茶',
      region: '中国大陆',
      origin: '中国 · 福建福鼎（五年干仓紧压饼）',
      liquorColor: '#D6983E',
      liquorRim: '#F2CFA0',
      liquorName: '澄亮蜜橙',
      appearance: '紧压圆饼形态，灰绿褐叶间隐现暗金色银毫，既留存牡丹芽叶的雅致，又凝练岁月陈香。',
      aroma: '高雅干花蜜香、淡雅荷叶清气与初现的熟果枣香层次交织。',
      tasteProfile: ['花香', '甘甜', '醇厚'],
      tasteDesc: '兼具新白牡丹的清灵花韵与老寿眉的稠滑绵甜，汤水饱满圆润，喝完喉间生甜。',
      flavorRadar: { freshness: 3, aroma: 5, sweetness: 5, body: 4, astringency: 1 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '白瓷盖碗 / 陶壶煮饮',
      steepTime: '20–30 秒',
      steepSchedule: [20, 20, 30, 40, 55, 75, 100],
      brewRatio: '1:25 (5g / 125ml)',
      infusions: 9,
      brewMethod: '功夫冲泡',
      coldBrew: '适合 · 闷泡后冷却冰镇，蜜花果香格外圆润顺滑。',
      bestTime: ['午后小憩', '餐后解腻', '晚间安神'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '压饼后的白牡丹在干仓缓慢氧化，保留花香的同时渐生蜜枣与淡淡药香，被老白茶藏家视为「进可冲泡、退可慢煮」的黄金形态。',
      brewSteps: [
        '茶针顺纹路撬取 5 克茶块，尽量保持叶片完整。',
        '以 98°C 热水快速润茶 5 秒唤醒紧压茶饼，首泡浸泡 20 秒出汤。',
        '盖碗冲泡 6–7 巡后，将舒展叶底转入陶壶加 500ml 水慢煮 3 分钟，甜滑翻倍。'
      ],
      drinkingAdvice: '性温平和、咖啡因偏低，四季与午后傍晚皆宜，既优雅又极耐泡。',
      caffeine: '低',
      pairings: [
        {
          name: '蜜渍无花果核桃软欧片',
          type: '西式烘焙',
          flavorTag: '果蜜甜润',
          sweetness: '微甜',
          texture: '松软',
          temp: '热食',
          principle: '蜜果陈韵共鸣',
          reason: '麦香软欧夹着微甜无花果籽与烤核桃，与老白牡丹的干花蜜枣香浑然一体。'
        },
        {
          name: '古法陈皮梅饼',
          type: '果干蜜饯',
          flavorTag: '甘辛回甜',
          sweetness: '微甜',
          texture: '柔韧',
          temp: '常温',
          principle: '清润生津',
          reason: '微酸甘香的陈皮梅饼令陈年白茶的清甜回甘更加绵长通透。'
        }
      ]
    },

    /* ===================== 黄茶 (+1) ===================== */
    {
      id: 'pingyang-huangtang',
      name: '平阳黄汤',
      enName: 'Pingyang Huangtang',
      category: '黄茶',
      region: '中国大陆',
      origin: '中国 · 浙江温州平阳南雁荡山',
      liquorColor: '#E5CA5C',
      liquorRim: '#F7E9A8',
      liquorName: '杏黄明亮',
      appearance: '条索细紧纤秀、色泽金黄显毫，素以「干茶黄、汤色黄、叶底黄」三黄特征著称。',
      aroma: '标志性的浓郁甜玉米香与熟栗子甜香，温暖治愈、辨识度极高。',
      tasteProfile: ['甘甜', '清鲜', '醇厚'],
      tasteDesc: '闷黄工艺彻底转化掉青草涩气，入口鲜甜醇爽如嫩玉米汁般柔和滑顺。',
      flavorRadar: { freshness: 4, aroma: 5, sweetness: 5, body: 3, astringency: 1 },
      waterTemp: '85–90°C',
      tempValue: 88,
      teaware: '高身透明玻璃杯 / 白瓷盖碗',
      steepTime: '40–55 秒',
      steepSchedule: [45, 50, 65, 85],
      brewRatio: '1:45 (3.5g / 150ml)',
      infusions: 5,
      brewMethod: '杯泡/壶泡',
      coldBrew: '适合 · 冷泡 6 小时自带清甜玉米露般的顺滑口感。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '浙江南雁荡山百年非遗名茶，独创九道传统工艺与精准闷黄火候，让茶叶散发出令人一闻难忘的甜玉米香气。',
      brewSteps: [
        '温热玻璃杯投入 3.5 克平阳黄汤，以 88°C 热水环壁注水至七分满。',
        '静候 45 秒待金黄茶汤澄亮、甜玉米香盈鼻即可品饮。',
        '留三分之一茶汤续水，前 4 泡皆甜润鲜爽。'
      ],
      drinkingAdvice: '极为温和不伤胃，适合肠胃敏感人士日常替代绿茶饮用。',
      caffeine: '中',
      pairings: [
        {
          name: '温州矮人松糕（红糖核桃味）',
          type: '中式糕点',
          flavorTag: '清甜软糯',
          sweetness: '微甜',
          texture: '软糯',
          temp: '热食',
          principle: '温州风物共振',
          reason: '松软微甜的糯米松糕夹着香脆核桃仁，与平阳黄汤的温暖玉米甜香交织出地道浙南茶趣。'
        },
        {
          name: '烤玉米海盐曲奇',
          type: '西式烘焙',
          flavorTag: '咸甜平衡',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '玉米香同源',
          reason: '微咸黄油与烘烤玉米粉的酥香和黄汤香气默契呼应，酥脆不腻。'
        }
      ]
    },

    /* ===================== 乌龙茶 (+3) ===================== */
    {
      id: 'wuyi-rougui',
      name: '武夷正岩肉桂',
      enName: 'Wuyi Zhengyan Rougui',
      category: '乌龙茶',
      region: '中国大陆',
      origin: '中国 · 福建武夷山牛栏坑 / 慧苑坑',
      liquorColor: '#C85E1E',
      liquorRim: '#EDA572',
      liquorName: '澄红金橙',
      appearance: '条索紧结重实、色泽乌褐油润，素有「香不过肉桂，醇不过水仙」的美誉。',
      aroma: '高锐霸气的天然桂皮辛香、水蜜桃熟果香与浓郁炭火焦糖香。',
      tasteProfile: ['焙火/烟熏', '辛香/薄荷', '醇厚'],
      tasteDesc: '茶汤劲道饱满、辛锐鲜爽，入口先扬后甜，矿物质「岩韵」与霸道回甘穿透力极强。',
      flavorRadar: { freshness: 3, aroma: 5, sweetness: 4, body: 5, astringency: 3 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '白瓷盖碗 / 朱泥紫砂壶',
      steepTime: '8–15 秒',
      steepSchedule: [8, 10, 15, 22, 35, 50, 70, 95],
      brewRatio: '1:15 (8g / 120ml)',
      infusions: 10,
      brewMethod: '功夫冲泡',
      coldBrew: '一般 · 唯有 100°C 沸水高冲方能激发出霸气桂皮辛香与岩骨。',
      bestTime: ['午后小憩', '餐后解腻'],
      season: '秋冬暖饮',
      beginnerFriendly: false,
      story: '武夷岩茶当家花旦，牛栏坑肉桂更被茶圈昵称为「牛肉」，以其锐利桂皮香、果香与刚猛岩韵闻名天下。',
      brewSteps: [
        '沸水彻底烫透盖碗，投入 8 克肉桂干茶，摇香闻辛锐桂皮与焦糖火香。',
        '沸水环壁高冲，前 3 泡 8–12 秒快进快出，品味高扬霸气的辛香果韵。',
        '4 泡起逐步坐杯，中后段甜润蜜桃果韵与岩骨感尤为迷人，耐泡十余巡。'
      ],
      drinkingAdvice: '香气张扬、茶气强劲，非常适合丰盛肉食餐后解腻或冬日围坐细品。',
      caffeine: '高',
      pairings: [
        {
          name: '焦糖海盐碧根果挞',
          type: '西式烘焙',
          flavorTag: '坚果焦糖',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '霸气抗衡',
          reason: '丰腴焦糖与烘烤碧根果的浓烈风味，唯有高香劲道的正岩肉桂能势均力敌、越吃越香。'
        },
        {
          name: '五香牛肉干 / 炭烤猪肉脯',
          type: '咸香茶点',
          flavorTag: '咸香辛辣',
          sweetness: '低甜',
          texture: '柔韧',
          temp: '常温',
          principle: '辛香咸鲜绝配',
          reason: '肉桂的辛锐桂皮韵与香料肉干的咸鲜耐嚼彼此激发，是老茶客私藏的绝妙茶配。'
        }
      ]
    },
    {
      id: 'lishan-high-mountain',
      name: '台湾梨山高冷乌龙',
      enName: 'Taiwan Lishan High-Mountain Oolong',
      category: '乌龙茶',
      region: '中国台湾',
      origin: '中国台湾 · 台中梨山（海拔 2000 米以上）',
      liquorColor: '#DFDD77',
      liquorRim: '#F5F4BD',
      liquorName: '蜜绿金黄透亮',
      appearance: '饱满紧结墨绿半球，采自高寒云雾果园旁茶区，叶肉肥厚富含果胶质。',
      aroma: '极为清冽高扬的梨果蜜桃香、白花清芳与冷冽高山「山头气」。',
      tasteProfile: ['清鲜', '花香', '果蜜'],
      tasteDesc: '茶汤清甜如冰融山泉，胶质感丰厚丝滑，零苦涩，喉韵清凉甜润久久不散。',
      flavorRadar: { freshness: 5, aroma: 5, sweetness: 5, body: 4, astringency: 1 },
      waterTemp: '92–95°C',
      tempValue: 94,
      teaware: '薄胎白瓷盖碗 / 透明玻璃壶',
      steepTime: '40–55 秒',
      steepSchedule: [50, 35, 45, 60, 75, 95],
      brewRatio: '1:22 (5.5g / 120ml)',
      infusions: 7,
      brewMethod: '功夫冲泡',
      coldBrew: '极佳 · 5g 配 500ml 山泉水冷藏 8 小时，冰甜果香堪称冷泡天花板。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '海拔两千米以上的昼夜温差与低温霜露令茶叶生长缓慢、积累极高茶氨酸与果胶，与周边雪梨果园相伴更添清甜果韵。',
      brewSteps: [
        '温热盖碗投入 5.5 克梨山茶球，以 94°C 热水轻注浸泡 50 秒使紧结茶球舒展。',
        '二泡叶片完全展开，35 秒出汤即得最清冽高扬的果花山头气。',
        '三泡起每泡顺延 10–15 秒，冷杯底蜜桃兰香极为迷人。'
      ],
      drinkingAdvice: '台湾高山茶的巅峰代表之一，清甜不涩，无论待客还是冷泡自饮都极富高级感。',
      caffeine: '中',
      pairings: [
        {
          name: '白桃乌龙千层蛋糕',
          type: '西式烘焙',
          flavorTag: '果酸清新',
          sweetness: '微甜',
          texture: '绵密',
          temp: '冰凉',
          principle: '果香清雅共鸣',
          reason: '清甜鲜奶油与水蜜桃果肉衬托梨山高冷乌龙的天然果香，丝滑清冽。'
        },
        {
          name: '台湾古早味绿豆椪（清甜素馅）',
          type: '中式糕点',
          flavorTag: '清甜细腻',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '清雅化腻',
          reason: '层层雪白酥皮包裹绵密去皮绿豆沙，配一盏清冽高冷乌龙，轻盈爽口。'
        }
      ]
    },
    {
      id: 'uji-hojicha',
      name: '京都宇治焙茶',
      enName: 'Kyoto Uji Hojicha',
      category: '乌龙茶',
      region: '日本',
      origin: '日本 · 京都府宇治市（高温烘焙番茶/茎茶）',
      liquorColor: '#B55B24',
      liquorRim: '#E6A679',
      liquorName: '澄澈琥珀棕红',
      appearance: '将日式绿茶或茶梗经 200°C 左右高温翻炒烘焙至焦糖红褐色，干茶即散迷人焙香。',
      aroma: '温暖治愈的烤坚果、淡雅可可、焦糖与木质烘焙香气。',
      tasteProfile: ['焙火/烟熏', '甘甜', '醇厚'],
      tasteDesc: '高温烘焙大幅挥发了咖啡因与苦涩儿茶素，入口温润顺滑、清甜爽口，毫无涩感。',
      flavorRadar: { freshness: 2, aroma: 5, sweetness: 4, body: 4, astringency: 1 },
      waterTemp: '95–100°C',
      tempValue: 96,
      teaware: '日式急须壶 / 陶壶',
      steepTime: '25–35 秒',
      steepSchedule: [30, 35, 50],
      brewRatio: '1:50 (4g / 200ml)',
      infusions: 3,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳 · 冷泡焙茶清甜焦香如冰镇麦茶升级版，亦可加燕麦奶作焙茶拿铁。',
      bestTime: ['餐后解腻', '晚间安神'],
      season: '秋冬暖饮',
      beginnerFriendly: true,
      story: '1920 年代京都茶商为善用多余番茶而发明高温焙炒法，意外成就了香气迷人、极低咖啡因的国民治愈暖茶。',
      brewSteps: [
        '急须壶投入 4 克焙茶（茎焙茶香气更扬），直接注入 96°C 高温热水。',
        '仅需浸泡 30 秒即可出汤，短时高温最能释放高扬坚果焦糖香。',
        '适合纯饮，亦可用浓泡茶汤加温热鲜奶/燕麦奶与少许黑糖制成丝滑焙茶拿铁。'
      ],
      drinkingAdvice: '咖啡因含量极低，儿童、长辈与深夜怕失眠的茶友皆可安心热饮。',
      caffeine: '低',
      pairings: [
        {
          name: '日式烤布丁（焦糖蛋奶布丁）',
          type: '日式和菓子',
          flavorTag: '坚果焦糖',
          sweetness: '中甜',
          texture: '滑嫩',
          temp: '冰凉',
          principle: '焦糖双重奏',
          reason: '微苦焦糖液与绵密蛋奶布丁，和焙茶温暖的坚果烘焙香完美共振，丝滑不腻。'
        },
        {
          name: '栗子蒙布朗塔',
          type: '西式烘焙',
          flavorTag: '坚果焦糖',
          sweetness: '中甜',
          texture: '绵密',
          temp: '常温',
          principle: '秋日暖香绝配',
          reason: '香浓栗子泥与轻盈鲜奶油遇上清爽焦香的宇治焙茶，层次优雅温暖。'
        }
      ]
    },

    /* ===================== 红茶 (+3) ===================== */
    {
      id: 'jinjunmei',
      name: '武夷桐木关金骏眉',
      enName: 'Wuyi Jin Jun Mei',
      category: '红茶',
      region: '中国大陆',
      origin: '中国 · 福建武夷山桐木关自然保护区',
      liquorColor: '#DCA034',
      liquorRim: '#F5D594',
      liquorName: '澄澈琥珀金黄',
      appearance: '全由高海拔野生小种单芽精制，细小紧秀，金、黄、黑三色相间，每斤需数万颗嫩芽。',
      aroma: '高雅细腻的复合蜜香、高山野花香与清甜熟果薯香。',
      tasteProfile: ['果蜜', '花香', '甘甜'],
      tasteDesc: '汤感清透甘润如甘露，甜活顺滑、毫无粗重涩味，杯底留香持久清雅。',
      flavorRadar: { freshness: 4, aroma: 5, sweetness: 5, body: 4, astringency: 1 },
      waterTemp: '88–92°C',
      tempValue: 90,
      teaware: '薄胎白瓷盖碗 / 透明玻璃杯',
      steepTime: '10–20 秒',
      steepSchedule: [10, 12, 18, 25, 40, 55, 75],
      brewRatio: '1:30 (4g / 120ml)',
      infusions: 8,
      brewMethod: '功夫冲泡',
      coldBrew: '适合 · 冷泡 6 小时呈现极其清透的花蜜甜汤。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '2005 年诞生于正山小种发源地桐木关，创新采用纯单芽无烟萎凋发酵，开启了中国清饮高端红茶的新篇章。',
      brewSteps: [
        '温热盖碗后投入 4 克金骏眉，用 90°C 热水沿碗壁细流缓注，切忌沸水直冲嫩芽。',
        '前 3 泡 10–15 秒快出汤，赏其清亮金圈与高雅高山花蜜香。',
        '4 泡之后每泡顺延 10–15 秒，可稳定冲泡 7–8 巡仍清甜如初。'
      ],
      drinkingAdvice: '极其适合纯饮细赏，建议搭配清淡精致的茶点，避免过重香料抢去细腻花蜜韵。',
      caffeine: '中',
      pairings: [
        {
          name: '法式香草费南雪（Financier）',
          type: '西式烘焙',
          flavorTag: '奶香酥甜',
          sweetness: '微甜',
          texture: '松软',
          temp: '热食',
          principle: '焦化黄油衬蜜韵',
          reason: '焦化榛果黄油与杏仁粉烘出的微脆边缘，与金骏眉的高雅花果蜜香彼此映衬、优雅精致。'
        },
        {
          name: '桂花龙眼干蜜饯',
          type: '果干蜜饯',
          flavorTag: '果蜜甜润',
          sweetness: '微甜',
          texture: '柔韧',
          temp: '常温',
          principle: '果蜜同源',
          reason: '桐木关红茶自带清甜桂圆果韵，配一颗清香龙眼干令甘甜层层延展。'
        }
      ]
    },
    {
      id: 'yingde-black-9',
      name: '英德红茶 · 英红九号',
      enName: 'Yingde Black Tea (Yinghong #9)',
      category: '红茶',
      region: '中国大陆',
      origin: '中国 · 广东清远英德',
      liquorColor: '#B5381F',
      liquorRim: '#E9947A',
      liquorName: '红艳明亮带金圈',
      appearance: '云南大叶种移栽岭南选育的良种，条索肥硕紧结、金毫满披、乌润匀齐。',
      aroma: '浓郁奔放的花蜜香、焦糖甜香与成熟热带果香。',
      tasteProfile: ['醇厚', '甘甜', '果蜜'],
      tasteDesc: '「浓、醇、甜、香」四字俱全，茶汤厚实饱满、顺滑甘甜，纯饮浓郁、调奶茶更是香气穿透力惊人。',
      flavorRadar: { freshness: 3, aroma: 5, sweetness: 5, body: 5, astringency: 2 },
      waterTemp: '92–95°C',
      tempValue: 94,
      teaware: '白瓷盖碗 / 玻璃茶壶',
      steepTime: '15–25 秒',
      steepSchedule: [15, 20, 25, 35, 50, 70],
      brewRatio: '1:30 (4.5g / 135ml)',
      infusions: 7,
      brewMethod: '功夫冲泡',
      coldBrew: '适合 · 冷泡 8 小时浓甜果蜜香突出，加柠檬片即是高级港式冻柠茶。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '1963 年英德红茶便曾登上英国女王宴会餐桌，英红九号更以极佳的鲜甜醇厚度成为岭南红茶金字招牌。',
      brewSteps: [
        '温热盖碗投茶 4.5 克，以 94°C 热水环壁注水激发馥郁蜜花香。',
        '首泡 15 秒出汤，汤色红艳澄亮、金圈闪耀。',
        '若制作港式丝袜奶茶或鸳鸯，可闷泡 3 分钟滤出浓汤冲入淡奶，茶香浓醇不散。'
      ],
      drinkingAdvice: '性价比极高的全能型红茶，早茶、午后纯饮或自制奶茶皆表现优异。',
      caffeine: '中',
      pairings: [
        {
          name: '港式冰火菠萝油',
          type: '中式糕点',
          flavorTag: '奶香酥甜',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '热食',
          principle: '岭南茶室绝配',
          reason: '热脆菠萝包夹冰凉厚切咸黄油，配一口浓醇甘甜的英红九号，油润瞬间化作满口蜜香。'
        },
        {
          name: '焦糖核桃布丁塔',
          type: '西式烘焙',
          flavorTag: '坚果焦糖',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '常温',
          principle: '浓醇呼应',
          reason: '英红九号饱满的茶体能稳稳托住焦糖坚果的浓香，余韵甘醇。'
        }
      ]
    },
    {
      id: 'turkish-cay',
      name: '土耳其里泽红茶',
      enName: 'Turkish Rize Black Tea (Çay)',
      category: '红茶',
      region: '非洲与中东',
      origin: '土耳其 · 黑海东岸里泽省（Rize）',
      liquorColor: '#A8261B',
      liquorRim: '#E58074',
      liquorName: '兔血红宝石',
      appearance: '细碎紧实的深褐红茶碎，讲究采用土耳其传统双层子母壶（Çaydanlık）蒸汽慢焖冲泡。',
      aroma: '深沉醇厚的烤麦芽、红糖焦香与淡淡黑李子干果香。',
      tasteProfile: ['醇厚', '甘甜'],
      tasteDesc: '浓郁顺口、热力十足，饮者可自由调节浓茶与热水的比例，配郁金香形细腰玻璃杯赏其「兔血红」汤色。',
      flavorRadar: { freshness: 2, aroma: 4, sweetness: 3, body: 5, astringency: 3 },
      waterTemp: '100°C（双壶慢焖）',
      tempValue: 100,
      teaware: '土耳其双层子母茶壶（Çaydanlık）+ 细腰玻璃杯',
      steepTime: '蒸汽慢焖 10–15 分钟',
      steepSchedule: [600],
      brewRatio: '上壶 15g 浓茶底 + 下壶沸水按需兑调',
      infusions: 1,
      brewMethod: '特色传统冲法',
      coldBrew: '一般 · 传统热饮于细腰杯中最具伊斯坦布尔风情。',
      bestTime: ['晨起提神', '餐后解腻'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '土耳其是全球人均饮茶量最高的国度，从博斯普鲁斯海峡渡轮到集市茶摊，一杯滚烫红亮的 Çay 是社交与生活的节拍器。',
      brewSteps: [
        '下壶注满清水烧沸，上壶放入 2–3 汤匙里泽红茶，用下壶沸水注满上壶。',
        '下壶补水后转极小火，将上壶置于下壶顶部利用蒸汽慢焖 10–15 分钟，直至茶叶全部沉底。',
        '斟茶时先倒入 1/3 上壶浓茶底，再兑入 2/3 下壶热水至呈现透亮「兔血红」，配 1–2 块方糖趁热享用。'
      ],
      drinkingAdvice: '浓淡全凭兑水比例掌控，极适合餐后解腻或搭配浓郁甜点与烤面包早餐。',
      caffeine: '高',
      pairings: [
        {
          name: '土耳其玫瑰开心果软糖（Lokum）',
          type: '异域甜点',
          flavorTag: '清甜花香',
          sweetness: '浓甜',
          texture: '软糯',
          temp: '常温',
          principle: '伊斯坦布尔经典',
          reason: '弹糯香甜的玫瑰软糖包裹饱满烘烤开心果，遇上滚烫微涩的里泽红茶瞬间融化平衡。'
        },
        {
          name: '土耳其芝麻圈面包（Simit）配羊奶酪',
          type: '咸香茶点',
          flavorTag: '咸香酥脆',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '热食',
          principle: '国民早餐绝配',
          reason: '裹满烤白芝麻的脆皮面包圈与咸香奶酪，配一口热红茶便是最地道的伊斯坦布尔清晨。'
        }
      ]
    },

    /* ===================== 黑茶 (+1) ===================== */
    {
      id: 'yaan-tibetan-tea',
      name: '四川雅安藏茶（金尖）',
      enName: 'Ya’an Tibetan Dark Tea',
      category: '黑茶',
      region: '中国大陆',
      origin: '中国 · 四川雅安',
      liquorColor: '#752A14',
      liquorRim: '#C97B5E',
      liquorName: '红浓透亮',
      appearance: '紧压砖茶或条索粗壮深褐带金黄茶梗，经深度渥堆发酵与漫长陈化，极具茶马古道底蕴。',
      aroma: '温暖醇厚的陈年木香、焦糖麦香与淡淡药草甜韵。',
      tasteProfile: ['醇厚', '甘甜'],
      tasteDesc: '茶汤极其顺滑绵甜、完全无苦涩刺激，既可清煮暖胃，更是正宗高原酥油茶与藏式甜茶的灵魂基底。',
      flavorRadar: { freshness: 1, aroma: 3, sweetness: 4, body: 5, astringency: 1 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '粗陶煮茶壶 / 保温壶焖泡',
      steepTime: '煮饮 5 分钟',
      steepSchedule: [300],
      brewRatio: '1:80 (8g / 650ml 煮饮)',
      infusions: 10,
      brewMethod: '煮茶/煎煮',
      coldBrew: '一般 · 沸水煮饮或加鲜奶煮成拉萨甜茶风味绝佳。',
      bestTime: ['餐后解腻', '晚间安神'],
      season: '秋冬暖饮',
      beginnerFriendly: true,
      story: '沿川藏茶马古道跨越雪山千余年，「宁可三日无粮，不可一日无茶」，深度后发酵使它成为温和解腻的高原生命之饮。',
      brewSteps: [
        '取 8 克雅安藏茶快速用沸水冲洗一遍，放入陶壶加 650ml 清水大火煮沸。',
        '转小火慢熬 4–5 分钟至汤色红浓如琥珀，滤出清饮甘滑暖胃。',
        '藏式甜茶变奏：滤出浓茶汤后加入全脂牛奶与适量白糖小火再煮 2 分钟，香浓丝滑。'
      ],
      drinkingAdvice: '咖啡因极低、温润养胃，极适合火锅烧烤后解油腻或寒冬晚间煮一壶暖身。',
      caffeine: '低',
      pairings: [
        {
          name: '青稞酥油糌粑小曲奇',
          type: '中式糕点',
          flavorTag: '坚果焦糖',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '高原谷香绝配',
          reason: '烘烤青稞粉与醇厚黄油酥香在热腾腾的雅安藏茶中化开，满口朴实温暖的谷物甜香。'
        },
        {
          name: '风干牦牛肉干条',
          type: '咸香茶点',
          flavorTag: '咸香浓郁',
          sweetness: '低甜',
          texture: '柔韧',
          temp: '常温',
          principle: '解腻消食',
          reason: '越嚼越香的咸鲜肉干与醇厚藏茶相伴，再现茶马古道的豪迈风味。'
        }
      ]
    },

    /* ===================== 花茶与调香 (+2) ===================== */
    {
      id: 'chenpi-puerh',
      name: '新会小青柑普洱',
      enName: 'Xinhui Green Tangerine Pu-erh',
      category: '花茶与调香',
      region: '中国大陆',
      origin: '中国 · 广东江门新会柑 × 云南勐海熟普',
      liquorColor: '#8A3216',
      liquorRim: '#D88B66',
      liquorName: '红浓油亮',
      appearance: '整颗翠绿玲珑的新会七八月幼果掏空果肉，填入陈年宫廷普洱熟茶后低温生晒而成。',
      aroma: '沁人心脾的新会柑橘果皮油香与熟普沉稳陈香交织融合。',
      tasteProfile: ['果蜜', '醇厚', '甘甜'],
      tasteDesc: '初泡柑香清冽鲜爽，中后段熟普的米汤甜滑涌出，果香与茶醇层层递进，极其耐泡。',
      flavorRadar: { freshness: 3, aroma: 5, sweetness: 5, body: 5, astringency: 1 },
      waterTemp: '100°C',
      tempValue: 100,
      teaware: '白瓷盖碗 / 玻璃飘逸杯 / 煮茶壶',
      steepTime: '15–30 秒',
      steepSchedule: [15, 20, 25, 35, 50, 70, 90],
      brewRatio: '1 颗整柑 (约 10g) / 150ml 反复冲泡',
      infusions: 12,
      brewMethod: '功夫冲泡',
      coldBrew: '一般 · 沸水热泡最能激发柑皮挥发油与熟普醇滑。',
      bestTime: ['午后小憩', '餐后解腻', '晚间安神'],
      season: '秋冬暖饮',
      beginnerFriendly: true,
      story: '将广东新会核心产区青柑的清爽果皮油与云南勐海熟普跨省合璧，一颗小青柑便能从早泡到晚，成为当代国民级茶饮。',
      brewSteps: [
        '整颗冲泡：揭开顶部小柑盖放入盖碗，用 100°C 沸水从柑口定点慢注润茶 1 遍。',
        '前 5 泡 15–25 秒出汤，感受清爽柑橘香与顺滑熟普交织。',
        '若想出味更快，可将柑皮轻轻捏碎与茶叶混合冲泡，10 泡后还可整壶煮饮。'
      ],
      drinkingAdvice: '理气舒缓、解腻暖胃，一颗极耐泡，非常适合办公室全天续水或秋冬大餐后品饮。',
      caffeine: '低',
      pairings: [
        {
          name: '广式双黄白莲蓉月饼（小块分切）',
          type: '中式糕点',
          flavorTag: '咸甜平衡',
          sweetness: '中甜',
          texture: '绵密',
          temp: '常温',
          principle: '岭南解腻王者',
          reason: '清冽的柑橘精油香气与温润熟普联手化解莲蓉与咸蛋黄的丰厚油甜，一口清爽回甘。'
        },
        {
          name: '琥珀糖衣核桃仁',
          type: '坚果轻食',
          flavorTag: '坚果焦糖',
          sweetness: '微甜',
          texture: '酥脆',
          temp: '常温',
          principle: '果香脆甜',
          reason: '焦脆微甜的核桃仁配柑香熟普，果韵与坚果香交融出满满满足感。'
        }
      ]
    },
    {
      id: 'lady-grey',
      name: '英式仕女伯爵茶',
      enName: 'Lady Grey Citrus Blend',
      category: '花茶与调香',
      region: '欧洲',
      origin: '英国（红茶基底拼配佛手柑、塞维利亚甜橙皮、柠檬皮与矢车菊）',
      liquorColor: '#C44D23',
      liquorRim: '#EEA884',
      liquorName: '明艳琥珀橙红',
      appearance: '细匀红茶条索中点缀金黄柑橘皮碎与蓝色矢车菊花瓣，宛如阳光花园。',
      aroma: '比经典伯爵茶更加轻盈明亮的甜橙、柠檬与柔和佛手柑三重柑橘花香。',
      tasteProfile: ['果蜜', '花香', '清鲜'],
      tasteDesc: '茶体轻快柔和、单宁感更低，入口满是阳光柑橘清甜，无论热泡或冰饮都极为优雅讨喜。',
      flavorRadar: { freshness: 4, aroma: 5, sweetness: 4, body: 3, astringency: 2 },
      waterTemp: '92–95°C',
      tempValue: 94,
      teaware: '透明玻璃茶壶 / 英式骨瓷杯',
      steepTime: '2.5–3 分钟',
      steepSchedule: [165, 200],
      brewRatio: '1:80 (3g / 250ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳 · 冷泡 6 小时清新橙花果香扑鼻，零涩味且极解暑。',
      bestTime: ['晨起提神', '午后小憩'],
      season: '春夏佳饮',
      beginnerFriendly: true,
      story: '1990 年代为偏爱更柔和柑橘果香的北欧茶客而调创，柔和了佛手柑的锐度并添入阳光甜橙与柠檬皮，风靡欧洲。',
      brewSteps: [
        '温热瓷壶投入 3 克仕女伯爵茶，注入 250ml 94°C 热水。',
        '加盖闷泡 2.5–3 分钟即可滤出，保留明快鲜活的柑橘果香。',
        '推荐纯饮或加一片新鲜橙片，不建议加过多鲜奶以免掩盖轻盈果调。'
      ],
      drinkingAdvice: '觉得传统伯爵茶佛手柑偏浓的朋友必试，阳光轻盈的果香极其适合春日午后。',
      caffeine: '中',
      pairings: [
        {
          name: '伯爵柑橘酸奶戚风蛋糕',
          type: '西式烘焙',
          flavorTag: '果酸清新',
          sweetness: '微甜',
          texture: '松软',
          temp: '常温',
          principle: '柑橘轻盈共鸣',
          reason: '云朵般轻盈湿润的戚风配微酸酸奶淋面，与仕女伯爵的三重柑橘芬芳清新契合。'
        },
        {
          name: '法式杏仁柑橘达克瓦兹',
          type: '西式烘焙',
          flavorTag: '奶香果甜',
          sweetness: '中甜',
          texture: '酥脆',
          temp: '冰凉',
          principle: '脆软果韵交叠',
          reason: '外酥内软的杏仁蛋白饼夹橙味奶油霜，被清爽茶汤轻巧提亮。'
        }
      ]
    },

    /* ===================== 草本与地域特色 (+3) ===================== */
    {
      id: 'hibiscus-karkadeh',
      name: '埃及洛神花茶',
      enName: 'Egyptian Hibiscus Tea (Karkadeh)',
      category: '草本与地域特色',
      region: '非洲与中东',
      origin: '埃及 · 阿斯旺与苏丹尼罗河流域',
      liquorColor: '#B51D36',
      liquorRim: '#EF7C8E',
      liquorName: '璀璨红宝石',
      appearance: '晒干的深紫红色玫瑰茄（洛神花）肥厚花萼，天然富含花青素与果酸。',
      aroma: '明快诱人的蔓越莓、覆盆子与山楂酸甜果香。',
      tasteProfile: ['果蜜', '清鲜'],
      tasteDesc: '100% 无咖啡因，酸甜爽冽、生津解渴，热饮暖身活血、冰饮加蜂蜜堪称夏日红宝石特饮。',
      flavorRadar: { freshness: 5, aroma: 4, sweetness: 3, body: 3, astringency: 3 },
      waterTemp: '95–100°C',
      tempValue: 98,
      teaware: '透明玻璃壶 / 冷泡瓶',
      steepTime: '浸泡 5–6 分钟',
      steepSchedule: [300],
      brewRatio: '1:70 (4g 干花萼 / 280ml)',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳 · 5g 配 500ml 冷水冷藏 6 小时，加一勺蜂蜜与薄荷叶，酸甜沁凉颜值惊艳。',
      bestTime: ['午后小憩', '餐后解腻', '晚间安神'],
      season: '春夏佳饮',
      beginnerFriendly: true,
      story: '在埃及与苏丹，Karkadeh 既是婚礼庆典的祝福红饮，也是沙漠正午最解暑的冰镇果茶，被称作「法老之饮」。',
      brewSteps: [
        '玻璃壶放入 4–5 朵完整洛神花干花萼，注入 280ml 98°C 热水。',
        '浸泡 5 分钟待茶汤幻化为浓艳透亮的红宝石色。',
        '因天然果酸较明显，建议按口味调入 1 茶匙蜂蜜或冰糖，加冰块冷饮尤为惊艳。'
      ],
      drinkingAdvice: '天然 0 咖啡因且富含维 C，但天然有机酸含量较高，建议餐后饮用、避免空腹过量。',
      caffeine: '无',
      pairings: [
        {
          name: '奶油芝士莓果司康',
          type: '西式烘焙',
          flavorTag: '奶香果甜',
          sweetness: '微甜',
          texture: '松软',
          temp: '热食',
          principle: '酸甜化腻',
          reason: '洛神花明快的蔓越莓果酸轻松切开奶油芝士的丰腴，让每一口司康都轻盈明亮。'
        },
        {
          name: '中东椰枣核桃能量球',
          type: '异域甜点',
          flavorTag: '果蜜甜润',
          sweetness: '浓甜',
          texture: '柔韧',
          temp: '常温',
          principle: '以酸制甜',
          reason: '甜度极高的中东椰枣遇上酸爽红宝石洛神花茶，酸甜平衡得恰到好处。'
        }
      ]
    },
    {
      id: 'butterfly-pea-lemongrass',
      name: '泰式蝶豆花香茅茶',
      enName: 'Thai Butterfly Pea & Lemongrass',
      category: '草本与地域特色',
      region: '东南亚',
      origin: '泰国 · 清迈热带香草园',
      liquorColor: '#3B66B8',
      liquorRim: '#8FB2F0',
      liquorName: '梦幻蔚蓝（遇柠变紫）',
      appearance: '晒干的深钴蓝色蝶豆花瓣配翠绿切段柠檬香茅，天然花青素遇酸即由蔚蓝幻化为梦幻紫罗兰。',
      aroma: '极具热带度假感的清新柠檬香茅草本香与淡雅豆花甜气。',
      tasteProfile: ['清鲜', '花香', '辛香/薄荷'],
      tasteDesc: '0 咖啡因、口感轻盈洁净，入口带柠檬草清凉芬芳，滴入青柠汁后酸甜爽口、赏心悦目。',
      flavorRadar: { freshness: 5, aroma: 4, sweetness: 3, body: 2, astringency: 1 },
      waterTemp: '90–95°C',
      tempValue: 92,
      teaware: '高透明玻璃杯 / 玻璃冷泡壶',
      steepTime: '浸泡 4–5 分钟',
      steepSchedule: [240],
      brewRatio: '蝶豆花 6 朵 + 香茅 3g / 300ml',
      infusions: 2,
      brewMethod: '杯泡/壶泡',
      coldBrew: '极佳 · 冰萃出深邃蓝宝石茶汤，饮前挤入半颗青柠欣赏蓝变紫的魔法渐变。',
      bestTime: ['午后小憩', '晚间安神'],
      season: '春夏佳饮',
      beginnerFriendly: true,
      story: '东南亚广受欢迎的草本迎宾茶，蝶豆花富含天然花青素作为天然 pH 指示剂，遇酸瞬间呈现星空紫罗兰渐变。',
      brewSteps: [
        '透明玻璃壶投入 6 朵蝶豆花与 1 茶匙干香茅，注入 300ml 92°C 热水。',
        '静置 4–5 分钟至茶汤呈现澄澈蔚蓝色，香气清冽怡人。',
        '调入少许蜂蜜，加冰块后挤入几滴鲜青柠汁，观赏迷人的蓝紫渐变色彩。'
      ],
      drinkingAdvice: '100% 无咖啡因，视觉与嗅觉兼具的聚会迎宾神器；孕期或凝血功能异常人群建议遵医嘱慎饮蝶豆花。',
      caffeine: '无',
      pairings: [
        {
          name: '泰式芒果糯米饭小方',
          type: '异域甜点',
          flavorTag: '奶香果甜',
          sweetness: '中甜',
          texture: '软糯',
          temp: '常温',
          principle: '南洋香茅解腻',
          reason: '香甜椰浆与糯米遇上清新柠檬香茅蝶豆花茶，清爽草本香瞬间驱散热带甜腻。'
        },
        {
          name: '香兰叶椰丝千层糕（Kueh Lapis）',
          type: '异域甜点',
          flavorTag: '清甜弹润',
          sweetness: '微甜',
          texture: '弹润',
          temp: '常温',
          principle: '东南亚色彩茶席',
          reason: '翠绿香兰椰香与蓝紫茶汤交相辉映，口感弹滑清爽。'
        }
      ]
    },
    {
      id: 'korean-barley-tea',
      name: '韩国传统大麦茶',
      enName: 'Korean Roasted Barley Tea (Bori-cha)',
      category: '草本与地域特色',
      region: '韩国',
      origin: '韩国 · 全罗南道与全国传统家庭茶饮',
      liquorColor: '#B87228',
      liquorRim: '#E8B87E',
      liquorName: '澄澈金棕琥珀',
      appearance: '完整带壳大麦粒经文火均匀炒焙至深金褐色，粒粒饱满圆润、麦香扑鼻。',
      aroma: '极其温暖亲切的烘焙麦香、微焦咖啡豆般谷物香气。',
      tasteProfile: ['焙火/烟熏', '甘甜', '醇厚'],
      tasteDesc: '0 咖啡因、0 涩味，热饮温润舒坦、冰镇后干爽极解渴，是东亚餐桌百搭的国民解腻茶。',
      flavorRadar: { freshness: 3, aroma: 4, sweetness: 4, body: 3, astringency: 1 },
      waterTemp: '100°C（沸泡或煮饮）',
      tempValue: 100,
      teaware: '大容量玻璃冷水壶 / 煮茶壶',
      steepTime: '焖泡 5 分钟 / 煮 8 分钟',
      steepSchedule: [300],
      brewRatio: '1:60 (15g 大麦 / 1000ml)',
      infusions: 2,
      brewMethod: '煮茶/煎煮',
      coldBrew: '极佳 · 煮好放凉或直接冷泡冷藏一晚，是夏日冰箱常备的 0 糖 0 因解渴神饮。',
      bestTime: ['餐后解腻', '晚间安神', '午后小憩'],
      season: '四季皆宜',
      beginnerFriendly: true,
      story: '在韩国与日本家庭，一壶冰镇或温热的炒大麦茶常年替代白开水，朴实无华却最解油腻、抚慰肠胃。',
      brewSteps: [
        '取 15 克烘烤大麦投入 1 升清水中大火煮沸，转小火继续煮 6–8 分钟至琥珀金棕色。',
        '若单杯冲泡，取 5 克大麦加 250ml 100°C 沸水焖泡 5 分钟即可。',
        '滤出麦粒热饮暖胃，或冷却入冰箱作冰镇大麦茶全天畅饮。'
      ],
      drinkingAdvice: '完全不含咖啡因，儿童、老人与睡前皆可畅饮；麸质过敏人群需留意大麦成分。',
      caffeine: '无',
      pairings: [
        {
          name: '韩式蜂蜜肉桂药果（Yakgwa）',
          type: '异域甜点',
          flavorTag: '坚果焦糖',
          sweetness: '中甜',
          texture: '绵密',
          temp: '常温',
          principle: '韩式传统绝配',
          reason: '浸润生姜蜂蜜糖浆的酥软花型油菓偏甜油润，清爽焦香的大麦茶一口化解油甜、回味悠长。'
        },
        {
          name: '海盐烤坚果燕麦脆片',
          type: '坚果轻食',
          flavorTag: '咸香酥脆',
          sweetness: '低甜',
          texture: '酥脆',
          temp: '常温',
          principle: '谷物焦香共鸣',
          reason: '烘烤燕麦与炒大麦同属温暖谷物香，作为深夜低负担轻食恰到好处。'
        }
      ]
    }
  ];

  const EXTRA_PRESETS = [
    {
      id: 'citrus-floral-symphony',
      title: '柑橘与花香调香赏味',
      desc: '对比新会小青柑、英式仕女伯爵、金桂乌龙与法式玫瑰荔枝的香气艺术',
      teaIds: ['chenpi-puerh', 'lady-grey', 'osmanthus-oolong', 'french-rose-lychee']
    },
    {
      id: 'colorful-caffeine-free',
      title: '零咖啡因缤纷草本局',
      desc: '红宝石洛神花、蓝紫蝶豆花、暖金洋甘菊与琥珀大麦茶的视觉与风味盛宴',
      teaIds: ['hibiscus-karkadeh', 'butterfly-pea-lemongrass', 'egyptian-chamomile', 'korean-barley-tea']
    }
  ];

  if (Array.isArray(window.TEA_LIBRARY)) {
    window.TEA_LIBRARY.push(...EXTRA_TEAS);
  }
  if (Array.isArray(window.COMPARISON_PRESETS)) {
    window.COMPARISON_PRESETS.push(...EXTRA_PRESETS);
  }
})();
