const tripDays = [
  {
    day: 0,
    date: '1月30日',
    shortDate: '1/30',
    shortName: '出发',
    title: '北京—九江',
    subtitle: '晚上从北京丰台站乘 D327 次跨夜动卧前往九江。',
    badge: '出发夜',
    hotel: '火车卧铺',
    temperature: '',
    route: ['北京', '九江'],
    events: [
      ['上车前', '晚餐与随车准备', 'meal', '晚餐在上车前解决，车上准备简单零食等。'],
      ['19:54', '北京丰台站发车（D327 次动卧）', 'transport', '备选：D135 次动卧，19:48 发车，次日 06:41 抵达九江，具体以出票为准。'],
      ['06:47', '次日抵达九江站', 'transport']
    ]
  },
  {
    day: 1,
    date: '1月31日',
    shortDate: '1/31',
    shortName: '庐山',
    title: '九江—庐山中线｜美庐、会议旧址、抗战博物馆、芦林湖',
    subtitle: '上午步行串联人文景点，午餐后入住，下午参观庐山博物馆与芦林湖。',
    badge: '索道上山',
    hotel: '庐山大厦国际饭店（牯岭街店）｜两间秋韵复古大床房',
    temperature: '',
    route: ['九江', '美庐', '庐山会议旧址', '庐山抗战博物馆', '庐山博物馆', '芦林湖', '牯岭镇'],
    notice: '以下时间按 D327 到达时间估算。上午寄存行李，午餐后办理入住。',
    events: [
      ['06:47—07:05', '抵达九江站，出站、与接站司机会合', 'transport'],
      ['07:05—08:05', '乘五座舒适型轿车或 SUV 前往庐山交通索道下站', 'transport'],
      ['08:05—08:15', '乘索道上山', 'transport', '索道实际乘坐约 10 分钟，取票和候车时间另计。'],
      ['09:05—09:35', '前往庐山大厦国际饭店（牯岭街店），寄存行李', 'rest'],
      ['09:35—10:00', '步行前往美庐别墅', 'walk', '酒店寄存行李后出发，天气和体力允许时步行。'],
      ['10:00—11:00', '美庐别墅', 'sight', '参观别墅建筑和庐山近代历史。'],
      ['11:00—11:20', '步行前往庐山会议旧址', 'walk'],
      ['11:20—12:00', '庐山会议旧址', 'sight', '参观建筑和庐山近代历史。'],
      ['12:00—12:30', '庐山抗战博物馆（原庐山图书馆）', 'sight', '与会议旧址相邻，步行前往。'],
      ['12:30—13:30', '庐山大厦军官餐厅午餐', 'meal', '回酒店附近用餐'],
      ['13:30—14:00', '回酒店办理入住', 'rest'],
      ['14:00—14:30', '房间午休', 'rest'],
      ['14:30—14:50', '乘车前往庐山博物馆', 'transport'],
      ['15:00—16:00', '庐山博物馆', 'sight', '重点参观馆藏与庐山相关陈列。'],
      ['16:00—16:10', '步行前往芦林湖', 'walk'],
      ['16:10—16:50', '芦林湖短停', 'sight', '以湖边观景为主，不安排长距离环湖。'],
      ['16:50—17:05', '乘车前往牯岭镇', 'transport'],
      ['18:00—19:00', '牯岭镇晚餐', 'meal'],
      ['19:00以后', '牯岭镇自由活动，或回酒店休息', 'rest']
    ]
  },
  {
    day: 2,
    date: '2月1日',
    shortDate: '2/1',
    shortName: '湖畔',
    title: '庐山｜如琴湖、锦绣谷、仙人洞、大天池、电力大坝、庐山恋电影院',
    subtitle: '西线轻松游，锦绣谷只到入口观景，电力大坝往返悬索桥，晚上观影。',
    badge: '西线＋晚场电影',
    hotel: '庐山大厦国际饭店（牯岭街店）｜两间秋韵复古大床房',
    temperature: '',
    route: ['如琴湖', '花径', '锦绣谷入口', '仙人洞', '大天池', '电力大坝', '悬索桥', '庐山恋电影院'],
    notice: '不安排龙首崖和锦绣谷全程穿越；锦绣谷入口轻松观景，遇台阶原路返回。星龙索道以当天运营情况为准。',
    events: [
      ['09:00—09:30', '酒店早餐', 'meal'],
      ['09:30—10:00', '如琴湖', 'sight', '湖边短距离散步，不走完整环线。'],
      ['10:00—10:45', '花径', 'sight', '看完核心区域即可。'],
      ['10:45—11:15', '锦绣谷入口轻松观景', 'walk', '不走完整穿越线'],
      ['11:15—11:45', '乘观光车前往仙人洞', 'transport'],
      ['11:45—12:30', '仙人洞', 'sight'],
      ['12:30—12:50', '乘观光车前往大天池', 'transport'],
      ['12:50—13:50', '大天池', 'sight'],
      ['13:50—14:20', '乘观光车前往电力大坝', 'transport'],
      ['14:20—14:50', '电力大坝', 'sight'],
      ['14:50—15:10', '乘星龙索道前往悬索桥', 'transport', '以当天索道运营情况为准，停运时改由景区安排接驳。'],
      ['15:10—15:50', '悬索桥观景', 'sight'],
      ['15:50—16:10', '乘星龙索道返回电力大坝', 'transport'],
      ['16:10—16:40', '返回酒店休息', 'rest'],
      ['17:30—18:30', '牯岭镇晚餐', 'meal'],
      ['18:45—19:00', '步行前往庐山恋电影院', 'walk', '酒店与影院距离较近，若夜间下雨或父母疲劳，可改乘接驳车。'],
      ['19:00—20:30', '观看《庐山恋》', 'sight', '具体放映时间以影院当日公告为准。'],
      ['20:30—20:45', '返回酒店休息', 'rest']
    ]
  },
  {
    day: 3,
    date: '2月2日',
    shortDate: '2/2',
    shortName: '景德镇',
    title: '庐山—景德镇｜含鄱口',
    subtitle: '上午视天气游览含鄱口，下午抵达景德镇瓷都中心希尔顿欢朋酒店休息。',
    badge: '看天气出行',
    hotel: '景德镇瓷都中心希尔顿欢朋酒店｜两间豪华大床房',
    temperature: '',
    route: ['含鄱口', '下山', '景德镇'],
    notice: '若大风、冰冻、大雾或个人状态不好，含鄱口可直接取消，不安排替代徒步。',
    events: [
      ['08:30—09:00', '酒店早餐', 'meal'],
      ['09:00—09:20', '乘东线观光车前往含鄱口', 'transport'],
      ['09:20—10:15', '含鄱口观景', 'sight', '远眺鄱阳湖、五老峰与云海，天气不好可直接取消。'],
      ['10:15—10:35', '乘东线观光车返回酒店', 'transport'],
      ['10:35—10:50', '取行李、办理退房', 'rest'],
      ['10:50—11:30', '乘接驳车前往庐山交通索道站', 'transport'],
      ['11:30—12:30', '乘索道下山，或按排队情况提前午餐', 'transport'],
      ['12:30—13:00', '与司机会合', 'rest'],
      ['13:00—16:00', '包车前往景德镇，途中服务区休息', 'transport'],
      ['16:00—16:45', '入住景德镇瓷都中心希尔顿欢朋酒店', 'rest'],
      ['17:30—18:30', '晚餐', 'meal'],
      ['晚上', '视情况决定', 'rest']
    ]
  },
  {
    day: 4,
    date: '2月3日',
    shortDate: '2/3',
    shortName: '陶瓷',
    title: '景德镇｜古窑、中国陶瓷博物馆、陶溪川机动',
    subtitle: '古窑、博物馆与陶溪川，午间不回酒店。',
    badge: '晚间机动',
    hotel: '景德镇瓷都中心希尔顿欢朋酒店｜两间豪华大床房',
    temperature: '',
    route: ['古窑', '中国陶瓷博物馆', '陶溪川机动'],
    notice: '',
    events: [
      ['09:00—09:45', '酒店早餐', 'meal'],
      ['09:45—10:15', '打车前往古窑民俗博览区', 'transport'],
      ['10:15—12:45', '古窑民俗博览区', 'sight', '重点看传统制瓷工序、历代窑炉和工匠演示。有合适体验项目可参加。'],
      ['12:45—13:45', '古窑附近午餐', 'meal'],
      ['13:45—14:00', '打车前往中国陶瓷博物馆', 'transport'],
      ['14:00—16:00', '中国陶瓷博物馆', 'sight', '重点看陶瓷发展通史和精品馆藏，与上午古窑形成“制作工艺＋历史精品”的组合。'],
      ['16:00—16:15', '步行返回酒店', 'walk'],
      ['16:15—17:00', '房间休息', 'rest'],
      ['17:30—18:30', '晚餐', 'meal'],
      ['19:00—20:15', '视体力打车前往陶溪川', 'transport', '看老厂房改造后的文创街区、陶瓷工作室和设计小店；有市集再逛市集，没有则以建筑夜景为主。'],
      ['20:30', '打车返回酒店', 'transport']
    ]
  },
  {
    day: 5,
    date: '2月4日',
    shortDate: '2/4',
    shortName: '观鸟',
    title: '景德镇—余干—南昌｜观鸟、江豚湾',
    subtitle: '中午观鸟、傍晚观察江豚，早上稍晚出发。',
    badge: '全天包车',
    hotel: '南昌滕王阁美居江景酒店｜两间阁景大床房',
    temperature: '',
    route: ['景德镇', '余干插旗洲', '江豚湾', '南昌'],
    notice: '全天包车，行李随车。<strong>候鸟和江豚都是野生动物，不能保证一定看到。</strong>以观景平台附近短距离活动为主，不安排长时间沿堤徒步。',
    events: [
      ['08:30—09:00', '酒店早餐', 'meal'],
      ['09:00—11:30', '包车前往余干插旗洲，途中短停', 'transport'],
      ['11:30—12:30', '余干午餐、餐厅短休', 'meal'],
      ['12:30—14:00', '余干插旗洲（白鹤洲）观鸟', 'sight', '以岸边或合适观察点观看大群鸟类为主，不进入封闭草洲和鸟群觅食区。'],
      ['14:00—15:30', '包车前往江豚湾／康山大堤', 'transport'],
      ['15:30—16:00', '车上或江边短休', 'rest'],
      ['16:00—17:30', '江豚湾观察', 'sight', '江豚换气没有固定时间，不追逐、不投喂、不使用无人机。'],
      ['17:30—19:30', '包车前往南昌', 'transport'],
      ['19:30—20:00', '入住南昌滕王阁美居江景酒店', 'rest'],
      ['20:00—21:00', '晚餐', 'meal']
    ]
  },
  {
    day: 6,
    date: '2月5日 · 除夕',
    shortDate: '2/5',
    shortName: '除夕',
    title: '滕王阁、八一广场、八一起义纪念馆',
    subtitle: '八一起义纪念馆为核心，八一广场只做辅助短停。',
    badge: '除夕',
    hotel: '南昌滕王阁美居江景酒店｜两间阁景大床房',
    temperature: '',
    route: ['滕王阁', '八一广场', '八一起义纪念馆'],
    notice: '已预约09:30 在滕王阁东门集合，讲解游览共 2 小时。',
    events: [
      ['08:45—09:15', '酒店早餐', 'meal'],
      ['09:15—09:30', '步行前往滕王阁东门', 'walk'],
      ['09:30—11:30', '滕王阁（含讲解服务）', 'sight', '09:30 在滕王阁东门集合，讲解游览共 2 小时。'],
      ['11:45—12:00', '打车前往八一广场', 'transport'],
      ['12:00—12:30', '八一广场、八一起义纪念塔短停', 'sight'],
      ['12:30—12:45', '步行前往八一起义纪念馆', 'walk'],
      ['12:45—13:45', '午餐', 'meal'],
      ['13:45—15:00', '八一起义纪念馆', 'sight', '重点看总指挥部旧址和八一起义历史陈列。'],
      ['15:00—15:15', '步行返回酒店', 'walk'],
      ['15:15—16:00', '房间午休', 'rest'],
      ['16:30—18:00', '提前年夜饭', 'meal'],
      ['18:30以后', '回酒店休息，不再安排夜间活动', 'rest']
    ]
  },
  {
    day: 7,
    date: '2月6日 · 初一',
    shortDate: '2/6',
    shortName: '烟花',
    title: '江西省博物馆、万寿宫、酒店烟花',
    subtitle: '省博、万寿宫与酒店烟花为主，登船仅作备选。',
    badge: '初一',
    hotel: '南昌滕王阁美居江景酒店｜两间阁景大床房',
    temperature: '',
    route: ['江西省博物馆', '万寿宫历史文化街区', '酒店烟花'],
    notice: '优先在酒店观看烟花；若酒店视野或安排不合适，再按船方通知选择秋水广场码头登船。',
    events: [
      ['09:30—10:00', '酒店早餐', 'meal'],
      ['10:00—10:30', '打车前往江西省博物馆', 'transport'],
      ['10:30—12:30', '江西省博物馆', 'sight', '按预约时段入馆，重点看江西历史文化、陶瓷和代表性文物。'],
      ['12:30—13:00', '打车前往万寿宫历史文化街区', 'transport'],
      ['13:00—16:00', '万寿宫历史文化街区，午餐、逛老街并提前简餐', 'sight'],
      ['16:00—16:15', '打车返回酒店', 'transport'],
      ['16:15—16:45', '确认酒店观景点、视野和保暖衣物', 'rest'],
      ['晚间', '在酒店江景房或酒店推荐观景点看烟花', 'sight', '优先在酒店观看，减少夜间往返。'],
      ['备选', '若酒店视野不理想，按船方通知打车前往秋水广场码头登船看烟花', 'transport', '以船方集合时间为准，不影响返程。'],
      ['返航后', '若选择登船，打车或地铁返回酒店', 'transport']
    ]
  },
  {
    day: 8,
    date: '2月7日 · 初二',
    shortDate: '2/7',
    shortName: '海昏侯',
    title: '海昏侯、汪山土库—南昌站｜D68',
    subtitle: '直接退房，行李随包车，游完后前往南昌站乘 D68 返京。',
    badge: '初二 · 返程',
    hotel: 'D68 次列车卧铺',
    temperature: '',
    route: ['海昏侯国遗址', '汪山土库', '南昌站'],
    notice: '当天不再返回南昌酒店。包车路线为酒店—海昏侯—汪山土库—南昌站；汪山土库最迟 16:00 离开。注意前往<strong>南昌站</strong>，不是南昌西站或南昌东站。',
    events: [
      ['09:00—09:30', '酒店早餐', 'meal'],
      ['09:30—10:15', '整理行李、办理退房', 'rest', '行李随包车，不再返回南昌酒店。'],
      ['10:30—11:30', '包车前往海昏侯国遗址', 'transport'],
      ['11:30—13:30', '海昏侯国遗址', 'sight'],
      ['13:30—14:00', '提前午餐，尽量简餐', 'meal', '减少春节等位风险，避免耽误后续行程。'],
      ['14:00—14:15', '前往汪山土库', 'transport'],
      ['14:15—15:30', '汪山土库', 'sight'],
      ['15:30—16:45', '包车前往南昌站', 'transport', '正常情况下约 16:30—17:30 抵达，最迟不超过 16:00 离开汪山土库。'],
      ['16:45—18:00', '南昌站附近提前晚餐，或准备简餐带上列车', 'meal'],
      ['18:00—18:15', '进站、安检', 'rest'],
      ['18:15—19:38', '候车、检票', 'rest'],
      ['19:38', '南昌站发车（D68 次动卧）', 'transport', '预计次日 07:38 抵达北京丰台站，实际时刻和卧铺席别以出票为准。']
    ]
  },
  {
    day: 9,
    date: '2月8日 · 初三',
    shortDate: '2/8',
    shortName: '返京',
    title: 'D68 次动卧—北京丰台',
    subtitle: '早晨抵达北京丰台站，当天不再安排其他活动。',
    badge: '初三 · 抵京',
    hotel: '',
    temperature: '',
    route: ['D68 次列车', '北京丰台站'],
    notice: '',
    events: [
      ['07:38', '抵达北京丰台站', 'transport'],
      ['07:38以后', '出站、返回家中休息', 'rest']
    ]
  }
];

