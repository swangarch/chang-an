(()=>{
const labels={"按 M 或点开关城门按钮，五道城门和楼上六组双扇门会一起开合。有人挡住门扇时会暂停。楼上门位、平座、彩饰与灯位是复原推演。": "Press M or use the gate button to operate the five gateways and six pairs of upper doors. The leaves pause if blocked. Upper door positions, balconies, painted details and lighting are interpretive.", "丹凤门上层": "Danfeng upper gallery", "楼内灯景": "Lantern-lit hall", "太液池画舫": "Taiye pleasure boat", "上楼步行": "Walk upstairs", "含元殿屏风": "Hanyuan screen","丹凤门门环":"Gate fittings","太液池桥面":"Taiye footbridge","廊下瓦当":"Lotus tile ends","檐槫承托":"Eave purlin","庭院铺地":"Courtyard paths","含元殿三台":"Hanyuan terraces","含元殿双下昂":"Hanyuan · inclined arms","补间铺作": "Between-column brackets", "含元殿按复原研究在重楣上设长脚人字栱，承托柱头枋。阙楼参考懿德太子墓壁画。廊庑、院落的做法及各处曲线与尺寸属推演。麟德殿主体保留短柱双抄。": "Following a published reconstruction, long-legged chevron brackets rise from the double lintel at Hanyuan Hall to support the beam above. The que towers draw on Prince Yide’s tomb mural. The gallery and courtyard details, curves and dimensions are inferred. Linde Hall retains short posts with two projecting arms.", "含元殿下檐": "Hanyuan · lower eaves", "含元殿上檐": "Hanyuan · upper eaves", "母阙柱间": "Main que tower", "池岸廊下": "Lakeside gallery",
 "宫苑图":"Map",
 "殿北双门":"North portals","屏后廊":"Screen passage","东西朝堂":"Audience courts","官署":"Ministries","池南廊院":"South lakeside","北苑":"North gardens","玄武门":"Xuanwu Gate",
 "殿北东慢道":"East rear ramp","殿北西慢道":"West rear ramp","北门内廊":"Inside north portal","东朝堂":"East audience court","门下省庭院":"Chancellery courtyard","中书省庭院":"Secretariat courtyard","北苑宫街":"North avenue",
 "三出阙":"Triple towers",
 "丹凤门与三出阙":"Danfeng Gate and the paired towers",
 "按 M 开关五道城门。站在门扇行程内时会暂停，离开后继续。点三出阙看两翼母阙与子阙。灯位、门扇细节和阙楼尺度均为推演。":"M opens or closes all five gateways. Move clear of the doors to resume motion. Select Triple towers to see the stepped wings. The lighting, doors and dimensions are interpretations.",
 "开城门 · M":"Open gates · M","关城门 · M":"Close gates · M","请让开门扇 · M":"Step clear · M",
 "高窗":"High windows",
 "长安 · 大明宫": "Chang’an · Daming Palace",
 "唐": "Tang",
 "大明宫": "Daming Palace",
 "长安　/　宫城复原研究　15": "Chang’an　/　Reconstruction study　15",
 "飞行 · F": "Fly · F",
 "步行 · G": "Walk · G",
 "退出": "Exit",
 "速度": "Speed",
 "重置": "Reset",
 "−15 分": "−15 min",
 "▷ 播放": "▷ Play",
 "+15 分": "+15 min",
 "破晓": "Dawn",
 "晨光": "Morning",
 "正午": "Noon",
 "夕照": "Sunset",
 "初灯": "Dusk",
 "入夜": "Night",
 "子夜": "Midnight",
 "时间轴 · T": "Time · T",
 "☾ 夜景 · N": "☾ Night · N",
 "拆看斗栱": "Brackets",
 "完整建筑": "Full model",
 "揭瓦看椽": "Expose rafters",
 "梁架与檩": "Beams & purlins",
 "柱网与铺作": "Columns & brackets",
 "▷ 巡游": "▷ Tour",
 "复原依据": "Research",
 "步行起点": "Start point",
 "回起点": "Restart",
 "降": "Down",
 "升": "Up",
 "载入宫城…": "Loading the palace…",
 "昼夜与门窗": "Time and windows",
 "按 T 展开时间轴，可按分钟选择时刻或播放一天，收起即暂停。按 N 在当前视角切换日夜，巡游中也可使用。阁楼间隔开窗，栏杆、卷帘、月光、灯具和亮窗为场景推演。含元殿上下檐之间设南面十一组、东西各四组高窗。三组中央留空。数量和位置属推演，不代表确认有完整二楼。含元殿南面采用槅扇推演，中间三间开门，左右各三间闭合，两端设直棂窗。前檐敞开的方案同样见于复原研究。": "Press T to choose a minute or play a full day. Closing the timeline pauses playback. N switches between day and night, including during a tour. Open upper bays, railings, rolled blinds and lighting are artistic interpretations. Hanyuan Hall has eleven groups of high windows to the south and four on each side. Three centre panels are open. Their placement is interpretive and does not establish a second floor. At ground level, the hall has three central bays open, three closed on either side and vertical lattice windows at both ends. An open frontage is another possible reconstruction.",
 "飞行与步行": "Flying and walking",
 "按 F 自由飞行，Q 下降、E 上升。按 G 尝试在下方落脚，无法落脚时回到步行起点。左侧滑块分别设置两种模式的速度，按 Shift 临时加速，步行模式最高 50 米/秒。点「步行」或按 G，底部可换起点。WASD 移动，拖动画面转头，Shift 快走，R 回起点，Esc 退出。触屏用左下方向键和右手拖动。上下台阶自动跟随踏面。水面与高台边缘限制通行，隐藏的建筑仍保留碰撞。": "Press F to fly, Q to descend and E to rise. G lands on a walkable surface or returns you to a starting point. Each mode has a speed slider. Shift accelerates, up to 50 m/s on foot. Choose a start point below. Move with WASD, drag to look, R to reset and Esc to exit. On touchscreens use the arrows and drag to turn. Stairs follow the steps. Water and high ledges restrict movement. Hidden buildings retain collision.",
 "材质与色彩": "Materials and colour",
 "含元殿山墙与后墙取白灰面，木柱以朱色为主。广场与御道用土面，龙尾道斜坡用莲花砖，转台用素面方砖，石阶用灰石。纹样和颜色为复原推定。": "Hanyuan Hall features pale plaster and vermilion columns. The court and imperial road use earthen surfaces. The ramps have lotus bricks, the landings plain pavers and the steps grey stone. Patterns and colours are interpretations.",
 "查看门窗、夜景与材质": "Views and materials (Chinese)",
 "复原范围": "Scope",
 "以盛唐为视觉参照，综合多期遗址，未锁定某年。中轴相对间距、含元殿台基与渠桥有文献依据。含元殿取改筑后的两翼盘道，正南无登殿长阶。麟德殿采用上下重台、三殿与北附殿相连的解释。直角折坡和方形歇台是对左右盘道的推演。参考佛光寺东大殿作朱白阑额和燕尾纹。屋架按柱网生成，未复原全部榫卯。选“木架”可查看去瓦后的含元殿，右上角可切换层次。春景、人物、游舟与桥为艺术配景。外围墙线、院落、池岸与植被为示意，未复原全部宫门或室内陈设。": "The model draws on several phases of the palace, with the High Tang as its visual reference. The central axis, terraces and canal bridges follow research. The two flanking ramps represent a later arrangement, with no long central staircase. The right-angle turns and landings are interpretive. Linde Hall uses two terraces, three connected halls and a northern annex. The East Hall of Foguang Temple informed the painted beams. Select Timber frame to expose rafters. Some joinery, furnishings and gates are omitted. People, boats, gardens and the outer landscape are illustrative.",
 "拖动旋转，右键平移，滚轮缩放。按 W A S D 飞行，Q E 升降，Shift 加速。移动后拖动转头，点地点恢复环绕。按 H 隐藏界面。": "Drag to orbit, right-drag to pan and scroll to zoom. WASD starts flight. Drag to look and select a view to orbit again. Press H to hide controls.",
 "安家瑶 · 龙尾道发掘 ↗": "An Jiayao · Ramp excavations ↗",
 "何岁利 · 宫城布局研究 ↗": "He Suili · Palace layout ↗",
 "关闭": "Close",
 "漫游模式": "Movement",
 "昼夜时间轴": "Time of day",
 "收起时间轴": "Close timeline",
 "时刻": "Time",
 "构架层次": "Structure",
 "前进": "Forward",
 "向左": "Left",
 "后退": "Back",
 "向右": "Right",
 "含元殿 · 正阶柱头铺作": "Hanyuan Hall · Column-head brackets",
 "大明宫　/　含元殿　·　正阶柱头　06": "Daming Palace　/　Hanyuan Hall　06",
 "七铺作　双抄双下昂": "Seven-tier bracket set",
 "复原推演　｜　每跳 792 mm　·　四跳 3168 mm": "Two cantilever arms and two inclined arms · 792 mm per step · 3168 mm total",
 "正在载入模型": "Loading model…",
 "分层展开": "Explode",
 "整体": "Reset",
 "侧视": "Side",
 "正视": "Front",
 "单看此件": "Isolate",
 "点选构件查看包围尺寸，拖动旋转，滚轮缩放。": "Select a component for dimensions. Drag to orbit and scroll to zoom.",
 "考据与尺度": "Research (Chinese)",
 "回到宫城 ↗": "Palace ↗",
 "构件": "Component",
 "含元殿": "Hanyuan Hall",
 "丹墀": "Court",
 "木架": "Timber frame",
 "鸱尾": "Ridge finial",
 "飞廊": "Gallery",
 "丹凤门": "Danfeng Gate",
 "宣政殿": "Xuanzheng Hall",
 "紫宸殿": "Zichen Hall",
 "麟德殿": "Linde Hall",
 "太液池": "Taiye Pool",
 "龙尾道": "Dragon Tail Ramps",
 "东亭": "East Pavilion",
 "柱头": "Column head",
 "转角": "Corner",
 "南立面": "South façade",
 "楼阁": "Tower",
 "全宫": "Palace plan",
 "含元殿石阶": "Hanyuan steps",
 "东龙尾道": "East ramp",
 "西龙尾道": "West ramp",
 "太液池桥": "Taiye Bridge",
 "含元殿东山墙": "East gable",
 "龙尾道莲花砖": "Lotus paving",
 "御道土面": "Imperial road",
 "麟德殿南廊": "Linde gallery",
 "含元殿南门": "South entrance",
 "栌斗": "Base block",
 "泥道栱": "Wall arm",
 "散斗": "Small block",
 "慢栱": "Long arm",
 "交互斗": "Cross block",
 "令栱": "Outer arm",
 "下昂1": "Inclined arm 1",
 "下昂2": "Inclined arm 2",
 "华栱1": "Cantilever 1",
 "华栱2": "Cantilever 2",
 "承昂枋1": "Support beam 1",
 "承昂枋2": "Support beam 2",
 "瓜子栱": "Short arm",
 "罗汉枋": "Tie beam",
 "耍头": "Projecting head",
 "齐心斗": "Centre block",
 "载入失败": "Load failed",
 "解压宫城与材质…": "Unpacking palace and materials…",
 "载入建筑构件…": "Loading structures…",
 "显示其余": "Show all",
 "全部构件": "All components",
 "32 件　·　唐代复原方案，榫卯未全部开凿": "32 components · Tang reconstruction with partial joinery",
 "Ⅱ 暂停": "Ⅱ Pause",
 "Ⅱ 停止": "Ⅱ Stop",
 "☀ 日景 · N": "☀ Day · N",
 "拖动环绕　·　F 飞行　·　G 步行　·　H 隐藏界面": "Drag to orbit · F Fly · G Walk · H Hide controls",
 "WASD 行走　·　拖动转头　·　Shift 加速　·　R 回起点　·　Esc 退出": "WASD Walk · Drag to look · Shift Faster · R Restart · Esc Exit",
 "WASD 飞行　·　Q 降 E 升　·　拖动转头　·　Shift 加速　·　Esc 退出": "WASD Fly · Q Down · E Up · Drag to look · Shift Faster · Esc Exit",
 "该位置暂不能落脚，请切换步行起点": "No landing here. Choose another starting point.",
 "步行速度，米每秒": "Walking speed in metres per second",
 "飞行速度，米每秒": "Flight speed in metres per second"
}
function translate(s){
 const k=s.trim()
 if(Object.hasOwn(labels,k))return s.replace(k,labels[k])
 return s.replace(' 米/秒',' m/s').replace('宽 × 高 × 深','W × H × D')
 .replace(/(\d+·)(.+)/,(_,n,w)=>n+(labels[w]||w))
 .replace(/当前位置无法落脚，已回到(.+)　·　WASD 行走/,(_,name)=>'Returned to '+(labels[name]||name)+' · WASD Walk')
 .replace('载入失败　','Load failed · ')
}
const key='daming-language',toggle=document.querySelector('#lang')
const chars={"与":"與","东":"東","两":"兩","临":"臨","为":"為","书":"書","于":"於","从":"從","仪":"儀","会":"會","体":"體","侧":"側","关":"關","内":"內","净":"淨","减":"減","几":"幾","凤":"鳳","击":"擊","凿":"鑿","别":"別","动":"動","勋":"勳","区":"區","华":"華","单":"單","卫":"衛","厅":"廳","压":"壓","厢":"廂","参":"參","双":"雙","发":"發","后":"後","启":"啟","园":"園","围":"圍","图":"圖","场":"場","块":"塊","墙":"牆","处":"處","复":"復","头":"頭","夹":"夾","实":"實","宫":"宮","宽":"寬","寝":"寢","对":"對","导":"導","尝":"嘗","层":"層","属":"屬","岁":"歲","帘":"簾","并":"並","广":"廣","庐":"廬","庑":"廡","库":"庫","廪":"廩","开":"開","异":"異","当":"當","径":"徑","护":"護","报":"報","择":"擇","换":"換","据":"據","数":"數","断":"斷","无":"無","旧":"舊","时":"時","昼":"晝","显":"顯","晓":"曉","晕":"暈","暂":"暫","术":"術","机":"機","杀":"殺","条":"條","杨":"楊","构":"構","枢":"樞","标":"標","栌":"櫨","栏":"欄","树":"樹","栖":"棲","样":"樣","桥":"橋","棂":"櫺","楼":"樓","槛":"檻","横":"橫","檩":"檁","汉":"漢","没":"沒","测":"測","浏":"瀏","滚":"滾","灯":"燈","点":"點","状":"狀","献":"獻","环":"環","现":"現","瑶":"瑤","画":"畫","盘":"盤","砖":"磚","础":"礎","确":"確","离":"離","种":"種","筑":"築","简":"簡","约":"約","级":"級","纵":"縱","纹":"紋","线":"線","组":"組","细":"細","经":"經","结":"結","绕":"繞","绘":"繪","继":"繼","续":"續","维":"維","综":"綜","绿":"綠","缘":"緣","缝":"縫","缩":"縮","网":"網","罗":"羅","翘":"翹","脑":"腦","脚":"腳","舆":"輿","艺":"藝","节":"節","范":"範","莱":"萊","莲":"蓮","营":"營","补":"補","装":"裝","见":"見","观":"觀","视":"視","览":"覽","觉":"覺","触":"觸","计":"計","认":"認","讨":"討","让":"讓","议":"議","记":"記","论":"論","设":"設","证":"證","试":"試","该":"該","请":"請","读":"讀","败":"敗","质":"質","贯":"貫","资":"資","赋":"賦","车":"車","转":"轉","轮":"輪","轴":"軸","轻":"輕","载":"載","较":"較","边":"邊","迁":"遷","还":"還","这":"這","进":"進","连":"連","迹":"跡","选":"選","递":"遞","遗":"遺","邻":"鄰","采":"採","释":"釋","鉴":"鑒","钟":"鐘","铺":"鋪","锁":"鎖","错":"錯","键":"鍵","长":"長","门":"門","闭":"閉","间":"間","阁":"閣","阑":"闌","阔":"闊","阙":"闕","阴":"陰","阶":"階","陈":"陳","随":"隨","隐":"隱","页":"頁","顶":"頂","项":"項","预":"預","颜":"顏","额":"額","风":"風","飞":"飛","饰":"飾","馆":"館","驼":"駝","鸱":"鴟","鸾":"鸞","鸿":"鴻","齐":"齊","龙":"龍","台":"臺","游":"遊","余":"餘","准":"準","里":"裡","历":"歷"}
const bracketHant={"按 M 或点开关城门按钮，五道城门和楼上六组双扇门会一起开合。有人挡住门扇时会暂停。楼上门位、平座、彩饰与灯位是复原推演。": "按 M 或點開關城門按鈕，五道城門和樓上六組雙扇門會一起開合。有人擋住門扇時會暫停。樓上門位、平座、彩飾與燈位是復原推演。", "丹凤门上层": "丹鳳門上層", "楼内灯景": "樓內燈景", "太液池画舫": "太液池畫舫", "上楼步行": "上樓步行", "含元殿屏风": "含元殿屏風","丹凤门门环":"丹鳳門門環","太液池桥面":"太液池橋面","廊下瓦当":"廊下瓦當","檐槫承托":"簷槫承托","庭院铺地":"庭院鋪地","含元殿三台":"含元殿三臺","含元殿双下昂":"含元殿雙下昂","补间铺作": "補間鋪作", "含元殿按复原研究在重楣上设长脚人字栱，承托柱头枋。阙楼参考懿德太子墓壁画。廊庑、院落的做法及各处曲线与尺寸属推演。麟德殿主体保留短柱双抄。": "含元殿按復原研究在重楣上設長腳人字栱，承托柱頭枋。闕樓參考懿德太子墓壁畫。廊廡、院落的做法及各處曲線與尺寸屬推演。麟德殿主體保留短柱雙抄。", "含元殿下檐": "含元殿下簷", "含元殿上檐": "含元殿上簷", "母阙柱间": "母闕柱間", "池岸廊下": "池岸廊下"}
const traditional=s=>bracketHant[s]||s.replace(/[一-鿿]/g,c=>chars[c]||c)
 .replaceAll('皇後','皇后').replaceAll('這里','這裡').replaceAll('斗拱','斗栱').replaceAll('台灣','臺灣')
 .replaceAll('分鍾','分鐘').replaceAll('繪制','繪製').replaceAll('卷簾','捲簾').replaceAll('建築復雜','建築複雜').replaceAll('重復','重複').replaceAll('復核','覆核').replaceAll('乾欄','干欄').replaceAll('複原','復原')
const requested=new URLSearchParams(location.search).get('lang')
let saved
try{saved=localStorage.getItem(key)}catch{}
const pref=requested||saved||'zh'
const study=!!document.querySelector('#hero')
let lang=/^(zh[-_](hant|tw|hk|mo)|hant|tw|tc)/i.test(pref)?'zh-Hant':pref==='en'&&!study?'en':'zh'
const originals=new WeakMap()
function apply(node){
 const text=node.nodeType===3
 if(!text&&node.nodeType!==1)return
 if((text?node.parentElement:node)?.closest('script,style,#lang,#score'))return
 let records=originals.get(node)
 for(const name of text?['data']:['aria-label','alt','title','placeholder']){
  const val=text?node.data:node.getAttribute(name)
  if(!val)continue
  if(!records){records={};originals.set(node,records)}
  const prev=records[name],src=prev?.result===val?prev.src:val
  const result=lang==='zh-Hant'?traditional(src):lang==='en'?translate(src):src
  records[name]={src,result}
  if(val!==result){
   if(text)node.data=result
   else node.setAttribute(name,result)
  }
 }
 if(!text)node.childNodes.forEach(apply)
}
function update(change){
 if(change||requested&&!study||requested&&pref!=='en')try{localStorage.setItem(key,lang)}catch{}
 document.documentElement.lang=lang==='zh'?'zh-CN':lang
 toggle.value=lang
 apply(document.documentElement)
 if(study){
  const axes=(document.querySelector('img[src*="axes"]')?.getAttribute('src').includes('assets/images')?'../assets/images/':'')+'axes'+(lang==='zh-Hant'?'-hant':'')+'.svg'
  const img=document.querySelector('img[src*="axes"]')
  if(img){img.src=axes;img.parentElement.href=axes}
 }
 if(change){
  const u=new URL(location.href)
  u.searchParams.set('lang',lang)
  try{history.replaceState(null,'',u)}catch{}
 }
 for(const a of document.querySelectorAll('a[href]')){
  const link=new URL(a.href)
  if(link.origin===location.origin&&link.pathname.endsWith('.html')){
   if(study&&!change&&pref==='en')continue
   link.searchParams.set('lang',lang)
   a.href=link.href
  }
 }
}
toggle.onchange=()=>{lang=toggle.value;update(true)}
update(false)
new MutationObserver(events=>{
 for(const e of events){
  if(e.type==='childList')e.addedNodes.forEach(apply)
  else apply(e.target)
 }
}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt','title','placeholder']})
})()
