'use strict';
const LEVELS=['A1','A2','B1','B2'];
const pairs=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));

/* Диалоги: шаг = реплика собеседника; варианты: ответ | перевод | реакция | перевод */
const D=(id,lv,t,en,who,steps,end)=>({id,lv,t,en,who,end:end.split('|'),steps:steps.trim().split('\n\n').map(b=>{const[p,...o]=pairs(b);return{say:p[0],ru:p[1],opts:o.map(x=>({en:x[0],ru:x[1],re:x[2]||'',rru:x[3]||''}))}})});
const DIALOGS=[
D('meet','A1','Знакомство','Nice to meet you','Emma',`
Hello! My name is Emma. What is your name?|Привет! Меня зовут Эмма. Как вас зовут?
My name is _Alex.|Меня зовут Алекс (назовите своё имя).|Nice to meet you!|Приятно познакомиться!
Hi, I am _Alex.|Привет, я Алекс (назовите своё имя).|Nice to meet you!|Приятно познакомиться!

How are you today?|Как у вас дела сегодня?
I am fine, thank you.|У меня всё хорошо, спасибо.|I am happy to hear that.|Рада это слышать.
I am a little tired.|Я немного устал(а).|Oh, I am sorry.|О, мне жаль.

Do you work or study?|Вы работаете или учитесь?
I work in an office.|Я работаю в офисе.|That is interesting.|Это интересно.
I am a student.|Я студент.|Great! Good luck with your exams.|Отлично! Удачи на экзаменах.

What do you like to do in the evening?|Что вы любите делать вечером?
I like to read books.|Я люблю читать книги.|I love books too.|Я тоже люблю книги.
I like to watch films.|Я люблю смотреть фильмы.|Films are great for learning English.|Фильмы отлично помогают учить английский.

Do you want to speak again tomorrow?|Хотите поговорить снова завтра?
Yes, see you tomorrow!|Да, до завтра!
Sorry, I am busy tomorrow.|Извините, завтра я занят(а).`,'It was nice to talk to you. Goodbye!|Было приятно поговорить. До свидания!'),
D('cafe','A1','В кафе','At the café','Tom',`
Good morning! What would you like?|Доброе утро! Что будете заказывать?
I would like a coffee, please.|Я бы хотел(а) кофе, пожалуйста.|Sure, one coffee.|Конечно, один кофе.
Can I have some tea, please?|Можно мне чаю, пожалуйста?|Of course, one tea.|Конечно, один чай.

With milk or without milk?|С молоком или без?
With milk, please.|С молоком, пожалуйста.
Without milk, thank you.|Без молока, спасибо.

Would you like something to eat?|Хотите что-нибудь поесть?
Yes, a sandwich with cheese.|Да, сэндвич с сыром.|Good choice!|Хороший выбор!
No, thank you. Only the drink.|Нет, спасибо. Только напиток.|No problem.|Без проблем.

Is it for here or to go?|Здесь или с собой?
For here, please.|Здесь, пожалуйста.|Take a seat by the window.|Садитесь у окна.
To go, please.|С собой, пожалуйста.|It will be ready in two minutes.|Будет готово через две минуты.

That is five dollars. How would you like to pay?|С вас пять долларов. Как будете платить?
Can I pay by card?|Можно заплатить картой?|Yes, of course.|Да, конечно.
I will pay in cash.|Я заплачу наличными.|Thank you. Here is your change.|Спасибо. Вот ваша сдача.`,'Have a nice day!|Хорошего дня!'),
D('shop','A1','В магазине','At the shop','Kate',`
Hello! Can I help you?|Здравствуйте! Могу я вам помочь?
Yes, I am looking for a jacket.|Да, я ищу куртку.|We have many jackets.|У нас много курток.
Yes, I need a blue shirt.|Да, мне нужна синяя рубашка.|Our shirts are over there.|Наши рубашки вон там.

What size do you need?|Какой размер вам нужен?
I need a medium size.|Мне нужен средний размер.|Here you are.|Вот, пожалуйста.
A large size, please.|Большой размер, пожалуйста.|Here you are.|Вот, пожалуйста.

Do you like this one?|Вам нравится этот вариант?
Yes, it is very nice.|Да, очень красиво.|I think so too.|Я тоже так думаю.
Do you have it in black?|У вас есть такой чёрный?|Yes, we have it in black.|Да, есть в чёрном цвете.

Would you like to try it on?|Хотите примерить?
Where is the fitting room?|Где примерочная?|It is on the left.|Она слева.
No, thank you. How much is it?|Нет, спасибо. Сколько это стоит?|It is thirty dollars.|Тридцать долларов.

Would you like to buy it?|Хотите купить?
Yes, I will take it.|Да, я беру.
It is too expensive for me.|Это слишком дорого для меня.|No problem. We have a sale next week.|Ничего страшного. На следующей неделе у нас распродажа.`,'Thank you. Come back soon!|Спасибо. Приходите ещё!'),
D('way','A1','Как пройти','Finding the way','Ben',`
Hi! You look lost. Are you okay?|Привет! Кажется, вы заблудились. Всё в порядке?
Excuse me, where is the station?|Извините, где станция?|The station is not far.|Станция недалеко.
I am looking for the museum.|Я ищу музей.|The museum is not far.|Музей недалеко.

Do you want to walk or take the bus?|Хотите пойти пешком или поехать на автобусе?
I want to walk.|Я хочу пойти пешком.|Good idea. The weather is nice.|Хорошая идея. Погода хорошая.
I want to take the bus.|Я хочу поехать на автобусе.|The bus stop is here.|Остановка здесь.

Go straight and turn right at the bank. Is that clear?|Идите прямо и поверните направо у банка. Понятно?
Can you say it again, please?|Повторите, пожалуйста.|Sure. Go straight, then turn right.|Конечно. Прямо, потом направо.
Yes, thank you very much.|Да, большое спасибо.|You are welcome.|Пожалуйста.

Is this your first time in the city?|Вы впервые в этом городе?
Yes, it is my first time here.|Да, я здесь впервые.|Welcome!|Добро пожаловать!
No, I was here last year.|Нет, я был(а) здесь в прошлом году.|Welcome back!|С возвращением!`,'Have a good trip!|Хорошей поездки!'),
D('hotel','A2','В гостинице','Checking in','Laura',`
Good evening. Do you have a reservation?|Добрый вечер. У вас есть бронь?
Yes, I booked a room for two nights.|Да, я забронировал(а) номер на две ночи.|Let me check. Yes, I can see it.|Сейчас проверю. Да, вижу.
No, do you have any free rooms?|Нет, у вас есть свободные номера?|You are lucky. We have one left.|Вам повезло. Остался один.

May I see your passport, please?|Можно ваш паспорт, пожалуйста?
Sure, here is my passport.|Конечно, вот мой паспорт.|Thank you.|Спасибо.
One moment, it is in my bag.|Минутку, он в моей сумке.|Take your time.|Не торопитесь.

Your room is on the fourth floor. Do you need help with your bags?|Ваш номер на четвёртом этаже. Помочь с багажом?
Yes, please. They are very heavy.|Да, пожалуйста. Сумки очень тяжёлые.|Someone will help you in a minute.|Вам помогут через минуту.
No, thanks. Where is the lift?|Нет, спасибо. Где лифт?|It is behind you, on the left.|Он позади вас, слева.

Do you have any other questions?|Есть ли ещё вопросы?
What time is breakfast?|Во сколько завтрак?|Breakfast is from seven to ten.|Завтрак с семи до десяти.
What is the wifi password?|Какой пароль от вайфая?|It is on the card in your room.|Он на карточке в вашем номере.`,'Enjoy your stay!|Приятного отдыха!'),
D('doctor','A2','У врача','At the doctor','Dr Green',`
Come in, please. What is the problem?|Входите, пожалуйста. Что вас беспокоит?
I have a bad headache.|У меня сильно болит голова.|I am sorry to hear that.|Сочувствую.
My throat hurts.|У меня болит горло.|I am sorry to hear that.|Сочувствую.

How long have you felt like this?|Как давно вы так себя чувствуете?
It started two days ago.|Это началось два дня назад.
Since last night.|Со вчерашнего вечера.

Do you have a temperature?|У вас есть температура?
Yes, it was high this morning.|Да, утром была высокая.|I will check it now.|Сейчас проверю.
No, I do not think so.|Нет, не думаю.|That is a good sign.|Это хороший знак.

You should rest and drink a lot of water. Can you stay at home?|Вам нужно отдыхать и пить много воды. Вы можете остаться дома?
Yes, I can work from home.|Да, я могу работать из дома.|Do not work too much.|Не работайте слишком много.
How long should I stay at home?|Сколько мне нужно быть дома?|Three days will be enough.|Трёх дней будет достаточно.`,'Come back if you do not feel better. Take care!|Приходите снова, если не станет лучше. Берегите себя!'),
D('job','B1','Собеседование','Job interview','Mr Hill',`
Thank you for coming. Could you tell me about yourself?|Спасибо, что пришли. Расскажите о себе.
I have worked in sales for five years.|Я работаю в продажах пять лет.|That is solid experience.|Это солидный опыт.
I have just finished university, and I learn quickly.|Я только что окончил(а) университет и быстро учусь.|We value people who learn quickly.|Мы ценим тех, кто быстро учится.

Why are you interested in this position?|Почему вас интересует эта должность?
I am looking for a new challenge.|Я ищу новый вызов.
Your company has an excellent reputation.|У вашей компании отличная репутация.|Thank you, we are proud of it.|Спасибо, мы этим гордимся.

How do you deal with pressure at work?|Как вы справляетесь с давлением на работе?
I make a plan and start with the most important task.|Я составляю план и начинаю с самой важной задачи.|A sensible approach.|Разумный подход.
I stay calm and ask my team for advice.|Я сохраняю спокойствие и советуюсь с командой.|Teamwork matters here.|Командная работа у нас важна.

Do you have any questions for us?|У вас есть к нам вопросы?
What would my typical day look like?|Как выглядел бы мой обычный день?|You would spend most of it with clients.|Большую часть дня вы бы работали с клиентами.
When can I expect your decision?|Когда мне ждать вашего решения?|We will call you by Friday.|Мы позвоним вам до пятницы.`,'It was a pleasure to meet you.|Было приятно познакомиться.'),
D('remote','B2','Спор об удалёнке','Debating remote work','Nora',`
Everyone says remote work is the future. Do you agree?|Все говорят, что удалённая работа — это будущее. Вы согласны?
I agree to some extent, but it depends on the job.|Отчасти согласен, но это зависит от работы.|Fair point.|Справедливо.
Actually, I believe offices will never disappear.|Вообще-то я считаю, что офисы никогда не исчезнут.|That is a bold claim.|Смелое утверждение.

Some managers worry that people are less productive at home.|Некоторые руководители опасаются, что дома люди менее продуктивны.
In my experience, there are fewer distractions at home.|По моему опыту, дома меньше отвлекающих факторов.
They should measure results rather than hours.|Им следует оценивать результаты, а не часы.|I could not agree more.|Полностью согласна.

But what about loneliness? Surely that is a serious drawback.|А как же одиночество? Это ведь серьёзный недостаток.
You have a point, although people can meet once a week.|Вы правы, хотя люди могут встречаться раз в неделю.|That might be a decent compromise.|Это может быть неплохим компромиссом.
That is true, and companies tend to ignore it.|Это правда, и компании склонны это игнорировать.|Unfortunately, they do.|К сожалению, да.

So what would be the ideal arrangement?|Так каким был бы идеальный вариант?
If it were up to me, everyone would choose for themselves.|Если бы решал(а) я, каждый выбирал бы сам.
A mix of both would suit most people.|Сочетание того и другого подошло бы большинству.`,'You have given me something to think about.|Вы дали мне пищу для размышлений.')
];

const L=(id,lv,t,rule,p)=>({id,lv,t,rule,p:pairs(p)});
const LESSONS=[
L('be','A1','Глагол to be','В английском нельзя пропустить глагол: «Я дома» — I <b>am</b> at home. I am, you / we / they are, he / she / it is.',`
I am at home.|Я дома.
She is my sister.|Она моя сестра.
We are ready.|Мы готовы.
He is not at work.|Он не на работе.
They are good friends.|Они хорошие друзья.
Are you hungry?|Ты голоден?`),
L('simple','A1','Мой обычный день','Для привычек берём Present Simple. С he, she, it к глаголу добавляется <b>-s</b>: I work, но she work<b>s</b>.',`
I get up at seven.|Я встаю в семь.
She drinks tea in the morning.|Она пьёт чай утром.
We work every day.|Мы работаем каждый день.
He reads before bed.|Он читает перед сном.
They live near the park.|Они живут рядом с парком.
I go to bed late.|Я ложусь спать поздно.`),
L('dont','A1','Вопросы и отрицания','Помощник <b>do / does</b> нужен в вопросе и в отрицании. После does окончание -s исчезает: Does she work?',`
Do you speak English?|Ты говоришь по-английски?
I do not eat meat.|Я не ем мясо.
Does he live here?|Он живёт здесь?
She does not like coffee.|Она не любит кофе.
Where do you work?|Где ты работаешь?
We do not have a car.|У нас нет машины.`),
L('food','A1','Еда и покупки','<b>a / an</b> ставим перед одним предметом, <b>some</b> — перед тем, что не считают поштучно: an apple, some water.',`
I would like some water.|Я хотел бы воды.
How much is this bag?|Сколько стоит эта сумка?
I need an apple and some bread.|Мне нужно яблоко и немного хлеба.
The soup is very hot.|Суп очень горячий.
Can I have the menu, please?|Можно меню, пожалуйста?
This cheese is too expensive.|Этот сыр слишком дорогой.`),
L('there','A1','Дом и город','<b>There is</b> (один) и <b>there are</b> (много) говорят, что где-то что-то есть.',`
There is a bank near here.|Рядом есть банк.
There are two windows in my room.|В моей комнате два окна.
The keys are on the table.|Ключи на столе.
Is there a shop in this street?|На этой улице есть магазин?
The cat is under the chair.|Кошка под стулом.
My house is next to the school.|Мой дом рядом со школой.`),
L('now','A1','Прямо сейчас','Действие в этот момент: am / is / are + глагол с <b>-ing</b>. I am reading — я читаю сейчас.',`
I am reading a book.|Я читаю книгу (сейчас).
She is cooking dinner.|Она готовит ужин.
It is raining now.|Сейчас идёт дождь.
What are you doing?|Что ты делаешь?
They are waiting for us.|Они ждут нас.
He is not sleeping.|Он не спит.`),
L('past','A2','Вчера','Законченное прошлое — Past Simple: work<b>ed</b> или особая форма (go — <b>went</b>). В вопросе и отрицании — did.',`
I went to the cinema yesterday.|Вчера я ходил в кино.
We bought a new table.|Мы купили новый стол.
Did you see my phone?|Ты видел мой телефон?
She did not call me.|Она мне не позвонила.
They were very tired.|Они были очень уставшими.
He finished work at six.|Он закончил работу в шесть.`),
L('future','A2','Планы','Уже решили — <b>going to</b>. Решили только что или обещаем — <b>will</b>.',`
I am going to buy a bike.|Я собираюсь купить велосипед.
We are going to visit my parents.|Мы собираемся навестить моих родителей.
I will help you.|Я помогу тебе.
It will be cold tomorrow.|Завтра будет холодно.
What are you going to do?|Что ты собираешься делать?
I will not be late.|Я не опоздаю.`),
L('compare','A2','Сравнения','Короткие слова: cheap — cheap<b>er</b>. Длинные: <b>more</b> expensive. Особые: good — better, bad — worse.',`
This road is shorter.|Эта дорога короче.
My room is bigger than yours.|Моя комната больше твоей.
Today is better than yesterday.|Сегодня лучше, чем вчера.
The train is more expensive than the bus.|Поезд дороже автобуса.
She is the best student in the class.|Она лучшая ученица в классе.
It is the oldest house in the city.|Это самый старый дом в городе.`),
L('perfect','B1','Опыт и результат','Present Perfect: have / has + третья форма. Важен результат или опыт, а не точное время.',`
I have already finished the report.|Я уже закончил отчёт.
Have you ever been to London?|Ты когда-нибудь был в Лондоне?
She has lost her keys.|Она потеряла ключи.
We have known each other for years.|Мы знаем друг друга много лет.
I have never tried this dish.|Я никогда не пробовал это блюдо.
He has not answered yet.|Он ещё не ответил.`),
L('if','B1','Если…','После <b>if</b> о реальном будущем ставим настоящее время: If it rains, we will stay. О воображаемом — прошедшее + would.',`
If it rains, we will stay at home.|Если пойдёт дождь, мы останемся дома.
If you hurry, you will catch the train.|Если поторопишься, успеешь на поезд.
If I had more time, I would travel.|Если бы у меня было больше времени, я бы путешествовал.
What would you do if you were me?|Что бы ты сделал на моём месте?
I will call you if I need help.|Я позвоню, если мне понадобится помощь.
If I were you, I would wait.|На твоём месте я бы подождал.`),
L('passive','B2','Пассивный залог','Когда важно действие, а не исполнитель: be + третья форма. The bridge <b>was built</b>.',`
The bridge was built in two years.|Мост построили за два года.
The meeting has been cancelled.|Встречу отменили.
The results will be published soon.|Результаты скоро опубликуют.
Mistakes were made on both sides.|Ошибки допустили обе стороны.
The house is being repaired.|Дом сейчас ремонтируют.
He is said to be very rich.|Говорят, он очень богат.`),
L('regret','B2','Сожаления','О прошлом, которое не изменить: <b>if + had done, would have done</b>; <b>should have done</b>; <b>wish + had done</b>.',`
I should have told you earlier.|Мне следовало сказать тебе раньше.
If I had known, I would have come.|Если бы я знал, я бы пришёл.
I wish I had studied harder.|Жаль, что я не учился усерднее.
You could have asked for help.|Ты мог бы попросить о помощи.
She would have won if she had tried.|Она бы победила, если бы попыталась.
We should not have waited so long.|Нам не стоило так долго ждать.`)
];

