'use strict';
// Local checks use the existing stable keys. A row in two rules needs both.
// Within a rule, "|" means any one of the listed conditions is enough.
const conditionGroups=[
 ['審查方式',{
  agency:'公會委審',assist:'公會協審',inspect:'公會協檢',delegate:'公會委託案件',
  park:'金門國家公園',audit:'抽查或複核',joint:'涉及會辦',linked:'連照申請'
 }],
 ['併案與專案審查',{
  demo:'併案拆除',separateDemo:'另案拆除',interior:'併案室內裝修',addition:'增建',change:'變更設計',useChange:'變更使用',
  specialUse:'目的事業核准',pre:'建照預審',review:'都市設計審議',external:'特殊結構或設備外審',renew:'都市更新',rebuild:'危老重建',
  transfer:'容積移轉',traffic:'交通影響評估',environment:'環境影響評估',integrated:'綜合設計',landscape:'景觀審議',
  performance:'防火避難性能設計或綜合檢討',ad:'廣告物審議',consult:'技術諮詢小組審查',violation:'程序違建'
 }],
 ['建物用途與設計',{
  public:'供公眾使用',condo:'公寓大廈',basement:'地下室或深開挖',tall:'5 層以上',voidFloor:'挑空或夾層',
  openSpace:'開放空間須管理維護',multiUse:'多目標使用',farm:'農舍',agri:'農業設施',factory:'工廠',cinema:'電影院',
  touristHotel:'國際觀光旅館',hotel:'住宅區設旅館',temple:'寺廟',hospital:'醫院',school:'補習班',
  fuel:'加油站或加氣站',fireworks:'爆竹煙火製造場所涉及儲存或販賣'
 }],
 ['起造人與書件',{
  agent:'委託代辦收送件',corporation:'公司或法人',owners:'起造人 2 名以上',designers:'設計人 2 名以上',supervisors:'監造人 2 名以上',
  households:'須統計戶數',multipleHomes:'2 戶以上',structure:'結構專業簽證',equipment:'設備專業簽證',
  proxy:'委託他人到場對圖',refund:'申請退費',withdraw:'撤案'
 }],
 ['基地與權利',{
  other:'非自有、共有或部分使用土地',lots:'申請土地 2 筆以上',inherit:'涉及繼承',existing:'有既有建物',road:'申請使用道路',lane:'使用私設通路',
  wall:'使用共同壁',noLine:'免指定建築線',irregular:'涉及畸零地',mountain:'山坡地開發或水土保持',geoarea:'位於地質敏感區',
  rural:'非都市土地開發',industry:'毗連工業區擴展'
 }],
 ['區位與管制',{
  metro:'捷運影響範圍',hsr:'鄰近高鐵',rail:'鄰近鐵路',restricted:'海岸、山地或軍事管制',airport:'航空管制',
  highway:'鄰近公路',radar:'鄰近氣象雷達或衛星追蹤天線'
 }]
];
const conditionLabels=Object.assign({},...conditionGroups.map(([,labels])=>labels));