const dayOverviewMeta = {
  0: { lunar: '腊月廿三', city: '北京' },
  1: { lunar: '腊月廿四', city: '庐山' },
  2: { lunar: '腊月廿五', city: '庐山' },
  3: { lunar: '腊月廿六', city: '景德镇' },
  4: { lunar: '腊月廿七', city: '景德镇' },
  5: { lunar: '腊月廿八', city: '南昌' },
  6: { lunar: '腊月廿九', city: '南昌' },
  7: { lunar: '正月初一', city: '南昌' },
  8: { lunar: '正月初二', city: '南昌' },
  9: { lunar: '正月初三', city: '北京' }
};

const dayOverviewStops = {
  1: ['庐山'],
  2: ['庐山'],
  3: ['庐山', '景德镇'],
  4: ['古窑', '中国陶瓷博物馆', '陶溪川'],
  5: ['余干插旗洲', '江豚湾'],
  6: ['滕王阁', '八一起义纪念馆'],
  7: ['江西省博物馆', '万寿宫'],
  8: ['海昏侯国遗址', '汪山土库']
};

const dayPhotos = {
  1: { file: 'meilu', label: '庐山 · 美庐' },
  2: { file: 'ruqin', label: '庐山 · 如琴湖' },
  3: { file: 'hanpokou', label: '庐山 · 含鄱口' },
  4: { file: 'guyao', label: '景德镇 · 古窑' },
  5: { file: 'poyang', label: '鄱阳湖 · 候鸟' },
  6: { file: 'tengwang', label: '南昌 · 滕王阁' },
  7: { file: 'qiushui', label: '南昌 · 秋水广场' },
  8: { file: 'haihun', label: '海昏侯遗址出土文物' }
};