const B=(id,lv,t,ru,txt,q)=>({id,lv,t,ru,s:pairs(txt),q:q.trim().split('\n').map(l=>{const[a,...o]=l.split('|').map(x=>x.trim());return{q:a,o}})});
/* ¶ — новый абзац; в вопросах первый вариант верный */
const BOOKS=[
B('umbrella','A1','The Red Umbrella','Красный зонт',`
It is Monday morning.|Утро понедельника.
Anna is at the bus stop.|Анна на автобусной остановке.
It is raining, and she has a big red umbrella.|Идёт дождь, и у неё большой красный зонт.
¶An old man is at the bus stop too.|На остановке стоит и пожилой мужчина.
He does not have an umbrella.|У него нет зонта.
His hat is wet, and his coat is wet.|Его шляпа мокрая, и пальто мокрое.
¶"Come here, please," says Anna.|«Идите сюда, пожалуйста», — говорит Анна.
"My umbrella is big."|«У меня большой зонт».
"Thank you," says the man.|«Спасибо», — говорит мужчина.
"You are very kind."|«Вы очень добры».
¶They wait and talk.|Они ждут и разговаривают.
The man has a small shop. He sells flowers.|У мужчины маленький магазин. Он продаёт цветы.
The bus comes, and they say goodbye.|Приходит автобус, и они прощаются.
¶On Tuesday the sun is out.|Во вторник светит солнце.
Anna comes to her office and sees flowers on her table.|Анна приходит в офис и видит на своём столе цветы.
They are red, like her umbrella.|Они красные, как её зонт.
There is a card: "Now I have an umbrella too. Thank you!"|Рядом открытка: «Теперь у меня тоже есть зонт. Спасибо!»`,`
What is the weather like on Monday?|It is raining|It is sunny|It is cold and white
What does the man sell?|Flowers|Umbrellas|Hats
Why are the flowers red?|Her umbrella is red|His hat is red|The bus is red`),
B('cat','A1','A Cat at Work','Кот на работе',`
Our office has a new worker.|В нашем офисе новый работник.
His name is Mister Black, and he is a cat.|Его зовут Мистер Блэк, и он кот.
¶He comes to work at eight.|Он приходит на работу в восемь.
He does not drink coffee. He drinks milk.|Он не пьёт кофе. Он пьёт молоко.
He sits on my computer because it is warm.|Он сидит на моём компьютере, потому что тот тёплый.
I cannot write my letters.|Я не могу писать письма.
¶At ten we have a meeting.|В десять у нас встреча.
Mister Black sleeps on the table.|Мистер Блэк спит на столе.
The boss talks and talks.|Начальник всё говорит и говорит.
The cat opens one eye and says "Meow".|Кот открывает один глаз и говорит «Мяу».
Everyone laughs, and the meeting is over.|Все смеются, и встреча окончена.
¶At five we go home, but Mister Black stays.|В пять мы идём домой, а Мистер Блэк остаётся.
At night there are mice in the office.|Ночью в офисе бывают мыши.
Now his real work starts.|Теперь начинается его настоящая работа.`,`
Why does the cat sit on the computer?|It is warm|It is new|It is big
What happens at ten?|There is a meeting|The cat goes home|The mice come
When does his real work start?|At night|At eight|At ten`),
B('soup','A1','Grandmother\'s Soup','Бабушкин суп',`
Max lives in a big city.|Макс живёт в большом городе.
His grandmother lives in a small village.|Его бабушка живёт в маленькой деревне.
On Sunday he calls her.|В воскресенье он ей звонит.
"Grandmother, I want to make your soup," he says.|«Бабушка, я хочу приготовить твой суп», — говорит он.
¶"It is easy," she says.|«Это просто», — говорит она.
"You need water, potatoes and one onion."|«Нужны вода, картошка и одна луковица».
Max writes everything down.|Макс всё записывает.
"How much salt?" he asks.|«Сколько соли?» — спрашивает он.
"Not much, but not little," says his grandmother.|«Не много, но и не мало», — говорит бабушка.
¶Max cooks for two hours.|Макс готовит два часа.
The soup is hot, but it is not the same.|Суп горячий, но он не такой.
He calls again. "What is wrong?"|Он звонит снова. «Что не так?»
"You are alone," she says.|«Ты один», — говорит она.
"My soup is for a family."|«Мой суп — для семьи».
¶Next Sunday Max takes the train to the village.|В следующее воскресенье Макс едет на поезде в деревню.
They cook together, and the soup is very good.|Они готовят вместе, и суп очень вкусный.`,`
Where does the grandmother live?|In a village|In a big city|In a hotel
What does Max need for the soup?|Potatoes and an onion|Fish and milk|Bread and cheese
Why is the soup good at the end?|They cook together|There is more salt|It is very hot`),
B('train','A2','The Last Train','Последний поезд',`
David ran into the station at midnight.|Дэвид вбежал на станцию в полночь.
The last train was already moving.|Последний поезд уже тронулся.
He stopped and tried to breathe.|Он остановился и попытался отдышаться.
¶"You are the third person today," said a voice.|«Вы сегодня третий», — произнёс голос.
A woman in a blue uniform was closing the ticket office.|Женщина в синей форме закрывала билетную кассу.
"The next train leaves at six in the morning," she told him.|«Следующий поезд отходит в шесть утра», — сказала она ему.
¶It was cold outside, and all the hotels were full.|На улице было холодно, и все гостиницы были заполнены.
The woman looked at his thin jacket.|Женщина посмотрела на его тонкую куртку.
"There is a piano in the waiting room," she said. "Can you play?"|«В зале ожидания есть пианино, — сказала она. — Вы умеете играть?»
David smiled for the first time that day.|Дэвид впервые за день улыбнулся.
He was a music teacher.|Он был учителем музыки.
¶He played quietly at first, and then louder.|Сначала он играл тихо, потом громче.
A driver came in with hot tea, and two students began to sing.|Вошёл водитель с горячим чаем, а двое студентов запели.
Nobody slept that night, but nobody was sad.|Никто не спал той ночью, но никто и не грустил.
¶When the morning train arrived, David almost missed it again.|Когда пришёл утренний поезд, Дэвид чуть снова на него не опоздал.`,`
Why did David stay at the station?|He missed the last train|He worked there|He lost his ticket
What was in the waiting room?|A piano|A bed|A small shop
What was David's job?|Music teacher|Driver|Student`),
B('map','A2','The Map in the Book','Карта в книге',`
Lena bought an old book at the market.|Лена купила на рынке старую книгу.
At home a piece of paper fell out of it.|Дома из неё выпал лист бумаги.
It was a map of her own town, but it was eighty years old.|Это была карта её родного города, но восьмидесятилетней давности.
Someone had drawn a small star near the river.|Кто-то нарисовал маленькую звезду у реки.
¶The next day she followed the map with her brother.|На следующий день она пошла по карте вместе с братом.
Many streets had new names, and one bridge was gone.|У многих улиц были новые названия, а одного моста не стало.
They asked an old woman about the star.|Они спросили пожилую женщину о звезде.
¶She looked at the map for a long time.|Она долго смотрела на карту.
"My father drew this," she said softly.|«Это нарисовал мой отец», — тихо сказала она.
"He planted a tree there on the day I was born."|«Он посадил там дерево в день, когда я родилась».
¶They walked to the river together.|Они вместе пошли к реке.
The tree was still there, taller than any house in the street.|Дерево всё ещё стояло там, выше любого дома на улице.
Lena gave the map to the woman.|Лена отдала карту женщине.
Some treasures already have an owner.|У некоторых сокровищ уже есть хозяин.`,`
How old was the map?|Eighty years old|Eight years old|One year old
What did the star show?|A tree|A bridge|A treasure of gold
What did Lena do with the map?|She gave it to the woman|She sold it|She lost it`),
B('radio','B1','The Lighthouse Radio','Радио на маяке',`
The lighthouse had been empty for years when Martin moved in.|Маяк пустовал много лет, когда туда переехал Мартин.
He wanted silence, because he was trying to finish a novel.|Он хотел тишины, потому что пытался закончить роман.
¶On the first night he found an old radio under the stairs.|В первую ночь он нашёл под лестницей старое радио.
It should not have worked, but it did.|Оно не должно было работать, но работало.
Every evening at nine a man read the weather for ships.|Каждый вечер в девять мужчина читал прогноз погоды для кораблей.
His voice was calm, and he always finished with the same words: "Come home safely."|Голос был спокойным, и он всегда заканчивал одними и теми же словами: «Возвращайтесь домой благополучно».
¶After a month Martin noticed something strange.|Через месяц Мартин заметил нечто странное.
The forecast was never right for that day, but it was always right for the next one.|Прогноз никогда не совпадал с этим днём, но всегда совпадал со следующим.
¶Then one evening the voice warned of a terrible storm.|А потом однажды вечером голос предупредил об ужасном шторме.
The sky was clear, and the fishermen in the village laughed at Martin.|Небо было ясным, и рыбаки в деревне посмеялись над Мартином.
Only one captain, who had heard stories about the lighthouse, believed him.|Поверил ему только один капитан, который слышал истории о маяке.
He persuaded the others to stay in the harbour.|Он убедил остальных остаться в гавани.
¶The storm destroyed half of the pier, but nobody was hurt.|Шторм разрушил половину пирса, но никто не пострадал.
When Martin turned on the radio again, there was only silence.|Когда Мартин снова включил радио, там была лишь тишина.
He finally had what he had come for, and he missed the voice more than he expected.|Он наконец получил то, за чем приехал, и скучал по голосу сильнее, чем ожидал.`,`
Why did Martin move to the lighthouse?|To finish a novel|To repair the radio|To become a captain
What was strange about the forecast?|It described the next day|It was always wrong|It was in another language
Who believed Martin?|One captain|All the fishermen|Nobody`),
B('repair','B2','The Repair Shop','Мастерская',`
Mrs Okoro's repair shop stood between a bank and a phone store, and it looked as though it had been forgotten by both.|Мастерская миссис Окоро стояла между банком и салоном телефонов и выглядела так, будто о ней забыли оба.
She mended whatever people brought her: clocks, lamps, and once even an argument.|Она чинила всё, что ей приносили: часы, лампы, а однажды даже ссору.
¶One afternoon a young man placed a broken music box on the counter.|Однажды днём молодой человек поставил на прилавок сломанную музыкальную шкатулку.
"It belonged to my mother," he said. "I was told it could not be repaired."|«Она принадлежала моей матери, — сказал он. — Мне сказали, что починить её нельзя».
"By people who sell new ones, I suppose," Mrs Okoro replied.|«Полагаю, те, кто продаёт новые», — ответила миссис Окоро.
¶She worked on it for three weeks, refusing to discuss the price.|Она работала над ней три недели, отказываясь обсуждать цену.
Had she charged for every hour, he could never have afforded it.|Если бы она брала деньги за каждый час, он никогда не смог бы себе этого позволить.
¶When he returned, the box played perfectly, except for a single missing note.|Когда он вернулся, шкатулка играла безупречно, если не считать одной пропущенной ноты.
"I could have fixed that as well," she admitted, "but there was a scratch beside it, made by a very small hand."|«Я могла бы исправить и это, — призналась она, — но рядом была царапина, сделанная очень маленькой рукой».
"I assumed you would rather keep it."|«Я предположила, что вы предпочтёте её сохранить».
¶He listened to the gap in the melody and suddenly remembered being four years old.|Он вслушался в пробел в мелодии и вдруг вспомнил себя четырёхлетним.
Not everything that is broken, he realised, needs to be repaired.|Не всё сломанное, понял он, нуждается в починке.`,`
What had the young man been told?|The box could not be repaired|The box was worthless|The shop was closed
Why did she leave one note missing?|It held a memory|She lacked the parts|He could not pay
What is the main idea?|Some flaws are worth keeping|New things are better|Repairs are too expensive`)
];