// General checklist numbers refer to the published Kaohsiung source index.
// Keep baseline checks (including 70 and 71, the site inquiries) visible.
const khConditions={
 joint:[4],households:[5],corporation:[8],owners:[9],designers:[10],supervisors:[11],
 'tall|public':[15],structure:[16],equipment:[17],lots:[18],inherit:[21],'existing|addition|useChange|demo':[22],
 lane:[24],wall:[25],noLine:[27],voidFloor:[28],condo:[29],openSpace:[30],violation:[31,32,33],
 'addition|useChange':[34,35],agri:[36,37],farm:[38,39,40,41],factory:[42,43],cinema:[44],touristHotel:[45],
 hotel:[46],temple:[47],hospital:[48],school:[49],fuel:[50],fireworks:[51],mountain:[52,53],rural:[54,55],
 industry:[56],review:[57],pre:[58],renew:[59],transfer:[60],traffic:[61],environment:[62],
 metro:[63],hsr:[64],rail:[65],restricted:[66],airport:[67],highway:[68],radar:[69],
 external:[72],multiUse:[73],performance:[74],ad:[75],irregular:[76,77,78],consult:[79]
};
const procedureChecks={
 新北市:{agency:'d740eb9fbdcc',useChange:'be27823811f0 f14a203782eb 555c2fddeee0',change:'89a10430179d 1dd5aa8ddde5',
  mountain:'e88b0a08be98 95b8e70ff1d7 f14a203782eb 1dd5aa8ddde5',demo:'a841e1a8761e 95b8e70ff1d7 555c2fddeee0'},
 桃園市:{assist:'1d627aa816e0'},
 宜蘭縣:{assist:'4d5fbbdb702b 261c2ea4c1a6 c2e43b191066d1 v4de3ff47a796cda v431368465f9387f v4cd43a41ad973b9 v4e8ab82f3b6b02d v4f33a36a439fc08 c8c0ab999069'},
 新竹縣:{inspect:'da346fb3c703 3a28c7357a53 36a63e6ba821 ef2b4a6b53ce c02eef5e867d40 cce0f978bac20b cb7267b41c1e1c c2403c50bc24b0 cab46c3cba6e3d c5a3d94f875d7b'},
 苗栗縣:{assist:'b052ba80f603',inspect:'c702f8744d6360 v410d0db023b7c5c'},
 臺中市:{agency:'22673ee4092c',inspect:'tcblue25 tclog25'},
 南投縣:{inspect:'f7d0c24aec17 b516457ce7fb c8394849b03f71'},
 彰化縣:{assist:'547a25cdf75e a17b955a3ecc 7472e86f5063 fdff2d0e922d'},
 雲林縣:{inspect:'v4eb70853837a6fa'},
 嘉義縣:{assist:'3ab7106029e2',inspect:'38a9298b8b9b 187130432147 9b12ac591e6a d9e99b6aaa52 59067620280d 44be40fe3d51 da2c2a98c4dc ee2a578705f0 5010de079df0 f49d13d9c16b 883e4a6f31a2 469c0b38cb0d ef34751186be a900aeb348ac'},
 高雄市:{
  demo:'431500a18e27 8004cea943ae c2f47a9bb4aa',proxy:'73dd5870f03f',refund:'c686961617216e',
  pre:'f5204c7a76c4',other:'024f6a4031e2',wall:'d27a2c91ebd3',lots:'3757dd903e3f',agri:'v4cac182b94ee563',
  'farm|mountain':'df27b3d0295b','review|renew|external':'c832d6d44361'
 },
 花蓮縣:{delegate:'v431a91d934a79b8',withdraw:'v43fb92840bb8889 v48a79f338e740d7',refund:'v4cdda0311d2f7b0'},
 臺北市:{separateDemo:'9363188e1c04'},
 臺南市:{linked:'99bbb8a118c0',owners:'b0c4a7eaa040',designers:'6e5e87ad9754',supervisors:'8a1cced7cb05',
  lane:'5cdfda3cd5e6',audit:'dbfa53bdad1e bb8896b09e82','existing|addition':'288543f49377 1cb117928c5b'},
 臺東縣:{audit:'ttmeeting1'}
};
const localChecks={
  臺北市: {
   owners:'3d62ea3863ab',designers:'44bfd865604c',
   other: '40d6078d2358',
   mountain: '70b4adf34eef',
   wall: '1295e58a6a35',
   condo: '6e40d9b7e6ea 3d5d38a76299',
   demo: 'f720f1c03b0a 25cc0017a216 60eaa05cf77f 0a277b8c37d7 384648a39600 0b1963b95693 d2aee6ac467a',
  },
  新北市: {
   owners:'5e6b16a907ae',designers:'51626a4e4af9',
   other: 'bcc117c96cfc',
   wall: 'cc44cc3bbea7',
   irregular: 'ec11b6e20f7d',
   pre: '464770f3bf51 c15a660bde9b00',
   multipleHomes: '424912506c9c',
   external: '390c6043fa7e 1f10049661db',
   demo: '0a0669a3fd94 daa4372cb4aa c1f319df81dd68',
   mountain: 'e6dd066dd9a8',
   condo: 'e4bbfc2069f6',
   'review|environment|mountain': '24d14c93072a',
  },
  桃園市: {
   lane:'036f09fa119b',
   other: '409e2893123d',
   wall: '0cff09003bc4',
   demo: 'a5703f431353 tyupload14 tyupload15',
   'renew|review': '1ab3266b8e0b',
   pre: '301aee60c410 8dcc999ed938 99fde65a526c tyupload18',
   external: 'd8aece051502 068999a0b233',
   mountain: '9b18dac4eb0c 618e2766ee33 tyupload17 8cca6499164b',
   review: '99fde65a526c tyupload19',
   factory: '48ff8c6c154a',
   interior: 'c4abdcddd399 tyupload7 tyupload8 069880cc0956',
   addition: 'tyupload9',
   change: 'tyupload10 tyupload11 tyupload12 tyupload13',
  },
  宜蘭縣: {
   lane:'a86d99900643',designers:'v4017b9290e3361d',
   change: 'e8d48c3f0e37 v4de3ff47a796cda c192cbb6f4f669',
   demo: '5e55c6a6eebe v4e8ab82f3b6b02d v4f33a36a439fc08 v43d5ca4f5b5bf46 v488c503a21f99f7 v4df01577707d6e8',
   interior: '5a1093c1f711 v4b1d07ff242311d',
   other: '8a23eba95430',
   wall: '907c43f75815',
   'farm|agri': 'f0fd579dc4d0',
   condo: 'f3dcc301d5cf',
   pre: '1b857a7f0dbc',
   'renew|review': '99afedc6c7bd',
   addition: 'af8bd3ae2d4d a78afe0775ae',
   farm: 'v472ccec25c0e753',
   external: '3a8fcf56ab3e',
  },
  基隆市: {
   owners:'27c2d1d3b2e5',
   other: 'acc42efc0e4d',
   mountain: '3e26affd4758 v4ab333de956542f v4153dc3fe66ebcc v454f569e29a583f v4fa42a37513571c',
   'review|integrated': '8df93c169dbb v4072f9fe7c70d51',
   wall: '1efc97203d29',
   pre: '4a432018386f',
   environment: 'v4460dfd950ce98d',
   'renew|rebuild': 'v46c13d790e5dd85',
   traffic: 'v41360e532e5404c',
   external: 'v4af4c703b3a1b53',
   'demo|irregular': 'v43990745649310d',
   interior: 'v40a51e3e20952e3',
   factory: 'v48a0054867dc913',
  },
  新竹市: {
   owners:'27c2d1d3b2e5',lane:'759b85638258',
   other: 'acc42efc0e4d',
   wall: 'cbaf14fa4fa1',
   demo: '5d40160746f0',
   farm: '8d376733ad6f',
   pre: 'v4b8079cd4c55a7b',
   mountain: 'v455859d425ec409',
  },
  新竹縣: {
   other: '1931b63c314b v4eaa2fb3846303d',
   wall: 'a3ec9275461e v4d81746f6c99bcd',
   addition: '1a8e3740a28c',
   condo: 'd53f2511be3d',
   mountain: '3ccaec29973c e703542b0846 7c74eedf4d66 v460849025b615b1 v4ab530644d413cd 7e89d6cec2b1',
   pre: '9b5eae26ab04 v4f57135368926fc',
   review: '186731c08313',
   change: '6f58262c86d3 c2403c50bc24b0',
   demo: 'cab46c3cba6e3d c5a3d94f875d7b v4923ec0702a381f',
   'renew|review': 'v4e8e3abf6ec3590',
   external: 'v4761be030c4b20f f432be36e285',
   interior: 'v4dce0ebf68ef5b1 38beade8602c',
   factory: '494a9eb96f7b',
  },
  苗栗縣: {
   lane:'982d222417fd',
   change: '3b9b3d194fa5 b2ea5fc4daf8',
   other: '1a146dd626cd',
   wall: '9851e25f8a34',
   'demo|addition|useChange': '579f68acbdb6',
   mountain: '2828671fdc63 86c95f428b15 306853c6e4d5 9c2caaca211e',
   geoarea: '08788f4aebaa 85d33c4ead5e',
   basement: '227e8d9daca4',
   condo: '51ec0ced4934',
   farm: '6f73ca474c7c 74fc71d9f8bf cc3386977370 e54507fb2303 4459a5d8d2a5 4ad4e28a1b7c eeef2f13e34a c7fcae58a023',
   agri: 'fb8f12a6e186',
   transfer: 'aa25c834a4ba',
   review: '17910906f732 v45023549a27ac21',
   pre: '27b949f4afaf',
   factory: '28e9e833c7cf 7ccc5383e28f',
   'farm|agri': 'v410d0db023b7c5c',
  },
  臺中市: {
   designers:'c10fbdf6d11ce5',
   other: '3e6de585af92',
   wall: 'a3ec9275461e',
   farm: '54ac44004e56',
   addition: '1a8e3740a28c f8d1338d3ad7',
   demo: 'c7c055ec72deed',
   geoarea: 'ceb98041b5286a v4e1cea4e9ab05c6',
   mountain: 'cdaacaff2e7959 c9685ad458fd00 v43674abc029fdd9 v4ec53fd661617fa v47e980b69b9fe00 v44f637875c2e5f9 v44cfdc71dca7ec6 v4752139147525d1',
   condo: 'c7d84ab66e0b7c',
   pre: 'v4dce6cd959c8723 v413d6beb74088c4 v42a6254bb4d4831 v43a24c4a5b8baf9 v4821fa2c2ad58be v4cbbcd478d84968 v47cd2e314c253d6 v4f769854ee0d255 v499f42a9ae0bf9f v4dd509056ce2849',
   change: 'v467a20625d050a9',
   basement: '58092404b2f9',
  },
  南投縣: {
   mountain: 'ada3a61d0233 43fef840bd4f 05459775500c',
   factory: '329d5d852234',
   other: '8002f9b7ce61',
   wall: 'a3ec9275461e',
   farm: '8b3c0aff6246',
   'review|landscape': 'v4159b0be573f5ac',
   external: 'v40f23ef9ca2a72f',
   condo: 'v468a85998faaf3a',
   change: 'cab69a191e20ce',
  },
  彰化縣: {
   wall: 'a3ec9275461e',
   farm: '7b4a5a330b23',
   addition: '1a8e3740a28c',
   condo: '7b845303bc42',
   change: 'cd4e2c5bef8be7',
   demo: 'ce8672f0fde6e7',
   'demo|addition': 'cd0f466bf0d671',
   'mountain|factory': 'c4faeb039e6d10',
  },
  雲林縣: {
   'owners|multipleHomes':'3db27717821b',lane:'61faca754104',
   other: '1a146dd626cd',
   wall: 'a3ec9275461e',
   demo: 'b7e1fbbad6c3 6adec750f7e9 c17ae5b28711 36a17338ff23 14dd671e9907',
   interior: '0cb11851fcd8 ff7ccc8767a9 d31d23444c07 f871f739a8c9 97b72e5ba235 1423ec555505',
   farm: 'bd3df95558c6',
   change: 'v447e1ad08da4e20',
   mountain: 'eeb7b37eb1ab',
   environment: '95ff02f1dd15',
  },
  嘉義縣: {
   owners:'c10604d1176b',
   other: '1a146dd626cd',
   wall: 'de5518c1798a',
   condo: 'b174230cfff1',
   demo: '522a83b20bef',
   external: '1d7d41cfc6b9',
   change: 'v4aac54d2d17b8bb',
  },
  嘉義市: {
   owners:'829af822fc02',
   demo: '3a681104f02c 894683389dcf 58d5d5ed0d85 1cbf7cde8710',
   other: '1a146dd626cd',
   wall: '8299e3873003',
   pre: '58f8fb20fa55',
   renew: '731e20be1617',
   external: 'e81150779b16',
   farm: '158932fdb9fa',
   agri: 'c2b4ba4e804d',
   condo: '4f7c633ddad1',
   review: 'ee7c3b2f99cd',
   mountain: '8ce06d4c2fb4 d399a96942dc f69268a9c5b4',
   environment: 'e827bc23ebb9',
   traffic: '57b0b2a2447c',
   interior: '99c4e1463f68',
   factory: 'e4b021dec2fa',
  },
  臺南市: {
   other: '47f7f35e3480',
   wall: 'f69921ab40a4',
   demo: 'd0e933aa09e4 8a9cdc653362 e9cd247a4d1c 9c7d5a2792be 6cf389367488 7f55b8ff603f 588d9fa1b4bb 287483c795fc',
   'farm|agri': '3be389e97ee8',
   change: 'b2ea5fc4daf8 7acab8aecb2e',
   review: '2e4b6335d0b1',
   traffic: '18fa13bf35ff',
   environment: '89f937c70827',
   mountain: '91dc775e0c41 a2e048692e8d c6d63f10c433',
   external: '7a9dcb45accb',
   geoarea: '0323c342f6dc',
   interior: '329bb2cacafc',
   factory: 'b37ba77ac01d',
   condo: '2149efcfe98d',
  },
  臺東縣: {
   lane:'0d8764546a3f',
   other: 'ce488c41114a a08168604036',
   wall: 'a3ec9275461e',
   farm: 'f17dfd96e7a3 dc780088129d 9f77ad78653f c966baf35720 7ef006732023 ae006a7874b9 34a65735858e a559c0364f8b bb1a0af47852 b37c43095060 70f4cdf6b97b 3a8577746f99 872a86f0b11a 54be3b0f4612 b9c65096ceba a883c375aa3e 773a5daf84d6 e9322cf627d9',
   addition: 'f210d344f491',
   agri: '3a597525a7cc',
   mountain: 'cf812cb2e26e28',
  },
  花蓮縣: {
   designers:'6a0b5d923655',
   addition: '0a9eb2f5f44c',
   other: 'b1af2f525f54',
   wall: '3d19dadc63f9',
   'pre|environment|mountain': '8a136a845334',
   external: '8690da88da9e',
   condo: 'fb05df28dbfa',
   change: 'c096671a06b741 c6461621b7a2fd',
  },
  澎湖縣: {
   owners:'5bf3da79cd01',designers:'5280d8284641',
   other: 'b8c876484250 v49cca9be749b387',
   wall: 'b4d64bbe475f v4d85fb1d449d029',
   addition: '48d46ec19863',
   pre: 'a5465a0bf04d',
   demo: 'v4bdae141758abff v41143f70fb7e7e2 v42dea7bfe1d60e2',
   agri: 'v4c0abd88d86141c',
   farm: 'v436adc8cfd49a72',
   condo: 'v4060d1b5706f3d9',
  },
  金門縣: {
   other: 'ce488c41114a v4e0db80b616048c',
   wall: 'a3ec9275461e v44d7dbc565e8820',
   farm: 'f17dfd96e7a3 v4fc9ac7e67baca6 v42f7e9aa49d3ff4',
   addition: 'f210d344f491',
   demo: 'v4789c2e74414666 v441967ed54e2fb8 v4b26b6529acefc2 v496aac815bb3449 v4fad8116c8933f8',
   agri: 'v4452144a946c261',
   condo: 'v48558a8ca5c2b7c',
   basement: 'd6516f967126',
  },
  連江縣: {
   external: '0fdc2aa24332 cb686b73a395e4 c06d061c087039 c60cd9d2c74f5b c2299f77d5b803',
   other: 'v4f996b6d591ed34',
   wall: 'v4da8082f4f9fb9d',
   demo: 'v40442832acb221c v418fbd185f50b35 v4bcfc480e0208d3',
   agri: 'v44202db6c090dcd',
   farm: 'v48a4a5eaa2ec06b',
   condo: 'v42afb05bfcc2726',
  },
  屏東縣: {
   'owners|multipleHomes':'37b4d51ca81d',designers:'cb372681d9c7',lane:'af29901aac44 6624f5919fec',
   farm: '1e0edf4d9c5e b496b77c1278 5291cc0a7208 96e28d375c56 d534676cf990',
   mountain: 'f6c54ddae50c 491399c564c4 d2033a40aa94 62e6121ab128 79baadd98645 968f81414058 fef355b9772b',
   other: '487de2203932 51ebea739df1 83436d3078b6 b1e75670cbfc',
   wall: 'e3a4ed5f1a44 b05d40f3908a d8d1906da8f0',
   change: '8bf9457b42e1',
   useChange: '54efe12e202f',
   'demo|addition': '7129a7abf441 2a057e128f56',
   addition: '322a4144c24d cb5baa78b0a0 983428e177f7',
   demo: '1b5843a93101 a8acfb42da88 dbfe9f4aa53f e83fa38b0875 3fb46e61a12f eb7b867afcda 4844215d50a9 13ba416cbd60 7ac91773240f d37c5685c286 90f940e132b0 7ab707361270',
   review: '1f99bd1a8ae1 677652cc87de 6375df1d0c6c 721ea8256fb3 38719c8e6089 c2c41929a67e',
   environment: '9a3a9cf26f74 2d884adad9a9',
   condo: 'e0182abd7525 32024b3e299c',
   traffic: '509e5fae309e',
   interior: 'd678e91c3831',
   factory: 'b52b6bf6af86',
  },
};

