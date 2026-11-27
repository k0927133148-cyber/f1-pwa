// 2026 正賽名單：英文名/車號/車隊依 F1 官網車號表 + FIA 參賽名單核對 (2026-11-27)
// 中文名為台灣媒體常用譯名，非官方資料
const TEAMS_2026 = [
"McLaren","Mercedes","Red Bull Racing","Ferrari","Williams",
"Racing Bulls","Aston Martin","Alpine","Haas","Audi","Cadillac"
];
const DRIVERS_2026 = [
{team:"McLaren", teamZh:"麥拉倫", en:"Lando Norris", zh:"蘭多・諾里斯", no:1, code:"NOR"},
{team:"McLaren", teamZh:"麥拉倫", en:"Oscar Piastri", zh:"奧斯卡・皮亞斯特里", no:81, code:"PIA"},
{team:"Mercedes", teamZh:"賓士", en:"George Russell", zh:"喬治・羅素", no:63, code:"RUS"},
{team:"Mercedes", teamZh:"賓士", en:"Andrea Kimi Antonelli", zh:"安德烈亞・基米・安東內利", no:12, code:"ANT"},
{team:"Red Bull Racing", teamZh:"紅牛", en:"Max Verstappen", zh:"馬克斯・維斯塔潘", no:3, code:"VER"},
{team:"Red Bull Racing", teamZh:"紅牛", en:"Isack Hadjar", zh:"伊薩克・哈賈爾", no:6, code:"HAD"},
{team:"Ferrari", teamZh:"法拉利", en:"Charles Leclerc", zh:"夏爾・勒克萊爾", no:16, code:"LEC"},
{team:"Ferrari", teamZh:"法拉利", en:"Lewis Hamilton", zh:"路易斯・漢米爾頓", no:44, code:"HAM"},
{team:"Williams", teamZh:"威廉斯", en:"Alexander Albon", zh:"亞歷山大・阿爾本", no:23, code:"ALB"},
{team:"Williams", teamZh:"威廉斯", en:"Carlos Sainz Jr.", zh:"小卡洛斯・賽恩斯", no:55, code:"SAI"},
{team:"Racing Bulls", teamZh:"小紅牛", en:"Liam Lawson", zh:"連恩・羅森", no:30, code:"LAW"},
{team:"Racing Bulls", teamZh:"小紅牛", en:"Arvid Lindblad", zh:"阿維德・林德布拉德", no:41, code:"LIN"},
{team:"Aston Martin", teamZh:"阿斯頓馬丁", en:"Fernando Alonso", zh:"費爾南多・阿隆索", no:14, code:"ALO"},
{team:"Aston Martin", teamZh:"阿斯頓馬丁", en:"Lance Stroll", zh:"蘭斯・斯托爾", no:18, code:"STR"},
{team:"Alpine", teamZh:"", en:"Pierre Gasly", zh:"皮埃爾・加斯利", no:10, code:"GAS"},
{team:"Alpine", teamZh:"", en:"Franco Colapinto", zh:"佛朗哥・科拉平托", no:43, code:"COL"},
{team:"Haas", teamZh:"哈斯", en:"Esteban Ocon", zh:"埃斯特班・奧康", no:31, code:"OCO"},
{team:"Haas", teamZh:"哈斯", en:"Oliver Bearman", zh:"奧利佛・貝爾曼", no:87, code:"BEA"},
{team:"Audi", teamZh:"奧迪", en:"Nico Hülkenberg", zh:"尼科・霍肯伯格", no:27, code:"HUL"},
{team:"Audi", teamZh:"奧迪", en:"Gabriel Bortoleto", zh:"加布里埃爾・博托萊托", no:5, code:"BOR"},
{team:"Cadillac", teamZh:"凱迪拉克", en:"Sergio Pérez", zh:"塞爾吉奧・佩雷茲", no:11, code:"PER"},
{team:"Cadillac", teamZh:"凱迪拉克", en:"Valtteri Bottas", zh:"瓦爾特里・博塔斯", no:77, code:"BOT"}
];