const SOUNDS=[
{id:'th',ipa:'θ',t:'th глухой',tip:'Поставьте кончик языка между зубами и просто выдохните. Голос не включаем. Это не «с» и не «т».',p:[['think','sink'],['three','tree'],['thank','tank'],['mouth','mouse'],['thick','sick']],f:['I think it is Thursday.','Thank you for everything.','Three things are on the table.']},
{id:'dh',ipa:'ð',t:'th звонкий',tip:'Язык там же, между зубами, но с голосом: должно быть лёгкое жужжание. Это не «з» и не «д».',p:[['they','day'],['then','den'],['those','doze'],['breathe','breeze']],f:['This is my brother.','They are with their mother.','That is the other one.']},
{id:'w',ipa:'w',t:'w, а не v',tip:'Вытяните губы трубочкой, как для «у», и быстро раскройте. Зубы губ не касаются. Для v, наоборот, зубы касаются нижней губы.',p:[['west','vest'],['wine','vine'],['wet','vet'],['while','vile']],f:['We want some water.','Where were you last week?','The weather is very wet.']},
{id:'ii',ipa:'iː ɪ',t:'Долгий и краткий i',tip:'В sheep губы в улыбке и звук тянется. В ship звук короткий и расслабленный, ближе к «ы».',p:[['sheep','ship'],['leave','live'],['seat','sit'],['feel','fill'],['sit','seat']],f:['Please sit in this seat.','I live near the beach.','She feels a little ill.']},
{id:'ae',ipa:'æ',t:'Широкий a',tip:'Откройте рот широко, как для «а», а скажите «э». В bed рот открыт гораздо меньше.',p:[['bad','bed'],['man','men'],['sat','set'],['pan','pen'],['bag','beg']],f:['That man has a black bag.','My cat sat on the map.','I am happy and relaxed.']},
{id:'h',ipa:'h',t:'Лёгкое h',tip:'Это просто выдох, как будто дышите на стекло. Русское «х» слишком шумное: корень языка не поднимаем.',p:[['hat','at'],['hair','air'],['hill','ill'],['hand','and']],f:['He has a happy home.','How is her husband?','I hope he is here.']},
{id:'end',ipa:'-d -g -z',t:'Звонкий конец слова',tip:'По-русски «луг» звучит как «лук», а в английском конец остаётся звонким. Чуть удлините гласный перед ним.',p:[['bag','back'],['eyes','ice'],['feed','feet'],['had','hat'],['need','neat']],f:['The dog had a big bed.','I need five red bags.','His eyes are good.']},
{id:'ng',ipa:'ŋ',t:'Окончание ‑ng',tip:'Задняя часть языка прижата к нёбу, воздух идёт через нос. Звука «г» в конце нет.',p:[['thing','thin'],['sing','sin'],['wing','win'],['king','kin']],f:['I am going home.','She is singing a song.','He is reading in the evening.']},
{id:'er',ipa:'ɜː',t:'Звук в work и bird',tip:'Губы нейтральные, язык посередине рта. Что-то между «ё» и «э», без чёткого «о».',p:[['work','walk'],['bird','bed'],['first','fast'],['her','hair']],f:['I work with her.','The first word is hard.','Her birthday is on Thursday.']}
];
const TIPS=[[/th/,'th: кончик языка между зубами'],[/^wh?/,'w: губы трубочкой, зубы не касаются губ'],[/^h/,'h: лёгкий выдох, мягче русского «х»'],[/ing$/,'-ng: через нос, без «г» в конце'],[/v/,'v: верхние зубы касаются нижней губы'],[/(ir|ur|er|wor)/,'ɜː: губы нейтральные, между «ё» и «э»'],[/(ee|ea|ie)/,'долгое i: губы в улыбке, звук тянется'],[/[bdgz]$/,'конец слова остаётся звонким'],[/r/,'r: язык не дрожит и не касается нёба'],[/^[^aeiou]*a[^aeiouwyr]+$/,'æ: рот открыт широко, между «а» и «э»']];

const READLINKS=[['Project Gutenberg','Бесплатная классика: скачайте книгу как Plain Text и откройте здесь','https://www.gutenberg.org'],['News in Levels','Одна новость на трёх уровнях сложности','https://www.newsinlevels.com']];
const DEMO={en:pairs(`0|4.2|Good morning! This is my city.
4.6|9|Every day I walk to the river.
9.4|13.6|The water is quiet and blue.
14|18.6|I drink my coffee and watch the boats.
19|23|Then I go to work.
23.4|28|What do you see from your window?`),ru:pairs(`0|4.2|Доброе утро! Это мой город.
4.6|9|Каждый день я иду к реке.
9.4|13.6|Вода тихая и синяя.
14|18.6|Я пью кофе и смотрю на лодки.
19|23|Потом я иду на работу.
23.4|28|А что видно из вашего окна?`)};

