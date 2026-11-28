// Nội dung bài học – chỉnh sửa tại đây. Kiểu câu hỏi (t): pic, type, mc, speak, order, free.
const SKILLS=[
{name:'Listening',emoji:'🎧',color:'#4dabf7',vi:'Nghe và chọn đáp án',acts:[
 {id:'L1',title:'Animals & Colors',vi:'Nghe rồi chọn tranh đúng hoặc gõ từ em nghe được. Bấm 🔊 để nghe lại.',qs:[
  {t:'pic',say:'cat',opts:['🐱','🐶','🐟','🐦'],a:0},
  {t:'pic',say:'dog',opts:['🐱','🐶','🐟','🐦'],a:1},
  {t:'pic',say:'red',opts:['🔵','🟢','🔴','🟡'],a:2},
  {t:'pic',say:'bird',opts:['🐱','🐶','🐟','🐦'],a:3},
  {t:'type',say:'fish'},{t:'type',say:'blue'}]},
 {id:'L2',title:'Food & Weather',vi:'Nghe rồi chọn tranh đúng hoặc gõ từ em nghe được.',qs:[
  {t:'pic',say:'apple',opts:['🍎','🍞','🍚','🍌'],a:0},
  {t:'pic',say:'milk',opts:['🍞','🥛','🍚','🍌'],a:1},
  {t:'pic',say:'It is sunny.',opts:['🌧️','❄️','☀️','☁️'],a:2},
  {t:'pic',say:'It is rainy.',opts:['☀️','❄️','☁️','🌧️'],a:3},
  {t:'type',say:'bread'},{t:'type',say:'rice'}]}]},
{name:'Speaking',emoji:'🎤',color:'#ff6b9d',vi:'Nghe mẫu và đọc to',acts:[
 {id:'S1',title:'Hello!',vi:'Bấm 🔊 nghe mẫu, rồi bấm 🎤 và đọc to câu trên màn hình.',qs:[
  {t:'speak',text:'Hello, my name is Mai.'},{t:'speak',text:'I am eight years old.'},
  {t:'speak',text:'This is my mother.'},{t:'speak',text:'I like red.'},{t:'speak',text:'It is sunny today.'}]},
 {id:'S2',title:'Things I like',vi:'Nghe mẫu rồi đọc to từng câu.',qs:[
  {t:'speak',text:'I have a cat.'},{t:'speak',text:'I like apples.'},
  {t:'speak',text:'I go to school.'},{t:'speak',text:'I can swim.'},{t:'speak',text:'It is rainy.'}]}]},
{name:'Reading',emoji:'📖',color:'#2fbf71',vi:'Đọc và trả lời',acts:[
 {id:'R1',title:'Nam and Max',vi:'Đọc đoạn văn rồi chọn đáp án đúng.',qs:[
  {t:'mc',p:'Hi! I am Nam. I am nine. I have a dog. His name is Max. Max is brown. I love Max.',q:'What is the dog\'s name?',opts:['Max','Tom','Bob'],a:0},
  {t:'mc',p:'Hi! I am Nam. I am nine. I have a dog. His name is Max. Max is brown. I love Max.',q:'True or False: Nam is ten.',opts:['True','False'],a:1},
  {t:'mc',p:'Hi! I am Nam. I am nine. I have a dog. His name is Max. Max is brown. I love Max.',q:'True or False: Max is brown.',opts:['True','False'],a:0},
  {t:'mc',p:'Hi! I am Nam. I am nine. I have a dog. His name is Max. Max is brown. I love Max.',q:'True or False: Nam has a cat.',opts:['True','False'],a:1}]},
 {id:'R2',title:'Lan likes fruit',vi:'Đọc đoạn văn rồi chọn đáp án đúng.',qs:[
  {t:'mc',p:'Lan likes fruit. She likes apples and bananas. She does not like oranges. Today is sunny. Lan plays in the park with her friends.',q:'What does Lan like?',opts:['Apples','Oranges','Milk'],a:0},
  {t:'mc',p:'Lan likes fruit. She likes apples and bananas. She does not like oranges. Today is sunny. Lan plays in the park with her friends.',q:'True or False: Lan likes oranges.',opts:['True','False'],a:1},
  {t:'mc',p:'Lan likes fruit. She likes apples and bananas. She does not like oranges. Today is sunny. Lan plays in the park with her friends.',q:'How is the weather today?',opts:['Rainy','Sunny','Cold'],a:1},
  {t:'mc',p:'Lan likes fruit. She likes apples and bananas. She does not like oranges. Today is sunny. Lan plays in the park with her friends.',q:'Where does Lan play?',opts:['At school','At home','In the park'],a:2}]}]},
{name:'Writing',emoji:'✏️',color:'#b197fc',vi:'Sắp xếp, điền từ và viết câu',acts:[
 {id:'W1',title:'My family',vi:'Sắp xếp từ thành câu, chọn từ còn thiếu và viết 2 câu.',qs:[
  {t:'order',w:['My','mother','is','nice']},{t:'order',w:['I','have','a','red','bag']},
  {t:'mc',q:'I ___ a dog.',opts:['have','has','am'],a:0},{t:'mc',q:'She ___ happy.',opts:['am','is','are'],a:1},
  {t:'free',topic:'My family',hints:['mother','father','brother','sister','I have','is','nice'],min:2,ex:'I have a mother and a father. My mother is nice.'}]},
 {id:'W2',title:'My day',vi:'Sắp xếp từ thành câu, chọn từ còn thiếu và viết 2 câu.',qs:[
  {t:'order',w:['It','is','sunny','today']},{t:'order',w:['I','can','swim']},
  {t:'mc',q:'I ___ milk.',opts:['like','likes','liking'],a:0},{t:'mc',q:'He ___ rice.',opts:['like','likes','am'],a:1},
  {t:'free',topic:'My favourite animal',hints:['cat','dog','bird','fish','I like','It is','big','small'],min:2,ex:'I like cats. My cat is small.'}]}]}
];