const dayHighlights = {
  1: [
    { name: '美庐别墅', note: '看名人故居、别墅建筑和庐山近代历史。', image: 'meilu' },
    { name: '庐山会议旧址', note: '看大礼堂、会议陈列与历史影像。', image: 'conference' },
    { name: '庐山抗战博物馆', note: '看庐山抗战史料与原图书馆建筑。', image: 'kangzhan' },
    { name: '庐山博物馆', note: '看庐山自然、人文与代表性馆藏。', image: 'museum' },
    { name: '芦林湖', note: '看湖面、山林倒影，适合短时间安静散步。', image: 'lulin' }
  ],
  2: [
    { name: '如琴湖', note: '看湖形、山林倒影和湖边平缓步道。', image: 'ruqin' },
    { name: '花径', note: '看白居易草堂、花木与诗意园林。', image: '' },
    { name: '锦绣谷入口', note: '看峡谷、奇石和险峰风光，不深入穿越。', image: 'brocade' },
    { name: '仙人洞', note: '看天然岩洞、摩崖石刻与御碑亭。', image: 'cave' },
    { name: '大天池', note: '看天池寺遗址、古塔与山间景致。', image: '' },
    { name: '电力大坝', note: '看大坝建筑和周边峡谷景观。', image: '' },
    { name: '悬索桥', note: '看铁船峰、峡谷和悬索桥景。', image: '' },
    { name: '庐山恋电影院', note: '在老教堂建筑里看《庐山恋》。', image: 'cinema' }
  ],
  3: [
    { name: '含鄱口', note: '远眺鄱阳湖、五老峰与云海，天气不好可直接取消。', image: 'hanpokou' }
  ],
  4: [
    { name: '古窑民俗博览区', note: '看传统制瓷工序、历代窑炉和工匠演示。', image: 'guyao' },
    { name: '中国陶瓷博物馆', note: '看陶瓷发展通史与精品馆藏。', image: 'porcelain' },
    { name: '陶溪川', note: '看老厂房改造后的文创街区、陶瓷工作室、设计小店和建筑夜景；市集视当天活动安排。', image: 'taoxichuan' }
  ],
  5: [
    { name: '余干插旗洲', note: '在合适观察点看大群候鸟和湿地，不进入封闭草洲。', image: 'poyang' },
    { name: '江豚湾', note: '观察江豚和湿地生态，不追逐、不投喂、不使用无人机。', image: '' }
  ],
  6: [
    { name: '滕王阁', note: '看名楼建筑、赣江景观和《滕王阁序》相关文化。', image: 'tengwang' },
    { name: '八一广场', note: '短停看八一起义纪念塔与城市景观。', image: '' },
    { name: '八一起义纪念馆', note: '看总指挥部旧址和八一起义历史陈列。', image: 'uprising' }
  ],
  7: [
    { name: '江西省博物馆', note: '重点看江西历史文化、陶瓷和代表性文物。', image: 'jiangxi-museum' },
    { name: '万寿宫历史文化街区', note: '逛老街、看历史建筑、文创小店，顺便吃晚餐或简餐。', image: 'wanshougong' },
    { name: '秋水广场码头', note: '按船方要求提前登船，观看赣江烟花。', image: 'qiushui' }
  ],
  8: [
    { name: '海昏侯国遗址', note: '看汉代遗址、出土文物和具有代表性的金器。', image: 'haihun' },
    { name: '汪山土库', note: '看清代程氏家族宅邸、青砖建筑、天井庭院和木雕细节。', image: '' }
  ]
};

