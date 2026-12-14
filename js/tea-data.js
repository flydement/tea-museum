/**
 * 全球茶叶与茶点搭配展示库数据
 * 覆盖六大基础茶类、花茶调香茶及各地特色地域/草本茶，共 24 款经典代表茶。
 */

window.TEA_CATEGORIES = [
  { id: 'all', label: '全部茶品', en: 'All Teas', desc: '横跨全球经典茶区与特色风土' },
  { id: '绿茶', label: '绿茶', en: 'Green Tea', desc: '不发酵 · 鲜爽清雅、豆香海苔' },
  { id: '白茶', label: '白茶', en: 'White Tea', desc: '微发酵 · 毫香蜜韵、清甜温润' },
  { id: '黄茶', label: '黄茶', en: 'Yellow Tea', desc: '轻发酵闷黄 · 嫩栗甜醇、温和不涩' },
  { id: '乌龙茶', label: '乌龙茶', en: 'Oolong Tea', desc: '半发酵 · 花果山韵、岩骨焙火' },
  { id: '红茶', label: '红茶', en: 'Black Tea', desc: '全发酵 · 甜醇蜜韵、麦芽花果' },
  { id: '黑茶', label: '黑茶', en: 'Dark / Pu-erh', desc: '后发酵 · 陈香顺滑、暖胃解腻' },
  { id: '花茶与调香', label: '花茶与调香', en: 'Scented & Blended', desc: '窨制调香 · 鲜灵花香、柑橘优雅' },
  { id: '草本与地域特色', label: '草本与地域特色', en: 'Herbal & Regional', desc: '全球风土 · 香料薄荷、无咖啡因之选' }
];

window.COMPARISON_PRESETS = [
  {
    id: 'chinese-delicate',
    title: '中式清雅茶点局',
    desc: '对比清鲜绿茶、毫香白茶与兰韵乌龙的甜点平衡术',
    teaIds: ['west-lake-longjing', 'fuding-silver-needle', 'anxi-tieguanyin']
  },
  {
    id: 'afternoon-tea',
    title: '经典西式与南亚下午茶',
    desc: '从大吉岭春摘到英式伯爵与祈门红茶，横向挑选最搭的烘焙西点',
    teaIds: ['darjeeling-first-flush', 'earl-grey', 'keemun-black', 'ceylon-uva']
  },
  {
    id: 'cozy-boil',
    title: '秋冬暖胃煮茶组合',
    desc: '适合煮饮或高温冲泡的醇厚茶品，搭配坚果、香料与中式甜酥',
    teaIds: ['aged-shoumei', 'ripe-puerh', 'masala-chai']
  },
  {
    id: 'global-specialties',
    title: '世界地域风土巡礼',
    desc: '宇治玉露、摩洛哥薄荷茶、南非路易波士与阿根廷马黛的异域风味碰撞',
    teaIds: ['uji-gyokuro', 'moroccan-mint', 'rooibos', 'yerba-mate']
  }
];