// Select by source groups where the entire group belongs to a review route.
// Shared rows and general inquiries do not acquire conditions from their text.
const commonConditions={
 owners:['owners','multipleHomes'],architects:['designers'],lot:['lots'],occupy:['other'],jointwall:['wall'],
 agency:['agent'],roaduse:['road'],former:['existing','addition','demo','useChange'],
 precheck:['pre','review','traffic','environment','renew','external','specialUse']
};
function fitsCommonCase([key]){
 return !commonConditions[key]||commonConditions[key].some(hasCondition);
}
function isAgencyRow(row){return row[5]?.conditions?.some(any=>any.includes('agency'))}
const caseOptions=new Map();
for(const c of cities){
 const rows=[...c.forms,...c.drawings],byKey=new Map(rows.map(x=>[x.key,x]));
 const available=new Set([...extras.map(([id])=>id),'agri',...Object.values(commonConditions).flat()]);
 function requireAny(rule,keys){
  const any=rule.split('|');
  for(const key of keys){
   const row=byKey.get(key);
   if(!row)continue;
   (row.conditions??=[]).push(any);
   any.forEach(id=>available.add(id));
  }
 }
 for(const source of [procedureChecks,localChecks]){
  for(const [rule,keys] of Object.entries(source[c.name]||{}))requireAny(rule,keys.split(' '));
 }
 for(const g of localOrder[c.name]||[]){
  const keys=g.ids.map(id=>id.replace(/^reg-(doc|plan)-/,''));
  if(g.kh==='delegated')requireAny('agency',keys.filter(k=>k!=='ce621907a9b427')); // 建築線前置申請共用
  if(g.label==='委審案件補充查核')requireAny('agency',keys);
  if(g.label.startsWith('協審檢附資料')||g.label==='協審用表與補正紀錄')requireAny('assist',keys);
  if(g.label.startsWith('金門國家公園'))requireAny('park',keys);
 }
 if(c.name==='高雄市'){
  for(const [rule,indexes] of Object.entries(khConditions))requireAny(rule,indexes.map(n=>'khcheck'+n));
 }
 if(c.name==='嘉義市'){
  requireAny('agency',['e43a76b4d713']);
  for(const row of rows){
   if(/^協檢(・|$)/.test(row.scope))requireAny('inspect',[row.key]);
   if(/^委審/.test(row.scope)&&!row.conditions?.some(any=>any.includes('agency')))requireAny('agency',[row.key]);
  }
 }
 if(c.name==='桃園市')requireAny('audit',rows.filter(x=>x.scope==='抽查、復核階段').map(x=>x.key));
 caseOptions.set(c,available);
}