const spotLevels = {
  '美庐别墅': '轻松',
  '庐山会议旧址': '轻松',
  '庐山抗战博物馆': '轻松',
  '庐山博物馆': '轻松',
  '芦林湖': '轻松',
  '如琴湖': '轻松',
  '花径': '轻松',
  '锦绣谷入口': '较低',
  '仙人洞': '中等',
  '大天池': '中等',
  '电力大坝': '轻松',
  '悬索桥': '较低',
  '庐山恋电影院': '轻松',
  '含鄱口': '较低',
  '景德镇': '轻松',
  '古窑民俗博览区': '中等',
  '中国陶瓷博物馆': '轻松',
  '陶溪川': '轻松',
  '余干插旗洲': '较低',
  '江豚湾': '较低',
  '滕王阁': '中等',
  '八一广场': '轻松',
  '八一起义纪念馆': '轻松',
  '江西省博物馆': '轻松',
  '万寿宫历史文化街区': '轻松',
  '秋水广场码头': '较低',
  '海昏侯国遗址': '中等',
  '汪山土库': '较低'
};

const travelInfo = {
  4: {
    '打车前往古窑民俗博览区': { mode: '打车', distance: '约 6 公里', duration: '约 20 分钟' },
    '打车返回酒店': { mode: '打车', distance: '约 6 公里', duration: '约 20 分钟' },
    '打车前往中国陶瓷博物馆': { mode: '打车', distance: '约 5 公里', duration: '约 15 分钟' },
    '步行返回酒店': { mode: '步行', distance: '约 1 公里', duration: '约 15 分钟' },
    '步行前往中国陶瓷博物馆': { mode: '步行', distance: '约 1 公里', duration: '约 15 分钟' },
    '视体力打车前往陶溪川': { mode: '打车', distance: '约 5 公里', duration: '约 15 分钟' }
  },
  0: {
    '乘五座舒适型轿车或 SUV 前往庐山交通索道下站': { mode: '五座舒适型轿车或 SUV', distance: '约 40 公里', duration: '约 1 小时' },
    '北京丰台站发车（D327 次动卧）': { mode: 'D327 次动卧', distance: '约 1300 公里', duration: '约 10 小时 53 分钟' }
  },
  1: {
    '步行前往美庐别墅': { mode: '步行', distance: '约 1 公里', duration: '约 25 分钟' },
    '步行前往庐山会议旧址': { mode: '步行', distance: '约 1 公里', duration: '约 20 分钟' },
    '乘车前往庐山博物馆': { mode: '接驳车', distance: '约 3 公里', duration: '约 20 分钟' },
    '步行前往芦林湖': { mode: '步行', distance: '约 500 米', duration: '约 10 分钟' },
    '乘车前往牯岭镇': { mode: '接驳车', distance: '约 3 公里', duration: '约 15 分钟' },
    '乘索道上山': { mode: '庐山交通索道', distance: '', duration: '约 10 分钟' }
  },
  2: {
    '步行前往庐山恋电影院': { mode: '步行', distance: '约 280 米', duration: '约 15 分钟' },
    '返回酒店休息': { mode: '步行或接驳车', distance: '约 280 米', duration: '约 15 分钟' }
  },
  3: {
    '乘东线观光车前往含鄱口': { mode: '东线观光车', distance: '约 7 公里', duration: '约 20 分钟' },
    '乘东线观光车返回酒店': { mode: '东线观光车', distance: '约 7 公里', duration: '约 20 分钟' },
    '乘接驳车前往庐山交通索道站': { mode: '接驳车', distance: '约 10 公里', duration: '约 40 分钟' },
    '乘索道下山，或按排队情况提前午餐': { mode: '庐山交通索道', distance: '', duration: '乘坐约 10 分钟，另预留排队时间' },
    '包车前往景德镇，途中服务区休息': { mode: '包车', distance: '约 150 公里', duration: '约 3 小时' }
  },
  5: {
    '包车前往余干插旗洲，途中短停': { mode: '包车', distance: '约 130 公里', duration: '约 2 小时' },
    '包车前往江豚湾／康山大堤': { mode: '包车', distance: '约 40 公里', duration: '约 1 小时' },
    '包车前往南昌': { mode: '包车', distance: '约 100 公里', duration: '约 2 小时' }
  },
  6: {
    '步行前往滕王阁东门': { mode: '步行', distance: '约 500 米', duration: '约 15 分钟' },
    '打车前往八一广场': { mode: '打车', distance: '约 4 公里', duration: '约 15 分钟' },
    '步行前往八一起义纪念馆': { mode: '步行', distance: '约 1 公里', duration: '约 15 分钟' },
    '步行返回酒店': { mode: '步行', distance: '约 1 公里', duration: '约 15 分钟' }
  },
  7: {
    '打车前往江西省博物馆': { mode: '打车', distance: '约 10 公里', duration: '约 25 分钟' },
    '打车返回酒店或途中午餐': { mode: '打车', distance: '约 10 公里', duration: '约 25 分钟' },
    '按船方通知打车前往秋水广场码头登船看烟花': { mode: '打车', distance: '约 5 公里', duration: '约 15 分钟' },
    '打车前往万寿宫历史文化街区': { mode: '打车', distance: '约 3 公里', duration: '约 10 分钟' },
    '打车返回酒店': { mode: '打车', distance: '约 3 公里', duration: '约 10 分钟' },
    '若选择登船，打车或地铁返回酒店': { mode: '打车或地铁', distance: '以实际停靠码头为准', duration: '以船方安排为准' }
  },
  8: {
    '包车前往海昏侯国遗址': { mode: '包车', distance: '约 45 公里', duration: '约 1 小时' },
    '前往汪山土库': { mode: '包车', distance: '约 3 公里', duration: '约 15 分钟' },
    '包车前往南昌站': { mode: '包车', distance: '约 50 公里', duration: '约 1 小时 15 分钟' },
    '南昌站发车（D68 次动卧）': { mode: 'D68 次动卧', distance: '南昌站 → 北京丰台站', duration: '约 12 小时' }
  }
};