window.TEA_LIBRARY = [
  {
    id: 'west-lake-longjing',
    name: '西湖龙井',
    enName: 'West Lake Longjing',
    category: '绿茶',
    region: '中国大陆',
    origin: '中国 · 浙江杭州西湖产区',
    liquorColor: '#D6E39A',
    liquorRim: '#EFF5CE',
    liquorName: '嫩绿明亮',
    appearance: '扁平光滑、挺直削尖，色泽糙米黄绿，匀整洁净，素有「色绿、香郁、味甘、形美」四绝之誉。',
    aroma: '高扬鲜嫩的炒豆香与熟板栗香，细嗅带淡淡兰花清韵。',
    tasteProfile: ['清鲜', '甘甜'],
    tasteDesc: '入口鲜爽清甜，汤感细滑柔和，几乎无苦涩，饮后唇齿留有清冽回甘。',
    waterTemp: '80–85°C',
    tempValue: 82,
    teaware: '高身透明玻璃杯 / 白瓷盖碗',
    steepTime: '30–60 秒',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '温杯后采用「中投法」：先注入约 1/3 杯 82°C 温水润杯。',
      '投入 3 克龙井干茶，轻摇使茶叶舒展吸水、唤醒嫩豆香气。',
      '沿杯壁缓注剩余热水至七分满，静候约 45 秒即可品饮，留 1/3 茶汤续水。'
    ],
    drinkingAdvice: '适合春夏季上午或午后提神品饮；忌用沸水直冲烫熟嫩芽，建议空腹少饮，可续泡 3–4 巡。',
    caffeine: '中',
    pairings: [
      {
        name: '手作绿豆糕',
        type: '中式糕点',
        flavorTag: '清甜细腻',
        principle: '清雅提鲜',
        reason: '绿豆糕自带微凉豆香与绵密清甜，与龙井的炒豆香同源共振，入口即化的粉质又能被清冽茶汤迅速化开，绝不抢夺嫩芽鲜味。'
      },
      {
        name: '龙井桂花薄脆酥',
        type: '中式糕点',
        flavorTag: '清甜酥脆',
        principle: '香气呼应',
        reason: '轻油低糖的酥脆口感能衬托龙井的柔滑汤感，淡雅桂香在回甘中增添一抹江南春意。'
      }
    ]
  },
  {
    id: 'uji-gyokuro',
    name: '宇治玉露',
    enName: 'Uji Gyokuro',
    category: '绿茶',
    region: '日本',
    origin: '日本 · 京都府宇治市',
    liquorColor: '#BFD98C',
    liquorRim: '#E4F0C7',
    liquorName: '浅翠玉绿',
    appearance: '采前经约 20 天棚架遮荫覆盖栽培，蒸青揉捻成深翠绿色的细紧针状条索，泛油润光泽。',
    aroma: '标志性的「覆香」——浓郁海苔鲜香、青草甘露与嫩玉米甜香。',
    tasteProfile: ['清鲜', '甘甜'],
    tasteDesc: '氨基酸含量极高，茶汤宛如高汤般浓缩鲜美（Umami），微苦后迅速转化为绵长甘甜。',
    waterTemp: '50–60°C',
    tempValue: 55,
    teaware: '日式宝瓶（Hohin）/ 小容量紫泥急须壶',
    steepTime: '90–120 秒',
    brewMethod: '特色传统冲法',
    brewSteps: [
      '将沸水倒入汤冷器与品茗杯间来回倾倒降温，使水温降至 55°C 左右。',
      '宝瓶投入 5–6 克玉露干茶，注入少量 55°C 温水（约 60ml）缓慢浸润 2 分钟。',
      '将茶汤一滴不剩地交替斟入小杯，第一泡品尝极致鲜味；二、三泡可略升水温至 65–70°C、缩短至 30 秒。'
    ],
    drinkingAdvice: '因茶氨酸与咖啡因均较丰富，适合午后静心慢品、小口啜饮；冲泡后的鲜嫩叶底亦可加少许柚子醋凉拌食用。',
    caffeine: '高',
    pairings: [
      {
        name: '季节练切和菓子（白豆沙馅）',
        type: '日式和菓子',
        flavorTag: '清甜绵润',
        principle: '鲜甜相衬',
        reason: '练切白豆沙纯净柔和的甜味能在舌尖铺垫温润底味，使随后入口的低温玉露显得更加鲜爽回甘，毫无腥涩感。'
      },
      {
        name: '柚子羊羹',
        type: '日式和菓子',
        flavorTag: '果酸清新',
        principle: '收尾提亮',
        reason: '清透柚香与微甜琼脂质地，在浓郁旨味之后带来清爽明亮的余韵。'
      }
    ]
  },
  {
    id: 'dongting-biluochun',
    name: '洞庭碧螺春',
    enName: 'Dongting Biluochun',
    category: '绿茶',
    region: '中国大陆',
    origin: '中国 · 江苏苏州太湖洞庭山',
    liquorColor: '#CFE293',
    liquorRim: '#ECF5CC',
    liquorName: '碧绿清澈',
    appearance: '条索纤细卷曲成螺，满披雪白茸毛，银绿隐翠，俗称「铜丝条、螺旋形、浑身毛」。',
    aroma: '因茶树与枇杷、杨梅、柑橘等果树间作，天然带有清幽的花果甜香。',
    tasteProfile: ['清鲜', '花香', '果蜜'],
    tasteDesc: '汤质清鲜甘润，细腻生津，入口如沐太湖春风，毫香与花果韵交织。',
    waterTemp: '75–80°C',
    tempValue: 78,
    teaware: '透明玻璃杯（推荐上投法）',
    steepTime: '45–60 秒',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '先向洁净玻璃杯中注入八分满约 78°C 温水。',
      '取 3 克碧螺春从水面轻撒入杯（上投法），观赏「白云翻滚、雪花飞舞」的下沉茶舞。',
      '约 45 秒待茶叶舒展、汤色微碧即可品饮，不必盖杯盖以免闷黄失鲜。'
    ],
    drinkingAdvice: '清明前后新茶最佳，宜现泡现饮；水温切勿过高，否则细嫩茸毛易显浑浊与微涩。',
    caffeine: '中',
    pairings: [
      {
        name: '苏式桂花拉糕',
        type: '中式糕点',
        flavorTag: '清甜软糯',
        principle: '地域风土共振',
        reason: '同出江南的软糯米糕清甜不腻，桂花淡香与碧螺春的果树花香相得益彰，茶汤恰好化解糯米的微黏感。'
      }
    ]
  },
  {
    id: 'fuding-silver-needle',
    name: '福鼎白毫银针',
    enName: 'Fuding Silver Needle',
    category: '白茶',
    region: '中国大陆',
    origin: '中国 · 福建宁德福鼎',
    liquorColor: '#EFE7B8',
    liquorRim: '#FAF6DE',
    liquorName: '浅杏微黄',
    appearance: '全由肥壮单芽制成，挺直如针，满披洁白如雪的绒毛，自然萎凋烘干，保留原生茶韵。',
    aroma: '清雅毫香、鲜芦苇叶清气与淡淡蜂蜜花甜香。',
    tasteProfile: ['清鲜', '甘甜', '花香'],
    tasteDesc: '茶汤澄澈柔滑，清甜如山泉朝露，毫味鲜润，几乎零涩感，回甘轻盈持久。',
    waterTemp: '85–90°C',
    tempValue: 88,
    teaware: '白瓷盖碗 / 玻璃公道杯',
    steepTime: '40–60 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '温热白瓷盖碗，投入 5 克白毫银针干茶，轻晃嗅闻温润毫香。',
      '用 88°C 热水沿杯壁缓慢定点注水，避免猛冲导致茶毫过度悬浮。',
      '首泡静置 45–60 秒出汤；随后每泡可顺延 10–15 秒，可泡 6–8 巡；亦非常适合 4°C 冷泡 6 小时。'
    ],
    drinkingAdvice: '性清凉温和，全天候皆宜，尤其适合午后舒缓减压或夏季冷泡；新茶品鲜爽，存放 3 年以上更显蜜韵。',
    caffeine: '低',
    pairings: [
      {
        name: '冰润杏仁豆腐',
        type: '中式糕点',
        flavorTag: '清甜奶香',
        principle: '清润契合',
        reason: '杏仁豆腐丝滑清甜、无厚重油脂，能完美承接白毫银针轻柔细腻的毫香蜜韵，双倍舒爽。'
      },
      {
        name: '清甜马蹄糕',
        type: '中式糕点',
        flavorTag: '清甜弹润',
        principle: '质地轻盈',
        reason: '爽口清甜的马蹄颗粒与澄净茶汤形成愉悦口感对比，不掩白茶雅致本味。'
      }
    ]
  },
  {
    id: 'aged-shoumei',
    name: '政和老寿眉',
    enName: 'Aged Shoumei White Tea',
    category: '白茶',
    region: '中国大陆',
    origin: '中国 · 福建南平政和（五年陈以上）',
    liquorColor: '#C97B36',
    liquorRim: '#ECC08E',
    liquorName: '橙红琥珀',
    appearance: '陈年紧压白茶饼，叶片与茶梗交错，呈古铜褐绿色，条索粗壮厚实，历久弥香。',
    aroma: '温润甜美的红枣香、陈皮草药香与淡淡木质甜韵。',
    tasteProfile: ['醇厚', '甘甜'],
    tasteDesc: '汤感稠滑饱满，绵甜温润，咽下后喉部温暖顺滑，毫无寒凉刺激感。',
    waterTemp: '95–100°C',
    tempValue: 100,
    teaware: '粗陶煮茶壶 / 玻璃煮茶壶',
    steepTime: '煮饮 3–5 分钟',
    brewMethod: '煮茶/煎煮',
    brewSteps: [
      '取 5–6 克老寿眉茶块，先用 100°C 沸水在盖碗中冲泡 2–3 泡，使茶叶充分舒展。',
      '将舒展的叶底转入陶壶，加入约 600ml 清水，大火煮沸后转小火慢熬 3 分钟。',
      '关火静置 1 分钟待枣香凝聚，滤出热饮；亦可直接冷水下茶煮沸后小火慢煎。'
    ],
    drinkingAdvice: '秋冬季节与餐后暖胃佳选，咖啡因含量相对较低，傍晚适量品饮也不易影响睡眠。',
    caffeine: '低',
    pairings: [
      {
        name: '手工红枣核桃糕',
        type: '中式糕点',
        flavorTag: '坚果焦糖',
        principle: '枣香共振',
        reason: '老白茶陈化出的天然枣香与红枣核桃糕高度呼应，温热醇滑的茶汤能中和核桃油脂与麦芽糖的甜黏感。'
      }
    ]
  },
  {
    id: 'junshan-silver-needle',
    name: '君山银针',
    enName: 'Junshan Silver Needle',
    category: '黄茶',
    region: '中国大陆',
    origin: '中国 · 湖南岳阳洞庭湖君山岛',
    liquorColor: '#EBD97C',
    liquorRim: '#F9F1C2',
    liquorName: '杏黄澄亮',
    appearance: '全芽制成，芽头肥壮紧实，金黄色芽身外覆银白绒毛，经独特「闷黄」工艺制成，素称「金镶玉」。',
    aroma: '清鲜嫩玉米香、熟栗香与淡淡兰花甜气。',
    tasteProfile: ['清鲜', '甘甜'],
    tasteDesc: '比绿茶更显温和醇润，入口鲜甜顺滑、几乎不刺激肠胃，回甘干净舒朗。',
    waterTemp: '85°C',
    tempValue: 85,
    teaware: '高身无色透明玻璃杯',
    steepTime: '60–90 秒',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '洁净玻璃杯投入 3–4 克君山银针，注入约 85°C 热水至七分满，盖上杯盖轻闷 1 分钟。',
      '可见芽尖竖立水面、继而三起三落，宛如群笋破土的「雀舌含珠」奇观。',
      '掀盖嗅香，待水温适口即可品饮，留三分之一茶汤续水。'
    ],
    drinkingAdvice: '适合偏好绿茶清鲜却怕寒凉的茶友；上午与午后皆宜，观赏性与适口性兼备。',
    caffeine: '中',
    pairings: [
      {
        name: '白莲蓉蛋黄酥（轻糖版）',
        type: '中式糕点',
        flavorTag: '清甜咸香',
        principle: '温润平衡',
        reason: '君山银针温和的闷黄甜醇既能包容莲蓉细腻甜香，又能温和化解酥皮与少许咸蛋黄的油润。'
      }
    ]
  },
  {
    id: 'anxi-tieguanyin',
    name: '安溪铁观音',
    enName: 'Anxi Tieguanyin',
    category: '乌龙茶',
    region: '中国大陆',
    origin: '中国 · 福建泉州安溪',
    liquorColor: '#E3CC68',
    liquorRim: '#F5E9B4',
    liquorName: '金黄清亮',
    appearance: '卷曲紧结呈砂绿半球形，沉重匀整，具典型「蜻蜓头、青蛙腿」特征。',
    aroma: '清幽高雅的天然兰花香，挂杯持久，清香型更显鲜灵高扬。',
    tasteProfile: ['花香', '清鲜', '甘甜'],
    tasteDesc: '醇厚鲜爽，独具「音韵」——入口微带清冽收敛，随即两颊生津、兰韵回甘悠长。',
    waterTemp: '95–100°C',
    tempValue: 98,
    teaware: '白瓷盖碗 / 潮汕朱泥壶',
    steepTime: '15–30 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '沸水温烫盖碗后投入 7 克铁观音干茶，盖上碗盖轻摇干茶激发兰香。',
      '高冲沸水快速润茶 5 秒即倒出茶汤，唤醒紧结叶片。',
      '正式首泡沸水冲入浸泡 15–20 秒出汤；2–5 泡香气鼎盛，每泡递增 5–10 秒，可泡 7 泡有余香。'
    ],
    drinkingAdvice: '餐后半小时或午后待客极佳，清香型重花香生津，浓香型（传统炭焙）更温和暖胃。',
    caffeine: '中',
    pairings: [
      {
        name: '土凤梨酥',
        type: '中式糕点',
        flavorTag: '果酸清新',
        principle: '解腻提香',
        reason: '凤梨酥的微酸果纤与黄油酥皮遇到铁观音的高扬兰花香与明快收敛感，瞬间清爽解腻，果香与花香层层交叠。'
      }
    ]
  },
  {
    id: 'wuyi-dahongpao',
    name: '武夷大红袍',
    enName: 'Wuyi Da Hong Pao',
    category: '乌龙茶',
    region: '中国大陆',
    origin: '中国 · 福建南平武夷山风景区',
    liquorColor: '#C56422',
    liquorRim: '#E9AA77',
    liquorName: '橙红透亮',
    appearance: '条索紧结壮实，色泽绿褐鲜润带宝色（蛤蟆背），经传统炭火慢焙工艺。',
    aroma: '深邃迷人的炭火焦糖香、熟果花香与独特的矿物「岩韵」。',
    tasteProfile: ['焙火/烟熏', '醇厚', '花香'],
    tasteDesc: '汤质厚重顺滑，如骨肉丰满的「岩骨花香」，杯底留香持久，饮后口腔满是甘甜矿感。',
    waterTemp: '100°C',
    tempValue: 100,
    teaware: '白瓷盖碗 / 紫砂壶',
    steepTime: '10–20 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '沸水彻底温烫盖碗与茶杯，投入 8 克大红袍干茶，利用余温烘出焙火焦香。',
      '沸水环壁注水，前 3 泡 10–15 秒快出汤，品其高扬火香与花果韵。',
      '第 4 泡起每次延长 10 秒，中后段岩韵与甜醇感愈发清晰，可耐冲泡 8–10 巡。'
    ],
    drinkingAdvice: '新焙岩茶建议静置褪火 1–2 个月后饮用更温润；适合秋冬下午或丰盛餐后解腻提神。',
    caffeine: '中',
    pairings: [
      {
        name: '黑芝麻核桃酥',
        type: '中式糕点',
        flavorTag: '坚果焦糖',
        principle: '焙火呼应',
        reason: '烘烤过的黑芝麻与核桃焦香，与大红袍的炭焙火韵高度契合，岩茶强劲的茶气则将酥饼的油润化为满口生津。'
      },
      {
        name: '焦糖海盐司康',
        type: '西式烘焙',
        flavorTag: '咸甜平衡',
        principle: '风味叠层',
        reason: '微咸焦糖能放大武夷岩茶的矿物质甘甜，带来令人惊喜的中西混搭体验。'
      }
    ]
  },
  {
    id: 'phoenix-dancong',
    name: '凤凰单丛 · 蜜兰香',
    enName: 'Phoenix Dancong (Honey Orchid)',
    category: '乌龙茶',
    region: '中国大陆',
    origin: '中国 · 广东潮州凤凰山',
    liquorColor: '#DF9B31',
    liquorRim: '#F6D395',
    liquorName: '金橙明亮',
    appearance: '条索粗壮挺直、乌褐油润，呈典型「鳝鱼皮」光泽，素有「茶中香水」之称。',
    aroma: '奔放馥郁的荔枝蜜韵、幽兰花香与熟薯甜香，香型极具辨识度。',
    tasteProfile: ['花香', '果蜜', '醇厚'],
    tasteDesc: '茶汤浓爽鲜活，蜜甜感显著，带微许爽冽山韵，饮后两颊回甘迅猛。',
    waterTemp: '95–100°C',
    tempValue: 98,
    teaware: '薄胎白瓷盖碗 / 潮汕朱泥小壶',
    steepTime: '5–15 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '采用潮汕功夫茶法：薄胎盖碗温烫后投茶 6–7 克，干茶摇香闻蜜兰高香。',
      '沸水沿碗壁低冲，首泡至第 4 泡务必 5–10 秒快进快出，避免久闷出苦涩。',
      '第 5 泡起逐步递增 5–10 秒，冷杯底仍留浓郁荔枝蜜香。'
    ],
    drinkingAdvice: '香气极高且茶气较足，切忌久泡；适合饭后品饮或与三五好友工夫慢酌，避免空腹饮浓汤。',
    caffeine: '高',
    pairings: [
      {
        name: '潮汕绿豆沙朥饼',
        type: '中式糕点',
        flavorTag: '清甜细腻',
        principle: '经典在地绝配',
        reason: '潮汕茶配经典组合：朥饼猪油酥皮绵软甜润，蜜兰香单丛高扬的蜜花香与爽冽山韵一秒化解油甜，越吃越香。'
      }
    ]
  },
  {
    id: 'dong-ding-oolong',
    name: '台湾冻顶乌龙',
    enName: 'Taiwan Dong Ding Oolong',
    category: '乌龙茶',
    region: '中国台湾',
    origin: '中国台湾 · 南投县鹿谷乡冻顶山',
    liquorColor: '#DFAA3A',
    liquorRim: '#F5DC9B',
    liquorName: '蜜黄澄亮',
    appearance: '紧结墨绿半球状颗粒，匀整饱满，经中度发酵与传统焙火，叶底呈「绿叶红镶边」。',
    aroma: '温暖熟果香、淡淡坚果焙火香与清新兰韵交融。',
    tasteProfile: ['醇厚', '果蜜', '焙火/烟熏'],
    tasteDesc: '滋味甘醇厚实，汤水软滑带显著「喉韵」，甜润持久而不失清雅。',
    waterTemp: '95°C',
    tempValue: 95,
    teaware: '紫砂壶 / 白瓷盖碗',
    steepTime: '30–45 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '温壶后投入约 6 克颗粒干茶，以 95°C 热水快速润茶 5 秒帮助紧结茶球展开。',
      '首泡浸泡 40 秒出汤，感受圆润果香与甘甜；二泡叶片舒展后缩短至 30 秒。',
      '三泡起每泡顺延 10–15 秒，茶汤金黄透亮，可持续冲泡 6–7 巡。'
    ],
    drinkingAdvice: '茶性温和不刺激，四季皆宜，既适合日常办公盖碗冲泡，也适合待客细品喉韵。',
    caffeine: '中',
    pairings: [
      {
        name: '台中手作太阳饼',
        type: '中式糕点',
        flavorTag: '奶香酥甜',
        principle: '奶香与焙火交融',
        reason: '千层酥皮包裹软糯麦芽糖馅的太阳饼甜度温和，冻顶乌龙的中焙果香与滑顺喉韵正好包裹奶酥甜味，余韵悠长。'
      }
    ]
  },
  {
    id: 'oriental-beauty',
    name: '台湾东方美人',
    enName: 'Oriental Beauty (Bai Hao Oolong)',
    category: '乌龙茶',
    region: '中国台湾',
    origin: '中国台湾 · 新竹北埔、苗栗头份',
    liquorColor: '#D67B2B',
    liquorRim: '#F2BC85',
    liquorName: '琥珀橙红',
    appearance: '红、白、黄、青、褐五色相间，白毫肥厚显露，因经小绿叶蝉自然叮咬而造就奇香。',
    aroma: '迷人浓郁的天然熟果香、荔枝与蜂蜜甜香，宛如夏日果园。',
    tasteProfile: ['果蜜', '花香', '甘甜'],
    tasteDesc: '重发酵乌龙的柔美巅峰，茶汤如丝绸般顺滑绵甜，完全无苦涩，满口蜜韵生津。',
    waterTemp: '85–90°C',
    tempValue: 88,
    teaware: '白瓷盖碗 / 透明玻璃壶',
    steepTime: '30–50 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '因芽毫细嫩，切忌 100°C 沸水直冲，将水温降至 85–88°C 最佳。',
      '投茶 4–5 克，轻缓注水浸泡 40 秒出汤，闻杯盖上如蜂蜜般的熟果甜香。',
      '亦可采用冷泡法（5g 茶配 500ml 冷水冷藏 8 小时），果蜜甘甜尤为惊艳。'
    ],
    drinkingAdvice: '温和甜润、刺激性极低，非常推荐给刚入门乌龙茶的新手或偏爱花果香气的茶友。',
    caffeine: '中',
    pairings: [
      {
        name: '蜂蜜柠檬玛德琳',
        type: '西式烘焙',
        flavorTag: '奶香果甜',
        principle: '蜜香共振',
        reason: '贝壳蛋糕的焦化黄油与花蜜甜香，和东方美人的天然蜜韵如出一辙，一抹微酸柠檬皮屑更令茶汤果香立体生动。'
      }
    ]
  },
  {
    id: 'keemun-black',
    name: '祁门红茶',
    enName: 'Keemun Black Tea',
    category: '红茶',
    region: '中国大陆',
    origin: '中国 · 安徽黄山祁门县',
    liquorColor: '#B83D24',
    liquorRim: '#E89B84',
    liquorName: '红艳带金圈',
    appearance: '条索细紧苗秀、乌黑油润，锋苗显露，与大吉岭、锡兰乌瓦并称「世界三大高香红茶」。',
    aroma: '独一无二的「祁门香」——似玫瑰花香、蜜糖香又带淡淡苹果与兰花复合芬芳。',
    tasteProfile: ['花香', '醇厚', '甘甜'],
    tasteDesc: '滋味鲜醇隽永、细腻柔滑，不苦不涩，饮后唇齿留玫瑰蜜甜，纯饮与调奶皆佳。',
    waterTemp: '90–95°C',
    tempValue: 92,
    teaware: '白瓷盖碗 / 英式骨瓷茶壶',
    steepTime: '功夫泡 20–40 秒 / 壶泡 3 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '中式清饮：盖碗投茶 4 克，92°C 热水环壁注水，首泡 20 秒出汤，品味纯粹祁门玫瑰香。',
      '西式壶泡：骨瓷壶温壶后按 1:50 茶水比投入 5 克茶，95°C 热水闷泡 3 分钟后滤出。',
      '若作奶茶，可略延浸泡至 4 分钟，再冲入温热鲜奶，花香依然清晰。'
    ],
    drinkingAdvice: '全发酵温性红茶，四季及早晚皆宜，尤其适合作为午后精致茶点会的优雅主茶。',
    caffeine: '中',
    pairings: [
      {
        name: '英式黄油司康配凝脂奶油与草莓酱',
        type: '西式烘焙',
        flavorTag: '奶香浓郁',
        principle: '经典优雅平衡',
        reason: '祁门红茶细腻的玫瑰蜜香能温柔化解凝脂奶油的丰腴，茶汤的柔和单宁与司康麦香交织出正统英式下午茶的典雅格调。'
      }
    ]
  },
  {
    id: 'lapsang-souchong',
    name: '正山小种',
    enName: 'Lapsang Souchong',
    category: '红茶',
    region: '中国大陆',
    origin: '中国 · 福建武夷山桐木关',
    liquorColor: '#B4431E',
    liquorRim: '#E59F7E',
    liquorName: '深橙红亮',
    appearance: '世界红茶鼻祖，条索肥实乌黑油润；传统工艺以马尾松柴熏焙，现代亦有无烟花果香型。',
    aroma: '传统烟熏款具迷人松烟香与桂圆干甜香，无烟款则呈焦糖蜜薯与野花香。',
    tasteProfile: ['焙火/烟熏', '醇厚', '果蜜'],
    tasteDesc: '茶汤醇厚饱满，入口顺滑如桂圆汤，咽下后甘甜绵长、暖意十足。',
    waterTemp: '95°C',
    tempValue: 95,
    teaware: '白瓷盖碗 / 陶壶',
    steepTime: '15–30 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '温杯洁具，投入 4–5 克正山小种干茶，轻嗅松烟桂圆复合香气。',
      '以 95°C 热水高冲激发茶香，首泡 15 秒出汤，避免高温久闷失甜。',
      '前 5 泡茶汤醇厚饱满，之后每泡顺延 10 秒，冷后仍甘甜不涩。'
    ],
    drinkingAdvice: '雨雪寒凉天气或夜间阅读时饮用极富氛围感；喜爱烟熏威士忌风味的饮家尤为钟爱。',
    caffeine: '中',
    pairings: [
      {
        name: '70% 黑巧克力布朗尼',
        type: '西式烘焙',
        flavorTag: '浓醇可可',
        principle: '烟熏可可绝配',
        reason: '松烟焙香与黑巧克力的微苦烘焙可可韵味相互放大，桂圆甜汤又能温和平衡布朗尼的浓密厚重。'
      }
    ]
  },
  {
    id: 'darjeeling-first-flush',
    name: '大吉岭春摘',
    enName: 'Darjeeling First Flush',
    category: '红茶',
    region: '南亚',
    origin: '印度 · 西孟加拉邦喜马拉雅南麓大吉岭',
    liquorColor: '#E1BC58',
    liquorRim: '#F5E4AE',
    liquorName: '香槟金黄',
    appearance: '素有「茶中香槟」之称，春摘轻发酵，条索绿褐相间并夹带银白芽尖。',
    aroma: '精致通透的麝香葡萄（Muscatel）果香、白桃与春日白花清芳。',
    tasteProfile: ['花香', '果蜜', '清鲜'],
    tasteDesc: '茶汤轻盈鲜活，带香槟般细腻明快的收敛感与清甜回韵，适合纯饮细赏。',
    waterTemp: '85–90°C',
    tempValue: 88,
    teaware: '透明玻璃茶壶 / 白瓷茶壶',
    steepTime: '2.5–3 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '用热水温热玻璃壶，按 3 克茶配 250ml 水的比例投茶。',
      '注入 88°C 热水，盖壶盖静待茶叶舒展翻滚（Jumping），精准浸泡 2.5–3 分钟。',
      '滤出茶汤纯饮，不建议加奶或糖，以免掩盖细腻的麝香葡萄与白花香。'
    ],
    drinkingAdvice: '最宜阳光明媚的午后纯饮；春摘偏清新花果，若偏爱浓醇果蜜可选夏摘（Second Flush）。',
    caffeine: '中',
    pairings: [
      {
        name: '法式清新柠檬挞',
        type: '西式烘焙',
        flavorTag: '果酸清新',
        principle: '明亮果韵共振',
        reason: '柠檬凝乳的明亮酸甜与大吉岭春摘的麝香葡萄及香槟质感相映成趣，酥脆挞底则补充了轻盈茶汤的醇厚层次。'
      },
      {
        name: '树莓拿破仑千层',
        type: '西式烘焙',
        flavorTag: '果酸清新',
        principle: '轻盈解腻',
        reason: '清扬收敛的茶汤恰好切开卡仕达奶油与酥皮的甜润，突显莓果鲜香。'
      }
    ]
  },
  {
    id: 'assam-black',
    name: '阿萨姆浓醇红茶',
    enName: 'Assam Orthodox / CTC',
    category: '红茶',
    region: '南亚',
    origin: '印度 · 东北部阿萨姆邦布拉马普特拉河谷',
    liquorColor: '#9E3219',
    liquorRim: '#DF8B72',
    liquorName: '浓艳琥珀红',
    appearance: '条索厚实深褐，常带金黄色芽毫（Golden Tips）；碎茶（CTC）则呈紧实深褐颗粒。',
    aroma: '浓郁饱满的麦芽香、焦糖甜香与淡淡熟干果气息。',
    tasteProfile: ['醇厚', '甘甜'],
    tasteDesc: '茶体强劲厚实、口感饱满浓烈，单宁感明快，与鲜奶融合后丝滑醇香而不失茶骨。',
    waterTemp: '95–100°C',
    tempValue: 98,
    teaware: '厚壁瓷壶 / 奶锅（煮奶茶用）',
    steepTime: '浸泡 3–4 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '纯饮或英式奶茶：温壶后取 3–4 克阿萨姆红茶配 250ml 沸水，加盖闷泡 3.5 分钟。',
      '滤出浓亮茶汤，可直接品饮麦芽浓香，或加入 1/4 温热全脂鲜奶制成经典阿萨姆奶茶。',
      '若配早餐，搭配一茶匙蜂蜜或红糖风味尤为醇厚。'
    ],
    drinkingAdvice: '极佳的晨间唤醒茶（英式早餐茶核心基底），提神效果显著；胃寒者加奶饮用更为温和。',
    caffeine: '高',
    pairings: [
      {
        name: '焦糖肉桂卷',
        type: '西式烘焙',
        flavorTag: '坚果焦糖',
        principle: '浓醇抗衡',
        reason: '阿萨姆强劲的麦芽茶体与明快收敛感，能稳稳接住肉桂卷厚重的焦糖糖霜与黄油香气，绝不会被甜点盖过风头。'
      }
    ]
  },
  {
    id: 'ceylon-uva',
    name: '锡兰乌瓦红茶',
    enName: 'Ceylon Uva Highland',
    category: '红茶',
    region: '南亚',
    origin: '斯里兰卡 · 东部乌瓦省高海拔茶区',
    liquorColor: '#BC3B20',
    liquorRim: '#EB9D7D',
    liquorName: '明亮红橙带金圈',
    appearance: '条索细碎匀齐、色泽乌润，高地季风造就世界三大高香红茶之一的鲜明个性。',
    aroma: '独特的清凉铃兰花香与微带薄荷感的「乌瓦季风香」。',
    tasteProfile: ['花香', '辛香/薄荷', '醇厚'],
    tasteDesc: '入口清爽明快、鲜爽度高，带清凉薄荷回韵与俐落收敛感，冷热饮皆表现出色。',
    waterTemp: '95–100°C',
    tempValue: 96,
    teaware: '圆腹骨瓷茶壶',
    steepTime: '3 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '温热骨瓷茶壶，按 3 克茶配 250ml 水投入锡兰乌瓦红茶。',
      '注入 96°C 沸水促使茶叶充分对流，加盖闷泡约 3 分钟。',
      '滤入白瓷杯可见杯缘闪耀「黄金光环（Golden Ring）」，适合清饮、加柠檬片或调奶茶。'
    ],
    drinkingAdvice: '午后困倦时提神绝佳；夏季制成冰柠红茶时，乌瓦茶汤依然澄澈清亮、香气穿透力极强。',
    caffeine: '高',
    pairings: [
      {
        name: '糖渍香橙磅蛋糕',
        type: '西式烘焙',
        flavorTag: '果酸清新',
        principle: '柑橘提亮',
        reason: '磅蛋糕绵密丰润的黄油质地与香橙皮清香，恰好被乌瓦红茶的铃兰薄荷韵与明快收敛感轻巧点亮，清爽无比。'
      }
    ]
  },
  {
    id: 'ripe-puerh',
    name: '云南普洱熟茶',
    enName: 'Yunnan Ripe Pu-erh (Shou)',
    category: '黑茶',
    region: '中国大陆',
    origin: '中国 · 云南西双版纳勐海产区',
    liquorColor: '#6D2414',
    liquorRim: '#BC7158',
    liquorName: '宝石红浓',
    appearance: '紧压饼茶或散茶，条索肥壮褐红间金毫，经人工渥堆后发酵与干仓陈化而成。',
    aroma: '沉稳醇和的陈木香、糯米香与熟红枣甜韵，干净无杂味。',
    tasteProfile: ['醇厚', '甘甜'],
    tasteDesc: '汤感宛如米汤般稠滑绵密，温润柔和、毫无苦涩，入腹暖胃舒坦，甜韵悠长。',
    waterTemp: '100°C',
    tempValue: 100,
    teaware: '紫砂壶 / 盖碗 / 陶壶',
    steepTime: '功夫泡 15–30 秒',
    brewMethod: '功夫冲泡',
    brewSteps: [
      '撬取 7 克普洱熟茶投入紫砂壶，用 100°C 沸水快速润茶 2 遍（各 5 秒）洗去陈尘并唤醒茶味。',
      '首泡至第 5 泡约 10–20 秒出汤，茶汤红浓透亮、丝滑如绸。',
      '10 泡后叶底仍富甘甜，可转入陶壶加水煮饮 3 分钟，米汤糯香更浓。'
    ],
    drinkingAdvice: '性温养胃、极佳解腻，适合大餐之后、寒凉季节及脾胃偏弱者日常饮用；温和不伤胃。',
    caffeine: '低',
    pairings: [
      {
        name: '云南宣威云腿月饼',
        type: '咸香茶点',
        flavorTag: '咸甜平衡',
        principle: '绝佳解腻组合',
        reason: '油润咸鲜的火腿丁配蜂蜜白糖酥皮，遇上醇厚红浓的普洱熟茶，不仅瞬间化油解腻，更能激发茶汤中深层的枣香甜韵。'
      },
      {
        name: '现烤玫瑰鲜花饼',
        type: '中式糕点',
        flavorTag: '清甜花香',
        principle: '云茶滇点绝配',
        reason: '滇产玫瑰花馅的浓甜花香与熟普温润陈韵在口中交汇，相辅相成。'
      }
    ]
  },
  {
    id: 'anhua-fuzhuan',
    name: '安化茯砖茶',
    enName: 'Anhua Fuzhuan Dark Tea',
    category: '黑茶',
    region: '中国大陆',
    origin: '中国 · 湖南益阳安化',
    liquorColor: '#9D481A',
    liquorRim: '#D89668',
    liquorName: '橙黄红亮',
    appearance: '砖面平整黑褐，掰开可见砖内茂盛分布着金黄色「金花」（冠突散囊菌），为安化茯砖独有珍品特征。',
    aroma: '清新独特的「菌花香」、淡淡木质松烟与陈年甜香。',
    tasteProfile: ['醇厚', '甘甜'],
    tasteDesc: '滋味甘醇顺滑，微带木质清甜，回甘明净，长期饮用助消化、解油腻。',
    waterTemp: '100°C',
    tempValue: 100,
    teaware: '陶壶 / 玻璃煮茶壶 / 飘逸杯',
    steepTime: '煮饮 3–5 分钟',
    brewMethod: '煮茶/煎煮',
    brewSteps: [
      '撬取 8 克金花茂盛的茯砖茶块，用沸水快速淋洗一遍。',
      '注入约 700ml 清水大火煮沸，转小火继续慢煮 3–5 分钟，令菌花香充分释放。',
      '关火静置片刻过滤分饮，亦可按西北习惯加入少量鲜奶与微盐煮成醇香咸奶茶。'
    ],
    drinkingAdvice: '非常适合配肉食、火锅等丰盛餐后饮用，亦适合秋冬居家煮一壶与家人分享。',
    caffeine: '低',
    pairings: [
      {
        name: '桂花核桃仁切糕',
        type: '中式糕点',
        flavorTag: '坚果焦糖',
        principle: '解腻增香',
        reason: '扎实香浓的坚果与麦芽切糕配热腾腾的茯砖茶，木质菌花香轻巧带走甜腻与坚果油感，越嚼越醇。'
      }
    ]
  },
  {
    id: 'jasmine-dragon-pearls',
    name: '福州茉莉龙珠',
    enName: 'Fuzhou Jasmine Dragon Pearls',
    category: '花茶与调香',
    region: '中国大陆',
    origin: '中国 · 福建福州（传统七窖工艺）',
    liquorColor: '#DCE29B',
    liquorRim: '#F2F5D1',
    liquorName: '黄绿清澈',
    appearance: '选用早春嫩芽揉制成紧实圆润珍珠状，白毫隐现，经新鲜伏天茉莉花反复多次窖制吸香。',
    aroma: '鲜灵清透的夏夜茉莉花香，冰糖甜韵自然融于茶骨，香而不腻。',
    tasteProfile: ['花香', '清鲜', '甘甜'],
    tasteDesc: '茶汤清鲜甜润，入口满嘴鲜活花香，鲜爽度与冰糖甜感并存，回甘舒爽。',
    waterTemp: '80–85°C',
    tempValue: 82,
    teaware: '高身透明玻璃杯 / 白瓷盖碗',
    steepTime: '45–60 秒',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '取 5–6 颗茉莉龙珠（约 3–4 克）放入透明玻璃杯或盖碗。',
      '注入 82°C 温水，观赏圆珠在水中缓缓舒展绽放为朵朵嫩芽。',
      '浸泡约 50 秒即可出汤品饮；夏季用矿泉水冷泡 6 小时，花香更是清冽迷人。'
    ],
    drinkingAdvice: '舒缓情绪、怡神解乏之佳饮，适合午后工作间隙或餐后清新口气；忌高温闷泡以免茶汤变苦。',
    caffeine: '中',
    pairings: [
      {
        name: '椰蓉红豆糯米糍',
        type: '中式糕点',
        flavorTag: '清甜软糯',
        principle: '清甜花韵交融',
        reason: '细腻红豆沙与清爽椰丝的柔和甜味，能托举起茉莉龙珠鲜灵通透的花香，茶汤则让软糯外皮变得轻盈爽口。'
      }
    ]
  },
  {
    id: 'earl-grey',
    name: '英式伯爵茶',
    enName: 'Classic Earl Grey',
    category: '花茶与调香',
    region: '欧洲',
    origin: '英国（红茶基底拼配意大利卡拉布里亚佛手柑精油）',
    liquorColor: '#B34321',
    liquorRim: '#E79F82',
    liquorName: '透亮琥珀红',
    appearance: '优质红茶条索乌黑匀整，经典版本常点缀蓝色矢车菊花瓣，赏心悦目。',
    aroma: '明快优雅的佛手柑（Bergamot）柑橘果皮清香，清新醒神、辨识度极高。',
    tasteProfile: ['花香', '果蜜', '醇厚'],
    tasteDesc: '红茶醇和基底之上跃动着清爽柑橘芬芳，收口利落干净，纯饮或制「伦敦雾」拿铁皆迷人。',
    waterTemp: '95°C',
    tempValue: 95,
    teaware: '英式骨瓷茶壶 / 马克滤茶杯',
    steepTime: '3–4 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '温热骨瓷茶壶，投入 3 克伯爵茶，注入 250ml 95°C 热水。',
      '加盖焖泡 3 分钟滤出茶汤，避免过度浸泡导致单宁偏涩。',
      '纯饮可赏佛手柑清香，或加一滴香草糖浆与绵密热奶泡制成「伦敦雾（London Fog）」。'
    ],
    drinkingAdvice: '午后阅读与聚会常青款，柑橘精油芳香极易提振心情；也可冷藏制成香气迷人的伯爵冷泡茶。',
    caffeine: '中',
    pairings: [
      {
        name: '维多利亚海绵蛋糕',
        type: '西式烘焙',
        flavorTag: '奶香果甜',
        principle: '柑橘提鲜解腻',
        reason: '蓬松黄油海绵夹覆盆子果酱与淡奶油，伯爵茶优雅的佛手柑清香能轻盈提亮莓果酸甜，避免奶油产生甜腻感。'
      },
      {
        name: '伯爵红茶黄油曲奇',
        type: '西式烘焙',
        flavorTag: '奶香酥甜',
        principle: '同源香气共鸣',
        reason: '酥脆黄油曲奇中的柑橘茶香与热茶杯中香气层层呼应，纯粹和谐。'
      }
    ]
  },
  {
    id: 'masala-chai',
    name: '印度玛萨拉香料奶茶',
    enName: 'Indian Masala Chai',
    category: '草本与地域特色',
    region: '南亚',
    origin: '印度 · 全境传统街头与家庭茶饮',
    liquorColor: '#C58A54',
    liquorRim: '#E8C5A2',
    liquorName: '暖焦糖奶色',
    appearance: '浓厚阿萨姆红茶碎（CTC）配绿豆蔻、肉桂皮、丁香、黑胡椒与鲜姜片同煮。',
    aroma: '炽热温暖的复合辛香料芬芳、姜香与醇厚焦糖奶香扑鼻而来。',
    tasteProfile: ['辛香/薄荷', '醇厚', '甘甜'],
    tasteDesc: '入口丝滑浓稠，奶香甜润中迸发温热辛香，饮后全身暖融融、精神焕发。',
    waterTemp: '100°C（沸煮）',
    tempValue: 100,
    teaware: '厚底小奶锅（Saucepan）+ 细密滤网',
    steepTime: '煮制 5–8 分钟',
    brewMethod: '煮茶/煎煮',
    brewSteps: [
      '将 2 颗拍裂绿豆蔻、1 小段肉桂、2 片鲜姜与 2 粒丁香放入 200ml 清水中大火煮沸 2 分钟出香。',
      '加入 2 茶匙阿萨姆 CTC 红茶碎，中火滚煮 2 分钟至茶汤深浓。',
      '倒入 200ml 全脂鲜奶与适量红糖/蔗糖，再次煮沸翻滚 1–2 分钟，滤去香料茶渣趁热享用。'
    ],
    drinkingAdvice: '清晨驱寒、雨天午后或秋冬能量补给绝佳；香料比例可随喜好自由增减，素食者可用燕麦奶替代。',
    caffeine: '中',
    pairings: [
      {
        name: '开心果玫瑰黄油酥饼',
        type: '异域甜点',
        flavorTag: '坚果焦糖',
        principle: '坚果辛香绝配',
        reason: '酥脆坚果饼干蘸取一口温热辛香的玛萨拉奶茶，开心果油香与豆蔻肉桂碰撞出极富层次的南亚风情。'
      },
      {
        name: '肉桂胡萝卜核桃蛋糕',
        type: '西式烘焙',
        flavorTag: '坚果焦糖',
        principle: '香料温暖呼应',
        reason: '蛋糕中的肉桂、核桃与微酸奶油奶酪霜，和香料奶茶的温热奶感无缝契合。'
      }
    ]
  },
  {
    id: 'moroccan-mint',
    name: '摩洛哥薄荷绿茶',
    enName: 'Moroccan Mint Tea (Atay)',
    category: '草本与地域特色',
    region: '非洲与中东',
    origin: '摩洛哥 · 北非马格里布地区',
    liquorColor: '#C5B84B',
    liquorRim: '#E9E2A0',
    liquorName: '金绿透亮',
    appearance: '选用中国平水珠茶（Gunpowder Green）为基底，搭配大把新鲜留兰香薄荷叶与方糖冲泡。',
    aroma: '沁人心脾的清凉鲜薄荷香气与绿茶微烘青韵，热情明朗。',
    tasteProfile: ['辛香/薄荷', '清鲜', '甘甜'],
    tasteDesc: '清凉甘甜、茶味鲜明，高冲落杯激起细腻绵密泡沫，入口生津振奋、极具北非待客仪式感。',
    waterTemp: '95–100°C',
    tempValue: 96,
    teaware: '银质摩洛哥长嘴茶壶（Berrad）+ 彩绘玻璃杯',
    steepTime: '焖泡 3–5 分钟',
    brewMethod: '特色传统冲法',
    brewSteps: [
      '茶壶中放入 2 茶匙珠茶，注入少量沸水摇晃 15 秒倒出（保留首道「茶魂」或滤去微尘）。',
      '塞入一大把洗净轻拍的新鲜薄荷叶与适量蔗糖，注满 96°C 热水，加盖焖泡 4 分钟。',
      '举高长嘴茶壶距杯口 20–30 厘米高冲拉茶，使茶汤充分融合氧气并在杯面形成细腻泡沫。'
    ],
    drinkingAdvice: '摩洛哥谚语称「第一杯如生命般温和，第二杯如爱情般浓烈，第三杯如微风般甘甜」；极宜午后消暑或餐后清口。',
    caffeine: '中',
    pairings: [
      {
        name: '蜂蜜开心果果仁蜜饼（Baklava）',
        type: '异域甜点',
        flavorTag: '坚果焦糖',
        principle: '清凉解甜',
        reason: '层层酥脆、浸满蜂蜜糖浆与坚果碎的果仁蜜饼甜度极高，摩洛哥薄荷绿茶的清凉薄荷感与珠茶微涩正好瞬间平衡浓甜。'
      }
    ]
  },
  {
    id: 'rooibos',
    name: '南非路易波士茶',
    enName: 'South African Rooibos',
    category: '草本与地域特色',
    region: '非洲与中东',
    origin: '南非 · 西开普省塞德伯格（Cederberg）山脉',
    liquorColor: '#B8421F',
    liquorRim: '#E89E82',
    liquorName: '红宝石琥珀色',
    appearance: '非传统山茶属，源自南非原生针叶灌木，发酵晒干后呈红棕色细针状，又称「南非国宝红茶」。',
    aroma: '温暖柔和的天然香草香、木质焦糖与淡淡蜂蜜甜韵。',
    tasteProfile: ['甘甜', '醇厚'],
    tasteDesc: '完全不含咖啡因且几乎零单宁，久泡亦不苦涩，茶汤顺滑甘甜、温润抚慰。',
    waterTemp: '100°C',
    tempValue: 100,
    teaware: '玻璃花茶壶 / 法压壶',
    steepTime: '浸泡 5–7 分钟',
    brewMethod: '杯泡/壶泡',
    brewSteps: [
      '取 4–5 克路易波士草本茶放入法压壶或滤网茶壶。',
      '注入 250ml 100°C 沸水，加盖充分浸泡 5–7 分钟释放丰盈抗氧化物质与香草木质甜香。',
      '纯饮温润，亦可加燕麦奶与少许肉桂做成无咖啡因红茶拿铁，或冰镇配橙片。'
    ],
    drinkingAdvice: '100% 天然无咖啡因，儿童、孕期人群及睡前想喝一杯暖茶的茶友均可安心享用。',
    caffeine: '无',
    pairings: [
      {
        name: '无花果燕麦全麦饼干',
        type: '西式烘焙',
        flavorTag: '坚果焦糖',
        principle: '自然谷物甜香',
        reason: '燕麦烘烤谷香与无花果干的自然果甜，和路易波士的香草木质甜香浑然一体，是一份轻盈无负担的晚间茶点。'
      }
    ]
  },
  {
    id: 'yerba-mate',
    name: '阿根廷马黛茶',
    enName: 'Argentine Yerba Mate',
    category: '草本与地域特色',
    region: '南美洲',
    origin: '阿根廷 · 米西奥内斯省 / 乌拉圭与巴拉圭流域',
    liquorColor: '#A9B854',
    liquorRim: '#D8E1A5',
    liquorName: '橄榄黄绿',
    appearance: '南美冬青属植物烘干陈化碎叶与嫩茶梗混合，色泽翠绿微黄，满含南美草原气息。',
    aroma: '鲜明爽朗的青草香、干草烟熏感与淡淡草本甘辛气息。',
    tasteProfile: ['清鲜', '焙火/烟熏'],
    tasteDesc: '初入口带鲜明草本微苦与活力烟熏感，随即转为干爽回甘，提神醒脑且饱腹解乏。',
    waterTemp: '70–80°C',
    tempValue: 75,
    teaware: '传统马黛葫芦杯（Mate）+ 金属滤网吸管（Bombilla）',
    steepTime: '即冲即吸 1–2 分钟',
    brewMethod: '特色传统冲法',
    brewSteps: [
      '在葫芦杯中装入约 1/2 至 2/3 容量的马黛茶，手掌捂住杯口倾斜摇晃，使茶叶聚向一侧形成斜坡。',
      '先向低处倒入少量常温水润湿底部茶叶，将金属吸管斜插入湿润处并固定不再搅动。',
      '沿吸管旁缓注 75°C 热水（切忌沸水烫苦），吸饮完毕后可反复续水 10 余次与好友传递共享。'
    ],
    drinkingAdvice: '南美国民日常能量饮品，天然咖啡因与可可碱提供平稳持久的专注力，适合晨间或运动前饮用。',
    caffeine: '高',
    pairings: [
      {
        name: '阿根廷焦糖牛奶夹心饼（Alfajores）',
        type: '异域甜点',
        flavorTag: '奶香浓郁',
        principle: '苦甜完美平衡',
        reason: '南美灵魂搭配：入口即化的玉米粉酥饼夹浓郁焦糖牛奶酱（Dulce de Leche）并滚满椰丝，马黛茶的爽冽草本微苦瞬间化解焦糖浓甜，令人欲罢不能。'
      }
    ]
  }
];