/* ---------- Новые книги и статьи (k:1 — статья) ---------- */
const A=(...a)=>({...B(...a),k:1});
BOOKS.push(
B('keys','A1','Where Are My Keys?','Где мои ключи?',`
Tom is late for work.|Том опаздывает на работу.
He has his bag and his phone, but he does not have his keys.|У него есть сумка и телефон, но нет ключей.
¶"Where are my keys?" he asks.|«Где мои ключи?» — спрашивает он.
His wife looks under the table.|Его жена смотрит под столом.
His son looks in the kitchen.|Его сын ищет на кухне.
The keys are not there.|Ключей там нет.
¶Tom opens the fridge because he is hungry.|Том открывает холодильник, потому что он голоден.
The keys are next to the milk!|Ключи лежат рядом с молоком!
¶"Dad," says his son, "today is Sunday."|«Папа, — говорит сын, — сегодня воскресенье».
Tom laughs and makes breakfast for everyone.|Том смеётся и готовит завтрак для всех.`,`
What is Tom looking for?|His keys|His phone|His bag
Where are the keys?|In the fridge|Under the table|In the bag
Why does Tom stay at home?|It is Sunday|He is ill|It is raining`),
A('water','A1','Water Is Life','Вода — это жизнь',`
People need water every day.|Людям каждый день нужна вода.
We drink it, cook with it and wash with it.|Мы пьём её, готовим и моемся с ней.
¶Most of the Earth is blue because it is under water.|Большая часть Земли голубая, потому что она под водой.
But almost all of this water is in the sea, and it is salty.|Но почти вся эта вода в море, и она солёная.
We cannot drink it.|Мы не можем её пить.
¶Only a small part is fresh water.|Только малая часть — пресная вода.
Much of it is ice in very cold places.|Многое из неё — лёд в очень холодных местах.
¶So clean water is important.|Поэтому чистая вода важна.
Turn off the water when you brush your teeth.|Выключайте воду, когда чистите зубы.
It is easy, and it helps.|Это легко, и это помогает.`,`
Why can't we drink sea water?|It is salty|It is cold|It is blue
Where is much of the fresh water?|In ice|In the sea|In the sky
What does the text ask you to do?|Turn off the water|Drink sea water|Cook every day`),
A('london','A1','A Day in London','День в Лондоне',`
London is the capital of the United Kingdom.|Лондон — столица Соединённого Королевства.
It is a big and busy city.|Это большой и оживлённый город.
¶In the morning, you can walk by the river Thames.|Утром можно погулять у реки Темзы.
You can see Big Ben and a big wheel called the London Eye.|Можно увидеть Биг-Бен и большое колесо под названием «Лондонский глаз».
¶At lunch, many people eat a sandwich in the park.|В обед многие едят сэндвич в парке.
In the afternoon, you can visit the British Museum.|Днём можно сходить в Британский музей.
It is free!|Это бесплатно!
¶The red buses have two floors.|У красных автобусов два этажа.
Sit upstairs and look at the streets.|Сядьте наверху и смотрите на улицы.
Take an umbrella, because it often rains.|Возьмите зонт, потому что часто идёт дождь.`,`
What is the Thames?|A river|A museum|A bus
How much is the British Museum?|It is free|Two pounds|Ten pounds
What is special about the red buses?|They have two floors|They are free|They are very small`),
A('cats','A1','Why Do Cats Sleep So Much?','Почему кошки так много спят?',`
Many cats sleep more than twelve hours a day.|Многие кошки спят больше двенадцати часов в день.
Are they lazy? No!|Они ленивые? Нет!
¶Cats are hunters.|Кошки — охотники.
A hunter needs to run very fast for a short time.|Охотнику нужно очень быстро бежать короткое время.
Then it needs to rest.|Потом ему нужен отдых.
¶Your cat gets its food from you.|Ваша кошка получает еду от вас.
But its body is still the body of a hunter.|Но её тело — всё ещё тело охотника.
¶Cats are often awake early in the morning and in the evening.|Кошки часто не спят рано утром и вечером.
So now you know why your cat wants to play at five o'clock in the morning.|Теперь вы знаете, почему ваша кошка хочет играть в пять утра.`,`
How long do many cats sleep?|More than twelve hours|Five hours|Two hours
Why do cats rest a lot?|They are hunters|They are lazy|They are old
When are cats often awake?|Early in the morning|At lunch|Never`),
B('magi','A2','The Gift of the Magi (after O. Henry)','Дары волхвов (по О. Генри)',`
It was the day before Christmas, and Della had only one dollar and eighty-seven cents.|Был канун Рождества, а у Деллы был всего один доллар восемьдесят семь центов.
She wanted to buy a present for her husband, Jim.|Она хотела купить подарок своему мужу Джиму.
¶They were poor, but they had two beautiful things.|Они были бедны, но у них были две прекрасные вещи.
One was Jim's gold watch, and the other was Della's long hair.|Одной были золотые часы Джима, а другой — длинные волосы Деллы.
¶Della went to a shop and sold her hair for twenty dollars.|Делла пошла в магазин и продала свои волосы за двадцать долларов.
With the money she bought a chain for Jim's watch.|На эти деньги она купила цепочку для часов Джима.
¶When Jim came home, he looked at her and said nothing.|Когда Джим пришёл домой, он посмотрел на неё и ничего не сказал.
Then he gave her a small box.|Потом он дал ей маленькую коробочку.
Inside were beautiful combs for her long hair.|Внутри были красивые гребни для её длинных волос.
¶"My hair grows fast," she said, and gave him the chain.|«Мои волосы быстро растут», — сказала она и отдала ему цепочку.
Jim smiled and sat down.|Джим улыбнулся и сел.
"I sold my watch to buy your combs," he said.|«Я продал часы, чтобы купить тебе гребни», — сказал он.
¶They lost their best things, but they gave each other the best gifts.|Они лишились своих лучших вещей, но подарили друг другу лучшие подарки.`,`
What did Della sell?|Her hair|Her watch|Her combs
What did Jim buy?|Combs|A chain|A watch
Why did Jim sell his watch?|To buy a present|To pay for the flat|It was broken`),
B('prince','A2','The Happy Prince (after Oscar Wilde)','Счастливый принц (по Оскару Уайльду)',`
High above the city stood the statue of the Happy Prince.|Высоко над городом стояла статуя Счастливого принца.
He was covered with gold, and his eyes were two blue stones.|Он был покрыт золотом, а глазами были два синих камня.
¶One autumn night a little swallow slept between his feet.|Однажды осенней ночью между его ног уснула маленькая ласточка.
A drop of water fell on the bird, but there was no rain.|На птицу упала капля воды, но дождя не было.
The Prince was crying.|Принц плакал.
¶"From here I can see all the poor people in my city," he said.|«Отсюда я вижу всех бедняков моего города», — сказал он.
"Please take my gold and give it to them."|«Пожалуйста, возьми моё золото и отдай им».
¶Every day the swallow took a little gold to a poor family.|Каждый день ласточка относила немного золота бедной семье.
The children had bread again, and they laughed in the street.|У детей снова был хлеб, и они смеялись на улице.
¶Winter came, and all the other birds were in Egypt.|Пришла зима, и все остальные птицы были в Египте.
The swallow was very cold, but she did not leave her friend.|Ласточке было очень холодно, но она не оставила друга.
¶Now the Prince was grey, but he was truly happy.|Теперь принц был серым, но по-настоящему счастливым.`,`
Why was the Prince crying?|He saw poor people|He was cold|He lost his gold
What did the swallow do?|Gave gold to the poor|Flew to Egypt|Took the gold for herself
How did the Prince look at the end?|Grey|Gold|Blue`),
A('sleep','A2','Why Do We Sleep?','Зачем мы спим?',`
We spend about a third of our lives asleep.|Мы проводим во сне около трети жизни.
It looks like nothing is happening, but the brain is working.|Кажется, что ничего не происходит, но мозг работает.
¶While you sleep, your brain keeps useful memories.|Пока вы спите, мозг сохраняет полезные воспоминания.
That is why it is a good idea to learn new words in the evening and repeat them in the morning.|Поэтому полезно учить новые слова вечером и повторять их утром.
¶Most adults need at least seven hours of sleep.|Большинству взрослых нужно не меньше семи часов сна.
When we sleep less, we make more mistakes and get angry faster.|Когда мы спим меньше, мы делаем больше ошибок и быстрее злимся.
¶Do you want to sleep better?|Хотите спать лучше?
Go to bed at the same time every day.|Ложитесь в одно и то же время каждый день.
Keep the room dark and cool.|Пусть в комнате будет темно и прохладно.
Put your phone in another room.|Положите телефон в другую комнату.`,`
What does the brain do at night?|It keeps memories|It stops|It grows
How much sleep do most adults need?|At least seven hours|Four hours|Twelve hours
Where should your phone be?|In another room|Under the pillow|In your hand`),
A('bridge','A2','How Do Bridges Stand?','На чём держатся мосты?',`
A bridge looks simple, but it is always fighting.|Мост выглядит простым, но он всё время борется.
Its own weight pulls it down, and so do cars, trains and wind.|Его тянет вниз собственный вес, а также машины, поезда и ветер.
¶The oldest idea is the arch.|Самая старая идея — арка.
In an arch, the stones push against each other, and the weight goes down into the ground.|В арке камни давят друг на друга, и вес уходит в землю.
Some Roman arches are two thousand years old.|Некоторым римским аркам две тысячи лет.
¶Long bridges often hang from strong steel cables.|Длинные мосты часто висят на прочных стальных тросах.
The cables go over tall towers and are fixed at both ends.|Тросы проходят через высокие башни и закреплены с обеих сторон.
¶Concrete is strong when you press it, but weak when you pull it.|Бетон прочен, когда его сжимают, но слаб, когда его растягивают.
So engineers put steel inside it.|Поэтому инженеры помещают внутрь сталь.
Together they are stronger than each one alone.|Вместе они прочнее, чем по отдельности.`,`
What is the oldest idea?|The arch|The steel cable|Concrete
When is concrete weak?|When you pull it|When you press it|When it is old
Why is there steel in concrete?|To make it stronger|To make it lighter|To make it cheaper`),
B('redhead','B1','The Red-Headed League (after Conan Doyle)','Союз рыжих (по Конан Дойлу)',`
Mr Wilson, a shopkeeper with bright red hair, came to Sherlock Holmes with a strange story.|Мистер Уилсон, лавочник с ярко-рыжими волосами, пришёл к Шерлоку Холмсу со странной историей.
¶His new assistant had shown him an advertisement in a newspaper.|Его новый помощник показал ему объявление в газете.
A rich club was offering good money to any man with red hair.|Богатый клуб предлагал хорошие деньги любому рыжеволосому мужчине.
All he had to do was sit in an office for four hours a day and copy an encyclopaedia.|От него требовалось лишь сидеть в конторе четыре часа в день и переписывать энциклопедию.
¶He did this for eight weeks, until one morning he found the door locked and the club gone.|Он делал это восемь недель, пока однажды утром не обнаружил, что дверь заперта, а клуб исчез.
¶Holmes visited the shop and looked at the knees of the assistant's trousers.|Холмс зашёл в лавку и посмотрел на колени брюк помощника.
They were dirty and worn, as if he had been digging.|Они были грязными и протёртыми, как будто он копал.
Behind the shop there was a large bank.|За лавкой находился большой банк.
¶"The club was invented to keep Mr Wilson out of his own house," Holmes explained.|«Клуб придумали, чтобы держать мистера Уилсона подальше от его собственного дома», — объяснил Холмс.
"While he was copying, his assistant was digging a tunnel to the bank."|«Пока он переписывал, его помощник рыл туннель к банку».
¶That night Holmes waited in the dark with the police, and the thieves climbed straight into their hands.|Той ночью Холмс ждал в темноте вместе с полицией, и воры вылезли прямо им в руки.`,`
What was Mr Wilson's job at the club?|To copy a book|To guard a bank|To write advertisements
What did Holmes notice?|Dirty knees|Red hair|A locked door
Why was the club invented?|To keep Wilson away from home|To help poor men|To sell newspapers`),
A('adult','B1','You Are Not Too Old to Learn a Language','Вам не поздно учить язык',`
Many people believe that only children can learn a language well.|Многие считают, что хорошо выучить язык могут только дети.
Children do have one advantage: they usually develop a better accent.|У детей действительно есть одно преимущество: у них обычно лучше акцент.
¶Adults, however, learn faster at the beginning.|Однако взрослые вначале учатся быстрее.
They already understand how grammar works, and they know how to study.|Они уже понимают, как устроена грамматика, и умеют учиться.
¶The real problem is time and fear.|Настоящая проблема — время и страх.
A child makes a hundred mistakes a day and does not care.|Ребёнок делает сто ошибок в день и не переживает.
An adult makes one mistake and stays silent for a week.|Взрослый делает одну ошибку и молчит неделю.
¶Short daily practice works better than one long lesson at the weekend.|Короткая ежедневная практика работает лучше, чем один длинный урок в выходные.
It also helps to try to remember a word before you look at the answer.|Ещё помогает попробовать вспомнить слово, прежде чем смотреть ответ.
¶So speak badly at first.|Поэтому сначала говорите плохо.
It is the only way to speak well later.|Это единственный способ потом говорить хорошо.`,`
What is children's advantage?|A better accent|More time|Better grammar
What stops adults?|Fear and lack of time|Bad memory|Their teachers
What works best?|Short daily practice|One long lesson|Silent reading`),
A('samarkand','B1','Samarkand: A City on the Silk Road','Самарканд: город на Шёлковом пути',`
Samarkand is one of the oldest cities in Central Asia.|Самарканд — один из древнейших городов Центральной Азии.
For centuries it stood on the Silk Road, the network of routes between China and the Mediterranean.|Веками он стоял на Шёлковом пути — сети дорог между Китаем и Средиземноморьем.
¶Traders brought more than silk.|Купцы привозили не только шёлк.
They also carried paper, spices, music and ideas.|Они везли также бумагу, пряности, музыку и идеи.
¶In the fourteenth century Timur made Samarkand the capital of his empire.|В четырнадцатом веке Тимур сделал Самарканд столицей своей империи.
His grandson Ulugh Beg preferred stars to wars.|Его внук Улугбек предпочитал войнам звёзды.
He built a huge observatory and measured the length of the year with surprising accuracy.|Он построил огромную обсерваторию и измерил длину года с удивительной точностью.
¶Today visitors come to see Registan Square, with its three great schools covered in blue tiles.|Сегодня приезжие идут посмотреть на площадь Регистан с тремя большими медресе, покрытыми синей плиткой.
In the evening the walls are lit, and the whole square seems to float.|Вечером стены подсвечивают, и вся площадь словно парит.`,`
What was the Silk Road?|A network of trade routes|A single street|A river
What was Ulugh Beg interested in?|Astronomy|War|Silk
What covers the schools at Registan?|Blue tiles|Gold|Red brick`),
A('quake','B1','Buildings That Dance in Earthquakes','Здания, которые танцуют при землетрясении',`
During an earthquake, the ground moves sideways, and a building has to follow it.|Во время землетрясения земля движется вбок, и здание должно следовать за ней.
You might think that the strongest building is the hardest one.|Можно подумать, что самое прочное здание — самое жёсткое.
In fact, a building that cannot bend is more likely to break.|На самом деле здание, которое не может гнуться, скорее сломается.
¶That is why engineers use steel, which bends before it breaks.|Поэтому инженеры используют сталь, которая гнётся, прежде чем сломаться.
Some buildings stand on thick rubber supports.|Некоторые здания стоят на толстых резиновых опорах.
The ground shakes, but the building above moves much more slowly.|Земля трясётся, но здание над ней движется гораздо медленнее.
¶A tower in Taiwan, Taipei 101, has a steel ball inside that weighs about 660 tonnes.|В башне Тайбэй 101 на Тайване внутри находится стальной шар весом около 660 тонн.
When the wind pushes the tower one way, the ball swings the other way.|Когда ветер толкает башню в одну сторону, шар качается в другую.
¶Good design does not stop the movement.|Хороший проект не останавливает движение.
It gives the energy somewhere safe to go.|Он даёт энергии безопасный выход.`,`
Which building breaks more easily?|One that cannot bend|One made of steel|One on rubber
What does the ball in Taipei 101 do?|Swings against the movement|Holds the roof|Shows the time
What is the main idea?|Buildings must move safely|Buildings must be hard|Earthquakes are rare`),
B('machine','B2','The Time Traveller\'s Dinner (after H. G. Wells)','Ужин Путешественника во времени (по Г. Уэллсу)',`
The guests had already begun their dinner when the door opened and their host walked in.|Гости уже приступили к ужину, когда дверь открылась и вошёл хозяин.
His coat was covered in dust, his hair seemed greyer, and he was limping.|Его пальто было в пыли, волосы казались седее, и он хромал.
¶"I shall tell you everything," he said, "but first, I am starving for a piece of meat."|«Я расскажу вам всё, — сказал он, — но сперва я умираю от голода и хочу мяса».
¶He claimed to have travelled more than eight hundred thousand years into the future.|Он утверждал, что побывал в будущем, более чем на восемьсот тысяч лет вперёд.
He had expected wise people and brilliant machines.|Он ожидал увидеть мудрых людей и блестящие машины.
Instead, he had found gentle, childlike creatures who feared the dark.|Вместо этого он нашёл кротких, похожих на детей существ, которые боялись темноты.
¶Beneath them, underground, lived those who kept the old machines running.|Под ними, под землёй, жили те, кто поддерживал работу старых машин.
Humanity, he concluded, had divided itself in two by its own comfort.|Человечество, заключил он, разделилось надвое из-за собственного комфорта.
¶The guests exchanged doubtful looks, for no one could believe such a tale.|Гости обменялись недоверчивыми взглядами: никто не мог поверить в такую историю.
Without a word, he took two strange white flowers from his pocket and laid them on the table.|Не говоря ни слова, он достал из кармана два странных белых цветка и положил их на стол.
¶The next day he set off again, and he has never returned.|На следующий день он отправился снова и так и не вернулся.`,`
What had the traveller expected to find?|Wise people|Wild animals|Empty land
Why had humanity divided?|Because of its own comfort|Because of a war|Because of the climate
What was his evidence?|Two white flowers|A photograph|A machine part`),
A('attention','B2','Who Owns Your Attention?','Кому принадлежит ваше внимание?',`
If a service costs nothing, it is worth asking what is actually being sold.|Если сервис ничего не стоит, стоит спросить, что на самом деле продаётся.
In many cases, the answer is your attention.|Во многих случаях ответ — ваше внимание.
¶Apps are designed to be opened often and closed reluctantly.|Приложения созданы так, чтобы их часто открывали и неохотно закрывали.
Endless feeds remove the natural moment at which you might have stopped.|Бесконечные ленты убирают естественный момент, в который вы могли бы остановиться.
¶This does not mean that technology is evil, or that we are helpless.|Это не значит, что технологии — зло или что мы беспомощны.
It means that willpower alone is a poor defence against thousands of experiments.|Это значит, что одна лишь сила воли — слабая защита против тысяч экспериментов.
¶Small obstacles are surprisingly effective.|Небольшие препятствия удивительно эффективны.
Turning off notifications, or leaving the phone in another room, changes behaviour more than any promise.|Отключить уведомления или оставить телефон в другой комнате — это меняет поведение сильнее любых обещаний.
¶Attention is limited, and whatever we give it to becomes, in the end, our life.|Внимание ограничено, и то, чему мы его отдаём, в конце концов становится нашей жизнью.`,`
What do endless feeds remove?|A natural moment to stop|Advertising|Useful content
What does the author say about willpower?|It is not enough alone|It solves everything|It is evil
What works well?|Small obstacles|Big promises|New apps`),
A('creative','B2','Can a Machine Be Creative?','Может ли машина творить?',`
Computers can now write poems, paint portraits and compose music that many listeners enjoy.|Компьютеры теперь умеют писать стихи, рисовать портреты и сочинять музыку, которая нравится многим слушателям.
Whether this counts as creativity depends largely on what we mean by the word.|Считать ли это творчеством, во многом зависит от того, что мы понимаем под этим словом.
¶If creativity is simply producing something new, machines have already passed the test.|Если творчество — это просто создание нового, машины уже прошли проверку.
If it requires intention, the case is far weaker.|Если же оно требует намерения, доводы куда слабее.
¶A program does not lie awake worrying that its novel has no ending.|Программа не лежит без сна, переживая, что у её романа нет концовки.
It has nothing at stake.|Ей нечего терять.
¶On the other hand, few artists begin from nothing.|С другой стороны, мало кто из художников начинает с нуля.
They, too, absorb the work of others and rearrange it.|Они тоже впитывают чужие работы и переставляют их.
¶Perhaps the more useful question is not whether machines are creative, but what people will make with them.|Возможно, полезнее спросить не о том, способны ли машины творить, а о том, что люди создадут с их помощью.`,`
What does the first definition of creativity require?|Something new|Intention|Suffering
What do human artists also do?|Rearrange others' work|Begin from nothing|Avoid machines
What is the author's final question?|What people will make with machines|Whether machines sleep|Who sells more art`),
A('cars','B2','Cities After the Car','Города после автомобиля',`
For most of the twentieth century, cities were rebuilt around the needs of drivers.|Большую часть двадцатого века города перестраивали под нужды водителей.
Streets that had once been shared by everyone became roads that were dangerous to cross.|Улицы, которые когда-то делили все, стали дорогами, которые опасно переходить.
¶Some places have begun to reverse this.|Некоторые города начали обращать это вспять.
In the Spanish city of Pontevedra, most traffic was removed from the centre in 1999.|В испанском городе Понтеведра бо́льшую часть машин убрали из центра в 1999 году.
Shop owners had feared that customers would disappear, but the centre came back to life.|Владельцы магазинов боялись, что покупатели исчезнут, но центр ожил.
¶Such changes are rarely popular at first.|Такие перемены поначалу редко популярны.
People who depend on their cars need decent public transport before they are asked to give them up.|Людям, зависящим от машины, нужен достойный общественный транспорт, прежде чем просить их от неё отказаться.
¶Still, once a street has been given back to pedestrians, hardly anyone asks for the traffic to return.|И всё же, когда улицу возвращают пешеходам, почти никто не просит вернуть машины.`,`
What happened in Pontevedra?|Traffic was removed from the centre|A motorway was built|Shops closed
What do people need first?|Good public transport|Cheaper cars|Wider roads
What had shop owners feared?|Losing customers|More noise|Higher taxes`)
);
/* Классика целиком: файлы txt лежат рядом с приложением */
const CLASSICS=[
['magi-full','B1','The Gift of the Magi','О. Генри, рассказ','7256'],
['happy-full','B1','The Happy Prince and Other Tales','Оскар Уайльд, сказки','902'],
['oz','B1','The Wonderful Wizard of Oz','Л. Фрэнк Баум','55'],
['alice','B1','Alice’s Adventures in Wonderland','Льюис Кэрролл','11'],
['jungle','B1','The Jungle Book','Редьярд Киплинг','236'],
['peter','B2','Peter Pan','Дж. М. Барри','16'],
['wild','B2','The Call of the Wild','Джек Лондон','215'],
['time','B2','The Time Machine','Герберт Уэллс','35'],
['sherlock','B2','The Adventures of Sherlock Holmes','Артур Конан Дойл','1661'],
['jekyll','B2','Dr Jekyll and Mr Hyde','Р. Л. Стивенсон','43'],
['dorian','B2','The Picture of Dorian Gray','Оскар Уайльд','174'],
['pride','B2','Pride and Prejudice','Джейн Остин','1342']];

/* ---------- Каталог видео: уровень | тип | название | источник | акцент | описание | ссылка ---------- */
const yts=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const USGB=[
['water','t между гласными','US: мягкое быстрое «д», wa-der. UK: чёткое t, r не слышно.'],
['car','r на конце','US: r звучит. UK: только долгое «а».'],
['dance','a в dance, ask, bath','US: широкое æ, как в cat. UK: долгое «а».'],
['hot','короткое o','US: почти «а». UK: короткое округлое «о».'],
['schedule','начало слова','US: sk-. UK: чаще sh-.'],
['tomato','a посередине','US: «эй». UK: «а».'],
['new','звук после n','US: «ну». UK: «нью».'],
['better','t и r сразу','US: be-der. UK: be-ta.'],
['garage','ударение','US: на втором слоге. UK: на первом.'],
['advertisement','ударение','US: чаще на «тайз». UK: на «вёр».'],
['vitamin','i в начале','US: «вай». UK: «ви».'],
['herb','h в начале','US: h молчит. UK: h звучит.']];
const USGBF=['I would rather have a glass of water.','Park the car near the garage.','We can\'t dance after the bath.','My new job starts at half past four.'];
const USGBW=[['elevator','lift','лифт'],['apartment','flat','квартира'],['truck','lorry','грузовик'],['vacation','holiday','отпуск'],['cookie','biscuit','печенье'],['sidewalk','pavement','тротуар'],['gas','petrol','бензин'],['fall','autumn','осень'],['subway','underground','метро'],['pants','trousers','брюки']];
const PHR=['Hello! This is my voice.','I speak at this speed.'];