const kindInfo = {
  transport: { icon: 'car', label: '交通' },
  meal: { icon: 'food', label: '用餐' },
  rest: { icon: 'bed', label: '休息' },
  sight: { icon: 'camera', label: '游览' },
  walk: { icon: 'walk', label: '慢游' }
};

const daysList = document.querySelector('#days-list');
const daySwitcher = document.querySelector('.day-switcher');
const daySwitcherWrap = document.querySelector('.day-switcher-wrap');
const dayTabsAnchor = document.querySelector('.day-tabs-anchor');
const statusText = document.querySelector('#selection-status span');
const departureCard = document.querySelector('[data-departure]');
const fontButton = document.querySelector('.font-button');
const backToTopButton = document.querySelector('.back-to-top');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function formatTime(value) {
  const range = value.match(/^(\d{2}:\d{2})—(\d{2}:\d{2})$/);
  if (range) {
    return `<time>${range[1]}</time>`;
  }

  const approximate = value.match(/^(\d{2}:\d{2})(以后|前后)$/);
  if (approximate) {
    return `<time>${approximate[1]}</time>`;
  }

  return `<time class="time-words">${value}</time>`;
}

function estimateDistance(title) {
  const rules = [
    ['乘索道上山', '约 3 公里'],
    ['返回酒店取行李，前往索道站', '约 10 公里'],
    ['乘观光车前往仙人洞', '约 2 公里'],
    ['乘观光车前往大天池', '约 2 公里'],
    ['乘观光车前往电力大坝', '约 6 公里'],
    ['乘星龙索道前往悬索桥', '约 1 公里'],
    ['乘星龙索道返回电力大坝', '约 1 公里']
  ];
  const match = rules.find(([keyword]) => title.includes(keyword));
  return match ? match[1] : '约 10 公里内';
}