// Versions that the source explicitly distinguishes from the review form.
const replacedForms={
 臺中市:{'5ff44010a900':['agency','inspect']},
 桃園市:{a185820b4720:['assist'],cd0ef5781ac024:['assist'],c87af585c9d0de:['assist'],c58779791fe945:['assist']},
 宜蘭縣:{b3cda10170a5:['assist']},
 花蓮縣:{v475f712942af2f3:['delegate']},
 嘉義市:{'6418aebf880f':['condo']}
};
function fitsCase(row){
 const enabled=data().flags;
 if(row.conditions?.some(any=>!any.some(f=>enabled.includes(f))))return false;
 if(replacedForms[city.name]?.[row.key]?.some(f=>enabled.includes(f)))return false;
 if(city.name==='新北市'&&row.scope==='選用相符案型'){
  const matches=f=>enabled.includes(f)===!!row.conditions?.some(any=>any.includes(f));
  if(enabled.includes('change'))return matches('change')&&matches('mountain');
  if(enabled.includes('demo')&&enabled.includes('useChange'))return row.key==='555c2fddeee0';
  return matches('mountain')&&matches('demo')&&matches('useChange');
 }
 return true;
}
function hasCondition(id){return id==='ptAssist'?currentTrack()==='縣府協審':data().flags.includes(id)}
function conditionName(id){
 if(id==='ptAssist')return '縣府協審';
 if(id==='agency'&&city.name==='新北市')return '受託公會審查';
 if(id==='assist'&&['澎湖縣','金門縣','連江縣'].includes(city.name))return '協審';
 return conditionLabels[id];
}
function availableConditions(){
 const choices=Object.keys(conditionLabels).filter(id=>caseOptions.get(city).has(id));
 if(['縣府一般','縣府協審'].includes(currentTrack()))choices.unshift('ptAssist');
 return choices;
}
function selectedConditions(){return availableConditions().filter(hasCondition)}
function conditionSummary(){return selectedConditions().map(conditionName).join('、')||'未另外勾選'}
function exclusiveReview(){return ['臺中市','嘉義市'].includes(city.name)}
function updateSelection(selected,id,on){
 if(on&&exclusiveReview()&&['inspect','agency'].includes(id))selected.delete(id==='inspect'?'agency':'inspect');
 if(on)selected.add(id);else selected.delete(id);
}
function conditionBox(id){
 return '<label><input class="box" type="checkbox" data-condition="'+id+'" value="'+id+'" '+(hasCondition(id)?'checked':'')+'>'+esc(conditionName(id))+'</label>';
}
function renderConditions(){
 const choices=availableConditions(),active=selectedConditions();
 const quick=['ptAssist','agency','assist','inspect','delegate','demo','review','pre','interior','condo','mountain'].filter(id=>choices.includes(id)).slice(0,4);
 $('optCount').textContent=active.length||'';
 const documents=flat('doc').length,drawings=flat('plan').length;
 const summary=active.length?'<button id="goChecklist" aria-label="查看清單，文件 '+documents+' 項，圖說 '+drawings+' 項">文件 '+documents+' · 圖說 '+drawings+'　查看清單 ↓</button>':'勾選後顯示相關文件和圖說';
 $('caseFilters').innerHTML='<div class="caseIntro"><b>本案適用項目</b><span aria-live="polite">'+summary+'</span></div><div class="caseQuick">'+quick.map(conditionBox).join('')+'</div><button class="textbtn" data-options>全部條件'+icon('adjust')+'</button>';
 if(active.length)$('goChecklist').onclick=()=>{const tab=$(kind);tab.focus({preventScroll:true});tab.closest('.checklist').scrollIntoView({block:'start'})};
 $('conditions').innerHTML=active.filter(id=>!quick.includes(id)).map(id=>'<button class="filtertag" data-options>'+esc(conditionName(id))+'</button>').join('');
}
function options(requestedMode=''){
 const choices=availableConditions(),selected=new Set(selectedConditions());
 const blocks=conditionGroups.map(([name,labels],i)=>{
  const ids=choices.filter(id=>Object.hasOwn(labels,id)||(!i&&id==='ptAssist'));
  return ids.length?'<section><h3>'+name+'</h3><div class="formgrid">'+ids.map(conditionBox).join('')+'</div></section>':'';
 }).join('');
 const prompt=requestedMode?'要開啟此檢查範圍，請先勾選「'+conditionName(bookRequirements[requestedMode])+'」並套用。':'';
 const tip=exclusiveReview()?'委審與協檢請擇一。':'';
 modal(city.name+'案件條件','<div id="caseDialog"><p>'+prompt+tip+'勾選本案適用的條件。'+(choices.includes('agency')?'委審案若併拆，請同時勾選「併案拆除」。':'')+'取消勾選會保留進度與備註。未勾選不代表免附。</p><input id="conditionSearch" type="search" placeholder="搜尋條件，例如農舍、山坡地、都審" aria-label="搜尋案件條件">'+blocks+'<p id="noCondition" hidden>沒有符合的條件，請換個關鍵字。</p><div class="buttons"><button class="textbtn" id="clearConditions">清除勾選</button><button class="outline" id="cancel">取消</button><button id="apply" class="solid">套用條件</button></div></div>');
 const boxes=[...$('caseDialog').querySelectorAll('[data-condition]')];
 function sync(){for(const input of boxes)input.checked=selected.has(input.value)}
 $('caseDialog').onchange=e=>{
  if(!e.target.dataset.condition)return;
  updateSelection(selected,e.target.value,e.target.checked);sync();
 };
 $('clearConditions').onclick=()=>{selected.clear();sync()};
 const tags={review:'都審',pre:'預審',interior:'室裝',demo:'併拆 拆照',environment:'環評',traffic:'交評',renew:'都更',mountain:'水保'};
 $('conditionSearch').oninput=e=>{
  const term=normalizeTerm(e.target.value);
  for(const input of boxes){
   input.parentElement.hidden=!normalizeTerm(conditionName(input.value)+(tags[input.value]||'')).includes(term);
  }
  const sections=[...$('caseDialog').querySelectorAll('section')];
  for(const section of sections)section.hidden=!section.querySelector('label:not([hidden])');
  $('noCondition').hidden=sections.some(section=>!section.hidden);
 };
 $('apply').onclick=()=>{$('dialog').close();applyConditions(selected,requestedMode)};
}
function applyConditions(selected,requestedMode=''){
 const previous=selectedConditions();
 const changed=previous.length!==selected.size||previous.some(id=>!selected.has(id));
 if(!changed&&!requestedMode)return;
 const addingAgency=selected.has('agency')&&!hasCondition('agency');
 if(['縣府一般','縣府協審'].includes(currentTrack()))data().track=selected.has('ptAssist')?'縣府協審':'縣府一般';
 data().flags=[...selected].filter(id=>caseOptions.get(city).has(id));
 const d=data(),route=routeLabel();
 const mode=requestedMode||(!$('book').hidden?bookView.style:d.bookMode?.[route]);
 if(mode){
  d.bookMode??={};
  const missing=bookRequirements[mode]&&!hasCondition(bookRequirements[mode]);
  d.bookMode[route]=missing||mode==='khGeneral'&&addingAgency?'standard':mode;
 }
 // A stored page number may refer to a different document after filtering.
 if(changed)d.pages={};
 save();updateCityUrl();
 if(!$('book').hidden)openBinder();
 else renderList();
}

function sourceApplies(source){
 const title=source.title;
 if(/委審/.test(title)||city.name==='高雄市'&&/委託審查/.test(title))return hasCondition('agency');
 if(/協檢/.test(title))return hasCondition('inspect')||city.name==='苗栗縣'&&hasCondition('assist');
 if(/協審|協助檢視/.test(title))return hasCondition('assist')||hasCondition('ptAssist')||city.name==='新北市'&&hasCondition('agency');
 if(/預審/.test(title))return hasCondition('pre');
 if(/農舍/.test(title))return hasCondition('farm');
 if(city.name==='臺中市'&&/掛號單（一般）/.test(title))return !hasCondition('agency')&&!hasCondition('inspect');
 return true;
}