const DICT={};
`a:один, какой-то|about:о, примерно|actually:вообще-то|admit:признавать|advice:совет|afford:позволить себе|after:после|afternoon:день (после полудня)|again:снова|ago:назад (о времени)|agree:соглашаться|air:воздух|alex:Алекс (имя)|all:все, всё|almost:почти|alone:один, в одиночестве|already:уже|although:хотя|always:всегда|am:есть, являюсь|an:один, какой-то|and:и|anna:Анна (имя)|answer:отвечать, ответ|any:какой-нибудь|apple:яблоко|approach:подход|are:есть, являются|argument:спор, ссора|arrangement:договорённость|arrive:прибывать|as:как, поскольку|ask:спрашивать|assume:предполагать|at:в, у, на|back:назад, спина|bad:плохой|bag:сумка|bank:банк, берег|be:быть|beach:пляж|because:потому что|bed:кровать|been:был (3-я форма be)|before:до, перед|beg:умолять|began:начал|behind:позади|being:будучи|believe:верить, считать|belong:принадлежать|beside:рядом с|best:лучший|better:лучше|between:между|big:большой|bike:велосипед|bird:птица|birthday:день рождения|black:чёрный|blue:синий, голубой|boat:лодка|bold:смелый|book:книга, бронировать|born:рождённый|boss:начальник|both:оба|bought:купил|box:коробка|bread:хлеб|breakfast:завтрак|breathe:дышать|breeze:лёгкий ветер|bridge:мост|broken:сломанный|brother:брат|brought:принёс|built:построил, построен|bus:автобус|busy:занятый|but:но|buy:покупать|by:к, у, на (способ)|call:звонить, звать|calm:спокойный|came:пришёл|can:мочь, уметь|cancel:отменять|cannot:не могу|captain:капитан|car:машина|card:карта, открытка|care:забота, заботиться|cash:наличные|cat:кот, кошка|catch:ловить, успеть на|chair:стул|challenge:вызов, трудная задача|change:менять, сдача|charge:брать плату|check:проверять|cheese:сыр|choice:выбор|choose:выбирать|cinema:кинотеатр|city:город|claim:утверждение|class:класс|clear:ясный, понятный|client:клиент|clock:часы|close:закрывать, близкий|coat:пальто|coffee:кофе|cold:холодный|come:приходить|company:компания|compromise:компромисс|computer:компьютер|cook:готовить|could:мог|counter:прилавок|course:курс (of course — конечно)|david:Дэвид (имя)|day:день|deal:дело (deal with — справляться)|decent:приличный|decision:решение|den:логово|depend:зависеть|destroy:разрушать|did:делал (прошедшее от do)|dinner:ужин|disappear:исчезать|discuss:обсуждать|dish:блюдо|distraction:отвлекающий фактор|do:делать|does:делает|dog:собака|dollar:доллар|down:вниз|doze:дремать|drawback:недостаток|drawn:нарисованный|drew:нарисовал|drink:пить, напиток|driver:водитель|each:каждый|early:рано|easy:лёгкий, простой|eat:есть, кушать|eight:восемь|eighty:восемьдесят|emma:Эмма (имя)|empty:пустой|english:английский|enjoy:наслаждаться|enough:достаточно|even:даже|evening:вечер|ever:когда-либо|every:каждый|everyone:все, каждый|everything:всё|exam:экзамен|excellent:отличный|except:кроме|excuse:извинять|expect:ожидать|expensive:дорогой|experience:опыт|extent:степень|eye:глаз|fair:справедливый|family:семья|far:далеко|fast:быстрый, быстро|father:отец|feed:кормить|feel:чувствовать|feet:ступни|fell:упал|felt:чувствовал|few:мало|fill:наполнять|film:фильм|finally:наконец|fine:хорошо, прекрасно|finish:заканчивать|first:первый|fisherman:рыбак|fishermen:рыбаки|fitting:примерка|five:пять|fix:чинить|floor:этаж, пол|flower:цветок|follow:следовать|for:для, за|forecast:прогноз|forgotten:забытый|found:нашёл|four:четыре|fourth:четвёртый|free:свободный, бесплатный|friday:пятница|friend:друг|from:из, от|full:полный|future:будущее|gap:пробел, промежуток|gave:дал|get:получать (get up — вставать)|give:давать|given:данный, дал (3-я форма)|go:идти, ехать|gone:ушедший, исчезнувший|good:хороший|goodbye:до свидания|grandmother:бабушка|great:отличный|had:имел|hair:волосы|half:половина|hand:рука (кисть)|happy:счастливый|harbour:гавань|hard:трудный, усердно|has:имеет|hat:шляпа|have:иметь|he:он|headache:головная боль|hear:слышать|heard:слышал|heavy:тяжёлый|hello:здравствуйте|help:помогать, помощь|her:её, ей|here:здесь|hi:привет|high:высокий|hill:холм|him:его, ему|his:его|home:дом, домой|hope:надеяться|hot:горячий|hotel:гостиница|hour:час|house:дом|how:как|hungry:голодный|hurry:торопиться|hurt:болеть, причинять боль|husband:муж|i:я|ice:лёд|idea:идея|ideal:идеальный|if:если|ignore:игнорировать|ill:больной|important:важный|in:в|interested:заинтересованный|interesting:интересный|into:в (внутрь)|is:есть, является|it:это, оно|jacket:куртка|job:работа, должность|just:только что, просто|keep:хранить, сохранять|key:ключ|kin:родня|kind:добрый, вид|king:король|know:знать|known:известный, знал (3-я форма)|lamp:лампа|large:большой|last:последний, прошлый|late:поздно|laugh:смеяться|learn:учить, учиться|leave:уходить, уезжать|left:левый, оставшийся|lena:Лена (имя)|less:меньше|let:позволять|letter:письмо, буква|lift:лифт|lighthouse:маяк|like:нравиться, как|listen:слушать|little:маленький, немного|live:жить|london:Лондон|loneliness:одиночество|long:длинный, долго|look:смотреть, выглядеть|lost:потерял, потерянный|lot:много|loud:громкий|love:любить, любовь|luck:удача|lucky:удачливый|made:сделал|make:делать|man:мужчина, человек|manager:руководитель|many:много|map:карта|market:рынок|martin:Мартин (имя)|matter:иметь значение|max:Макс (имя)|may:можно, может быть|me:меня, мне|measure:измерять|meat:мясо|medium:средний|meet:встречать, знакомиться|meeting:встреча, совещание|melody:мелодия|men:мужчины|mend:чинить|menu:меню|meow:мяу|mice:мыши|midnight:полночь|might:мог бы, возможно|milk:молоко|minute:минута|miss:скучать, опоздать, упустить|missing:недостающий|mistake:ошибка|mister:мистер|mix:сочетание, смесь|moment:момент|monday:понедельник|month:месяц|more:больше|morning:утро|most:самый, большинство|mother:мать|mouse:мышь|mouth:рот|move:двигаться, переезжать|mrs:миссис|much:много|museum:музей|music:музыка|my:мой|name:имя|near:рядом, около|neat:аккуратный|need:нуждаться|never:никогда|new:новый|next:следующий|nice:приятный, красивый|night:ночь|nine:девять|no:нет|nobody:никто|not:не|note:нота, заметка|notice:замечать|novel:роман (книга)|now:сейчас|of:из (принадлежность)|office:офис|oh:о!|okay:хорошо, в порядке|okoro:Окоро (фамилия)|old:старый|on:на|once:один раз, однажды|one:один|onion:лук, луковица|only:только|open:открывать, открытый|or:или|other:другой|our:наш|out:наружу|outside:снаружи, на улице|over:над; окончен|own:собственный|owner:владелец|pan:сковорода|paper:бумага|parent:родитель|park:парк|passport:паспорт|password:пароль|pay:платить|pen:ручка|people:люди|perfect:безупречный|person:человек|persuade:убеждать|phone:телефон|piano:пианино|piece:кусок, лист|pier:пирс|place:место, класть|plan:план|plant:сажать, растение|play:играть|please:пожалуйста|pleasure:удовольствие|point:довод, точка|position:должность, положение|potato:картофель|pressure:давление|price:цена|problem:проблема|productive:продуктивный|proud:гордый|publish:публиковать|question:вопрос|quick:быстрый|quiet:тихий|radio:радио|rain:дождь, идти (о дожде)|ran:бежал|rather:скорее, лучше|read:читать|ready:готовый|real:настоящий|realise:осознавать|red:красный|refuse:отказываться|relaxed:расслабленный|remember:помнить, вспоминать|remote:удалённый|repair:чинить, ремонт|reply:отвечать|report:отчёт|reputation:репутация|reservation:бронь|rest:отдыхать, остальное|result:результат|return:возвращаться|rich:богатый|right:правый, верный|river:река|road:дорога|room:комната|sad:грустный|safely:безопасно|said:сказал|sale:продажа, распродажа|salt:соль|same:тот же самый|sandwich:сэндвич|sat:сидел|saturday:суббота|say:говорить|school:школа|scratch:царапина|seat:сиденье, место|see:видеть|sell:продавать|sensible:разумный|serious:серьёзный|set:набор, ставить|seven:семь|she:она|sheep:овца|ship:корабль|shirt:рубашка|shop:магазин|short:короткий|should:следует|sick:больной|side:сторона|sign:знак|silence:тишина|sin:грех|since:с (какого-то времени)|sing:петь|single:единственный|sink:раковина, тонуть|sister:сестра|sit:сидеть|six:шесть|size:размер|sky:небо|sleep:спать|slept:спал|small:маленький|smile:улыбаться|so:так, поэтому|soft:мягкий, тихий|solid:солидный, твёрдый|some:несколько, немного|someone:кто-то|something:что-то|song:песня|soon:скоро|sorry:извините, сожалею|soup:суп|speak:говорить|spend:проводить, тратить|stair:ступенька|star:звезда|start:начинать|station:станция|stay:оставаться|still:всё ещё|stood:стоял|stop:останавливаться, остановка|store:магазин|story:история, рассказ|storm:шторм|straight:прямо|strange:странный|street:улица|student:студент, ученик|study:учиться|sudden:внезапный|suit:подходить, костюм|sun:солнце|sunday:воскресенье|suppose:полагать|sure:уверенный, конечно|surely:наверняка|table:стол|take:брать|talk:разговаривать|tall:высокий|tank:бак, танк|task:задача|tea:чай|teacher:учитель|team:команда|teamwork:командная работа|tell:рассказывать, говорить|temperature:температура|ten:десять|tend:иметь склонность|terrible:ужасный|than:чем|thank:благодарить|thanks:спасибо|that:тот, что|the:определённый артикль|their:их|them:их, им|themselves:сами, себя|then:потом, тогда|there:там|they:они|thick:толстый|thin:тонкий|thing:вещь|think:думать|third:третий|thirty:тридцать|this:этот|those:те|though:хотя|three:три|throat:горло|thursday:четверг|ticket:билет|time:время, раз|tired:уставший|to:к, в; частица глагола|today:сегодня|together:вместе|told:сказал, рассказал|tomorrow:завтра|too:тоже, слишком|town:город|train:поезд|travel:путешествовать|treasure:сокровище|tree:дерево|trip:поездка|true:правдивый|try:пробовать, пытаться|tuesday:вторник|turn:поворачивать|two:два|typical:обычный, типичный|umbrella:зонт|under:под|unfortunately:к сожалению|uniform:форма (одежда)|university:университет|up:вверх|us:нас, нам|value:ценить, ценность|very:очень|vest:жилет, майка|vet:ветеринар|vile:мерзкий|village:деревня|vine:виноградная лоза|visit:навещать, посещать|voice:голос|wait:ждать|walk:идти пешком|want:хотеть|warm:тёплый|warn:предупреждать|was:был|watch:смотреть, наручные часы|water:вода|we:мы|weather:погода|wednesday:среда|week:неделя|welcome:добро пожаловать|well:хорошо|went:пошёл, поехал|were:были|west:запад|wet:мокрый|what:что, какой|whatever:что бы ни, всё что|when:когда|where:где, куда|while:пока, в то время как|who:кто, который|why:почему|wifi:вайфай|will:буду, будет|win:побеждать|window:окно|wine:вино|wing:крыло|wish:желать|with:с|without:без|woman:женщина|women:женщины|won:победил|word:слово|work:работа, работать|worker:работник|worry:беспокоиться|worse:хуже|would:бы|write:писать|wrong:неправильный|year:год|yes:да|yesterday:вчера|yet:ещё, уже|you:ты, вы|young:молодой|your:твой, ваш|yours:твой, ваш (без существительного)|yourself:себя, сам`.split('|').forEach(x=>{const i=x.indexOf(':');DICT[x.slice(0,i)]=x.slice(i+1)});
/* Возвращает {base, ru} или null; снимает обычные окончания */
function lookup(raw){
  const q=String(raw).toLowerCase().replace(/[’`]/g,"'");if(CONTR[q])return{base:q,ru:CONTR[q]};
  const w=String(raw).toLowerCase().replace(/[’`]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'');
  const has=k=>Object.prototype.hasOwnProperty.call(DICT,k);
  const c=[w,w.replace(/'s$/,''),w.replace(/s$/,''),w.replace(/es$/,''),w.replace(/ies$/,'y')];
  for(const e of ['ed','ing','er','est'])if(w.endsWith(e)&&w.length>e.length+1){const r=w.slice(0,-e.length);c.push(r,r+'e',r.replace(/i$/,'y'),r.replace(/(.)\1$/,'$1'))}
  if(w.endsWith('ly'))c.push(w.slice(0,-2),w.slice(0,-3)+'y');
  for(const k of c)if(has(k))return{base:k,ru:DICT[k]};
  return null;
}

`abort:прервать|above:над, выше|absorb:впитывать|accent:акцент|accuracy:точность|action:действие, «мотор!»|ad:реклама|adult:взрослый|advantage:преимущество|advertisement:объявление, реклама|advertising:реклама|against:против|alright:ладно, хорошо|also:также|angry:злой|animal:животное|another:другой, ещё один|anyone:кто-нибудь|apartment:квартира|app:приложение|arch:арка|around:вокруг|art:искусство|artist:художник|asia:Азия|asleep:спящий|assistant:помощник|astronomy:астрономия|attention:внимание|author:автор|autumn:осень|avoid:избегать|awake:не спящий, бодрствующий|away:прочь, далеко|awesome:классный, крутой|ball:шар, мяч|bath:ванна|beautiful:красивый|became:стал|become:становиться|begin:начинать|begun:начатый, начал|behaviour:поведение|ben:Бен|bend:гнуться|beneath:под|biscuit:печенье|blade:клинок, лезвие|blood:кровь|body:тело|brain:мозг|brave:храбрый|break:ломать; перерыв|brick:кирпич|bright:яркий|brilliant:блестящий|bring:приносить|british:британский|broke:сломал|brush:чистить щёткой; щётка|building:здание|built:построил|cable:трос, кабель|capital:столица|carry:нести, везти|case:случай|central:центральный|centre:центр|cent:цент|century:век|chain:цепочка|chase:гнаться|child:ребёнок|childlike:похожий на ребёнка|children:дети|china:Китай|christmas:Рождество|claw:коготь|clean:чистый; чистить|climate:климат|climb:лезть, взбираться|club:клуб|comb:гребень|comfort:удобство, комфорт|completely:полностью|compose:сочинять|conclude:делать вывод|concrete:бетон|content:содержание|cookie:печенье|cool:прохладный; классный|copy:копировать; копия|cost:стоить; цена|count:считать|cover:покрывать|creative:творческий|creativity:творчество|creature:существо|cross:пересекать|crush:раздавить|cry:плакать|customer:покупатель|cut:резать; «стоп!»|dad:папа|dance:танцевать|dangerous:опасный|dark:тёмный; темнота|dear:дорогой|death:смерть|defence:защита|definition:определение|della:Делла|depend:зависеть|describe:описывать|design:проект; проектировать|destroy:уничтожать|develop:развивать|dig:копать|dirty:грязный|divide:делить|done:сделано, закончено|door:дверь|doubtful:сомневающийся|dragon:дракон|drop:капля; ронять|during:во время|dust:пыль|earth:Земля|earthquake:землетрясение|effective:эффективный|egypt:Египет|elevator:лифт (US)|empire:империя|encyclopaedia:энциклопедия|end:конец; заканчиваться|endless:бесконечный|energy:энергия|engineer:инженер|evidence:доказательство|evil:зло|exchange:обмениваться|experiment:эксперимент|explain:объяснять|fact:факт|fail:потерпеть неудачу|fall:падать; осень (US)|fault:вина|fear:страх; бояться|fight:бороться|final:последний|find:находить|fish:рыба|flat:квартира (UK); плоский|flaw:недостаток|flew:летел|float:плыть, парить|flow:течь|food:еда|fool:глупец|forgot:забыл|fourteenth:четырнадцатый|freak:пугать (freak out)|freaky:жуткий|fresh:свежий; пресный|fridge:холодильник|garage:гараж|gas:бензин (US); газ|gatekeeper:хранитель врат|gentle:кроткий, мягкий|giant:гигантский|gift:подарок|glass:стакан; стекло|gold:золото, золотой|grammar:грамматика|grandson:внук|grey:серый; седой|ground:земля|grow:расти|guard:охранять|guest:гость|guy:парень|hang:висеть|happen:происходить|heart:сердце|held:держал|helpless:беспомощный|herb:трава (приправа)|herself:сама, себя|hey:эй|hold:держать|holiday:отпуск (UK), праздник|holmes:Холмс|honest:честный|host:хозяин|however:однако|huge:огромный|human:человеческий|humanity:человечество|hundred:сто|hunter:охотник|innocent:невинный|inside:внутри|instead:вместо этого|intention:намерение|invent:изобретать, придумывать|itself:себя, само|jerk:придурок|jim:Джим|keep:хранить, держать|kept:хранил, держал|kindred:родственный|kingdom:королевство|kitchen:кухня|knee:колено|lack:не хватать; нехватка|laid:положил|land:земля, страна|language:язык|lazy:ленивый|least:наименьший (at least — не меньше)|length:длина|lesson:урок|lie:лежать; лгать|life:жизнь|light:лёгкий; свет|limit:ограничивать|limp:хромать|listener:слушатель|lit:освещённый|lock:запирать|lone:одинокий|lorry:грузовик (UK)|lose:терять|lost:потерял|lunch:обед|machine:машина|main:главный|mean:значить|mediterranean:Средиземноморье|memory:память, воспоминание|money:деньги|motorway:автомагистраль|movement:движение|mr:мистер|must:должен|natural:естественный|network:сеть|newspaper:газета|nightmare:кошмар|noise:шум|nothing:ничего|notification:уведомление|observatory:обсерватория|obstacle:препятствие|off:выкл.; прочь|offer:предлагать|often:часто|overwrite:перезаписать|paint:рисовать, красить|pants:брюки (US)|part:часть|passion:страсть, увлечение|past:прошлое; после|pavement:тротуар (UK)|pedestrian:пешеход|perhaps:возможно|petrol:бензин (UK)|photograph:фотография|pillow:подушка|pocket:карман|poem:стихотворение|police:полиция|pontevedra:Понтеведра|poor:бедный; слабый|popular:популярный|portrait:портрет|pound:фунт|practice:практика|prefer:предпочитать|present:подарок; настоящий|press:сжимать, нажимать|pretty:довольно; красивый|prince:принц|produce:производить|program:программа|progress:прогресс|promise:обещание; обещать|public:общественный|pull:тянуть|push:толкать|put:класть|quest:поиск, поход|rare:редкий|rarely:редко|rearrange:переставлять|reason:причина|rebuild:перестраивать|rebuilt:перестроенный|registan:Регистан|reluctantly:неохотно|remind:напоминать|remove:убирать, удалять|repeat:повторять|require:требовать|return:возвращаться|reverse:обращать вспять|robot:робот|robotic:роботический|robotics:робототехника|rockstar:рок-звезда|roman:римский|roof:крыша|route:маршрут|rubber:резина, резиновый|run:бежать; работать|safe:безопасный|salty:солёный|samarkand:Самарканд|saw:видел|scales:чешуя; весы|schedule:расписание|sea:море|search:искать|seem:казаться|service:услуга, сервис|shake:трясти(сь)|shall:буду, будем|share:делиться|shed:проливать|sherlock:Шерлок|shopkeeper:лавочник|should:следует|show:показывать|shown:показанный|sidewalk:тротуар (US)|sideways:вбок|silent:молчащий, тихий|silk:шёлк|simple:простой|simply:просто|sintel:Синтел|slowly:медленно|sold:продал|solve:решать|somewhere:где-нибудь|son:сын|space:космос; место|spanish:испанский|special:особенный|spice:пряность|spirit:дух, душа|square:площадь; квадрат|stake:ставка (at stake — на кону)|stand:стоять|starve:умирать от голода|statue:статуя|steel:сталь|stone:камень|strong:сильный, прочный|subway:метро (US)|such:такой|suffer:страдать|sunny:солнечный|support:опора; поддерживать|surprise:удивлять; сюрприз|surprising:удивительный|swallow:ласточка; глотать|swing:качаться|sync:синхронизировать|system:система|taipei:Тайбэй|taiwan:Тайвань|tale:история, сказка|tax:налог|technology:технология|teeth:зубы|tender:нежный|test:проверка, тест|text:текст|thames:Темза|these:эти|thief:вор|thieves:воры|thom:Том|thousand:тысяча|tile:плитка|timur:Тимур|tom:Том|tomato:помидор|tonne:тонна|took:взял|tower:башня|trade:торговля|trader:торговец|traffic:движение, машины|transport:транспорт|trousers:брюки (UK)|truck:грузовик (US)|tunnel:туннель|twelve:двенадцать|twentieth:двадцатый|twenty:двадцать|ulugh:Улуг (Улугбек)|underground:под землёй; метро (UK)|understand:понимать|united:соединённый|unprepared:неподготовленный|until:до, пока не|upstairs:наверху|use:использовать|useful:полезный|usually:обычно|vacation:отпуск (US)|visitor:посетитель|vitamin:витамин|wall:стена|war:война|wash:мыть|way:путь, способ|weak:слабый|weekend:выходные|weigh:весить|weight:вес|wheel:колесо|whether:ли|which:который|white:белый|whole:целый|wide:широкий|wife:жена|wild:дикий|willpower:сила воли|wilson:Уилсон|wind:ветер|winter:зима|wise:мудрый|world:мир|worn:изношенный|worth:стоящий|worthless:ничего не стоящий|yeah:да, ага|mitten:варежка|beg:просить|bek:бек|barley:Барли|celia:Селия|own:собственный|everything:всё|everyone:все|language:язык|sentence:предложение|story:история|question:вопрос|answer:ответ|teacher:учитель|student:студент|school:школа|lift:лифт (UK)|cinema:кино|movie:фильм|film:фильм`.split('|').forEach(x=>{const i=x.indexOf(':'),k=x.slice(0,i);if(!Object.prototype.hasOwnProperty.call(DICT,k))DICT[k]=x.slice(i+1)});
/* Сокращения: словарь показывает полную форму */
const CONTR={"i'm":'I am — я есть',"you're":'you are — ты, вы есть',"we're":'we are — мы есть',"they're":'they are — они есть',"i've":'I have — у меня есть; я (уже)…',"you've":'you have — у вас есть; вы (уже)…',"can't":'cannot — не могу, не может',"don't":'do not — не',"doesn't":'does not — не',"didn't":'did not — не (в прошлом)',"shouldn't":'should not — не следует',"o'clock":'часов (о времени)',"it's":'it is — это есть',"let's":'let us — давайте',"i'll":'I will — я буду',"i'd":'I would / I had — я бы',"that's":'that is — это есть',"there's":'there is — есть, имеется',"won't":'will not — не будет',"isn't":'is not — не является',"wasn't":'was not — не был',"couldn't":'could not — не мог',"wouldn't":'would not — не стал бы',"could'a":'could have — мог бы (разговорное)'};

/* Слова для игр: уровень → слово:перевод:картинка */
const GW={};{const w=(l,s)=>GW[l]=s.split('|').map(x=>x.split(':'));
w('A1','apple:яблоко:🍎|bread:хлеб:🍞|water:вода:💧|milk:молоко:🥛|egg:яйцо:🥚|cheese:сыр:🧀|fish:рыба:🐟|coffee:кофе:☕|cake:торт:🎂|dog:собака:🐕|cat:кошка:🐈|bird:птица:🐦|horse:лошадь:🐎|house:дом:🏠|door:дверь:🚪|window:окно:🪟|bed:кровать:🛏️|chair:стул:🪑|key:ключ:🔑|phone:телефон:📱|book:книга:📖|pen:ручка:🖊️|clock:часы:🕐|car:машина:🚗|bus:автобус:🚌|train:поезд:🚆|plane:самолёт:✈️|bicycle:велосипед:🚲|sun:солнце:☀️|rain:дождь:🌧️|snow:снег:❄️|tree:дерево:🌳|flower:цветок:🌷|river:река:🏞️|city:город:🏙️|shirt:рубашка:👔|shoes:обувь:👟|hat:шляпа:🎩|hand:рука (кисть):✋|eye:глаз:👁️|doctor:врач:👩‍⚕️|teacher:учитель:👩‍🏫|friend:друг:🧑‍🤝‍🧑|family:семья:👨‍👩‍👧|money:деньги:💵|ball:мяч:⚽|music:музыка:🎵|kitchen:кухня:🍳');
w('A2','umbrella:зонт:☂️|suitcase:чемодан:🧳|ticket:билет:🎫|bridge:мост:🌉|island:остров:🏝️|mountain:гора:⛰️|kitchen:кухня|neighbour:сосед|weather:погода|dinner:ужин:🍽️|breakfast:завтрак|knife:нож:🔪|spoon:ложка:🥄|mirror:зеркало:🪞|glasses:очки:👓|engineer:инженер:👷|driver:водитель|waiter:официант|hospital:больница:🏥|library:библиотека:📚|museum:музей:🏛️|airport:аэропорт|corner:угол|crowd:толпа|promise:обещание|mistake:ошибка|dream:мечта, сон|noise:шум|gift:подарок:🎁|wedding:свадьба:💒|holiday:праздник, отпуск|health:здоровье|sugar:сахар|butter:масло:🧈|chicken:курица:🐔|lemon:лимон:🍋|onion:лук:🧅|bright:яркий|empty:пустой|heavy:тяжёлый|tired:уставший:😫|angry:злой:😠|hungry:голодный|funny:смешной:😂|quiet:тихий:🤫|borrow:брать взаймы|forget:забывать|arrive:прибывать|choose:выбирать|explain:объяснять');
w('B1','achieve:достигать|advice:совет|afford:позволить себе|ancient:древний|appointment:встреча, приём|argue:спорить|attempt:попытка|available:доступный|avoid:избегать|behaviour:поведение|boring:скучный|brave:смелый|cause:причина|colleague:коллега|compare:сравнивать|complain:жаловаться|confident:уверенный|convenient:удобный|customer:клиент|damage:повреждение|deadline:крайний срок|decision:решение|delay:задержка|deny:отрицать|environment:окружающая среда|especially:особенно|evidence:доказательство|experience:опыт|fault:вина|flight:рейс, полёт|generous:щедрый|goal:цель|guess:догадка|habit:привычка|ignore:игнорировать|improve:улучшать|injury:травма|invitation:приглашение|journey:путешествие|lazy:ленивый|opportunity:возможность|patient:терпеливый|purpose:цель, назначение|refuse:отказываться|reliable:надёжный|rude:грубый|salary:зарплата|shy:застенчивый|skill:навык|support:поддержка|treasure:сокровище|weird:странный');
w('B2','abandon:бросать, покидать|accurate:точный|acknowledge:признавать|ambiguous:двусмысленный|assume:предполагать|awkward:неловкий|bargain:выгодная покупка|blame:винить|burden:бремя|capable:способный|cautious:осторожный|coincidence:совпадение|compromise:компромисс|contradict:противоречить|convince:убеждать|crucial:решающий|curiosity:любопытство|deceive:обманывать|deliberately:намеренно|desperate:отчаянный|disguise:маскировка|dismiss:отвергать, увольнять|eager:жаждущий, рьяный|embarrassed:смущённый|emphasize:подчёркивать|estimate:оценивать|exaggerate:преувеличивать|flaw:изъян|genuine:подлинный|glimpse:мельком увиденное|gradually:постепенно|hesitate:колебаться|inevitable:неизбежный|insight:понимание сути|jealous:ревнивый|negotiate:вести переговоры|obvious:очевидный|overwhelmed:перегруженный|persuade:уговаривать|pretend:притворяться|reluctant:неохотный|resilient:стойкий|reveal:раскрывать|stubborn:упрямый|subtle:тонкий, едва заметный|suspicious:подозрительный|temporary:временный|thorough:тщательный|threaten:угрожать|urge:побуждать|vague:расплывчатый|witness:свидетель');}

const CAT=[["voa17", "series", "A1", "Are You Free on Friday?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/f/fb/fbb85647-eaa9-4ca4-801e-c4c085593d89_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/f/fb/fbb85647-eaa9-4ca4-801e-c4c085593d89.mp4"], "voa"], ["voa33", "series", "A2", "Learning America's Sport", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/0/0c/0c930ce2-1638-4d5d-a528-a4390e235a16_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/0/0c/0c930ce2-1638-4d5d-a528-a4390e235a16.mp4"], "voa"], ["voa45", "series", "A2", "This Land is Your  Land", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/6/64/646ddd6d-a051-4cd9-b694-21a0f69a073a_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/6/64/646ddd6d-a051-4cd9-b694-21a0f69a073a.mp4"], "voa"], ["voa10", "series", "A1", "Come Over to My Place", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/06/3/3e/3ec2bbef-f064-4545-bbdd-74f2a695e141_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/06/3/3e/3ec2bbef-f064-4545-bbdd-74f2a695e141.mp4"], "voa"], ["voa11", "series", "A1", "This Is My Neighborhood", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/9/93/932ae001-a462-4158-8e25-399289a46ec9_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/9/93/932ae001-a462-4158-8e25-399289a46ec9.mp4"], "voa"], ["voa12", "series", "A1", "Meet My Family", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/6/67/671fbaf2-668e-49a3-9828-a0639d1ce3d5_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/6/67/671fbaf2-668e-49a3-9828-a0639d1ce3d5.mp4"], "voa"], ["voa13", "series", "A1", "Happy Birthday, William Shakespeare!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/7/73/73103ed5-8133-4a1a-9219-cfef86973f25_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/7/73/73103ed5-8133-4a1a-9219-cfef86973f25.mp4"], "voa"], ["voa14", "series", "A1", "How About This?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/3/3d/3d8d63a8-2984-4469-9737-d34b0d519506_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/3/3d/3d8d63a8-2984-4469-9737-d34b0d519506.mp4"], "voa"], ["voa15", "series", "A1", "I Love People-Watching!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/b/b0/b07eac5a-cc3a-4f3e-821c-ecae337b5415_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/b/b0/b07eac5a-cc3a-4f3e-821c-ecae337b5415.mp4"], "voa"], ["voa16", "series", "A1", "Where Are You From?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/d/dd/ddc153c2-e1b2-4d09-b8ba-67172e1f88fe_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/d/dd/ddc153c2-e1b2-4d09-b8ba-67172e1f88fe.mp4"], "voa"], ["voa18", "series", "A1", "She Always Does That", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/a/aa/aa81937e-fc02-4d62-9f34-e8b432538615_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/a/aa/aa81937e-fc02-4d62-9f34-e8b432538615.mp4"], "voa"], ["voa19", "series", "A1", "When Do I Start?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/8/87/87817c7f-1ceb-47ae-9e56-c90081179223_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/8/87/87817c7f-1ceb-47ae-9e56-c90081179223.mp4"], "voa"], ["voa02", "series", "A1", "Hello, I'm Anna!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/4/42/4298a2ba-d665-4b1c-aaa1-502bbcb9b88d_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/4/42/4298a2ba-d665-4b1c-aaa1-502bbcb9b88d.mp4"], "voa"], ["voa20", "series", "A1", "What Can You Do?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/06/5/5d/5d078c81-3fa1-4101-9d0f-9cbab2c671ce_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/06/5/5d/5d078c81-3fa1-4101-9d0f-9cbab2c671ce.mp4"], "voa"], ["voa21", "series", "A1", "Can You Come to the Party?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/3/38/38946ff6-eee8-4acc-a3fc-759121fd6313_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/3/38/38946ff6-eee8-4acc-a3fc-759121fd6313.mp4"], "voa"], ["voa22", "series", "A1", "Next Summer...", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/6/6f/6f09d624-a8a7-4ce8-a972-1a7bfed06679_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/6/6f/6f09d624-a8a7-4ce8-a972-1a7bfed06679.mp4"], "voa"], ["voa23", "series", "A1", "What Do You Want?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/e/e7/e7759765-b3e3-4624-a927-0cc2326eb311_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/e/e7/e7759765-b3e3-4624-a927-0cc2326eb311.mp4"], "voa"], ["voa24", "series", "A1", "Yesterday Was Amazing!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/2/24/240be8a1-701d-4fd2-b6f0-5fa9dda5d188_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/2/24/240be8a1-701d-4fd2-b6f0-5fa9dda5d188.mp4"], "voa"], ["voa25", "series", "A1", "Watch Out!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/3/35/35095de1-0ff5-48bf-815c-5dab66a55a2f_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/3/35/35095de1-0ff5-48bf-815c-5dab66a55a2f.mp4"], "voa"], ["voa26", "series", "A1", "This Game Is Fun!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/b/b9/b9ddf673-07ec-4557-b33d-37cf6315e3e3_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/b/b9/b9ddf673-07ec-4557-b33d-37cf6315e3e3.mp4"], "voa"], ["voa27", "series", "A2", "I Can't Come In", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/0/00/0025af70-3442-45fb-8417-f12d5592761a_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/0/00/0025af70-3442-45fb-8417-f12d5592761a.mp4"], "voa"], ["voa28", "series", "A2", "I Passed It!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/d/d2/d2a1c2bf-0655-4eab-b4dc-60e15cd64ed9_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/d/d2/d2a1c2bf-0655-4eab-b4dc-60e15cd64ed9.mp4"], "voa"], ["voa29", "series", "A2", "A Long Time Ago", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/4/44/4448c192-ea38-4ddd-a68b-dc1adf515180_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/4/44/4448c192-ea38-4ddd-a68b-dc1adf515180.mp4"], "voa"], ["voa03", "series", "A1", "I'm Here!", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/0/02/027f8fdd-e9b0-409c-8618-45be49fcefe8_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/0/02/027f8fdd-e9b0-409c-8618-45be49fcefe8.mp4"], "voa"], ["voa30", "series", "A2", "Rolling on the River", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/c/cc/cc4d97ac-b23a-4c71-a915-205f1bac86fc_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/c/cc/cc4d97ac-b23a-4c71-a915-205f1bac86fc.mp4"], "voa"], ["voa31", "series", "A2", "Take Me Out to the Ball Game", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/2/2f/2f34a0bc-9aad-45d3-b918-748706bad539_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/2/2f/2f34a0bc-9aad-45d3-b918-748706bad539.mp4"], "voa"], ["voa32", "series", "A2", "Welcome to the Treehouse!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/8/8e/8e1a9678-e224-4d51-b9ac-fa05d9991d16_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/8/8e/8e1a9678-e224-4d51-b9ac-fa05d9991d16.mp4"], "voa"], ["voa34", "series", "A2", "What Will I Do?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/10/5/58/58320812-fc3c-4304-9a00-f2a54f99bc1a_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/10/5/58/58320812-fc3c-4304-9a00-f2a54f99bc1a.mp4"], "voa"], ["voa35", "series", "A2", "Let’s Make Dinner!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/9/96/961080a9-4397-411e-a79f-dfa874e4c5ca_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/9/96/961080a9-4397-411e-a79f-dfa874e4c5ca.mp4"], "voa"], ["voa36", "series", "A2", "I Can Fix This!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/6/6f/6f867a3f-a8f1-4a89-b18c-892f85e60d35_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/6/6f/6f867a3f-a8f1-4a89-b18c-892f85e60d35.mp4"], "voa"], ["voa37", "series", "A2", "Let's Agree to Disagree", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/4/46/4619beb2-18dd-45cb-a55a-42989d3beeec_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/4/46/4619beb2-18dd-45cb-a55a-42989d3beeec.mp4"], "voa"], ["voa38", "series", "A2", "She's My Best Friend!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/1/1d/1d74e0d6-82c0-4782-bebd-e5bbd65a8057_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/1/1d/1d74e0d6-82c0-4782-bebd-e5bbd65a8057.mp4"], "voa"], ["voa39", "series", "A2", "It’s Unbelievable!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/0/08/088b68c0-58b8-46dc-9796-d6c542e3d44e_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/0/08/088b68c0-58b8-46dc-9796-d6c542e3d44e.mp4"], "voa"], ["voa04", "series", "A1", "What Is It?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/c/c8/c829a13b-9764-4b89-ad70-1edbdc3d8013_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/c/c8/c829a13b-9764-4b89-ad70-1edbdc3d8013.mp4"], "voa"], ["voa40", "series", "A2", "The Woods Are Alive", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/a/ac/ac4d5f85-718e-433f-a4e6-989e842db20a_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/a/ac/ac4d5f85-718e-433f-a4e6-989e842db20a.mp4"], "voa"], ["voa41", "series", "A2", "Teamwork Works Best With a Team", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/b/bb/bb252e9e-dc85-4281-9e24-133f65290c88_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/b/bb/bb252e9e-dc85-4281-9e24-133f65290c88.mp4"], "voa"], ["voa42", "series", "A2", "I Was Minding My Own Business", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/e/e7/e7e1cf42-37e1-440d-b1fa-de80ec67283d_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/e/e7/e7e1cf42-37e1-440d-b1fa-de80ec67283d.mp4"], "voa"], ["voa43", "series", "A2", "Time for Plan B", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/9/9b/9b044a43-6f81-4c9d-9724-f48a5e1a6da7_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/9/9b/9b044a43-6f81-4c9d-9724-f48a5e1a6da7.mp4"], "voa"], ["voa44", "series", "A2", "Making Healthy Choices", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/1/1b/1b5c7537-8259-49ea-870c-abec2a1b94d1_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/1/1b/1b5c7537-8259-49ea-870c-abec2a1b94d1.mp4"], "voa"], ["voa46", "series", "A2", "May I Borrow That?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/1/13/13db3058-03d4-44b8-910e-d344aa823b34_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/1/13/13db3058-03d4-44b8-910e-d344aa823b34.mp4"], "voa"], ["voa47", "series", "A2", "How Can I help?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/5/5c/5cb0595a-5299-4b58-bdcc-b8541b468cf3_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/5/5c/5cb0595a-5299-4b58-bdcc-b8541b468cf3.mp4"], "voa"], ["voa48", "series", "A2", "Have You Ever ...?", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/0/0a/0a211e31-97d1-4192-b60d-4de9a153000e_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/0/0a/0a211e31-97d1-4192-b60d-4de9a153000e.mp4"], "voa"], ["voa49", "series", "A2", "Operation Spy!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/a/a4/a49eae09-d90d-4d8e-a62c-0a718b8f32be_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/a/a4/a49eae09-d90d-4d8e-a62c-0a718b8f32be.mp4"], "voa"], ["voa05", "series", "A1", "Where Are You?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/c/ce/ce630bdd-1ffd-4c63-aca7-4bdff50fc7ba_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/c/ce/ce630bdd-1ffd-4c63-aca7-4bdff50fc7ba.mp4"], "voa"], ["voa50", "series", "A2", "Back to School", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/b/b7/b76551c9-f6b7-4a36-b8b8-013060087617_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/b/b7/b76551c9-f6b7-4a36-b8b8-013060087617.mp4"], "voa"], ["voa51", "series", "A2", "A Good Habit", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/8/89/89e2abe4-1e50-4a83-b771-b3623fffb590_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/8/89/89e2abe4-1e50-4a83-b771-b3623fffb590.mp4"], "voa"], ["voa52", "series", "A2", "Taking Chances", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/6/6d/6dfd5f69-746e-45bd-86b1-1dba49c23a48_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/6/6d/6dfd5f69-746e-45bd-86b1-1dba49c23a48.mp4"], "voa"], ["voa06", "series", "A1", "Where Is the Gym?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/1/17/17b61020-32a1-4021-9575-adbf9ee76979_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/1/17/17b61020-32a1-4021-9575-adbf9ee76979.mp4"], "voa"], ["voa07", "series", "A1", "What Are You Doing?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/5/54/54ebe82e-9578-4c39-9ca9-42dae639be4f_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/5/54/54ebe82e-9578-4c39-9ca9-42dae639be4f.mp4"], "voa"], ["voa08", "series", "A1", "Are You Busy?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/e/ee/ee277d1c-017b-4b98-9491-8de08a76122e_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/e/ee/ee277d1c-017b-4b98-9491-8de08a76122e.mp4"], "voa"], ["voa09", "series", "A1", "Is It Cold?", 5, ["https://voa-video.voanews.eu/pangeavideo/2016/05/4/44/44b5b429-02aa-45c0-ac5a-cde704945b4b_hq.mp4", "https://voa-video.voanews.eu/pangeavideo/2016/05/4/44/44b5b429-02aa-45c0-ac5a-cde704945b4b.mp4"], "voa"], ["voa01", "series", "A1", "Welcome!", 5, ["https://voa-video.voanews.eu/pangeavideo/2021/02/5/5f/5f00c78a-0f84-41e6-949d-bd808bcadf50_480p.mp4", "https://voa-video.voanews.eu/pangeavideo/2021/02/5/5f/5f00c78a-0f84-41e6-949d-bd808bcadf50.mp4"], "voa"], ["sh01", "series", "B1", "The Cunningham Heritage", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2001%20The%20Case%20of%20the%20Cunningham%20Heritage.mp4"], "sh"], ["sh02", "series", "B1", "Lady Beryl", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2002%20The%20Case%20Of%20Lady%20Beryl.mp4"], "sh"], ["sh03", "series", "B1", "The Pennsylvania Gun", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2003%20The%20Case%20of%20the%20Pennsylvania%20Gun.mp4"], "sh"], ["sh04", "series", "B1", "The Texas Cowgirl", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2004%20The%20Case%20Of%20The%20Texas%20Cowgirl.mp4"], "sh"], ["sh05", "series", "B1", "The Belligerent Ghost", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2005%20The%20Case%20Of%20The%20Belligerent%20Ghost.mp4"], "sh"], ["sh06", "series", "B1", "The Shy Ballerina", 26, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2006%20The%20Case%20Of%20The%20Shy%20Ballerina.mp4"], "sh"], ["sh07", "series", "B1", "The Winthrop Legend", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2007%20The%20Case%20Of%20The%20Winthrop%20Legend.mp4"], "sh"], ["sh08", "series", "B1", "The Blind Man's Bluff", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2008%20The%20Case%20Of%20The%20Blind%20Man%27s%20Bluff.mp4"], "sh"], ["sh09", "series", "B1", "Harry Crocker", 26, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2009%20The%20Case%20Of%20Harry%20Crocker.mp4"], "sh"], ["sh10", "series", "B1", "Mother Hubbard", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2010%20Mother%20Hubbard.mp4"], "sh"], ["sh11", "series", "B1", "Red Headed League", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2011%20Red%20Headed%20League.mp4"], "sh"], ["sh12", "series", "B1", "Shoeless Engineer", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2012%20Shoeless%20Engineer.mp4"], "sh"], ["sh13", "series", "B1", "Split Ticket", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2013%20Split%20Ticket.mp4"], "sh"], ["sh14", "series", "B1", "French Interpreter", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2014%20French%20Interpreter.mp4"], "sh"], ["sh15", "series", "B1", "Singing Violin", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2015%20Singing%20Violin.mp4"], "sh"], ["sh16", "series", "B1", "The Greystone Inscription", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2016%20The%20Case%20Of%20The%20Greystone%20Insription.mp4"], "sh"], ["sh17", "series", "B1", "The Laughing Mummy", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2017%20The%20Case%20Of%20The%20Laughing%20Mummy.mp4"], "sh"], ["sh18", "series", "B1", "The Thistle Killer", 26, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2018%20The%20Case%20Of%20The%20Thistle%20Killer.mp4"], "sh"], ["sh19", "series", "B1", "The Vanished Detective", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2019%20The%20Case%20Of%20The%20Vanished%20Detective.mp4"], "sh"], ["sh20", "series", "B1", "The Careless Suffragette", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2020%20The%20Case%20Of%20The%20Careless%20Suffragette.mp4"], "sh"], ["sh21", "series", "B1", "The Reluctant Carpenter", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2021%20The%20Case%20Of%20The%20Reluctant%20Carpenter.mp4"], "sh"], ["sh22", "series", "B1", "The Deadly Prophecy", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2022%20The%20Case%20Of%20The%20Deadly%20Prophecy.mp4"], "sh"], ["sh23", "series", "B1", "The Deadly Pudding", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2023%20The%20Case%20Of%20The%20Deadly%20Pudding.mp4"], "sh"], ["sh24", "series", "B1", "The Night Train Riddle", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2024%20The%20Case%20Of%20The%20Night%20Train%20Riddle.mp4"], "sh"], ["sh25", "series", "B1", "The Violent Suitor", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2025%20The%20Case%20Of%20The%20Violent%20Suitor.mp4"], "sh"], ["sh26", "series", "B1", "The Baker Street Nursemaids", 26, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2026%20The%20Case%20Of%20The%20Baker%20Street%20Nursemaids.mp4"], "sh"], ["sh27", "series", "B1", "The Perfect Husband", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2027%20The%20Case%20Of%20The%20Perfect%20Husband.mp4"], "sh"], ["sh28", "series", "B1", "The Jolly Hangman", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2028%20The%20Case%20Of%20The%20Jolly%20Hangman.mp4"], "sh"], ["sh29", "series", "B1", "The Impostor Mystery", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2029%20The%20Case%20Of%20The%20Impostor%20Mystery.mp4"], "sh"], ["sh30", "series", "B1", "The Eiffel Tower", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2030%20The%20Case%20Of%20The%20Eiffel%20Tower.mp4"], "sh"], ["sh31", "series", "B1", "The Exhumed Client", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2031%20The%20Case%20Of%20The%20Exhumed%20Client.mp4"], "sh"], ["sh32", "series", "B1", "The Impromptu Performance", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2032%20The%20Case%20Of%20The%20Impromptu%20Performance.mp4"], "sh"], ["sh33", "series", "B1", "The Baker Street Bachelors", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2033%20The%20Case%20of%20the%20Baker%20Street%20Bachelors.mp4"], "sh"], ["sh34", "series", "B1", "The Royal Murder", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2034%20The%20Case%20of%20the%20Royal%20Murder.mp4"], "sh"], ["sh35", "series", "B1", "The Haunted Gainsborough", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2035%20The%20Case%20of%20the%20Haunted%20Gainsborough.mp4"], "sh"], ["sh36", "series", "B1", "The Neurotic Detective", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2036%20The%20Case%20of%20the%20Neurotic%20Detective.mp4"], "sh"], ["sh37", "series", "B1", "The Unlucky Gambler", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2037%20The%20Case%20of%20the%20Unlucky%20Gambler.mp4"], "sh"], ["sh38", "series", "B1", "The Diamond Tooth", 26, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2038%20The%20Case%20of%20the%20Diamond%20Tooth.mp4"], "sh"], ["sh39", "series", "B1", "The Tyrant's Daughter", 27, ["https://archive.org/download/SherlockHolmes1954/Sherlock%20Holmes%2039%20The%20Case%20of%20the%20Tyrant%27s%20Daughter.mp4"], "sh"], ["bh01", "series", "B2", "The Clampetts Strike Oil", 25, ["https://archive.org/download/Beverly_Hillbillies_Ep01_The_Clampetts_Strike_Oil/BH01_The_Clampetts_Strike_Oil.mp4"], "bh"], ["bh02", "series", "B2", "Getting Settled", 25, ["https://archive.org/download/Beverly_Hillbillies_Ep02_Getting_Settled/BH02_Getting_Settled.mp4"], "bh"], ["bh06", "series", "B2", "Trick or Treat", 25, ["https://archive.org/download/Beverly_Hillbillies_Ep06_Trick_Or_Treat/BH06_Trick_Or_Treat.mp4"], "bh"], ["bh07", "series", "B2", "The Servants", 25, ["https://archive.org/download/Beverly_Hillbillies_Ep07_The_Servants/BH07_The_Servants.mp4"], "bh"], ["bh13", "series", "B2", "Home for Christmas", 25, ["https://archive.org/download/Beverly_Hillbillies_Ep13_Home_For_Christmas/BH13_Home_For_Christmas.mp4"], "bh"], ["dv31", "series", "B1", "Never Name a Duck", 25, ["https://archive.org/download/dick_van_dyke_show_31_never_name_a_duck/dick_van_dyke_show_31_never_name_a_duck.mp4"], "dv"], ["dv34", "series", "B1", "Bank Book 6565696", 26, ["https://archive.org/download/dick_van_dyke_show_34_bank_book_6565696/dick_van_dyke_show_34_bank_book_6565696.mp4"], "dv"], ["dv39", "series", "B1", "The Night the Roof Fell In", 25, ["https://archive.org/download/dick_van_dyke_show_39_the_night_the_roof_fell_in/dick_van_dyke_show_39_the_night_the_roof_fell_in.mp4"], "dv"], ["os01", "series", "B2", "Earthquake", 25, ["https://archive.org/download/OneStepBeyondEarthquake/OneStepBeyondEarthquake.mp4"], "os"], ["os02", "series", "B2", "The Riddle", 22, ["https://archive.org/download/OneStepBeyondTheRiddle/OneStepBeyondTheRiddle.mp4"], "os"], ["os03", "series", "B2", "The Dream", 25, ["https://archive.org/download/OneStepBeyondTheDream/OneStepBeyondTheDream.mp4"], "os"], ["os04", "series", "B2", "The Last Round", 25, ["https://archive.org/download/OSB-77_The_Last_Round/OSB-77_The_Last_Round.mp4"], "os"], ["os05", "series", "B2", "Esther and Emily", 25, ["https://archive.org/download/OneStepBeyond_EstherandEmily/OneStepBeyond_EstherandEmily.mp4"], "os"], ["os06", "series", "B2", "Vanishing Point", 25, ["https://archive.org/download/OneStepBeyond_VanishingPointv2/OneStepBeyond_VanishingPoint.mp4"], "os"], ["os07", "series", "B2", "The Bride Possessed", 25, ["https://archive.org/download/OSB-TheBridePossessed/The_Bride_Possessed.mp4"], "os"], ["charade", "film", "B1", "Charade", 114, ["https://archive.org/download/charade-1963-4k/Charade%20%281963%29%204K.ia.mp4"], "f"], ["shop", "film", "B1", "The Little Shop of Horrors", 72, ["https://archive.org/download/the-little-shop-of-horrors/The%20Little%20Shop%20Of%20Horrors.mp4"], "f"], ["devil", "film", "B2", "Beat the Devil", 89, ["https://archive.org/download/beat-the-devil-1953_202406/Beat%20The%20Devil%201953.mp4"], "f"], ["wedding", "film", "B1", "Royal Wedding", 93, ["https://archive.org/download/royal-wedding-1951_202507/Royal%20Wedding%201951.mp4"], "f"]].map(c=>({id:c[0],k:c[1],lv:c[2],t:c[3],m:c[4],src:c[5],by:c[6]}));
const SER={"voa": {"t": "Let’s Learn English", "s": "52 серии, Анна в Вашингтоне", "d": "Анна переезжает в Вашингтон, ищет друзей и работу. Говорят медленно и просто.", "y": "VOA, 2016", "lv": "A1 A2"}, "sh": {"t": "Sherlock Holmes", "s": "39 серий, детектив", "d": "Холмс и Ватсон раскрывают по одному делу за серию. Чёткая британская речь.", "y": "Сериал 1954 года", "lv": "B1"}, "dv": {"t": "The Dick Van Dyke Show", "s": "3 серии, комедия", "d": "Сценарист комедий и его семья. Быстрые шутки и живая разговорная речь.", "y": "Сериал 1963 года", "lv": "B1"}, "bh": {"t": "The Beverly Hillbillies", "s": "5 серий, комедия", "d": "Деревенская семья находит нефть и переезжает в Беверли-Хиллз. Сильный южный говор.", "y": "Сериал 1962 года", "lv": "B2"}, "os": {"t": "One Step Beyond", "s": "7 серий, мистика", "d": "Истории о необъяснимом, каждая закончена. Спокойный рассказчик.", "y": "Сериал 1959–1961 годов", "lv": "B2"}};
const FD={"charade": "Кэри Грант и Одри Хепбёрн, 1963.", "shop": "Чёрная комедия, 1960.", "devil": "Хамфри Богарт, 1953.", "wedding": "Фред Астер, мюзикл, 1951."};
const YTV=[["A1", "kid", "_8j4Vxb4DRI", "Peppa Pig: погода, 45 минут", "Peppa Pig - Official Channel"], ["A1", "kid", "fWBJTdq_pdU", "Bluey: Cubby, серия целиком", "Disney Jr."], ["A1", "kid", "gEtqeF5bCNg", "Bluey: The Quiet Game", "Disney Jr."], ["A1", "kid", "QpYHnyO4-_U", "Arthur: Through the Looking Glasses", "PBS KIDS"], ["A1", "kid", "2JMYazJC5ys", "Arthur: Cents-less", "PBS KIDS"], ["A2", "kid", "W1TBRU9tVfs", "Arthur: The Good Sport", "PBS KIDS"], ["A2", "kid", "KjQ_u2T7-CE", "Arthur's Perfect Christmas, фильм", "PBS KIDS"], ["A1", "sit", "vAi1JlMIQVM", "The Flatmates, серия 1", "BBC Learning English"], ["A1", "sit", "2y5cyXRLhyQ", "The Flatmates, серия 6: English breakfast", "BBC Learning English"], ["A2", "sit", "uLFTvixnPNg", "Friends: Джоуи учит языку, серия целиком", "Friends"], ["A2", "sit", "Lhpu3GdlV3w", "Friends: самое смешное", "Friends"], ["A2", "sit", "QdQ58BbGRsA", "Friends: первый сезон, вся компания", "Friends"], ["B1", "sit", "GMoqKIZI7X8", "Friends: как в жизни", "Friends"], ["B1", "sit", "P1lxHEtYJDc", "Young Sheldon: полчаса сцен", "Young Sheldon"], ["B1", "sit", "tfSw1CEIFSA", "Young Sheldon: групповой проект", "Young Sheldon"], ["B1", "sit", "SAkAf-Xloho", "Modern Family", "Peacock"], ["B1", "sit", "p8EzvXq8ATo", "Modern Family", "Peacock"], ["B1", "sit", "ajb-YbY3-rw", "Modern Family", "Peacock"], ["B1", "sit", "UcK8IaTLzO8", "The Big Bang Theory: час сцен", "The Big Bang Theory"], ["B1", "sit", "V2e2wkzePo4", "The Big Bang Theory: Penny Betrayed Sheldon", "The Big Bang Theory"], ["B2", "sit", "y5jchMm0Ae8", "The Office: лучшие моменты", "The Office"], ["B2", "sit", "1baVt4UrP3k", "The Office: час сцен", "The Office"], ["B2", "sit", "VaT7IYQgyqo", "Sherlock: первая встреча с Ватсоном", "Sherlock"], ["B2", "sit", "OVXt8jBAGkc", "Sherlock скучает", "Sherlock"], ["B2", "sit", "GoV80LsmrJc", "Downton Abbey: ответы графини", "Downton Abbey"], ["B2", "sit", "wOrJT-Q8CKE", "Yes, Minister: третий сезон, сцены", "BBC Comedy Greats"], ["A1", "talk", "G2xWg2ckKHI", "Easy English 8 - What are you doing today?", "Easy Languages"], ["A1", "talk", "AmlF6xq2SaQ", "Easy English 11 - What do you like about New York?", "Easy Languages"], ["A2", "talk", "OlyYE6USuO0", "Easy English 29 - Talking about the future", "Easy Languages"], ["A2", "talk", "RpIQnLllZx0", "What language do you speak?", "Easy Languages"], ["A2", "talk", "yUdhPFXRFmM", "What Are Your Plans Today?", "Easy English"], ["A1", "talk", "henIVlCPVIY", "Разговоры на каждый день, 30 минут", "English Easy Practice"], ["A2", "talk", "KXwxTXzjyyk", "English SPEAKING Practice: 8 Conversations for Daily Life", "Speak English With Vanessa"], ["B1", "talk", "X99fpJ2HB0A", "Advanced English Conversation: Daily Routine English", "Speak English With Vanessa"], ["B1", "talk", "TvmbeEtJCzw", "Подкаст: говорить уверенно", "Speak English With Class"], ["A2", "talk", "L-98EuM8CYM", "Подкаст: small talk на каждый день", "Speak English With Class"], ["B1", "talk", "6vXYjo6jK1U", "Conan: интервью со звёздами", "Team Coco"], ["B2", "talk", "mc9WVVAUQGE", "Hot Ones: Том Холланд и Джон Бернтал", "First We Feast"], ["B2", "talk", "U9DyHthJ6LA", "Hot Ones: Гордон Рамзи", "First We Feast"], ["B2", "talk", "vaE3iLs-EAY", "Hot Ones: Кевин Харт", "First We Feast"], ["B1", "talk", "FZDImEiPgMk", "Feed your brain  6 Minute English", "BBC Learning English"], ["B1", "talk", "pjFlVc-EDzc", "What should you eat for a better night’s sleep?  6 Minute English", "BBC Learning English"], ["B1", "talk", "q_97OvHN0jQ", "The psychology of gift giving  6 Minute English", "BBC Learning English"], ["B1", "les", "WYkPHILjtRE", "Американский акцент с Friends", "Rachel's English"], ["B1", "les", "wuLIUtrSE-g", "Разговорный английский по фильмам", "Rachel's English"], ["B1", "les", "FtEeC2tpHwc", "Learn English with EMILY IN PARIS  Emily Meets Alfie", "Learn English With TV Series"], ["A2", "les", "rc-RNUgQpEk", "Learn English with Disney's LUCA  Luca's Family", "Learn English With TV Series"], ["B1", "les", "pPt-u983hPU", "Learn English with AVENGERS: Endgame", "Learn English With TV Series"], ["A2", "les", "2_XiKIvXVEw", "Учим английский с сериалом Friends", "Rachel's English"], ["B1", "doc", "8KkKuTCFvzI", "What Makes a Good Life? Lessons from the Longest Study on Happiness", "TED"], ["B1", "doc", "-moW9jvvMr4", "A Simple Way to Break a Bad Habit", "TED"], ["B2", "doc", "5MuIMqhT8DM", "Sleep Is Your Superpower", "TED"], ["B2", "doc", "y8XvQNt26KI", "Unlimited Resources From Space  Asteroid Mining", "Kurzgesagt – In a Nutshell"], ["B2", "doc", "uqKGREZs6-w", "Building a Marsbase is a Horrible Idea: Let’s do it!", "Kurzgesagt – In a Nutshell"], ["B2", "doc", "2I4qMBiK6hg", "DW: AI out of control?", "DW Documentary"], ["B2", "doc", "uOwXisPtU-0", "DW: Housing crisis despite empty homes", "DW Documentary"], ["B1", "doc", "0JLhEdmIgKE", "О. Генри: A Retrieved Reformation", "VOA Learning English"], ["B1", "doc", "f828q6MHOkY", "Аттенборо: Planet Earth II", "BBC Earth"], ["B1", "doc", "GfO-3Oir-qM", "Our Planet: One Planet, серия целиком", "Netflix"], ["A1", "beb", "Hp9wUEDasY4", "С нуля до автоматизма, урок 1", "Александр Бебрис"], ["A1", "beb", "_dVF0SXgs0w", "Английский за 20 уроков, урок 1", "Александр Бебрис"], ["A1", "beb", "HJwTaPns-D0", "Практический курс A0, урок 1", "Александр Бебрис"], ["A1", "beb", "SnsohKZhVfE", "Тренажёр: все уроки подряд", "Александр Бебрис"], ["A2", "beb", "J0DA8JB2vhQ", "Английский за 20 уроков, A2, урок 1", "Александр Бебрис"], ["A1", "ibr", "jXRvqhDJrNY", "Salomlashish, 1-dars", "Ibrat Farzandlari"], ["A1", "ibr", "XZD2mAqxNns", "Kids English, 1-dars", "Ibrat Farzandlari"]];
const YTP=[["PLD6SPjEPomavB5Xmu_3J8E5uTOBuJMPl2", "Английский за 20 уроков: A1", "Александр Бебрис, 20 уроков", "A1", "_dVF0SXgs0w"], ["PLD6SPjEPomavd9p66Hme87w11KqPxthKV", "Английский за 20 уроков: A2", "Александр Бебрис, 20 уроков", "A2", "J0DA8JB2vhQ"], ["PLD6SPjEPomavdV8S5p7dPaz8o45a-B-hg", "Английский за 20 уроков: B1", "Александр Бебрис, 20 уроков", "B1", "T6-QYKK1FNE"], ["PLTj1fjYSNC_p_ZF2HOhXZrD-f1io77x3J", "Золотой плейлист", "Бесплатный репетитор, 579 уроков", "A1", "ckOej44Lp2E"], ["PLkREkayoYCyK0i6L-zsgLaJGxn07JA_OX", "Ingliz tili soʻzlashuv darslari", "Ibrat Farzandlari, на узбекском", "A1", "jXRvqhDJrNY"], ["UUROoblXNGtXR4vnLZ-rftbA", "Ingliz tilini 0 dan oʻrganish", "Ibrat Farzandlari, 180 уроков на узбекском", "A1", "0FbMlCMzDz4"], ["PLkREkayoYCyLZX7Yi3aRMcpYtW2x9CdT8", "TOEFL darslari", "Ibrat Farzandlari, на узбекском", "B1", "0FbMlCMzDz4"], ["PLkREkayoYCyJS-XKClqqeDSBg50HY_F_O", "Kids English", "Ibrat Farzandlari, для детей", "A1", "XZD2mAqxNns"]];