function getTravelDetails(day, title, time, kind) {
  const custom = travelInfo[day.day]?.[title] || {};
  const range = time.match(/^(\d{2}):(\d{2})—(\d{2}):(\d{2})$/);
  let duration = '按实际路况';

  if (range) {
    const start = Number(range[1]) * 60 + Number(range[2]);
    const end = Number(range[3]) * 60 + Number(range[4]);
    const minutes = end - start;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    duration = hours ? `${hours}小时${rest ? `${rest}分钟` : ''}` : `${rest}分钟`;
  }

  const mode = custom.mode || (title.includes('步行') ? '步行'
    : title.includes('SUV') ? '五座舒适型轿车或 SUV'
    : title.includes('星龙索道') ? '星龙索道'
    : title.includes('观光车') ? '景区观光车'
    : title.includes('索道') ? '索道'
    : title.includes('包车') ? '包车'
    : title.includes('接驳车') ? '接驳车'
    : '按行程交通方式');

  return {
    mode,
    distance: custom.distance || estimateDistance(title),
    duration: custom.duration || duration
  };
}

function renderEvent(event, day) {
  const [time, title, kind, detail] = event;
  const info = kindInfo[kind];
  const isArrival = /抵达|到达|出站/.test(title);
  const isTravel = (kind === 'transport' || (kind === 'walk' && travelInfo[day.day]?.[title])) && !isArrival;
  const hasTravelInfo = (isTravel || travelInfo[day.day]?.[title]) && !isArrival;
  const travel = getTravelDetails(day, title, time, kind);
  const travelHtml = hasTravelInfo
    ? `<div class="event-travel">
        <span><strong>方式</strong>${travel.mode}</span>
        ${travel.mode.includes('索道') ? '' : `<span><strong>距离</strong>${travel.distance}</span>`}
        <span><strong>用时</strong>${travel.duration}</span>
      </div>`
    : '';
  const spot = isTravel ? undefined : (dayHighlights[day.day] || []).find((item) => title.includes(item.name))
    || (title.includes('庐山恋') ? (dayHighlights[day.day] || []).find((item) => item.name === '庐山恋电影院') : undefined);
  const spotHtml = spot
    ? `<div class="event-spot${spot.image ? '' : ' no-photo'}">
        ${spot.image ? `<div class="event-spot-image"><img src="assets/photos/${spot.image}.jpg" alt="${spot.name}" width="720" height="540" loading="lazy"></div>` : ''}
        <div class="event-spot-text"><p>${spot.note}</p><span class="event-intensity intensity-${(spotLevels[spot.name] || '轻松') === '轻松' ? 'easy' : (spotLevels[spot.name] || '轻松') === '较低' ? 'medium' : 'hard'}">游玩强度：${spotLevels[spot.name] || '轻松'}</span></div>
      </div>`
    : '';

  return `
    <li class="schedule-item">
      <div class="schedule-time">${formatTime(time)}</div>
      <span class="schedule-marker"><svg><use href="#icon-${info.icon}"></use></svg></span>
      <div class="schedule-content">
        <div class="event-heading"><h4>${title}</h4><span class="event-tag">${info.label}</span></div>
        ${hasTravelInfo ? travelHtml : detail ? `<p>${detail}</p>` : ''}
        ${spotHtml}
      </div>
    </li>`;
}

function renderDay(day) {
  const route = day.route.map((stop) => `<span>${stop}</span>`).join('<b>→</b>');
  const photo = dayPhotos[day.day];
  const photoHtml = photo
    ? `<figure class="day-detail-photo"><img src="assets/photos/${photo.file}.jpg" alt="${photo.label}实景" width="720" height="540" loading="lazy"><figcaption>${photo.label}</figcaption></figure>`
    : '';
  const temperatureHtml = day.temperature
    ? `<div><svg><use href="#icon-sun"></use></svg><p><strong>参考温度</strong><span>${day.temperature}</span></p></div>`
    : '';
  const hotelHtml = day.hotel
    ? `<div><svg><use href="#icon-bed"></use></svg><p><strong>当晚住宿</strong><span>${day.hotel}</span></p></div>`
    : '';
  const notice = day.notice
    ? `<div class="day-notice"><strong>当日重点</strong><span>${day.notice}</span></div>`
    : '';
  const badgeIcon = day.day === 0 ? 'train' : day.day >= 6 ? 'sun' : 'walk';
  const nextDayHtml = day.day < 9
    ? `<button class="single-day-button" type="button" data-next-day="${day.day + 1}">去下一天<svg><use href="#icon-arrow"></use></svg></button>`
    : '';
  const footerHtml = hotelHtml || temperatureHtml || nextDayHtml
    ? `<footer class="day-footer">
        <div class="day-essentials">${hotelHtml}${temperatureHtml}</div>
        ${nextDayHtml}
      </footer>`
    : '';

  return `
    <article class="day-card" data-day="${day.day}" aria-labelledby="day-${day.day}-title" hidden>
      <header class="day-card-header">
        <div class="day-title-group">
          <span class="day-number">${String(day.day).padStart(2, '0')}</span>
          <div>
            <p class="day-kicker">${formatOverviewTitle(day)}</p>
            <h3 id="day-${day.day}-title">${day.title}</h3>
            <p>${day.subtitle}</p>
          </div>
        </div>
        <span class="pace-badge"><svg><use href="#icon-${badgeIcon}"></use></svg>${day.badge}</span>
      </header>
      ${photoHtml}
      <div class="route-summary"><span>今日路线</span><p>${route}</p></div>
      ${notice}
      <ol class="schedule-list">${day.events.map((event) => renderEvent(event, day)).join('')}</ol>
      ${footerHtml}
    </article>`;
}

function formatOverviewDate(day) {
  const meta = dayOverviewMeta[day.day];
  const date = day.date.split(' · ')[0];
  return `${date} ｜ ${meta.lunar}`;
}

function formatOverviewTitle(day) {
  const meta = dayOverviewMeta[day.day];
  const date = day.date.split(' · ')[0];
  return `第 ${day.day} 天 ｜ ${date} ｜ ${meta.lunar} ｜ ${meta.city}`;
}

function renderDepartureOverview(day) {
  return `
    <button class="route-departure" type="button" data-route-day="0" aria-label="查看出发日，北京到九江的详细安排">
      <span class="route-end-number">${day.day}</span><svg><use href="#icon-train"></use></svg>
      <span><span class="route-stop-date">${formatOverviewDate(day)}</span><strong>北京 → 九江 · D327 次动卧</strong><span class="route-stop-city"><svg><use href="#icon-pin"></use></svg>${dayOverviewMeta[day.day].city}</span></span>
    </button>`;
}

function renderReturnOverview(day) {
  return `
    <button class="route-departure route-return" type="button" data-route-day="9" aria-label="查看第 9 天，抵达北京丰台的返程安排">
      <span class="route-end-number">${day.day}</span><svg><use href="#icon-train"></use></svg>
      <span><span class="route-stop-date">${formatOverviewDate(day)}</span><strong>南昌 → 北京丰台 · D68 次动卧</strong><span class="route-stop-city"><svg><use href="#icon-pin"></use></svg>${dayOverviewMeta[day.day].city}</span></span>
    </button>`;
}

function renderRouteOverview() {
  const positions = {
    1: [1, 1], 2: [2, 1], 3: [3, 1],
    4: [3, 2], 5: [2, 2], 6: [1, 2],
    7: [1, 3], 8: [2, 3], 9: [3, 3]
  };
  const departure = tripDays.find((day) => day.day === 0);
  const returnDay = tripDays.find((day) => day.day === 9);

  return `
    <div class="route-overview" id="route-overview">
      ${renderDepartureOverview(departure)}
      <div class="route-stops">
        <svg class="route-map-path" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <defs><marker id="route-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="m0 0 8 4-8 4Z" fill="#8aa9bd"></path></marker></defs>
          <path d="M110 85H890Q930 85 930 125V250Q930 290 890 290H110Q70 290 70 330V455Q70 495 110 495H500" vector-effect="non-scaling-stroke" marker-end="url(#route-arrow)"></path>
        </svg>
        ${tripDays.filter((day) => day.day > 0 && day.day < 9).map((day) => {
          const [column, row] = positions[day.day];
          const festival = day.day >= 6 && day.day <= 8 ? ' is-festival' : '';
          const photo = dayPhotos[day.day];
          const overviewStops = dayOverviewStops[day.day];
          return `
            <div class="route-stop${festival}" style="grid-column:${column};grid-row:${row}">
              <span class="route-stop-number">${day.day}</span>
              <button class="route-stop-card" type="button" data-route-day="${day.day}" aria-label="查看第 ${day.day} 天，${overviewStops.join('、')}的详细安排">
                <span class="route-stop-photo"><img src="assets/photos/${photo.file}.jpg" alt="" width="720" height="540" loading="lazy"></span>
                <span class="route-stop-content">
                  <span class="route-stop-date">${formatOverviewDate(day)}</span>
                  <strong>${overviewStops.join(' · ')}</strong>
                  <span class="route-stop-city"><svg><use href="#icon-pin"></use></svg>${dayOverviewMeta[day.day].city}</span>
                </span>
              </button>
            </div>`;
        }).join('')}
      </div>
      ${renderReturnOverview(returnDay)}
    </div>`;
}

daySwitcher.innerHTML = `
  <button class="day-tab is-active" type="button" data-day="all" aria-pressed="true"><span class="day-tab-label">全部</span><span class="day-tab-sub">线路总览</span></button>
  ${tripDays.map((day) => `
    <button class="day-tab" type="button" data-day="${day.day}" aria-pressed="false">
      <span class="day-tab-label">${day.day === 0 ? '出发日' : `第 ${day.day} 天`}</span><span class="day-tab-sub">${day.shortDate} · ${day.shortName}</span>
    </button>`).join('')}`;

daysList.insertAdjacentHTML('beforeend', renderRouteOverview() + tripDays.map(renderDay).join(''));

const dayTabs = Array.from(document.querySelectorAll('.day-tab'));
const dayCards = Array.from(document.querySelectorAll('.day-card'));
const nextDayButtons = document.querySelectorAll('[data-next-day]');
const routeDayButtons = document.querySelectorAll('[data-route-day]');
const routeOverview = document.querySelector('#route-overview');
const overviewReturn = document.querySelector('.overview-return');

function scrollToPageTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: reduceMotion.matches ? 'auto' : 'smooth'
  });
}

function scrollToDayTabs() {
  const stickyOffset = Number.parseFloat(getComputedStyle(daySwitcherWrap).top) || 0;
  const top = dayTabsAnchor.getBoundingClientRect().top + window.scrollY - stickyOffset;
  window.scrollTo({
    top: Math.max(0, top),
    left: 0,
    behavior: reduceMotion.matches ? 'auto' : 'smooth'
  });
}

function selectDay(day, shouldScroll = true) {
  const showAll = day === 'all';
  const selectedTab = dayTabs.find((tab) => tab.dataset.day === day);
  const selectedDay = tripDays.find((item) => String(item.day) === day);

  document.body.classList.toggle('is-overview', showAll);
  document.body.classList.toggle('is-detail', !showAll);
  departureCard.hidden = !showAll;
  routeOverview.hidden = !showAll;
  overviewReturn.hidden = showAll;
  dayCards.forEach((card) => {
    card.hidden = showAll || card.dataset.day !== day;
  });

  dayTabs.forEach((tab) => {
    const isSelected = tab.dataset.day === day;
    tab.classList.toggle('is-active', isSelected);
    tab.setAttribute('aria-pressed', String(isSelected));
  });

  statusText.textContent = showAll
    ? '线路总览：点击任意一天，查看详细安排。'
    : `正在查看${day === '0' ? '出发日' : `第 ${day} 天`}（${selectedDay.date}）的详细安排。`;

  if (selectedTab) {
    selectedTab.scrollIntoView({
      behavior: 'auto',
      block: 'nearest',
      inline: 'center'
    });
  }

  if (shouldScroll) {
    if (showAll) {
      scrollToPageTop();
    } else {
      scrollToDayTabs();
    }
  }
}

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => selectDay(tab.dataset.day));
});

nextDayButtons.forEach((button) => {
  button.addEventListener('click', () => selectDay(button.dataset.nextDay));
});

routeDayButtons.forEach((button) => {
  button.addEventListener('click', () => selectDay(button.dataset.routeDay));
});

overviewReturn.addEventListener('click', () => selectDay('all'));

function setLargeText(enabled) {
  document.body.classList.toggle('large-text', enabled);
  fontButton.setAttribute('aria-pressed', String(enabled));
  fontButton.setAttribute('aria-label', enabled ? '关闭大字模式' : '开启大字模式');
}

setLargeText(false);

try {
  localStorage.removeItem('large-text');
} catch (_) {
}

fontButton.addEventListener('click', () => {
  setLargeText(fontButton.getAttribute('aria-pressed') !== 'true');
});

window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
window.addEventListener('load', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}, { once: true });

function updateBackToTop() {
  backToTopButton.classList.toggle('is-visible', window.scrollY > 650);
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion.matches ? 'auto' : 'smooth'
  });
});
