"use strict";
/* ================= DATA: FLASHCARDS (36 cụm) ================= */
/* [cụm từ, IPA, nghĩa, collocation hay dùng, ví dụ, chủ đề] */
var FLASH=[
["acquire knowledge","/əˈkwaɪə ˈnɒlɪdʒ/","tiếp thu kiến thức","acquire knowledge through reading","Students acquire knowledge faster when they read every day.","Education"],
["academic performance","/ˌækəˈdemɪk pəˈfɔːməns/","kết quả học tập","improve academic performance","Regular revision can improve academic performance significantly.","Education"],
["meet a deadline","/miːt ə ˈdedlaɪn/","kịp hạn nộp","meet a tight deadline","I stayed up late to meet the deadline for my essay.","Education"],
["distance learning","/ˈdɪstəns ˈlɜːnɪŋ/","học từ xa / học online","take part in distance learning","Distance learning allows students to study from home.","Education"],
["critical thinking","/ˈkrɪtɪkl ˈθɪŋkɪŋ/","tư duy phản biện","develop critical thinking skills","Good teachers help students develop critical thinking skills.","Education"],
["tuition fees","/tjuˈɪʃn fiːz/","học phí","pay tuition fees","Many students work part-time to pay their tuition fees.","Education"],
["reduce emissions","/rɪˈdjuːs ɪˈmɪʃnz/","giảm khí thải","reduce carbon emissions","Using public transport helps reduce carbon emissions.","Environment"],
["renewable energy","/rɪˈnjuːəbl ˈenədʒi/","năng lượng tái tạo","invest in renewable energy","The government should invest more in renewable energy.","Environment"],
["climate change","/ˈklaɪmət tʃeɪndʒ/","biến đổi khí hậu","combat climate change","Planting trees is one way to combat climate change.","Environment"],
["natural resources","/ˈnætʃrəl rɪˈzɔːsɪz/","tài nguyên thiên nhiên","protect natural resources","We must protect natural resources for future generations.","Environment"],
["air pollution","/eə pəˈluːʃn/","ô nhiễm không khí","suffer from air pollution","Big cities suffer from serious air pollution.","Environment"],
["raise awareness","/reɪz əˈweənəs/","nâng cao nhận thức","raise awareness of the issue","The campaign aims to raise awareness of plastic waste.","Environment"],
["social media","/ˈsəʊʃl ˈmiːdiə/","mạng xã hội","spend time on social media","Teenagers spend too much time on social media.","Technology"],
["artificial intelligence","/ˌɑːtɪˈfɪʃl ɪnˈtelɪdʒəns/","trí tuệ nhân tạo (AI)","the rise of artificial intelligence","Artificial intelligence is changing the way we work.","Technology"],
["access to the internet","/ˈækses tuː ði ˈɪntənet/","quyền truy cập internet","have access to the internet","Every student should have access to the internet.","Technology"],
["online shopping","/ˈɒnlaɪn ˈʃɒpɪŋ/","mua sắm trực tuyến","do online shopping","Online shopping saves time but can waste money.","Technology"],
["screen time","/skriːn taɪm/","thời gian dùng màn hình","limit screen time","Parents should limit their children's screen time.","Technology"],
["keep in touch","/kiːp ɪn tʌtʃ/","giữ liên lạc","keep in touch with friends","It is easy to keep in touch with friends online.","Technology"],
["standard of living","/ˈstændəd ɒv ˈlɪvɪŋ/","mức sống","improve the standard of living","Economic growth can improve the standard of living.","Society"],
["generation gap","/ˌdʒenəˈreɪʃn ɡæp/","khoảng cách thế hệ","bridge the generation gap","Talking openly helps bridge the generation gap.","Society"],
["urban areas","/ˈɜːbən ˈeəriəz/","khu vực đô thị","move to urban areas","Many young people move to urban areas for jobs.","Society"],
["traffic congestion","/ˈtræfɪk kənˈdʒestʃən/","tắc nghẽn giao thông","ease traffic congestion","A metro system could ease traffic congestion.","Society"],
["public transport","/ˈpʌblɪk ˈtrænspɔːt/","phương tiện công cộng","rely on public transport","In big cities, most people rely on public transport.","Society"],
["quality of life","/ˈkwɒləti ɒv laɪf/","chất lượng cuộc sống","enhance quality of life","Green spaces enhance the quality of life in cities.","Society"],
["balanced diet","/ˈbælənst ˈdaɪət/","chế độ ăn cân bằng","maintain a balanced diet","A balanced diet is essential for good health.","Health"],
["regular exercise","/ˈreɡjələ ˈeksəsaɪz/","tập thể dục đều đặn","take regular exercise","Regular exercise reduces the risk of heart disease.","Health"],
["mental health","/ˈmentl helθ/","sức khỏe tinh thần","look after your mental health","Sleep is important for mental health.","Health"],
["suffer from stress","/ˈsʌfə frɒm stres/","bị căng thẳng","suffer from work-related stress","Many office workers suffer from stress.","Health"],
["lead a healthy lifestyle","/liːd ə ˈhelθi ˈlaɪfstaɪl/","sống lành mạnh","lead an active lifestyle","It is never too late to lead a healthy lifestyle.","Health"],
["medical care","/ˈmedɪkl keə/","chăm sóc y tế","receive medical care","Everyone deserves good medical care.","Health"],
["job opportunities","/dʒɒb ˌɒpəˈtjuːnətiz/","cơ hội việc làm","create job opportunities","Tourism creates job opportunities for local people.","Work"],
["work experience","/wɜːk ɪkˈspɪəriəns/","kinh nghiệm làm việc","gain work experience","Internships help students gain work experience.","Work"],
["earn a living","/ɜːn ə ˈlɪvɪŋ/","kiếm sống","earn a decent living","It is hard to earn a living in an expensive city.","Work"],
["working conditions","/ˈwɜːkɪŋ kənˈdɪʃnz/","điều kiện làm việc","improve working conditions","The company promised to improve working conditions.","Work"],
["career prospects","/kəˈrɪə ˈprɒspekts/","triển vọng nghề nghiệp","boost career prospects","Speaking English can boost your career prospects.","Work"],
["work-life balance","/wɜːk laɪf ˈbæləns/","cân bằng công việc – cuộc sống","achieve a work-life balance","Remote work helps people achieve a better work-life balance.","Work"]
];
/* ================= DATA: DỊCH CÂU (60 câu) ================= */
/* [tiếng Việt, bản dịch tự nhiên, bản nâng cấp, collocation đáng nhớ] */
var TRANS={
A2:[
["Tôi dậy lúc sáu giờ và đi bộ đến trường mỗi ngày.","I get up at six and walk to school every day.","I get up at six and walk to school every single day to stay active.","get up at six"],
["Hôm qua trời mưa nên chúng tôi ở nhà xem phim.","It rained yesterday, so we stayed at home and watched a film.","As it rained yesterday, we stayed in and watched a film together.","stay at home"],
["Cô ấy uống cà phê mỗi buổi sáng trước khi đi làm.","She drinks coffee every morning before going to work.","She has a cup of coffee every morning before heading to work.","before going to work"],
["Tôi cần mua một ít rau và thịt cho bữa tối.","I need to buy some vegetables and meat for dinner.","I need to pick up some vegetables and meat for tonight's dinner.","pick up some vegetables"],
["Anh trai tôi cao hơn tôi nhưng tôi chạy nhanh hơn anh ấy.","My brother is taller than me, but I run faster than him.","Although my brother is taller than me, I can run faster than him.","taller than me"],
["Bạn có thể giúp tôi mang cái túi này không?","Can you help me carry this bag?","Could you give me a hand with this bag, please?","give me a hand"],
["Chúng tôi thường ăn tối cùng nhau vào cuối tuần.","We usually have dinner together at the weekend.","We usually sit down for dinner together at the weekend.","have dinner together"],
["Tôi học tiếng Anh vì tôi muốn đi du lịch nước ngoài.","I learn English because I want to travel abroad.","I am learning English because I want to travel abroad one day.","travel abroad"],
["Chiếc xe buýt đến muộn nên tôi bị trễ giờ học.","The bus arrived late, so I was late for class.","The bus turned up late, so I missed the start of the class.","be late for class"],
["Mẹ tôi nấu ăn rất ngon và bà nấu mỗi ngày.","My mother cooks very well and she cooks every day.","My mother is a great cook and prepares meals for us every day.","a great cook"],
["Tôi không thích dậy sớm vào mùa đông.","I don't like getting up early in winter.","I find it hard to get up early on cold winter mornings.","get up early"],
["Họ sống trong một căn nhà nhỏ gần biển.","They live in a small house near the sea.","They live in a small house within walking distance of the sea.","within walking distance of"],
["Tôi sẽ gọi cho bạn khi tôi về đến nhà.","I will call you when I get home.","I'll give you a call as soon as I get home.","as soon as"],
["Quyển sách này thú vị hơn quyển sách kia.","This book is more interesting than that one.","This book is far more interesting than that one.","far more interesting"],
["Anh ấy làm việc chăm chỉ để nuôi gia đình.","He works hard to support his family.","He works hard to provide for his family.","provide for his family"],
["Chúng ta nên uống nhiều nước mỗi ngày.","We should drink plenty of water every day.","We should make sure we drink plenty of water every day.","plenty of water"],
["Tôi đã gặp cô ấy lần đầu tiên vào năm ngoái.","I met her for the first time last year.","I first met her last year at a friend's party.","for the first time"],
["Con mèo đang ngủ dưới bàn.","The cat is sleeping under the table.","The cat is fast asleep under the table.","fast asleep"],
["Bạn thường làm gì vào thời gian rảnh?","What do you usually do in your free time?","How do you usually spend your free time?","spend your free time"],
["Tôi muốn học nấu ăn nhưng tôi không có nhiều thời gian.","I want to learn to cook, but I don't have much time.","I'd love to learn to cook, but I simply don't have enough time.","learn to cook"]
],
B1:[
["Học trực tuyến giúp sinh viên tiết kiệm thời gian đi lại.","Online learning helps students save travelling time.","Online learning enables students to save a considerable amount of travelling time.","save travelling time"],
["Nhiều người trẻ dành quá nhiều thời gian cho mạng xã hội.","Many young people spend too much time on social media.","A large number of young people spend excessive amounts of time on social media.","spend time on social media"],
["Mặc dù bài thi khó, cô ấy vẫn đạt điểm cao.","Although the exam was difficult, she got a high score.","Despite the difficulty of the exam, she managed to achieve a high score.","manage to achieve"],
["Tôi đang cố gắng cải thiện kỹ năng nói bằng cách luyện tập mỗi ngày.","I am trying to improve my speaking skills by practising every day.","I am making an effort to improve my speaking skills through daily practice.","make an effort to"],
["Sống ở thành phố lớn có nhiều cơ hội việc làm hơn.","Living in a big city offers more job opportunities.","Living in a big city provides access to a wider range of job opportunities.","a wide range of"],
["Chính phủ nên đầu tư nhiều hơn vào giao thông công cộng.","The government should invest more in public transport.","The government ought to invest more heavily in public transport.","invest heavily in"],
["Đọc sách giúp chúng ta mở rộng vốn từ vựng.","Reading books helps us expand our vocabulary.","Reading widely is an effective way to expand our vocabulary.","expand our vocabulary"],
["Anh ấy quyết định bỏ việc để bắt đầu kinh doanh riêng.","He decided to quit his job to start his own business.","He made the decision to leave his job and set up his own business.","set up a business"],
["Tập thể dục đều đặn tốt cho cả thể chất lẫn tinh thần.","Regular exercise is good for both physical and mental health.","Taking regular exercise benefits both physical and mental health.","benefit mental health"],
["Giá nhà ở các thành phố lớn đang tăng nhanh.","House prices in big cities are rising rapidly.","House prices in major cities have been rising at a rapid rate.","at a rapid rate"],
["Chúng tôi cần tìm cách giảm lượng rác thải nhựa.","We need to find ways to reduce plastic waste.","We need to come up with effective ways of reducing plastic waste.","come up with ways"],
["Làm việc từ nhà giúp tôi cân bằng công việc và cuộc sống.","Working from home helps me balance work and life.","Working from home allows me to achieve a better work-life balance.","achieve a work-life balance"],
["Trẻ em nên được khuyến khích chơi thể thao thay vì chơi game.","Children should be encouraged to play sports instead of playing games.","Children ought to be encouraged to take up sports rather than spend hours gaming.","take up sports"],
["Tôi tin rằng học một ngoại ngữ mở ra nhiều cánh cửa.","I believe that learning a foreign language opens many doors.","I firmly believe that learning a foreign language opens up countless opportunities.","open up opportunities"],
["Do thời tiết xấu, chuyến bay đã bị hoãn hai giờ.","Due to bad weather, the flight was delayed by two hours.","Owing to poor weather conditions, the flight was delayed by two hours.","due to bad weather"],
["Nhiều công ty cho phép nhân viên làm việc linh hoạt hơn.","Many companies allow employees to work more flexibly.","An increasing number of companies offer their staff flexible working hours.","flexible working hours"],
["Học sinh cần quản lý thời gian hiệu quả trước kỳ thi.","Students need to manage their time effectively before exams.","Effective time management is essential for students in the run-up to exams.","time management"],
["Du lịch giúp chúng ta hiểu hơn về các nền văn hóa khác.","Travelling helps us understand other cultures better.","Travelling broadens our horizons and deepens our understanding of other cultures.","broaden our horizons"],
["Anh ấy phụ thuộc vào điện thoại cho hầu hết mọi việc.","He depends on his phone for almost everything.","He relies heavily on his phone for almost everything.","rely heavily on"],
["Chúng ta càng luyện tập nhiều, chúng ta càng tự tin hơn.","The more we practise, the more confident we become.","The more frequently we practise, the greater our confidence becomes.","the more... the more..."]
],
B2:[
["Không thể phủ nhận rằng công nghệ đã thay đổi cách chúng ta giao tiếp.","It cannot be denied that technology has changed the way we communicate.","There is no denying that technology has fundamentally transformed the way we communicate.","there is no denying that"],
["Giáo dục đóng vai trò then chốt trong việc giảm nghèo.","Education plays a key role in reducing poverty.","Education plays a pivotal role in lifting people out of poverty.","play a pivotal role"],
["Chính phủ cần thực hiện các biện pháp để giải quyết ô nhiễm không khí.","The government needs to take measures to tackle air pollution.","The authorities need to implement effective measures to address air pollution.","implement measures"],
["Mặc dù làm việc từ xa mang lại sự linh hoạt, nó cũng có thể gây cô lập.","Although remote work offers flexibility, it can also lead to isolation.","While remote work offers considerable flexibility, it may also result in social isolation.","result in isolation"],
["Đầu tư vào năng lượng tái tạo là cần thiết cho sự phát triển bền vững.","Investing in renewable energy is essential for sustainable development.","Substantial investment in renewable energy is crucial to achieving sustainable development.","sustainable development"],
["Nhiều người cho rằng quảng cáo ảnh hưởng lớn đến quyết định mua sắm.","Many people argue that advertising has a great influence on shopping decisions.","It is widely argued that advertising exerts a powerful influence on consumer behaviour.","exert an influence on"],
["Hệ thống giáo dục nên tập trung vào kỹ năng thực tế hơn là học thuộc lòng.","The education system should focus on practical skills rather than rote learning.","Education should prioritise practical skills over learning by rote.","learning by rote"],
["Sự gia tăng dân số đô thị gây áp lực lên cơ sở hạ tầng.","The growth of the urban population puts pressure on infrastructure.","Rapid urbanisation places enormous strain on existing infrastructure.","place strain on"],
["Trí tuệ nhân tạo có thể thay thế một số công việc nhưng cũng tạo ra việc làm mới.","Artificial intelligence may replace some jobs but also create new ones.","While AI may displace certain jobs, it is also likely to generate new forms of employment.","generate employment"],
["Cần có thêm nghiên cứu để hiểu đầy đủ tác động của mạng xã hội đối với giới trẻ.","More research is needed to fully understand the impact of social media on young people.","Further research is required to gain a full understanding of social media's impact on the young.","further research is required"],
["Khoảng cách giàu nghèo ngày càng lớn có thể dẫn đến bất ổn xã hội.","The widening gap between rich and poor may lead to social instability.","A widening wealth gap could give rise to serious social unrest.","give rise to"],
["Các trường đại học nên khuyến khích sinh viên tham gia hoạt động ngoại khóa.","Universities should encourage students to take part in extracurricular activities.","Universities ought to encourage students to engage in extracurricular activities.","engage in activities"],
["Việc bảo vệ môi trường là trách nhiệm của cả chính phủ và cá nhân.","Protecting the environment is the responsibility of both governments and individuals.","Environmental protection is a shared responsibility of governments and individuals alike.","a shared responsibility"],
["Xu hướng làm việc tự do đang trở nên phổ biến trong giới trẻ.","The trend of freelance work is becoming popular among young people.","Freelancing is an increasingly popular career choice among the younger generation.","an increasingly popular choice"],
["Nếu không có biện pháp kịp thời, biến đổi khí hậu sẽ gây hậu quả nghiêm trọng.","Without timely action, climate change will have serious consequences.","Unless prompt action is taken, climate change will have far-reaching consequences.","far-reaching consequences"],
["Học phí cao khiến nhiều sinh viên phải vay nợ để học đại học.","High tuition fees force many students to take out loans for university.","Soaring tuition fees compel many students to borrow heavily to fund their studies.","take out a loan"],
["Cân bằng giữa tăng trưởng kinh tế và bảo vệ môi trường là một thách thức lớn.","Balancing economic growth and environmental protection is a major challenge.","Striking a balance between economic growth and environmental protection is a formidable challenge.","strike a balance between"],
["Phương tiện truyền thông đóng vai trò quan trọng trong việc định hình dư luận.","The media plays an important role in shaping public opinion.","The media plays a significant role in shaping public attitudes.","shape public opinion"],
["Việc học một ngôn ngữ thứ hai mang lại lợi ích về nhận thức lâu dài.","Learning a second language brings long-term cognitive benefits.","Acquiring a second language confers lasting cognitive benefits.","confer benefits"],
["Các thành phố cần quy hoạch tốt hơn để đáp ứng nhu cầu của dân số tăng nhanh.","Cities need better planning to meet the needs of a rapidly growing population.","Better urban planning is essential if cities are to cater for rapidly growing populations.","cater for the needs of"]
]};
/* ================= DATA: LISTENING (6 bài) ================= */
var LESSONS=[
{title:"A Morning Routine",level:"A2",topic:"Đời sống",sents:[
["I usually wake up at six thirty in the morning.","Tôi thường thức dậy lúc sáu giờ rưỡi sáng."],
["First, I drink a glass of warm water and make breakfast.","Đầu tiên, tôi uống một cốc nước ấm và làm bữa sáng."],
["Then I take a quick shower and get dressed for work.","Sau đó tôi tắm nhanh và mặc đồ đi làm."],
["I leave home at seven fifteen to catch the bus.","Tôi rời nhà lúc bảy giờ mười lăm để bắt xe buýt."],
["On the bus, I listen to English podcasts for twenty minutes.","Trên xe buýt, tôi nghe podcast tiếng Anh trong hai mươi phút."]],
cloze:{text:"I leave home at seven fifteen to ___ the bus. On the bus, I ___ to English podcasts.",answers:["catch","listen"]}},
{title:"At the Coffee Shop",level:"A2",topic:"Đời sống",sents:[
["Good morning. Can I have a cup of coffee, please?","Chào buổi sáng. Cho tôi một tách cà phê được không?"],
["Would you like it hot or iced?","Bạn muốn uống nóng hay đá?"],
["Iced, please, with a little sugar.","Đá nhé, với một ít đường."],
["That will be forty thousand dong.","Của bạn hết bốn mươi nghìn đồng."],
["Here you are. Thank you very much.","Đây ạ. Cảm ơn bạn rất nhiều."]],
cloze:{text:"Would you like it hot or ___? Iced, please, with a little ___.",answers:["iced","sugar"]}},
{title:"Why I Learn English",level:"B1",topic:"IELTS Speaking",sents:[
["I started learning English about two years ago.","Tôi bắt đầu học tiếng Anh khoảng hai năm trước."],
["At first, speaking was really difficult for me.","Ban đầu, việc nói thật sự khó với tôi."],
["However, I practised a little bit every single day.","Tuy nhiên, tôi luyện tập một chút mỗi ngày."],
["Now I can talk about my hobbies and my future plans.","Bây giờ tôi có thể nói về sở thích và kế hoạch tương lai của mình."],
["My goal is to reach band six point five this year.","Mục tiêu của tôi là đạt band 6.5 trong năm nay."]],
cloze:{text:"At first, speaking was really ___ for me. However, I practised a little bit every single ___.",answers:["difficult","day"]}},
{title:"A Healthy Lifestyle",level:"B1",topic:"Sức khỏe",sents:[
["Regular exercise is essential for a healthy lifestyle.","Tập thể dục đều đặn là thiết yếu cho lối sống lành mạnh."],
["Experts recommend at least thirty minutes of activity a day.","Các chuyên gia khuyên ít nhất ba mươi phút vận động mỗi ngày."],
["A balanced diet should include plenty of vegetables and fruit.","Chế độ ăn cân bằng nên gồm nhiều rau và trái cây."],
["Getting enough sleep also improves our memory and mood.","Ngủ đủ giấc cũng cải thiện trí nhớ và tâm trạng của chúng ta."],
["Small daily habits can make a big difference over time.","Những thói quen nhỏ hằng ngày có thể tạo khác biệt lớn theo thời gian."]],
cloze:{text:"Experts recommend at least thirty ___ of activity a day. Getting enough sleep also improves our ___ and mood.",answers:["minutes","memory"]}},
{title:"Technology in Education",level:"B1",topic:"IELTS Listening",sents:[
["Online classes have become popular in recent years.","Các lớp học trực tuyến đã trở nên phổ biến trong những năm gần đây."],
["Students can watch recorded lessons whenever they want.","Sinh viên có thể xem bài giảng ghi hình bất cứ lúc nào họ muốn."],
["This flexibility is especially useful for people who work.","Sự linh hoạt này đặc biệt hữu ích cho người đi làm."],
["Nevertheless, some students miss face-to-face interaction.","Tuy vậy, một số sinh viên nhớ sự tương tác trực tiếp."],
["In my opinion, a combination of both methods works best.","Theo tôi, kết hợp cả hai phương pháp là hiệu quả nhất."]],
cloze:{text:"Students can watch recorded ___ whenever they want. This flexibility is especially ___ for people who work.",answers:["lessons","useful"]}},
{title:"Protecting the Environment",level:"B1",topic:"Môi trường",sents:[
["Air pollution is a serious problem in many big cities.","Ô nhiễm không khí là vấn đề nghiêm trọng ở nhiều thành phố lớn."],
["One solution is to use public transport more often.","Một giải pháp là sử dụng phương tiện công cộng thường xuyên hơn."],
["Planting more trees can also improve air quality.","Trồng nhiều cây hơn cũng có thể cải thiện chất lượng không khí."],
["Each of us can reduce plastic waste in daily life.","Mỗi chúng ta đều có thể giảm rác thải nhựa trong đời sống hằng ngày."],
["Small actions today will protect the planet for the future.","Những hành động nhỏ hôm nay sẽ bảo vệ hành tinh cho tương lai."]],
cloze:{text:"One solution is to use public ___ more often. Planting more trees can also improve air ___.",answers:["transport","quality"]}}
];
var FORMULAS=[
["Although + S + V, S + V","Although it was raining, we went out.","Mặc dù trời mưa, chúng tôi vẫn đi ra ngoài."],
["S + spend + time + V-ing","I spend two hours practising English every day.","Tôi dành hai giờ luyện tiếng Anh mỗi ngày."],
["It is important for sb to V","It is important for students to review new words daily.","Việc ôn từ mới mỗi ngày rất quan trọng với học sinh."],
["The more + S + V, the more + S + V","The more you practise, the more confident you become.","Bạn càng luyện tập, bạn càng tự tin."],
["S + play a key role in + V-ing","Education plays a key role in reducing poverty.","Giáo dục đóng vai trò then chốt trong giảm nghèo."],
["There is no denying that + S + V","There is no denying that technology changes our lives.","Không thể phủ nhận công nghệ thay đổi cuộc sống của ta."]
];
var WRITING_PROMPTS={
Education:["Some people think university education should be free for all students. To what extent do you agree or disagree?","Online learning is becoming more popular than classroom learning. Discuss both views and give your opinion."],
Environment:["Individuals can do little to protect the environment; only governments and large companies can make a difference. To what extent do you agree?","Many cities suffer from air pollution. What are the causes and what solutions can you suggest?"],
Technology:["Social media has more negative effects than positive effects on young people. To what extent do you agree or disagree?","Artificial intelligence will replace many jobs in the future. Discuss the advantages and disadvantages."],
Society:["More people are moving from the countryside to big cities. What problems does this cause and how can they be solved?","Some people believe the generation gap is getting wider. Why is this happening and what can families do?"],
Health:["Governments should encourage people to lead a healthy lifestyle. What measures can they take?","Stress is becoming a common problem in modern life. What are its causes and solutions?"],
Work:["Working from home is better than working in an office. To what extent do you agree or disagree?","Many young people find it difficult to get a job after university. What are the reasons and solutions?"]
};
var SPEAKING={
p1:[
{q:"Do you work or are you a student?",hints:["currently","major in","part-time job","in the future"]},
{q:"What do you usually do in your free time?",hints:["be keen on","relax by","at the weekend","recharge my batteries"]},
{q:"Do you like learning English? Why?",hints:["open up opportunities","challenging but rewarding","practise every day"]},
{q:"What kind of food do you enjoy most?",hints:["home-cooked meals","a balanced diet","spicy food","eat out"]},
{q:"How do you usually travel around your city?",hints:["rely on public transport","traffic congestion","by motorbike","rush hour"]}],
p2:[
{q:"Describe a skill you would like to learn. You should say: what the skill is, why you want to learn it, how you would learn it, and explain how it would help you.",hints:["acquire a new skill","step by step","boost my career prospects","in the long run"]},
{q:"Describe a place you enjoy visiting. You should say: where it is, how often you go there, what you do there, and explain why you enjoy it.",hints:["within walking distance","peaceful atmosphere","escape from the city","quality of life"]},
{q:"Describe a person who has influenced you. You should say: who this person is, how you know them, what they are like, and explain how they influenced you.",hints:["look up to","set a good example","encourage me to","make an effort"]},
{q:"Describe a goal you want to achieve. You should say: what it is, why it matters to you, what you are doing to achieve it, and explain how you will feel.",hints:["set a clear goal","stay motivated","meet the deadline","a sense of achievement"]}]
};
var SCRAMBLE_POOL=[
"I practise English every single day","She drinks coffee before going to work",
"We need to reduce plastic waste","Regular exercise is good for your health",
"Online learning saves a lot of time","I want to travel abroad one day",
"Reading books helps expand your vocabulary","Public transport can ease traffic congestion",
"He works hard to support his family","Learning English opens up many opportunities",
"Students should review new words daily","A balanced diet is essential for health"
];
var MATCH_POOL=[
["acquire","knowledge"],["meet","a deadline"],["reduce","carbon emissions"],["raise","awareness"],
["keep","in touch"],["expand","your vocabulary"],["achieve","a work-life balance"],["set up","a business"],
["take","regular exercise"],["improve","academic performance"],["protect","natural resources"],["boost","career prospects"]
];
/* ================= STATE (localStorage) ================= */
var KEY="ieltsQuestProV1";
function todayKey(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function defaultProgress(){return{semesterOverride:null,startYear:2026,gate:{},gameDay:{},xpDay:{},xpOnce:{},flashReviews:{},transLog:{},ieltsScores:{},speakLog:[]};}
function defaultState(){return{xp:0,activity:{},studyDays:{},levels:{},custom:[],deleted:[],errors:[],writings:[],counters:{},transDone:{},pomo:{},clozeDone:{},savedColloc:[],listenRoom:{checklist:{},playlist:{},notes:{},xpChecklist:{},xpPlaylist:{},currentLesson:"",currentPage:1,bookDone:{},autoNext:true},dictation:{history:[],xpKeys:{},combo:0,bestCombo:0},ielts:{xpKeys:{},done:{},camBooks:[]},shadow:{total:0,counts:{},xpKeys:{},bestCombo:0},podcast:{current:0,done:{},xp:{},autoNext:true,steps:{},stepsXp:{},sentences:{}},podLevel:{current:"EV",viewing:"A2",started:{},passed:{},tests:{},review:{},playlists:{}},daily:{},picEmoji:{},picImg:{},picUrl:{},grammar:{done:{},log:[]},progress:defaultProgress()};}
function ensureProgress(){
  if(!S.progress||typeof S.progress!=="object")S.progress=defaultProgress();
  var p=S.progress,d=defaultProgress();
  for(var k in d){if(p[k]===undefined)p[k]=d[k];}
  ["gate","gameDay","xpDay","xpOnce","flashReviews","transLog","ieltsScores"].forEach(function(k){
    if(!p[k]||typeof p[k]!=="object"||Array.isArray(p[k]))p[k]={};
  });
  if(!Array.isArray(p.speakLog))p.speakLog=[];
  if(typeof p.startYear!=="number"||p.startYear<2020||p.startYear>2035)p.startYear=2026;
  if(p.semesterOverride!==null&&(typeof p.semesterOverride!=="number"||p.semesterOverride<1||p.semesterOverride>6))p.semesterOverride=null;
  return p;
}
var S=defaultState();
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);for(var k in p){if(k!=="__proto__"&&k!=="constructor"&&k!=="prototype")S[k]=p[k];}}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function counters(){var t=todayKey();if(!S.counters[t])S.counters[t]={flash:0,trans:0,listen:0,game:0,write:0,ielts:0};return S.counters[t];}
function bump(kind,n){counters()[kind]=(counters()[kind]||0)+(n||1);save();}
var REDUCED=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function confettiBurst(big){
  if(REDUCED)return;
  var box=$("confetti");if(!box)return;
  var colors=["#FF6B5E","#F5B301","#4CAF6D","#3E9BD6","#8B7BD8","#F27AA5","#1FA8A0"];
  var n=big?70:30;
  for(var i=0;i<n;i++){
    var el=document.createElement("div");el.className="confetti-piece";
    var sz=6+Math.random()*8;
    el.style.width=sz+"px";el.style.height=(Math.random()<.5?sz:sz*.45)+"px";
    el.style.left=(Math.random()*100)+"vw";
    el.style.background=colors[i%colors.length];
    el.style.borderRadius=Math.random()<.4?"50%":"2px";
    box.appendChild(el);
    var dx=(Math.random()-.5)*220,rot=(Math.random()-.5)*900,dur=1400+Math.random()*1100;
    el.animate([
      {transform:"translate(0,-20px) rotate(0deg)",opacity:1},
      {transform:"translate("+dx+"px,"+(window.innerHeight*.55+Math.random()*window.innerHeight*.4)+"px) rotate("+rot+"deg)",opacity:0}
    ],{duration:dur,easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish=(function(e){return function(){e.remove();};})(el);
  }
}
function xpFloat(n){
  if(REDUCED)return;
  var pill=$("hudXp");if(!pill)return;
  var r=pill.getBoundingClientRect();
  var el=document.createElement("div");el.className="xp-float";el.textContent="+"+n+" XP ★";
  el.style.left=(r.left+r.width/2-34)+"px";el.style.top=(r.bottom+4)+"px";
  document.body.appendChild(el);
  el.animate([
    {transform:"translateY(0) scale(.8) rotate(-4deg)",opacity:0},
    {transform:"translateY(14px) scale(1.15) rotate(2deg)",opacity:1,offset:.3},
    {transform:"translateY(52px) scale(1) rotate(-2deg)",opacity:0}
  ],{duration:1250,easing:"ease-out"}).onfinish=function(){el.remove();};
  pill.classList.remove("pop");void pill.offsetWidth;pill.classList.add("pop");
}
/* ----- Chuyển tab/chế độ: tiếng bloop nhẹ + bong bóng vàng nhạt kiểu Penhouse -----
   Âm thanh tạo bằng Web Audio ngay trong trang (không file ngoài), nhỏ nhẹ;
   bong bóng nhỏ, trong, bay lên chậm rồi tan dần. Tôn trọng giảm chuyển động. */
var uiSoundOn=true;
try{uiSoundOn=localStorage.getItem("iqp-ui-sound")!=="0";}catch(e){}
var uiAudioCtx=null,uiFxLast=0,uiFxStep=0;
function uiSoundRefreshBtn(){
  var b=$("uiSoundToggle");if(!b)return;
  b.textContent=uiSoundOn?"🔔":"🔕";
  b.setAttribute("aria-pressed",uiSoundOn?"true":"false");
  b.setAttribute("aria-label",uiSoundOn?"Tắt tiếng kêu khi chuyển tab":"Bật tiếng kêu khi chuyển tab");
}
function uiBloop(){
  if(!uiSoundOn)return;
  try{
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!uiAudioCtx)uiAudioCtx=new AC();
    if(uiAudioCtx.state==="suspended")uiAudioCtx.resume();
    var notes=[523.25,587.33,659.25,783.99,880,783.99,659.25,587.33];
    var f=notes[uiFxStep++%notes.length],t=uiAudioCtx.currentTime;
    var master=uiAudioCtx.createGain();master.gain.value=0.9;master.connect(uiAudioCtx.destination);
    var o=uiAudioCtx.createOscillator(),g=uiAudioCtx.createGain();
    o.type="sine";
    o.frequency.setValueAtTime(f*0.9,t);
    o.frequency.exponentialRampToValueAtTime(f*1.28,t+0.16);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.042,t+0.035);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.36);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+0.38);
    var o2=uiAudioCtx.createOscillator(),g2=uiAudioCtx.createGain();
    o2.type="triangle";
    o2.frequency.setValueAtTime(f*2,t+0.06);
    o2.frequency.exponentialRampToValueAtTime(f*2.3,t+0.2);
    g2.gain.setValueAtTime(0.0001,t+0.06);
    g2.gain.exponentialRampToValueAtTime(0.012,t+0.1);
    g2.gain.exponentialRampToValueAtTime(0.0001,t+0.32);
    o2.connect(g2);g2.connect(master);o2.start(t+0.06);o2.stop(t+0.34);
  }catch(e){}
}
function uiBubbles(x,y){
  if(REDUCED)return;
  var layer=$("bubbleLayer");
  if(!layer){layer=document.createElement("div");layer.id="bubbleLayer";layer.setAttribute("aria-hidden","true");document.body.appendChild(layer);}
  if(layer.children.length>48)return;
  /* Vàng nhạt/champagne trong suốt như chấm bong bóng ở góc trang Penhouse,
     điểm xuyết pastel rất nhẹ để vẫn hợp giao diện học nhiều màu. */
  var colors=["rgba(232,201,116,.34)","rgba(245,222,168,.4)","rgba(255,240,200,.46)",
    "rgba(212,175,55,.26)","rgba(250,230,190,.42)","rgba(255,214,190,.3)","rgba(214,232,205,.28)"];
  for(var i=0;i<9;i++){
    var b=document.createElement("div");b.className="bubble-pop";
    var sz=5+Math.random()*11+(i===0?4:0);
    b.style.width=sz+"px";b.style.height=sz+"px";
    b.style.left=(x-sz/2+(Math.random()-.5)*72)+"px";
    b.style.top=(y-sz/2+(Math.random()-.5)*18)+"px";
    b.style.background="radial-gradient(circle at 32% 30%,rgba(255,255,255,.85),"+colors[i%colors.length]+" 68%)";
    layer.appendChild(b);
    var sway=(Math.random()-.5)*34,dy=-(72+Math.random()*76),dur=2300+Math.random()*1200;
    var peak=.5+Math.random()*.3;
    b.animate([
      {transform:"translate(0,6px) scale(.7)",opacity:0},
      {transform:"translate("+(sway*.6)+"px,"+(dy*.32)+"px) scale(1)",opacity:peak,offset:.28},
      {transform:"translate("+(-sway*.45)+"px,"+(dy*.68)+"px) scale(1.04)",opacity:peak*.72,offset:.62},
      {transform:"translate("+(sway*.35)+"px,"+dy+"px) scale(1.08)",opacity:0}
    ],{duration:dur,delay:i*85,easing:"cubic-bezier(.22,.61,.36,1)",fill:"backwards"})
      .onfinish=(function(el){return function(){el.remove();};})(b);
  }
}
function uiSwitchFx(x,y){
  var now=Date.now();
  if(now-uiFxLast<180)return;
  uiFxLast=now;
  uiBloop();
  uiBubbles(x,y);
}
document.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest(
    "#tabs button[data-page],[data-vg-mode],[data-dict-mode],[data-dict-round],"+
    "[data-dict-goround],[data-dictsource],[data-dict-tab],[data-ielts-tab],"+
    "[data-daily-go],[data-ration-go]"):null;
  if(!t)return;
  var x=e.clientX,y=e.clientY;
  if(!x&&!y){var r=t.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
  uiSwitchFx(x,y);
});
(function(){
  var b=$("uiSoundToggle");
  uiSoundRefreshBtn();
  if(b)b.addEventListener("click",function(){
    uiSoundOn=!uiSoundOn;
    try{localStorage.setItem("iqp-ui-sound",uiSoundOn?"1":"0");}catch(e){}
    uiSoundRefreshBtn();
    if(uiSoundOn){var r=b.getBoundingClientRect();uiSwitchFx(r.left+r.width/2,r.bottom);}
    toast(uiSoundOn?"🔔 Đã bật tiếng kêu + bong bóng khi chuyển tab.":"🔕 Đã tắt tiếng kêu khi chuyển tab.");
  });
})();
/* XP = điểm động lực. Lên chặng chỉ bằng nhiệm vụ bắt buộc + bài kiểm tra chặng.
   opts.kind: "game" (giảm dần + trần 30 XP/ngày) · "repeat" (trần/ngày theo key) · "once" (1 lần duy nhất) */
var GAME_XP_CAP=30;
function gameXpToday(){
  var b=ensureProgress().gameDay[todayKey()];
  return b&&typeof b.total==="number"?b.total:0;
}
function addXP(n,msg,opts){
  opts=opts||{};
  var p=ensureProgress(),t=todayKey(),award=Math.max(0,Math.round(n||0)),note="";
  if(opts.kind==="once"&&opts.key){
    if(p.xpOnce[opts.key]){award=0;note=" · bài này đã nhận XP rồi";}
    else p.xpOnce[opts.key]=t;
  }else if(opts.kind==="game"){
    if(typeof rationCompleteToday==="function"&&!rationCompleteToday()){
      award=0;note=" · mini-game mở sau khi đủ khẩu phần hôm nay";
      S.studyDays[t]=true;save();
      if(msg)toast(msg+"  (+0 XP)"+note);
      refreshHeaderStats();
      return 0;
    }
    if(!p.gameDay[t]||typeof p.gameDay[t]!=="object")p.gameDay[t]={total:0,counts:{}};
    var gb=p.gameDay[t];
    if(!gb.counts||typeof gb.counts!=="object")gb.counts={};
    var gk=opts.key||"game",cnt=gb.counts[gk]||0;
    gb.counts[gk]=cnt+1;
    var factor=cnt<1?1:cnt===1?0.5:cnt===2?0.25:0;
    award=factor===0?0:Math.max(1,Math.round(award*factor));
    var room=Math.max(0,GAME_XP_CAP-(gb.total||0));
    if(award>room)award=room;
    gb.total=(gb.total||0)+award;
    if(award<Math.round(n||0))note=award===0?
      " · XP game hôm nay đã chạm trần "+GAME_XP_CAP+" — điểm luyện tập vẫn tính, XP không lên chặng":
      " · XP game giảm dần khi chơi lại ("+gb.total+"/"+GAME_XP_CAP+" hôm nay)";
  }else if(opts.kind==="repeat"&&opts.key){
    if(!p.xpDay[t]||typeof p.xpDay[t]!=="object")p.xpDay[t]={};
    var rb=p.xpDay[t][opts.key];
    if(!rb||typeof rb!=="object")rb={total:0,count:0};
    if(opts.diminish){
      var rf=rb.count<1?1:rb.count===1?0.5:rb.count===2?0.25:0;
      award=rf===0?0:Math.max(1,Math.round(award*rf));
    }
    var cap=typeof opts.cap==="number"?opts.cap:20;
    if(award>Math.max(0,cap-rb.total))award=Math.max(0,cap-rb.total);
    rb.total+=award;rb.count++;
    p.xpDay[t][opts.key]=rb;
    if(award<Math.round(n||0))note=award===0?" · mục này hôm nay đã đủ XP, luyện tiếp vẫn tính tiến độ thật":" · XP giảm dần khi lặp lại trong ngày";
  }
  if(award>0){S.xp+=award;S.activity[t]=(S.activity[t]||0)+award;}
  S.studyDays[t]=true;save();
  if(msg)toast(msg+"  (+"+award+" XP)"+note);
  refreshHeaderStats();
  if(award>0)xpFloat(award);
  if(award>=15)confettiBurst(false);
  return award;
}
function streak(){try{return rationStreak();}catch(e){return 0;}}
/* Cấp = chặng đã qua cổng kiểm chứng (stageInfo định nghĩa ở module tiến độ). XP không quyết định cấp. */
function levelInfo(){
  try{var si=stageInfo();return{lv:si.stage,into:si.doneTasks,pct:si.pct,total:si.totalTasks};}
  catch(e){return{lv:1,into:0,pct:0,total:0};}
}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}
var toastTimer=null;
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3200);}
function confirmBox(title,body,okLabel,onOk){
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:8px'>"+esc(title)+"</h3><p class='muted'>"+esc(body)+"</p><div class='row' style='margin-top:18px'><button class='btn terra' id='mOk'>"+esc(okLabel)+"</button><button class='btn' id='mCancel'>Huỷ bỏ</button></div>";
  $("modal").classList.add("show");
  $("mCancel").onclick=function(){$("modal").classList.remove("show");};
  $("mOk").onclick=function(){$("modal").classList.remove("show");onOk();};
}
$("modal").addEventListener("click",function(e){if(e.target===this)this.classList.remove("show");});
/* ================= GEMINI CHẤM (copy prompt → dán vào Gemini của người dùng) ================= */
var GEMINI_URL="https://gemini.google.com/app";
function copyText(text){
  return new Promise(function(resolve){
    function legacy(){
      try{
        var ta=document.createElement("textarea");
        ta.value=text;ta.setAttribute("readonly","");
        ta.style.position="fixed";ta.style.top="0";ta.style.left="0";ta.style.opacity="0";
        document.body.appendChild(ta);
        ta.focus();ta.select();ta.setSelectionRange(0,text.length);
        var ok=document.execCommand("copy");
        document.body.removeChild(ta);
        resolve(!!ok);
      }catch(e){resolve(false);}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){
      navigator.clipboard.writeText(text).then(function(){resolve(true);},legacy);
    }else legacy();
  });
}
function showPromptBox(prompt,copied){
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:8px'>✨ Gemini chấm</h3>"+
  "<p class='muted' style='margin:0 0 12px'>"+(copied?"Đã copy bài rồi — mở Gemini và dán vào để chấm nhé.":"Copy đoạn dưới đây rồi dán vào Gemini để chấm nhé.")+"</p>"+
  "<textarea id='gemPrompt' rows='9' readonly></textarea>"+
  "<div class='row' style='margin-top:14px'><a class='btn gemini' href='"+GEMINI_URL+"' target='_blank' rel='noopener'>Mở Gemini ↗</a>"+
  "<button class='btn' id='gemCopyAgain'>Copy lại</button><button class='btn' id='gemClose'>Đóng</button></div>";
  var ta=$("gemPrompt");ta.value=prompt;
  $("modal").classList.add("show");
  ta.focus();ta.select();try{ta.setSelectionRange(0,prompt.length);}catch(e){}
  $("gemClose").onclick=function(){$("modal").classList.remove("show");};
  $("gemCopyAgain").onclick=function(){
    copyText(prompt).then(function(ok){
      if(ok)toast("Đã copy bài — dán vào Gemini để chấm nhé ✨");
      else{ta.focus();ta.select();try{ta.setSelectionRange(0,prompt.length);}catch(e){}}
    });
  };
}
function geminiGrade(prompt){
  copyText(prompt).then(function(ok){
    if(!ok){showPromptBox(prompt,false);return;}
    var w=window.open(GEMINI_URL,"_blank");
    if(w){try{w.opener=null;}catch(e){}toast("Đã copy bài — dán vào Gemini để chấm nhé ✨");}
    else showPromptBox(prompt,true);
  });
}
function transPrompt(item,text){
  var s=item.s;
  return "Bạn là giáo viên IELTS chấm bài dịch Việt → Anh cho học viên trình độ "+item.lv+" đang hướng tới Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn, đúng trọng tâm.\n\n"+
  "Câu tiếng Việt gốc: "+s[0]+"\nBản dịch của tôi: "+text+"\nĐáp án mẫu của web: "+s[1]+"\n\n"+
  "Hãy chấm theo đúng cấu trúc:\n"+
  "1. Điểm tự nhiên: x/100 (một câu nhận xét ngắn).\n"+
  "2. Từng lỗi sai (ngữ pháp, giới từ, dùng từ, dịch sát nghĩa): trích chỗ sai → cách sửa → giải thích ngắn vì sao. Nếu không có lỗi thì nói rõ.\n"+
  "3. Bản dịch tự nhiên nhất.\n"+
  "4. Bản nâng cấp Band 7.0+.\n"+
  "5. 2–3 collocation đáng học từ câu này, kèm nghĩa tiếng Việt.\n"+
  "6. Giao cho tôi 1 câu tiếng Việt tương tự để luyện lại (chưa đưa đáp án).";
}
function transAllPrompt(list,answers){
  var body=list.map(function(item,i){
    return "Câu "+(i+1)+" ("+item.lv+")\n- Tiếng Việt: "+item.s[0]+"\n- Bản dịch của tôi: "+answers[i]+"\n- Đáp án mẫu: "+item.s[1];
  }).join("\n\n");
  return "Bạn là giáo viên IELTS chấm bài dịch Việt → Anh cho học viên A2–B2 đang hướng tới Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn, đúng trọng tâm.\n\n"+
  "Dưới đây là "+list.length+" câu tôi đã dịch:\n\n"+body+"\n\n"+
  "Hãy chấm theo đúng cấu trúc:\n"+
  "1. Bảng điểm từng câu: số câu | điểm tự nhiên /100 | lỗi chính (nếu có) | bản sửa ngắn gọn.\n"+
  "2. Lỗi tôi lặp lại nhiều nhất trong cả bộ và cách tránh.\n"+
  "3. Tổng kết: điểm trung bình, điểm mạnh nhất, 2 việc cần luyện tiếp.";
}
function flashPrompt(w,sentence){
  return "Bạn là giáo viên IELTS. Tôi đang học collocation và tự đặt câu. Trả lời bằng tiếng Việt, ngắn gọn, đúng trọng tâm.\n\n"+
  "Cụm từ mục tiêu: "+w.word+"\nNghĩa: "+w.meaning+"\nCâu tôi tự đặt: "+sentence+"\n\n"+
  "Hãy chấm theo đúng cấu trúc:\n"+
  "1. Điểm: x/100 cho độ tự nhiên và mức đúng cách dùng cụm từ (một câu nhận xét ngắn).\n"+
  "2. Từng lỗi sai kèm cách sửa và giải thích ngắn. Nếu câu đã tốt thì nói rõ.\n"+
  "3. Một câu hay hơn, tự nhiên hơn dùng chính cụm \""+w.word+"\", kèm bản dịch tiếng Việt.";
}
function writePrompt(topic,promptText,targets,text,words){
  return "Bạn là giám khảo IELTS Writing. Chấm đoạn văn luyện tập Task 2 dưới đây cho học viên đang hướng tới Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn, đúng trọng tâm.\n\n"+
  "Chủ đề: "+topic+"\nĐề bài: "+promptText+"\n"+
  (targets&&targets.length?"Từ mục tiêu: "+targets.join(", ")+"\n":"")+
  "Bài viết của tôi ("+words+" từ):\n"+text+"\n\n"+
  "Hãy chấm theo đúng cấu trúc:\n"+
  "1. Band ước lượng tổng và từng tiêu chí: Task Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy (mỗi tiêu chí một câu lý do).\n"+
  "2. Lỗi cụ thể: trích chỗ sai → cách sửa → giải thích ngắn.\n"+
  "3. Đoạn viết lại nâng cấp (giữ ý của tôi, nâng lên Band 7.0+).\n"+
  "4. Đúng 3 việc tôi cần luyện tiếp.";
}

/* ================= HỌC TỪ VỰNG QUA HÌNH ẢNH ================= */
/* Ảnh thật đúng nghĩa cho từng cụm từ: đóng gói trong assets/vocab, nguồn & giấy phép ở PHOTOS */
var PHOTOS={"academic-performance": ["Sinh viên làm bài thi trong lớp học", "Pexels #6683580 · Pexels License", "https://www.pexels.com/photo/a-high-angle-shot-of-students-taking-exam-inside-the-classroom-6683580/"], "access-internet": ["Cô gái dùng laptop trong quán cà phê", "Pexels #5711932 · Pexels License", ""], "acquire-knowledge": ["Hai sinh viên đọc sách trong thư viện", "Pexels #9572625 · Pexels License", "https://www.pexels.com/photo/a-man-and-a-woman-reading-books-while-leaning-on-a-bookcase-9572625/"], "air-pollution": ["Khói nhà máy phủ bầu trời thành phố", "Pexels #15982692 · Pexels License", ""], "artificial-intelligence": ["Robot hình người", "Pexels #8294607 · Pexels License", ""], "as-soon-as": ["Cô gái vừa về đến nhà, cầm điện thoại ngay ở cửa", "Pexels video #7986193 · Pexels License", ""], "attention": ["Tay lướt điện thoại xem mạng xã hội", "Pexels #6255899 · Pexels License", ""], "balanced-diet": ["Đĩa cá hồi với rau xanh, bơ và cà chua", "Pexels #262959 · Pexels License", ""], "business-startup": ["Chủ cửa hàng nhỏ đứng sau quầy", "Pexels #3735168 · Pexels License", ""], "career-prospects": ["Chàng trai trẻ tự tin trong văn phòng", "Pexels #7793664 · Pexels License", ""], "cat-sleep": ["Mèo ngủ say trên ghế sofa", "Pexels #7211132 · Pexels License", "https://www.pexels.com/es-es/foto/ligero-blanco-y-negro-animal-mascota-7211132/"], "children-sports": ["Trẻ em chơi bóng đá", "Pexels #34970425 · Pexels License", ""], "climate-change": ["Đất khô nứt nẻ vì hạn hán", "Pexels #34002664 · Pexels License", ""], "coffee": ["Tách cà phê latte nhìn từ trên xuống", "Pexels #682503 · Pexels License", ""], "cooking": ["Nấu rau củ trong chảo ở bếp", "Pexels #4252141 · Pexels License", ""], "critical-thinking": ["Giảng viên và sinh viên thảo luận trong giảng đường", "Pexels #8199162 · Pexels License", "https://www.pexels.com/photo/a-professor-interacting-with-his-students-8199162/"], "distance-learning": ["Học sinh học trực tuyến với laptop và ghi chép tại nhà", "Pexels #5905878 · Pexels License", "https://www.pexels.com/photo/crop-student-at-table-with-laptop-and-notebook-5905878/"], "earn-living": ["Người bán hàng rong mưu sinh ở chợ đêm", "Pexels #17586720 · Pexels License", "https://www.pexels.com/photo/man-working-at-bazaar-17586720/"], "elderly-care": ["Bác sĩ thăm khám cho cụ ông", "Pexels #8413300 · Pexels License", ""], "family-dinner": ["Gia đình ăn tối cùng nhau", "Pexels #9885068 · Pexels License", ""], "farmer-app": ["Nông dân cầm điện thoại và cuốc ngoài đồng", "Wikimedia Commons · CC BY-SA 4.0 · Paulfreed", "https://commons.wikimedia.org/wiki/File:TIC_et_agriculture.jpg"], "generation-gap": ["Bà và cháu gái trò chuyện bên bàn trà", "Pexels #5585248 · Pexels License", "https://www.pexels.com/photo/an-elderly-woman-sitting-at-a-table-with-a-young-woman-5585248/"], "groceries": ["Mua rau tươi ở siêu thị", "Pexels #7129152 · Pexels License", ""], "healthy-lifestyle": ["Cô gái giãn cơ tập luyện tại nhà", "Pexels #6443485 · Pexels License", ""], "houses": ["Dãy nhà ở dọc con phố", "Pexels #15335976 · Pexels License", "https://www.pexels.com/photo/townhouses-and-a-street-with-parked-cars-15335976/"], "job-opportunities": ["Bắt tay trong buổi phỏng vấn việc làm", "Pexels #5439428 · Pexels License", ""], "keep-in-touch": ["Đôi bạn gọi video và chụp selfie bằng laptop, điện thoại", "Pexels #6265841 · Pexels License", ""], "language-class": ["Giáo viên dạy học sinh trong lớp học", "Pexels #8617940 · Pexels License", ""], "language-heritage": ["Kệ sách cổ trong thư viện", "Pexels #37559006 · Pexels License", "https://www.pexels.com/vi-vn/anh/sach-th-vi-n-c-tren-k-g-37559006/"], "library": ["Thư viện với kệ sách và người đọc sách", "Pexels #6279793 · Pexels License", ""], "market": ["Người bán rau củ ở quầy chợ với đống cà chua", "Pexels #17160603 · Pexels License", ""], "media-news": ["Chồng báo giấy", "Pexels #3866816 · Pexels License", ""], "medical-care": ["Bác sĩ khám cho bệnh nhân bằng ống nghe", "Pexels #5214996 · Pexels License", "https://www.pexels.com/photo/a-doctor-checking-up-her-patient-5214996/"], "meet-deadline": ["Cô gái thức khuya làm việc với laptop dưới đèn bàn", "Pexels #12899129 · Pexels License", ""], "mental-health": ["Người thiền định lúc mặt trời mọc", "Pexels #13865956 · Pexels License", "https://www.pexels.com/photo/silhouette-of-a-woman-sitting-on-rock-during-sunset-13865956/"], "morning-routine": ["Đồng hồ báo thức buổi sáng cạnh giường", "Pexels #11344545 · Pexels License", "https://www.pexels.com/photo/a-black-alarm-clock-11344545/"], "music": ["Cô gái đeo tai nghe nghe nhạc", "Pexels #8005447 · Pexels License", "https://www.pexels.com/ko-kr/photo/10-8005447/"], "natural-resources": ["Rừng, sông và núi tuyết thiên nhiên", "Pexels #26180265 · Pexels License", ""], "night-sky": ["Bầu trời sao Ngân Hà và kính thiên văn", "Pexels #9900562 · Pexels License", ""], "ocean-plastic": ["Tình nguyện viên dọn rác nhựa trên bãi biển", "Wikimedia Commons · CC BY-SA 4.0 · Fquasie", "https://commons.wikimedia.org/wiki/File:Beach_plastic_waste_3.jpg"], "online-shopping": ["Cô gái mua sắm trực tuyến bằng laptop và thẻ", "Pexels #6214105 · Pexels License", ""], "phone-habit": ["Người nằm trên giường dùng điện thoại ban đêm", "Pexels #7351132 · Pexels License", ""], "planting-trees": ["Học sinh trồng cây con trên bãi cỏ", "Wikimedia Commons · Public domain · U. S. Fish and Wildlife Service - Northeast Region", "https://commons.wikimedia.org/wiki/File:CIP_Students_planting_trees_(4754624921).jpg"], "plastic-waste": ["Chai nhựa bỏ đi", "Pexels #7829818 · Pexels License", "https://www.pexels.com/photo/crushed-clear-plastic-bottles-on-green-surface-7829818/"], "public-transport": ["Hành khách bên trong xe buýt", "Pexels #16953129 · Pexels License", ""], "quality-of-life": ["Bạn bè dã ngoại thư giãn trên cỏ xanh", "Pexels #8530180 · Pexels License", ""], "rain": ["Mưa lớn trên đường phố, ô đỏ", "Pexels #27556143 · Pexels License", "https://www.pexels.com/photo/rain-in-solitude-27556143/"], "raise-awareness": ["Đám đông tuần hành tuyên truyền trên đường phố", "Pexels #8658595 · Pexels License", ""], "reduce-emissions": ["Người đi xe đạp trong thành phố", "Pexels #5201335 · Pexels License", ""], "regular-exercise": ["Lớp tập thể dục theo nhóm", "Pexels #3775597 · Pexels License", ""], "remote-work": ["Cô gái làm việc từ nhà với laptop", "Pexels #7034388 · Pexels License", "https://www.pexels.com/zh-tw/photo/7034388/"], "renewable-energy": ["Tuabin gió trên cánh đồng lúc hoàng hôn", "Wikimedia Commons · CC0 · Levi Clancy", "https://commons.wikimedia.org/wiki/File:Views_of_windmills_and_pasture_land_at_sunset_at_Altamont_Pass_Wind_Farm_03.jpg"], "rewilding": ["Đàn hươu trong đồng cỏ ven rừng", "Pexels #9226936 · Pexels License", "https://www.pexels.com/photo/deers-on-a-grassy-field-9226936/"], "rooftop-garden": ["Người chăm vườn rau trên sân thượng giữa thành phố", "Wikimedia Commons · CC BY-SA 4.0 · TAFUF", "https://commons.wikimedia.org/wiki/File:The_Association_for_Urban_Farming_Rooftop_Center_Tel_Aviv.jpg"], "screen-time": ["Em bé dùng máy tính bảng", "Pexels #4145076 · Pexels License", ""], "social-media": ["Nhóm bạn trẻ chụp selfie bằng điện thoại", "Pexels #7803659 · Pexels License", "https://www.pexels.com/photo/a-group-of-friends-taking-a-selfie-7803659/"], "standard-of-living": ["Gia đình trong căn hộ hiện đại tiện nghi", "Pexels #8120393 · Pexels License", "https://www.pexels.com/photo/a-young-girl-sitting-beside-a-man-8120393/"], "suffer-stress": ["Nhân viên văn phòng ôm đầu căng thẳng", "Pexels #7640809 · Pexels License", "https://www.pexels.com/photo/stressed-woman-working-at-the-office-7640809/"], "time-management": ["Lịch và sổ kế hoạch trên bàn", "Pexels #5408814 · Pexels License", ""], "traffic-congestion": ["Dòng xe tắc nghẽn trên đường phố nhìn từ trên cao", "Pexels #5498595 · Pexels License", ""], "travel": ["Cánh máy bay nhìn qua cửa sổ", "Pexels #33335732 · Pexels License", ""], "tuition-fees": ["Trao tiền mặt và hoá đơn để trả phí", "Pexels #4968488 · Pexels License", ""], "urban-areas": ["Toàn cảnh thành phố với nhiều toà nhà cao tầng", "Pexels #374827 · Pexels License", "https://www.pexels.com/photo/architecture-buildings-city-cityscape-374827/"], "vocabulary-reading": ["Đọc từ điển để tra từ vựng", "Pexels #6549353 · Pexels License", ""], "walking": ["Người đi bộ qua vạch sang đường nhìn từ trên cao", "Pexels #6859251 · Pexels License", "https://www.pexels.com/photo/photo-of-people-crossing-the-street-6859251/"], "watching-film": ["Hai người xem tivi ở nhà buổi tối", "Pexels #9807271 · Pexels License", ""], "wealth-gap": ["Ngôi nhà lớn sang trọng với sân vườn", "Pexels #7174110 · Pexels License", ""], "work-experience": ["Đồng nghiệp hướng dẫn nhau làm việc với máy tính", "Pexels #5862377 · Pexels License", ""], "work-life-balance": ["Bố làm việc với laptop ở nhà trong khi con chơi bên cạnh", "Pexels #7296170 · Pexels License", "https://www.pexels.com/photo/a-young-boy-on-the-floor-7296170/"], "working-conditions": ["Công nhân vận hành máy trong nhà máy may", "Pexels #31321017 · Pexels License", ""]};
function photoSrc(key){
  return (window.VOCAB_PHOTOS&&window.VOCAB_PHOTOS[key])||"";
}
/* Transcript nằm ở assets/transcripts/*.json. Đường dẫn tương đối thuần túy
   gãy khi trang mở ở /ielts-quest-pro (thiếu dấu / cuối) hoặc CDN giữ bản 404
   cũ, nên thử lần lượt: theo vị trí file app.js này (chắc chắn nhất), theo
   thư mục trang, rồi bản bỏ cache. */
var APP_SCRIPT_URL=(function(){
  try{
    if(document.currentScript&&document.currentScript.src)return document.currentScript.src;
    var el=document.querySelector('script[src*="assets/app.js"]');
    return el?el.src:"";
  }catch(e){return "";}
})();
function transcriptUrlCandidates(file){
  var urls=[],seen={};
  function add(u){if(u&&!seen[u]){seen[u]=1;urls.push(u);}}
  try{
    if(APP_SCRIPT_URL)add(new URL(file.replace(/^assets\//,""),APP_SCRIPT_URL).href);
  }catch(e){}
  try{
    bookAssetBases().forEach(function(b){add(b+file);});
  }catch(e){}
  add(file);
  var bust=urls.map(function(u){return u+(u.indexOf("?")>=0?"&":"?")+"v="+Date.now();});
  return urls.concat(bust);
}
function loadTranscriptData(file){
  var urls=transcriptUrlCandidates(file);
  function attempt(i){
    if(i>=urls.length)return Promise.reject(new Error("transcript not loaded: "+file));
    return fetch(urls[i],{cache:i>=urls.length/2?"reload":"no-cache"}).then(function(r){
      if(!r.ok)throw new Error("http "+r.status);
      return r.json();
    }).catch(function(){return attempt(i+1);});
  }
  return attempt(0);
}
var WORD_PHOTOS={
"acquire knowledge":"acquire-knowledge","academic performance":"academic-performance","meet a deadline":"meet-deadline",
"distance learning":"distance-learning","critical thinking":"critical-thinking","tuition fees":"tuition-fees",
"reduce emissions":"reduce-emissions","reduce carbon emissions":"reduce-emissions","renewable energy":"renewable-energy",
"climate change":"climate-change","natural resources":"natural-resources","air pollution":"air-pollution",
"raise awareness":"raise-awareness","social media":"social-media","artificial intelligence":"artificial-intelligence",
"access to the internet":"access-internet","online shopping":"online-shopping","screen time":"screen-time",
"keep in touch":"keep-in-touch","standard of living":"standard-of-living","generation gap":"generation-gap",
"urban areas":"urban-areas","traffic congestion":"traffic-congestion","public transport":"public-transport",
"quality of life":"quality-of-life","balanced diet":"balanced-diet","regular exercise":"regular-exercise",
"mental health":"mental-health","suffer from stress":"suffer-stress","lead a healthy lifestyle":"healthy-lifestyle",
"medical care":"medical-care","job opportunities":"job-opportunities","work experience":"work-experience",
"earn a living":"earn-living","working conditions":"working-conditions","career prospects":"career-prospects",
"work-life balance":"work-life-balance","achieve a work-life balance":"work-life-balance",
"as soon as":"as-soon-as","expand our vocabulary":"vocabulary-reading","expand your vocabulary":"vocabulary-reading",
"get up at six":"morning-routine","get up early":"morning-routine","stay at home":"watching-film",
"before going to work":"coffee","pick up some vegetables":"groceries","have dinner together":"family-dinner",
"travel abroad":"travel","be late for class":"morning-routine","a great cook":"cooking","learn to cook":"cooking",
"within walking distance":"walking","far more interesting":"vocabulary-reading","provide for his family":"earn-living",
"fast asleep":"cat-sleep","spend your free time":"quality-of-life","save travelling time":"distance-learning",
"spend time on social media":"social-media","manage to achieve":"academic-performance","a wide range of":"urban-areas",
"invest heavily in":"public-transport","set up a business":"business-startup","benefit mental health":"regular-exercise",
"at a rapid rate":"houses","come up with ways":"plastic-waste","take up sports":"children-sports",
"open up opportunities":"language-class","due to bad weather":"rain","flexible working hours":"remote-work",
"time management":"time-management","broaden our horizons":"travel","rely heavily on":"phone-habit",
"there is no denying that":"attention","play a pivotal role":"language-class","implement measures":"air-pollution",
"result in isolation":"remote-work","sustainable development":"renewable-energy","exert an influence on":"online-shopping",
"learning by rote":"academic-performance","place strain on":"urban-areas","generate employment":"artificial-intelligence",
"further research is required":"social-media","engage in activities":"children-sports",
"a shared responsibility":"ocean-plastic","an increasingly popular choice":"remote-work",
"far-reaching consequences":"climate-change","take out a loan":"tuition-fees",
"strike a balance between":"natural-resources","shape public opinion":"media-news",
"confer benefits":"language-class","cater for the needs of":"urban-areas",
"cosy":"houses","within walking distance of":"walking","a peaceful atmosphere":"quality-of-life",
"local facilities":"urban-areas","major in":"language-class","career prospects ":"career-prospects",
"be keen on":"quality-of-life","recharge my batteries":"quality-of-life","in my spare time":"quality-of-life",
"a sense of achievement":"academic-performance","addictive":"phone-habit","face-to-face interaction":"language-class",
"flexibility":"remote-work","self-discipline":"distance-learning","equal opportunities":"language-class",
"financial burden":"tuition-fees","in the long run":"career-prospects","rise steadily":"houses",
"overtake":"traffic-congestion","account for":"media-news","fall to":"houses","remain stable":"houses",
"the most popular means of transport":"public-transport","be collected":"plastic-waste","be sorted":"plastic-waste",
"pulp":"media-news","be packaged":"plastic-waste"};
/* Gợi ý ảnh thật theo từ khóa cụ thể (không gán theo chủ đề chung chung) */
var PHOTO_KEYWORDS=[
[["as soon as"],"as-soon-as"],[["plant","shade","branch","trồng cây","bóng mát"],"planting-trees"],
[["market","stall","seller","chợ","quầy hàng","người bán"],"market"],
[["rooftop","resident","household","sân thượng","cư dân"],"rooftop-garden"],
[["farmer","harvest","forecast","nông dân","thu hoạch"],"farmer-app"],
[["telescope","constellation","night sky","kính thiên văn"],"night-sky"],
[["ocean plastic","beach clean","rác nhựa biển"],"ocean-plastic"],
[["plastic","recycle","waste","nhựa","tái chế"],"plastic-waste"],
[["heritage","endangered language","manuscript","di sản"],"language-heritage"],
[["rewild","ecosystem","habitat","deer","wildlife"],"rewilding"],
[["elderly","chronic","screening","người già","mãn tính"],"elderly-care"],
[["attention","notification","auction","incentive","provoke"],"attention"],
[["salary","productivity","rota","automation","lương"],"working-conditions"],
[["factory","working condition","công nhân","nhà máy"],"working-conditions"],
[["library","borrow","shelf","thư viện","mượn sách"],"library"],
[["vocabulary","dictionary","từ vựng"],"vocabulary-reading"],
[["podcast","music","song","rhythm","melody","âm nhạc"],"music"],
[["coffee","cà phê"],"coffee"],[["cat","mèo"],"cat-sleep"],
[["rain","umbrella","mưa"],"rain"],[["traffic","congestion","tắc đường"],"traffic-congestion"],
[["bus","metro","public transport","xe buýt"],"public-transport"],
[["pollution","emission","smoke","ô nhiễm","khí thải"],"air-pollution"],
[["climate","drought","khí hậu"],"climate-change"],
[["renewable","solar","wind turbine","năng lượng tái tạo"],"renewable-energy"],
[["forest","river","mountain","nature","thiên nhiên"],"natural-resources"],
[["doctor","medical","hospital","clinic","bác sĩ","bệnh viện"],"medical-care"],
[["exercise","sport","football","fitness","thể dục","thể thao"],"regular-exercise"],
[["balanced diet","healthy food","salmon","chế độ ăn"],"balanced-diet"],
[["groceries","vegetables","rau củ","siêu thị"],"groceries"],
[["stress","stressed","căng thẳng"],"suffer-stress"],
[["mental","meditation","tinh thần"],"mental-health"],
[["interview","job opportunit","cơ hội việc làm"],"job-opportunities"],
[["deadline","hạn nộp","hạn chót"],"meet-deadline"],
[["exam","test score","kỳ thi","bài thi"],"academic-performance"],
[["tuition","loan","học phí","vay nợ"],"tuition-fees"],
[["distance learning","online learning","online class","học từ xa","học trực tuyến"],"distance-learning"],
[["internet","wifi","truy cập internet"],"access-internet"],
[["online shopping","mua sắm trực tuyến"],"online-shopping"],
[["screen time","thời gian dùng màn hình"],"screen-time"],
[["social media","mạng xã hội"],"social-media"],
[["artificial intelligence","robot","trí tuệ nhân tạo"],"artificial-intelligence"],
[["family dinner","ăn tối cùng"],"family-dinner"],
[["generation","grandmother","thế hệ"],"generation-gap"],
[["urban","city skyline","đô thị"],"urban-areas"],
[["park","green space","picnic","công viên"],"quality-of-life"],
[["travel","abroad","airplane","airport","du lịch"],"travel"],
[["cook","kitchen","nấu ăn","bếp"],"cooking"],
[["wake up","get up","alarm","morning routine","thức dậy","buổi sáng"],"morning-routine"],
[["film","movie","television","xem phim"],"watching-film"],
[["business","startup","kinh doanh"],"business-startup"],
[["newspaper","media","news","báo chí","truyền thông"],"media-news"],
[["calendar","planner","schedule","lịch trình"],"time-management"],
[["walking","walk to","đi bộ"],"walking"],
[["house","hometown","nhà ở","quê hương"],"houses"],
[["phone","smartphone","điện thoại"],"phone-habit"],
[["book","reading","sách","đọc sách"],"vocabulary-reading"],
[["teacher","classroom","lesson","giáo viên","lớp học"],"language-class"],
[["remote work","work from home","làm việc từ nhà"],"remote-work"],
[["garden","vườn"],"rooftop-garden"]
];
function suggestPhoto(word,meaning){
  var w=String(word||"").trim().toLowerCase();
  if(WORD_PHOTOS[w])return WORD_PHOTOS[w];
  var hay=" "+w+" "+String(meaning||"").toLowerCase()+" ";
  for(var i=0;i<PHOTO_KEYWORDS.length;i++){
    var keys=PHOTO_KEYWORDS[i][0];
    for(var j=0;j<keys.length;j++){if(hay.indexOf(keys[j])>=0)return PHOTO_KEYWORDS[i][1];}
  }
  return "";
}
function suggestPic(word,meaning,topic){return suggestPhoto(word,meaning);}
function chipThumb(word,meaning){
  var k=suggestPhoto(word,meaning);
  return k?"<img class='chip-thumb' src='"+photoSrc(k)+"' alt='' loading='lazy'>":"";
}
var NEWS_PHOTOS={"a1-morning":"morning-routine","a1-cat":"cat-sleep","a1-rain":"rain","a1-breakfast":"coffee","a2-market":"market","a2-trees":"planting-trees","a2-library":"library","a2-walking":"walking",
"b1-rooftop":"rooftop-garden","b1-farmers":"farmer-app","b1-music":"music","b1-stars":"night-sky",
"b1-dorm":"houses","b1-study":"academic-performance","b1-phone":"phone-habit","b1-exercise":"regular-exercise",
"b2-ocean":"ocean-plastic","b2-ai":"artificial-intelligence","b2-heat":"urban-areas","b2-fourday":"work-life-balance",
"b65-attention":"attention","b65-rewilding":"rewilding","b65-language":"language-heritage","b65-healthcare":"elderly-care"};
function ensurePicState(){
  if(!S.picEmoji||typeof S.picEmoji!=="object")S.picEmoji={};
  if(!S.picImg||typeof S.picImg!=="object")S.picImg={};
  if(!S.picUrl||typeof S.picUrl!=="object")S.picUrl={};
}
/* Ảnh người dùng tự tải: lưu IndexedDB trên máy của họ, không gửi đi đâu */
var vocabImgUrls={},vocabImgsLoaded=false;
function vocabIdb(mode,fn){
  return new Promise(function(resolve,reject){
    var idb=null;try{idb=window.indexedDB;}catch(e){}
    if(!idb){reject(new Error("no indexedDB"));return;}
    var req;try{req=idb.open("ielts-quest-vocab-pics",1);}catch(e){reject(e);return;}
    req.onupgradeneeded=function(){try{req.result.createObjectStore("pics");}catch(e){}};
    req.onerror=function(){reject(req.error||new Error("idb"));};
    req.onblocked=function(){reject(new Error("idb blocked"));};
    req.onsuccess=function(){
      var db=req.result,tx,r=null,done=false;
      function fin(ok,val){if(done)return;done=true;try{db.close();}catch(e){}if(ok)resolve(val);else reject(val);}
      try{tx=db.transaction("pics",mode);r=fn(tx.objectStore("pics"));}catch(e){fin(false,e);return;}
      if(r){r.onerror=function(){fin(false,r.error||new Error("idb req"));};
        if(mode==="readonly")r.onsuccess=function(){fin(true,r.result);};}
      tx.oncomplete=function(){fin(true,r?r.result:undefined);};
      tx.onerror=function(){fin(false,tx.error||new Error("idb tx"));};
      tx.onabort=function(){fin(false,tx.error||new Error("idb abort"));};
    };
  });
}
function loadVocabImages(force){
  if(vocabImgsLoaded&&!force)return;
  vocabImgsLoaded=true;ensurePicState();
  var ids=Object.keys(S.picImg).filter(function(id){return S.picImg[id]&&!vocabImgUrls[id];});
  ids.forEach(function(id){
    vocabIdb("readonly",function(st){return st.get(id);}).then(function(rec){
      var blob=rec&&(rec.blob||rec);
      if(!blob||!(blob instanceof Blob))return;
      vocabImgUrls[id]=URL.createObjectURL(blob);
      document.querySelectorAll("[data-vocab-wait='"+id+"']").forEach(function(el){
        if(el.querySelector("img.vimg"))return;
        var img=document.createElement("img");img.className="vimg";img.src=vocabImgUrls[id];
        img.alt=el.getAttribute("data-vocab-alt")||"Hình minh họa từ vựng";
        el.appendChild(img);el.removeAttribute("data-vocab-wait");
      });
    }).catch(function(){});
  });
}
function shrinkImage(file){
  return new Promise(function(resolve){
    if(!file||!/^image\//.test(file.type||"")){resolve(null);return;}
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){
      try{
        var max=900,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        var c=document.createElement("canvas");
        c.width=Math.max(1,Math.round(img.naturalWidth*sc));
        c.height=Math.max(1,Math.round(img.naturalHeight*sc));
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        URL.revokeObjectURL(url);
        if(c.toBlob)c.toBlob(function(b){resolve(b||file);},"image/jpeg",0.85);
        else resolve(file);
      }catch(e){URL.revokeObjectURL(url);resolve(file);}
    };
    img.onerror=function(){URL.revokeObjectURL(url);resolve(file);};
    img.src=url;
  });
}
function saveVocabImage(id,file){
  return shrinkImage(file).then(function(blob){
    if(!blob)throw new Error("not image");
    return vocabIdb("readwrite",function(st){return st.put({blob:blob,savedAt:Date.now()},id);})
      .then(function(){
        ensurePicState();S.picImg[id]=true;
        if(vocabImgUrls[id])URL.revokeObjectURL(vocabImgUrls[id]);
        vocabImgUrls[id]=URL.createObjectURL(blob);save();
      });
  });
}
function deleteVocabImage(id){
  ensurePicState();delete S.picImg[id];delete S.picUrl[id];save();
  if(vocabImgUrls[id]){URL.revokeObjectURL(vocabImgUrls[id]);delete vocabImgUrls[id];}
  return vocabIdb("readwrite",function(st){return st.delete(id);}).catch(function(){});
}
function openPhotoFinder(word,onPick){
  var q0=String(word||"").trim();
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:4px'>Tìm ảnh thật cho từ này</h3>"+
  "<p class='muted small'>Ảnh giấy phép mở từ Wikimedia Commons (CC0 / CC BY / CC BY-SA / Public domain). Bấm vào ảnh đúng nghĩa nhất — ảnh sẽ lưu trên máy của bạn.</p>"+
  "<div class='row'><input type='text' id='pfQuery' value='"+esc(q0)+"' style='flex:1;min-width:180px' aria-label='Từ khóa tìm ảnh'>"+
  "<button class='btn primary' id='pfSearch' type='button'>Tìm ảnh</button></div>"+
  "<div id='pfResults' style='margin-top:14px'><p class='muted small'>Đang tìm ảnh…</p></div>"+
  "<div class='row' style='margin-top:16px'><button class='btn' id='pfCancel' type='button'>Huỷ bỏ</button></div>";
  $("modal").classList.add("show");
  $("pfCancel").onclick=function(){$("modal").classList.remove("show");};
  function run(){
    var q=$("pfQuery").value.trim();if(!q)return;
    var box=$("pfResults");box.innerHTML="<p class='muted small'>Đang tìm ảnh cho “"+esc(q)+"”…</p>";
    var params=new URLSearchParams({action:"query",format:"json",origin:"*",generator:"search",
      gsrsearch:q+" filetype:bitmap -diagram -map -chart -poster -logo -screenshot -drawing",
      gsrnamespace:"6",gsrlimit:"24",prop:"imageinfo",iiprop:"url|size|extmetadata",iiurlwidth:"900"});
    fetch("https://commons.wikimedia.org/w/api.php?"+params.toString())
    .then(function(r){return r.json();})
    .then(function(data){
      var pages=Object.values((data.query&&data.query.pages)||{});
      pages.sort(function(a,b){return (a.index||99)-(b.index||99);});
      var items=[];
      pages.forEach(function(p){
        var ii=(p.imageinfo||[])[0];if(!ii)return;
        var em=ii.extmetadata||{};
        var lic=((em.LicenseShortName||{}).value||"").replace(/<[^>]+>/g,"").trim();
        if(!/^(cc0|public domain|cc by)/i.test(lic))return;
        if((ii.width||0)<700||(ii.height||0)<400||ii.width/ii.height<0.85)return;
        items.push({title:p.title,thumb:ii.thumburl,page:ii.descriptionurl,license:lic});
      });
      items=items.slice(0,12);
      if(!items.length){
        box.innerHTML="<p class='small' style='font-weight:700'>Chưa tìm thấy ảnh phù hợp cho từ khóa này. Thử từ khóa tiếng Anh ngắn hơn, hoặc dùng nút “Ảnh của tôi” để tải ảnh riêng lên.</p>";
        return;
      }
      box.innerHTML="<div class='photo-grid'>"+items.map(function(it,i){
        return "<button type='button' class='photo-opt' data-pf='"+i+"' aria-label='Chọn ảnh "+esc(it.title)+"'>"+
        "<img src='"+esc(it.thumb)+"' alt='"+esc(it.title.replace(/^File:/,""))+"' loading='lazy'>"+
        "<span>"+esc(it.license)+"</span></button>";
      }).join("")+"</div>";
      box.querySelectorAll("[data-pf]").forEach(function(b){
        b.onclick=function(){
          var it=items[parseInt(b.dataset.pf,10)];
          b.disabled=true;b.querySelector("span").textContent="Đang lưu…";
          fetch(it.thumb).then(function(r){if(!r.ok)throw new Error("http");return r.blob();})
          .then(function(blob){
            $("modal").classList.remove("show");
            onPick(blob,it);
          }).catch(function(){
            $("modal").classList.remove("show");
            onPick(null,it);
          });
        };
      });
    }).catch(function(){
      box.innerHTML="<p class='small' style='font-weight:700'>Không kết nối được kho ảnh lúc này. Bạn vẫn tải ảnh của riêng mình lên bằng nút “Ảnh của tôi” nhé.</p>";
    });
  }
  $("pfSearch").onclick=run;
  $("pfQuery").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();run();}});
  run();
}
function applyFoundPhoto(id,blob,meta,wordLabel,rerender){
  if(blob){
    saveVocabImage(id,blob).then(function(){
      toast("Đã gắn ảnh thật cho '"+wordLabel+"' — ảnh lưu trên máy này, mở lại vẫn còn.");
      if(rerender)rerender();
    }).catch(function(){toast("Chưa lưu được ảnh. Thử lại nhé.");});
  }else if(meta&&meta.thumb){
    ensurePicState();S.picUrl[id]=meta.thumb;save();
    toast("Đã gắn ảnh thật cho '"+wordLabel+"'.");
    if(rerender)rerender();
  }
}
function vocabScene(w,size,altText){
  size=size||"md";
  var topic=String(w.topic||"").toLowerCase();
  var key=w.photoKey||(PHOTOS[w.pic]?w.pic:suggestPhoto(w.word,w.meaning));
  var alt=altText||(key&&PHOTOS[key]?PHOTOS[key][0]:"Hình minh họa cho "+(w.word||"từ vựng"));
  var wait=(w.hasImg&&!vocabImgUrls[w.id])?" data-vocab-wait='"+esc(w.id)+"' data-vocab-alt='"+esc(alt)+"'":"";
  var src="";
  if(w.hasImg&&vocabImgUrls[w.id])src=vocabImgUrls[w.id];
  else if(w.picUrl)src=w.picUrl;
  else if(key)src=photoSrc(key);
  var credit=(key&&PHOTOS[key]&&!w.hasImg&&!w.picUrl)?PHOTOS[key][1]:"";
  return "<div class='vscene vscene-"+size+" topic-"+esc(topic)+"'"+wait+" role='img' aria-label='"+esc(alt)+"'>"+
    (src?"<img class='vimg' src='"+esc(src)+"' alt='"+esc(alt)+"' loading='lazy' decoding='async'>"
        :"<span class='vempty' aria-hidden='true'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z'/><circle cx='12' cy='13.5' r='3.5'/></svg>"+
          (size==="lg"||size==="md"?"<span>Chưa có ảnh thật — bấm “Tìm ảnh thật” để gắn ảnh đúng nghĩa</span>":"")+"</span>")+
    (credit&&(size==="lg"||size==="md")?"<span class='vcredit' aria-hidden='true'>Ảnh: "+esc(credit)+"</span>":"")+
  "</div>";
}
function openPhotoCredits(){
  var rows=Object.keys(PHOTOS).sort().map(function(k){
    var p=PHOTOS[k];
    return "<li><b>"+esc(p[0])+"</b> — "+esc(p[1])+(p[2]?" · <a href='"+esc(p[2])+"' target='_blank' rel='noopener'>Trang nguồn</a>":"")+"</li>";
  }).join("");
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:4px'>Nguồn ảnh thật</h3>"+
  "<p class='muted small'>Ảnh từ vựng lấy từ Pexels (Pexels License) và Wikimedia Commons (giấy phép ghi kèm từng ảnh), đã tải về đóng gói trong web.</p>"+
  "<ul class='credits-list'>"+rows+"</ul>"+
  "<div class='row' style='margin-top:16px'><button class='btn primary' id='creditsClose' type='button'>Đóng</button></div>";
  $("modal").classList.add("show");
  $("creditsClose").onclick=function(){$("modal").classList.remove("show");};
}
function rerenderCurrentVocab(){
  if(currentPage==="flash")renderFlash();
  else if(currentPage==="game")renderGame();
  else if(currentPage==="vault")renderVault();
}
/* all words = builtin (not deleted) + custom */
function allWords(){
  ensurePicState();
  var out=[];
  FLASH.forEach(function(f,i){
    var id="b"+i;if(S.deleted.indexOf(id)>=0)return;
    out.push({id:id,word:f[0],ipa:f[1],meaning:f[2],colloc:f[3],example:f[4],topic:f[5],custom:false,
      photoKey:WORD_PHOTOS[f[0].toLowerCase()]||suggestPhoto(f[0],f[2]),
      picUrl:S.picUrl[id]||"",hasImg:!!S.picImg[id]});
  });
  S.custom.forEach(function(c){
    var key=(c.pic&&PHOTOS[c.pic])?c.pic:suggestPhoto(c.word,c.meaning);
    out.push({id:c.id,word:c.word,ipa:c.ipa||"",meaning:c.meaning,colloc:c.colloc||c.word,
      example:c.example||"",topic:c.topic||"Listening",custom:true,photoKey:key,
      picUrl:S.picUrl[c.id]||"",hasImg:!!S.picImg[c.id]});
  });
  return out;
}
function wordLevel(id){return S.levels[id]||0;}
var LVL_NAMES=["Mới nạp","Đã hiểu","Làm chủ"];
/* speech: phát âm toàn web.
   - Nạp danh sách giọng sớm + nghe voiceschanged (giọng tải bất đồng bộ).
   - Chọn giọng đúng en-US/en-GB; chưa có giọng thì chờ ngắn rồi phát
     bằng lang mặc định của trình duyệt, không im lặng bỏ qua.
   - Không cancel()+speak() cùng một nhịp (Chrome hay nuốt tiếng);
     chỉ hủy khi đang phát và chờ một nhịp ngắn.
   - Giữ tham chiếu utterance để không bị thu hồi giữa chừng. */
var ttsVoices=[];
function ttsLoadVoices(){
  if(!("speechSynthesis" in window))return;
  try{ttsVoices=speechSynthesis.getVoices()||[];}catch(e){ttsVoices=[];}
}
if("speechSynthesis" in window){
  ttsLoadVoices();
  if(typeof speechSynthesis.addEventListener==="function")
    speechSynthesis.addEventListener("voiceschanged",ttsLoadVoices);
  else speechSynthesis.onvoiceschanged=ttsLoadVoices;
}
function ttsPickVoice(lang){
  if(!ttsVoices.length)ttsLoadVoices();
  var want=String(lang||"en-US").replace("_","-").toLowerCase();
  var best=null,bestScore=-1;
  ttsVoices.forEach(function(v){
    var vl=String(v.lang||"").replace("_","-").toLowerCase();
    if(vl.indexOf("en")!==0)return;
    var score=0;
    if(vl===want)score+=100;
    else if(vl.split("-")[0]===want.split("-")[0])score+=10;
    if(/google|microsoft|natural|neural|samantha|zira|aria|jenny|guy|libby|sonia|ryan/i.test(v.name||""))score+=5;
    if(v.default)score+=2;
    if(score>bestScore){bestScore=score;best=v;}
  });
  return best;
}
var ttsCurrent=null,ttsBtn=null;
function ttsMarkBtn(btn,on){
  if(ttsBtn&&ttsBtn!==btn)ttsBtn.classList.remove("speaking");
  ttsBtn=on?btn:null;
  if(btn)btn.classList.toggle("speaking",!!on);
}
function ttsSpeakNow(text,lang,rate,btn,onDone,retried){
  var u=new SpeechSynthesisUtterance(text);
  u.lang=lang||"en-US";
  u.rate=rate||0.95;
  u.pitch=1;
  var v=ttsPickVoice(u.lang);
  if(v)u.voice=v;
  ttsCurrent=u;
  var finished=false;
  function fin(err){
    if(finished)return;finished=true;
    if(ttsCurrent===u)ttsCurrent=null;
    ttsMarkBtn(btn,false);
    if(err&&!retried&&err!=="interrupted"&&err!=="canceled"){
      /* Giọng đã chọn lỗi: thử lại một lần bằng giọng mặc định. */
      ttsVoices=[];
      setTimeout(function(){ttsSpeakNow(text,lang,rate,btn,onDone,true);},60);
      return;
    }
    if(err&&err!=="interrupted"&&err!=="canceled")
      toast("Chưa phát được tiếng — kiểm tra âm lượng/thiết bị phát rồi bấm lại nhé.");
    if(onDone)onDone();
  }
  u.onstart=function(){ttsMarkBtn(btn,true);};
  u.onend=function(){fin(null);};
  u.onerror=function(e){fin((e&&e.error)||"error");};
  try{
    if(speechSynthesis.paused)speechSynthesis.resume();
    speechSynthesis.speak(u);
  }catch(e){fin("error");return;}
  /* Một số trình duyệt không bắn onend: tự gỡ trạng thái nút. */
  var est=Math.max(1500,text.split(/\s+/).length/(2.4*(rate||0.95))*1000)+2500;
  setTimeout(function(){if(ttsCurrent===u)fin(null);},est);
}
function speak(text,lang,rate,btn){
  text=String(text||"").trim();
  if(!text)return;
  if(!("speechSynthesis" in window)){
    toast("Trình duyệt này không hỗ trợ phát âm. Hãy thử Chrome/Edge/Safari mới nhất.");
    return;
  }
  if(!btn&&document.activeElement&&document.activeElement.tagName==="BUTTON")
    btn=document.activeElement;
  ttsMarkBtn(btn,true);
  var wasBusy=false;
  try{wasBusy=speechSynthesis.speaking||speechSynthesis.pending;}catch(e){}
  if(wasBusy){try{speechSynthesis.cancel();}catch(e){}}
  var delay=wasBusy?90:0;
  if(!ttsVoices.length){
    /* Giọng chưa tải xong: chờ voiceschanged tối đa ~700ms rồi phát. */
    var waited=false;
    var go=function(){
      if(waited)return;waited=true;
      setTimeout(function(){ttsSpeakNow(text,lang,rate,btn,null,false);},delay);
    };
    var onVoices=function(){ttsLoadVoices();if(ttsVoices.length)go();};
    if(typeof speechSynthesis.addEventListener==="function")
      speechSynthesis.addEventListener("voiceschanged",onVoices,{once:true});
    ttsLoadVoices();
    if(ttsVoices.length)go();
    else setTimeout(go,700);
    return;
  }
  setTimeout(function(){ttsSpeakNow(text,lang,rate,btn,null,false);},delay);
}
/* recording helper */
var recorder=null,recChunks=[],recStream=null;
function toggleRecord(btn,audioEl,onDone){
  if(recorder&&recorder.state==="recording"){recorder.stop();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast("Trình duyệt không hỗ trợ ghi âm. Hãy thử Chrome/Edge mới nhất.");return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    recStream=stream;recChunks=[];recorder=new MediaRecorder(stream);
    recorder.ondataavailable=function(e){recChunks.push(e.data);};
    recorder.onstop=function(){
      btn.textContent="🎙 Ghi âm giọng của bạn";btn.classList.remove("terra");
      var blob=new Blob(recChunks,{type:recorder.mimeType||"audio/webm"});
      audioEl.src=URL.createObjectURL(blob);audioEl.style.display="block";
      stream.getTracks().forEach(function(t){t.stop();});
      toast("Đã ghi xong — bấm nút play để nghe lại và so sánh nhé!");
      if(onDone)onDone();
    };
    recorder.start();btn.textContent="⏹ Dừng ghi âm";btn.classList.add("terra");
    toast("Đang ghi âm… nói to và rõ nhé!");
  }).catch(function(err){
    shadowMicQueryPermission().then(function(){
      var d=micDiagnose(err,shadowMic.permState);
      if(d.needsExternal)shadowMic.needsExternal=true;
      toast(d.message);
    });
  });
}
/* ----- Shadowing Lượt 3: bật mic nói theo, web TỰ CHẤM điểm % ngay trên web.
   MediaRecorder ghi âm để nghe lại (bản ghi chỉ nằm trong trang), đồng thời
   nhận dạng giọng nói của trình duyệt (SpeechRecognition, en-US) chuyển
   giọng thành chữ để so từng từ với câu mẫu và chấm %. Đạt từ 70% mới tính
   câu vào tiến độ — không còn tự đánh giá / tự bấm tính tiến độ nữa. ----- */
var shadowMic={key:"",target:"",status:"idle",url:"",message:"",recorder:null,stream:null,chunks:[],startedAt:0,timer:null,compareTimer:null,audioCtx:null,analyser:null,raf:0,session:0,compareToken:0,permState:"unknown",permQuerying:false,errorName:"",errorKind:"",needsExternal:false,recog:null,recogWanted:false,recogDone:true,recogFatal:false,recogRestarts:0,recogError:"",recDone:true,heard:"",interim:"",score:null,scored:false,passed:false,wasDone:false,scoreTimer:null};
/* Mic có 2 tầng riêng: quyền của trình duyệt và Permissions-Policy của khung nhúng.
   Lỗi ở tầng nào phải báo đúng tầng đó. */
function shadowMicEmbedded(){try{return window.self!==window.top;}catch(e){return true;}}
function shadowMicPolicyAllows(){
  try{
    var pol=document.permissionsPolicy||document.featurePolicy;
    if(pol&&typeof pol.allowsFeature==="function")return !!pol.allowsFeature("microphone");
  }catch(e){}
  return null;
}
function shadowMicNeedsExternal(){
  return !!shadowMic.needsExternal||(shadowMicEmbedded()&&shadowMicPolicyAllows()===false);
}
function shadowMicQueryPermission(){
  if(!navigator.permissions||!navigator.permissions.query){
    shadowMic.permState="unsupported";return Promise.resolve(shadowMic.permState);
  }
  if(shadowMic.permQuerying)return Promise.resolve(shadowMic.permState);
  shadowMic.permQuerying=true;
  return navigator.permissions.query({name:"microphone"}).then(function(st){
    shadowMic.permState=st.state||"unknown";
    try{
      st.onchange=function(){
        shadowMic.permState=st.state||"unknown";
        if(st.state==="granted"&&shadowMic.status==="blocked"&&!shadowMicNeedsExternal()){
          shadowMic.status="idle";shadowMic.message="";shadowMic.errorName="";shadowMic.errorKind="";
        }
        shadowMicRefresh();
      };
    }catch(e){}
    return shadowMic.permState;
  }).catch(function(){
    shadowMic.permState="unsupported";return shadowMic.permState;
  }).then(function(v){shadowMic.permQuerying=false;return v;});
}
function micDiagnose(err,permState){
  var name=err&&err.name?err.name:"Error";
  var embedded=shadowMicEmbedded(),pol=shadowMicPolicyAllows();
  var d={name:name,status:"error",kind:"other",needsExternal:false,message:""};
  if(name==="NotAllowedError"||name==="SecurityError"){
    d.status="blocked";
    if(pol===false){
      d.kind="policy";d.needsExternal=true;
      d.message="Mic đang bị chặn trong khung này.";
    }else if(embedded&&permState==="granted"){
      d.kind="iframe";d.needsExternal=true;
      d.message="Mic đang bị chặn trong khung này.";
    }else if(permState==="denied"){
      d.kind="denied";d.needsExternal=embedded;
      d.message=embedded
        ?"Mic đang bị chặn trong khung này."
        :"Quyền mic đang tắt — bật Microphone ở biểu tượng mic/ổ khóa trên thanh địa chỉ Chrome rồi thử lại.";
    }else{
      d.kind="not-allowed";d.needsExternal=embedded;
      d.message=embedded
        ?"Mic đang bị chặn trong khung này."
        :"Bạn chưa cho phép mic — bấm lại rồi chọn Cho phép.";
    }
  }else if(name==="NotFoundError"||name==="DevicesNotFoundError"){
    d.kind="not-found";d.message="Không thấy micro trên thiết bị.";
  }else if(name==="NotReadableError"||name==="TrackStartError"){
    d.kind="busy";d.message="Micro đang bận ở ứng dụng khác.";
  }else if(name==="AbortError"){
    d.kind="aborted";d.message="Việc mở mic bị ngắt — thử lại nhé.";
  }else if(name==="OverconstrainedError"||name==="ConstraintNotSatisfiedError"){
    d.kind="constraint";d.message="Cài đặt mic chưa hợp — thử lại nhé.";
  }else{
    d.message="Chưa bật được mic — thử lại nhé.";
  }
  return d;
}
function shadowMicHintText(){
  if(shadowMic.status==="recording")return "Nói xong bấm Dừng & chấm điểm — web tự chấm % cho bạn.";
  if(shadowMic.status==="stopping")return "Đang chấm điểm giọng của bạn…";
  if(shadowMic.status==="recorded"&&shadowMic.score)
    return shadowMic.passed?"Đạt rồi! Nghe lại giọng mình hoặc sang câu tiếp theo nhé."
      :"Xem các từ màu đỏ, nghe mẫu rồi bấm Nói lại nhé.";
  if(shadowMic.status==="recorded")return "Nghe lại giọng mình, rồi bấm Nói lại để web chấm điểm nhé.";
  if(shadowMic.status==="blocked"||shadowMic.status==="error"||shadowMic.status==="unsupported"||shadowMicNeedsExternal())
    return "Mic chưa bật được — mở link GitHub của web bằng Chrome, cho phép Microphone rồi bấm Bật mic lại nhé.";
  if(!shadowRecogSupported())
    return "Trình duyệt này chưa hỗ trợ chấm giọng nói tự động — mở link GitHub của web bằng Chrome để được chấm điểm % nhé.";
  if(!shadowRecogConsent())
    return "Bấm “Đồng ý, bật chấm tự động” phía trên trước, rồi bấm nút đỏ nói theo — web tự chấm % cho bạn.";
  return "Bấm nút đỏ, cho phép mic, nói theo câu mẫu — web tự chấm điểm % cho bạn.";
}
function shadowMicSentenceKey(q){return dictKey()+"|"+dictCurIdx()+"|"+dictHash(dictNormKey(q.en));}
function shadowMicElapsed(){
  var s=shadowMic.startedAt?Math.max(0,Math.floor((Date.now()-shadowMic.startedAt)/1000)):0;
  return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2);
}
function shadowMicStopMeter(){
  if(shadowMic.raf)cancelAnimationFrame(shadowMic.raf);
  shadowMic.raf=0;shadowMic.analyser=null;
  if(shadowMic.audioCtx){try{shadowMic.audioCtx.close();}catch(e){}shadowMic.audioCtx=null;}
  var bar=document.querySelector("[data-shadow-meter] i");if(bar)bar.style.width="0%";
}
function shadowMicReset(nextKey){
  shadowMic.session++;shadowMic.compareToken++;
  if(shadowMic.timer){clearInterval(shadowMic.timer);shadowMic.timer=null;}
  if(shadowMic.compareTimer){clearTimeout(shadowMic.compareTimer);shadowMic.compareTimer=null;}
  if(shadowMic.scoreTimer){clearTimeout(shadowMic.scoreTimer);shadowMic.scoreTimer=null;}
  shadowMic.recogWanted=false;
  if(shadowMic.recog){try{shadowMic.recog.abort();}catch(e){}shadowMic.recog=null;}
  if(shadowMic.recorder&&shadowMic.recorder.state==="recording"){try{shadowMic.recorder.onstop=null;shadowMic.recorder.stop();}catch(e){}}
  shadowMic.recorder=null;
  if(shadowMic.stream){shadowMic.stream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});shadowMic.stream=null;}
  shadowMicStopMeter();
  if(shadowMic.url){try{URL.revokeObjectURL(shadowMic.url);}catch(e){}}
  shadowMic.key=nextKey||"";shadowMic.target="";shadowMic.status="idle";shadowMic.url="";
  shadowMic.message="";shadowMic.chunks=[];shadowMic.startedAt=0;
  shadowMic.recogDone=true;shadowMic.recogFatal=false;shadowMic.recogRestarts=0;shadowMic.recogError="";
  shadowMic.recDone=true;shadowMic.heard="";shadowMic.interim="";shadowMic.score=null;
  shadowMic.scored=false;shadowMic.passed=false;shadowMic.wasDone=false;
  shadowMic.errorName="";shadowMic.errorKind="";shadowMic.needsExternal=false;
}
function shadowMicSync(q){
  var key=shadowMicSentenceKey(q);
  if(shadowMic.key!==key)shadowMicReset(key);
  shadowMic.target=q.en;
}
function shadowMicStatusText(){
  if(shadowMic.status==="requesting")return "Đang chờ bạn cho phép mic…";
  if(shadowMic.status==="recording")return "Mic đang bật · máy đang nghe & ghi âm "+shadowMicElapsed();
  if(shadowMic.status==="stopping")return "Đang chấm điểm giọng của bạn…";
  if(shadowMic.status==="recorded"&&shadowMic.score)
    return "Web chấm "+shadowMic.score.pct+"% · "+(shadowMic.passed?"đã đạt ✓":"chưa đạt "+SHADOW_PASS_PCT+"%");
  if(shadowMic.status==="recorded")return "Đã ghi xong · nghe lại giọng mình nhé";
  if(shadowMic.status==="blocked")return "Mic trong web chưa sẵn sàng";
  if(shadowMic.status==="unsupported")return "Chưa ghi âm trực tiếp được";
  if(shadowMic.status==="error")return "Chưa bật được mic";
  if(shadowMicNeedsExternal())return "Mic trong web chưa sẵn sàng";
  return "Sẵn sàng nói theo";
}
function shadowMicButtonLabel(){
  if(shadowMic.status==="requesting")return "⏳ Đang chờ quyền mic…";
  if(shadowMic.status==="recording")return "⏹ Dừng & chấm điểm · "+shadowMicElapsed();
  if(shadowMic.status==="stopping")return "⏳ Đang chấm điểm…";
  if(shadowMic.status==="recorded")return shadowMic.score?"🎙 Nói lại để nâng điểm":"🎙 Nói lại câu này";
  if(shadowMic.status==="blocked"||shadowMic.status==="error")return "🎙 Bật mic lại";
  return "🎙 Bật mic nói theo";
}
function shadowMicButtonHtml(){
  var busy=shadowMic.status==="requesting"||shadowMic.status==="stopping";
  return "<button type='button' class='shadow-mic-btn"+(shadowMic.status==="recording"?" recording":"")+"' data-shadow-mic"+(busy?" disabled":"")+" aria-label='"+esc(shadowMicButtonLabel())+"'>"+esc(shadowMicButtonLabel())+"</button>";
}
/*SHADOW-SCORE-START*/
/* Chấm % shadowing: so từng từ máy nghe được với câu mẫu (LCS như dictation),
   có nới các cặp đồng âm và số viết dạng chữ số để không trừ oan. */
var SHADOW_PASS_PCT=70;
var SHADOW_HOMOPHONES={their:"there",too:"to",two:"to",four:"for",buy:"by",bye:"by",
sea:"see",here:"hear",write:"right",no:"know",weak:"week",where:"wear",ware:"wear",
witch:"which",than:"then",weather:"whether",flour:"flower",break:"brake",piece:"peace",
sun:"son",hare:"hair",pear:"pair",plain:"plane",wait:"weight",hole:"whole",ate:"eight",
our:"hour",knew:"new",knight:"night",meat:"meet",dear:"deer",cell:"sell",cent:"sent",
scent:"sent",aisle:"isle",allowed:"aloud",bare:"bear",board:"bored",coarse:"course",
council:"counsel",dye:"die",fare:"fair",feat:"feet",flee:"flea",flu:"flew",flue:"flew",
grate:"great",grown:"groan",heel:"heal",herd:"heard",hi:"high",idol:"idle",inn:"in",
knot:"not",lone:"loan",maid:"made",male:"mail",mane:"main",maze:"maize",mourning:"morning",
won:"one",pail:"pale",past:"passed",paws:"pause",peek:"peak",pique:"peak",pier:"pier",
prays:"praise",preys:"praise",principle:"principal",prophet:"profit",reign:"rain",rein:"rain",
rays:"raise",raze:"raise",reel:"real",wring:"ring",rode:"road",rowed:"road",roll:"role",
route:"root",rows:"rose",sale:"sail",seen:"scene",seem:"seam",sew:"so",sow:"so",
site:"sight",cite:"sight",soul:"sole",sum:"some",stare:"stair",stationery:"stationary",
steel:"steal",strait:"straight",sweet:"suite",tale:"tail",tee:"tea",teem:"team",
through:"threw",thrown:"throne",tied:"tide",vein:"vain",vane:"vain",veil:"vale",
vary:"very",waste:"waist",weigh:"way",wine:"whine",would:"wood"};
var SHADOW_NUM_ONES=["zero","one","two","three","four","five","six","seven","eight","nine",
"ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
var SHADOW_NUM_TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function shadowNumWords(n){
  if(n<20)return[SHADOW_NUM_ONES[n]];
  if(n<100)return SHADOW_NUM_TENS[Math.floor(n/10)]?(n%10?[SHADOW_NUM_TENS[Math.floor(n/10)],SHADOW_NUM_ONES[n%10]]:[SHADOW_NUM_TENS[Math.floor(n/10)]]):[];
  if(n<1000){
    var rest=n%100,out=[SHADOW_NUM_ONES[Math.floor(n/100)],"hundred"];
    if(rest)out=out.concat(shadowNumWords(rest));
    return out;
  }
  return[String(n)];
}
function shadowUnits(text){
  var out=[];
  dictUnits(text).forEach(function(u){
    if(/^\d+$/.test(u.norm)){
      shadowNumWords(parseInt(u.norm,10)).forEach(function(w,i){
        out.push({norm:w,display:i===0?u.display:w});
      });
    }else out.push(u);
  });
  return out;
}
function shadowCanon(w){return SHADOW_HOMOPHONES[w]||w;}
function shadowSingular(w){
  if(w.length>3&&/ies$/.test(w))return w.slice(0,-3)+"y";
  if(w.length>3&&/(ses|xes|zes|ches|shes)$/.test(w))return w.slice(0,-2);
  if(w.length>2&&/s$/.test(w)&&!/ss$/.test(w))return w.slice(0,-1);
  return w;
}
function shadowWordEq(a,b){
  var ca=shadowCanon(a),cb=shadowCanon(b);
  return ca===cb||shadowSingular(ca)===shadowSingular(cb);
}
function shadowScoreSentence(targetText,heardText){
  var A=shadowUnits(targetText),U=shadowUnits(heardText),n=A.length,m=U.length,i,j;
  var dp=[];
  for(i=0;i<=n;i++){dp.push([]);for(j=0;j<=m;j++)dp[i].push(0);}
  for(i=1;i<=n;i++)for(j=1;j<=m;j++)
    dp[i][j]=shadowWordEq(A[i-1].norm,U[j-1].norm)?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
  var ops=[];i=n;j=m;
  while(i>0||j>0){
    if(i>0&&j>0&&shadowWordEq(A[i-1].norm,U[j-1].norm)){ops.push({type:"ok",answer:A[i-1],user:U[j-1]});i--;j--;}
    else if(j>0&&(i===0||dp[i][j-1]>=dp[i-1][j])){ops.push({type:"extra",user:U[j-1]});j--;}
    else{ops.push({type:"miss",answer:A[i-1]});i--;}
  }
  ops.reverse();
  var correct=0,missing=0,extra=0;
  ops.forEach(function(o){if(o.type==="ok")correct++;else if(o.type==="miss")missing++;else extra++;});
  /* Từ nói sai thay cho từ mẫu chỉ trừ một lần; nói thừa hẳn mới trừ thêm. */
  var denom=n+Math.max(0,extra-missing);
  var pct=denom===0?0:Math.round(correct/denom*100);
  return{ops:ops,correct:correct,total:n,missing:missing,extra:extra,pct:pct,heard:String(heardText||"").trim()};
}
/*SHADOW-SCORE-END*/
function shadowAvgScore(){
  var pool=fillPool();if(!pool.length)return null;
  var range=dictParts()?dictRoundRange(3):[0,pool.length];
  var rec=dictProgressRec(),sum=0,n=0;
  for(var i=range[0];i<range[1];i++){
    var v=null;
    if(rec.shadowBest&&typeof rec.shadowBest[i]==="number")v=rec.shadowBest[i];
    else if(rec.shadowDone[i]&&typeof rec.shadowDone[i]==="object"&&typeof rec.shadowDone[i].pct==="number")v=rec.shadowDone[i].pct;
    if(v!=null){sum+=v;n++;}
  }
  return n?{avg:Math.round(sum/n),n:n,total:range[1]-range[0]}:null;
}
function shadowProgressLabel(){
  if(dictParts())return dictRoundDone(3)+"/"+dictRoundTotal(3)+" câu lượt 3";
  var pool=fillPool();
  return Object.keys(dictProgressRec().shadowDone||{}).length+"/"+pool.length+" câu";
}
function shadowRecogCtor(){return window.SpeechRecognition||window.webkitSpeechRecognition||null;}
function shadowRecogSupported(){return !!shadowRecogCtor();}
/* Nhận dạng giọng nói của trình duyệt (Chrome) có thể gửi giọng tới dịch vụ
   của trình duyệt để chuyển thành chữ: chỉ chạy khi người học đã bấm đồng ý
   rõ ràng trong khung shadowing. Chưa đồng ý thì chỉ ghi âm nghe lại tại chỗ. */
function shadowRecogConsent(){return !!ensureShadow().recogConsent;}
function shadowConsentHtml(){
  if(!shadowRecogSupported())return "";
  var on=shadowRecogConsent();
  return "<div class='shadow-consent"+(on?" on":"")+"'>"+
  "<p><b>🎯 Chấm điểm tự động</b> dùng nhận dạng giọng nói của trình duyệt: trên Chrome, giọng của bạn có thể được gửi tới Google để chuyển thành chữ chấm điểm %. Bản ghi âm để nghe lại chỉ nằm trong trang này.</p>"+
  "<button type='button' class='btn "+(on?"green":"terra")+"' data-shadow-consent aria-pressed='"+on+"'>"+
  (on?"✓ Đã đồng ý chấm tự động — bấm để tắt":"Đồng ý, bật chấm tự động")+"</button></div>";
}
function shadowRecogErrorText(code){
  if(code==="no-consent")
    return "Bạn chưa bật đồng ý chấm tự động nên web chưa nhận dạng giọng nói. Bấm nút “Đồng ý, bật chấm tự động” phía trên rồi nói lại nhé. Bản ghi âm ở trên vẫn nghe lại được.";
  if(code==="unsupported"||code==="language-not-supported")
    return "Trình duyệt này chưa hỗ trợ nhận dạng giọng nói để chấm tự động. Hãy mở link GitHub của web bằng Chrome (máy tính hoặc Android), cho phép mic rồi nói lại nhé. Bản ghi âm ở trên vẫn nghe lại được.";
  if(code==="not-allowed"||code==="service-not-allowed")
    return "Nhận dạng giọng nói đang bị chặn quyền mic. Hãy mở link GitHub của web bằng Chrome, bấm biểu tượng mic/ổ khóa trên thanh địa chỉ, cho phép Microphone rồi bấm Nói lại nhé.";
  if(code==="audio-capture")
    return "Không thấy micro để nhận dạng giọng nói — kiểm tra mic của máy rồi bấm Nói lại nhé.";
  if(code==="network")
    return "Nhận dạng giọng nói cần kết nối mạng — kiểm tra mạng rồi bấm Nói lại nhé.";
  if(code==="no-speech")
    return "Máy chưa nghe rõ giọng của bạn nên chưa chấm được — nói to, rõ, gần mic hơn rồi bấm Nói lại nhé.";
  return "Lần này chưa chấm tự động được — bấm Nói lại thử lại nhé. Nếu vẫn lỗi, mở link GitHub của web bằng Chrome và cho phép mic.";
}
function shadowBestAlt(result){
  var best="",bestCorrect=-1,bestPct=-1;
  for(var i=0;i<result.length;i++){
    var t=(result[i].transcript||"").trim();if(!t)continue;
    var sc=shadowScoreSentence(shadowMic.target,t);
    if(sc.correct>bestCorrect||(sc.correct===bestCorrect&&sc.pct>bestPct)){
      best=t;bestCorrect=sc.correct;bestPct=sc.pct;
    }
  }
  return best;
}
function shadowHeardLive(){
  var el=document.querySelector("[data-shadow-heard]");
  if(!el)return;
  var live=(shadowMic.heard+" "+shadowMic.interim).trim();
  el.textContent=live||"đang nghe bạn nói…";
}
function shadowRecogStart(session){
  if(!shadowRecogConsent()){shadowMic.recogError="no-consent";shadowMic.recogDone=true;return;}
  var Ctor=shadowRecogCtor();
  if(!Ctor){shadowMic.recogError="unsupported";shadowMic.recogDone=true;return;}
  try{
    var rec=new Ctor();shadowMic.recog=rec;
    rec.lang="en-US";rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=3;
    rec.onresult=function(ev){
      if(session!==shadowMic.session)return;
      var interim="";
      for(var i=ev.resultIndex;i<ev.results.length;i++){
        var r=ev.results[i];
        if(r.isFinal){
          var t=shadowBestAlt(r);
          if(t)shadowMic.heard=(shadowMic.heard+" "+t).trim();
        }else interim+=r[0].transcript;
      }
      shadowMic.interim=interim.trim();
      shadowHeardLive();
    };
    rec.onerror=function(ev){
      if(session!==shadowMic.session)return;
      var code=(ev&&ev.error)||"error";
      if(code==="aborted")return;
      shadowMic.recogError=code;
      if(code==="not-allowed"||code==="service-not-allowed"||code==="audio-capture"||
         code==="language-not-supported"||code==="network")shadowMic.recogFatal=true;
    };
    rec.onend=function(){
      if(session!==shadowMic.session)return;
      /* Chrome hay tự ngắt sau khoảng lặng: còn đang ghi âm thì nghe tiếp. */
      if(shadowMic.recogWanted&&shadowMic.status==="recording"&&!shadowMic.recogFatal&&shadowMic.recogRestarts<12){
        shadowMic.recogRestarts++;
        try{rec.start();return;}catch(e){}
      }
      shadowMic.recogDone=true;shadowMic.recog=null;
      shadowMicMaybeFinish(session);
    };
    shadowMic.recogWanted=true;shadowMic.recogDone=false;
    rec.start();
  }catch(e){
    shadowMic.recogError="start-failed";shadowMic.recogDone=true;shadowMic.recog=null;shadowMic.recogWanted=false;
  }
}
function shadowRecogStop(session){
  shadowMic.recogWanted=false;
  if(!shadowMic.recog){shadowMic.recogDone=true;return;}
  try{shadowMic.recog.stop();}catch(e){shadowMic.recogDone=true;shadowMic.recog=null;return;}
  if(shadowMic.scoreTimer)clearTimeout(shadowMic.scoreTimer);
  shadowMic.scoreTimer=setTimeout(function(){
    if(session!==shadowMic.session)return;
    if(shadowMic.recog){try{shadowMic.recog.abort();}catch(e){}shadowMic.recog=null;}
    shadowMic.recogDone=true;
    shadowMicMaybeFinish(session);
  },2600);
}
function shadowMicMaybeFinish(session){
  if(session!==shadowMic.session||shadowMic.scored)return;
  if(!shadowMic.recDone||!shadowMic.recogDone)return;
  shadowMicFinishScore(session);
}
function recordShadowScore(q,score){
  var rec=dictProgressRec(),idx=dictCurIdx();
  if(!rec.shadowBest||typeof rec.shadowBest!=="object")rec.shadowBest={};
  if(typeof rec.shadowBest[idx]!=="number"||score.pct>rec.shadowBest[idx])rec.shadowBest[idx]=score.pct;
  rec.shadowAttempts=(typeof rec.shadowAttempts==="number"?rec.shadowAttempts:0)+1;
  var wasDone=!!rec.shadowDone[idx],passed=score.pct>=SHADOW_PASS_PCT;
  if(passed){
    var prev=rec.shadowDone[idx];
    var prevPct=(prev&&typeof prev==="object"&&typeof prev.pct==="number")?prev.pct:0;
    rec.shadowDone[idx]={pct:Math.max(prevPct,score.pct),en:q.en,heard:score.heard,source:"mic",t:Date.now()};
  }
  save();
  if(passed&&!wasDone)countShadow(q);
  return{passed:passed,wasDone:wasDone};
}
function shadowMicFinishScore(session){
  if(session!==shadowMic.session||shadowMic.scored)return;
  shadowMic.scored=true;
  if(shadowMic.scoreTimer){clearTimeout(shadowMic.scoreTimer);shadowMic.scoreTimer=null;}
  var heard=shadowMic.heard.trim();
  if(shadowMic.interim&&heard.toLowerCase().indexOf(shadowMic.interim.toLowerCase())<0)
    heard=(heard+" "+shadowMic.interim).trim();
  shadowMic.heard=heard;shadowMic.interim="";
  var q=fillCurrent();
  if(heard&&q){
    var score=shadowScoreSentence(shadowMic.target||q.en,heard);
    shadowMic.score=score;
    var res=recordShadowScore(q,score);
    shadowMic.passed=res.passed;shadowMic.wasDone=res.wasDone;
    if(score.pct>=90)confettiBurst(score.pct===100);
    toast(res.passed
      ?"🎯 Web chấm "+score.pct+"% — đạt! Câu tiếp theo đã mở khóa."
      :"Web chấm "+score.pct+"% — chưa đạt "+SHADOW_PASS_PCT+"% nên câu tiếp theo vẫn khóa. Xem từ màu đỏ, nghe mẫu rồi nói lại nhé.");
  }else{
    shadowMic.score=null;shadowMic.passed=false;
    toast("Chưa chấm được lần này — xem hướng dẫn trong khung kết quả nhé.");
  }
  shadowMic.status="recorded";
  if($("dictModePanel"))renderDictModePanel();
  refreshExtPanel();refreshDictRoundBar();refreshDictSide();
}
function shadowScoreMsg(pct){
  if(pct===100)return "Chính xác từng từ! 🎉";
  if(pct>=90)return "Gần như hoàn hảo!";
  if(pct>=SHADOW_PASS_PCT)return "Đạt rồi — câu này đã tính vào tiến độ!";
  if(pct>=50)return "Gần đạt — sửa các từ màu đỏ rồi nói lại nhé.";
  return "Nghe mẫu chậm lại, nói từng cụm ngắn rồi thử lại nhé.";
}
function shadowResultHtml(){
  var s=shadowMic.score,cls=s.pct>=90?"good":s.pct>=SHADOW_PASS_PCT?"mid":"low";
  var words=dictPairs(s.ops).map(function(o){
    if(o.type==="ok")return "<span class='sw ok'>"+esc(o.answer.display)+"</span>";
    if(o.type==="pair")return "<span class='sw bad'>"+esc(o.answer.display)+"<small>máy nghe: "+esc(o.user.display)+"</small></span>";
    if(o.type==="miss")return "<span class='sw miss'>"+esc(o.answer.display)+"<small>thiếu</small></span>";
    return "<span class='sw extra'>"+esc(o.user.display)+"<small>thừa</small></span>";
  }).join("");
  var avg=shadowAvgScore();
  var shadowLockedNext=!shadowMic.passed&&!shadowMic.wasDone&&dictNextLocked(1);
  var nextBtn=dictParts()&&dictRoundsComplete()
    ?"<button type='button' class='btn terra' data-shadow-nextvideo>🎉 Hoàn thành bài — sang bài tiếp theo →</button>"
    :dictParts()&&dictRoundComplete(3)
      ?"<button type='button' class='btn terra' data-shadow-goround2>✏️ Sang Lượt 2 Dictation →</button>"
      :"<button type='button' class='btn terra' data-shadow-next"+(shadowLockedNext?" disabled aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+">"+(shadowLockedNext?"🔒 Câu tiếp theo (khóa)":"Câu tiếp theo →")+"</button>";
  return "<div class='shadow-feedback shadow-result' role='status'>"+
  "<div class='shadow-score-head'><span class='dict-pct "+cls+"'>"+s.pct+"%</span>"+
  "<span><span class='dict-msg'>"+esc(shadowScoreMsg(s.pct))+"</span>"+
  "<span class='dict-break'><span>✓ đúng "+s.correct+"/"+s.total+" từ</span>"+
  "<span>đạt từ "+SHADOW_PASS_PCT+"%</span>"+
  (shadowMic.wasDone&&!shadowMic.passed?"<span>câu này đã đạt ở lần trước</span>":"")+
  "<span>tiến độ "+shadowProgressLabel()+"</span>"+
  (avg?"<span>điểm TB bài "+avg.avg+"%</span>":"")+"</span></span></div>"+
  "<div class='shadow-words' aria-label='So sánh từng từ với câu mẫu'>"+words+"</div>"+
  "<div class='shadow-heard'>👂 Máy nghe được: “"+esc(s.heard)+"”</div>"+
  "<div class='shadow-compare-actions'><button type='button' class='btn green' data-shadow-retry>🎙 Nói lại"+(shadowMic.passed?" để nâng điểm":"")+"</button>"+
  nextBtn+"</div></div>";
}
function shadowMicFeedbackHtml(){
  if(shadowMic.status==="blocked"||shadowMic.status==="unsupported"||shadowMic.status==="error"){
    return "<div class='shadow-feedback blocked' role='status'><b>🎙 "+esc(shadowMicStatusText())+"</b>"+
    "<p class='small' style='margin:7px 0 0;line-height:1.65;font-weight:700'>Mở <a href='https://nguyengialinhd3.github.io/ielts-quest-pro/' target='_blank' rel='noopener'>link GitHub của web</a> bằng <b>Chrome</b>, bật quyền Microphone cho trang (biểu tượng mic/ổ khóa trên thanh địa chỉ) rồi bấm <b>Bật mic lại</b>. Web sẽ tự chấm điểm % sau khi bạn nói.</p></div>";
  }
  if(shadowMic.status==="recording"){
    var live=(shadowMic.heard+" "+shadowMic.interim).trim();
    return "<div class='shadow-feedback'><b>🔴 Đang ghi âm "+shadowMicElapsed()+" — máy đang nghe để chấm điểm</b>"+
    "<p class='small muted' style='margin:6px 0 0;font-weight:700'>Đọc to câu mẫu, xong bấm <b>Dừng &amp; chấm điểm</b>.</p>"+
    (shadowMic.recogError==="unsupported"||shadowMic.recogError==="no-consent"
      ?"<p class='small' style='margin:8px 0 0;font-weight:800;color:#B3261E'>"+esc(shadowRecogErrorText(shadowMic.recogError))+"</p>"
      :"<div class='shadow-heard'>👂 Máy nghe được: <span data-shadow-heard>"+esc(live||"đang nghe bạn nói…")+"</span></div>")+
    "</div>";
  }
  if(shadowMic.status==="stopping"||(shadowMic.status==="recorded"&&!shadowMic.scored)){
    return "<div class='shadow-feedback' role='status'><b>⏳ Đang chấm điểm giọng của bạn…</b>"+
    "<p class='small muted' style='margin:6px 0 0;font-weight:700'>Web đang so từng từ bạn nói với câu mẫu.</p></div>";
  }
  if(shadowMic.status!=="recorded")return "";
  if(shadowMic.score)return shadowResultHtml();
  return "<div class='shadow-feedback blocked' role='status'><b>🎧 Đã ghi xong, nhưng chưa chấm được.</b>"+
  "<p class='small' style='margin:7px 0 0;line-height:1.65;font-weight:700'>"+esc(shadowRecogErrorText(shadowMic.recogError||"no-speech"))+"</p>"+
  "<div class='shadow-compare-actions'><button type='button' class='btn green' data-shadow-retry>🎙 Nói lại để chấm điểm</button>"+
  "<button type='button' class='btn' data-shadow-next"+(dictNextLocked(1)?" disabled aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+">"+(dictNextLocked(1)?"🔒 Câu tiếp theo (khóa)":"Câu tiếp theo →")+"</button></div></div>";
}
function shadowMicRemoveDock(){
  document.querySelectorAll("body > .shadow-mic-dock").forEach(function(el){el.remove();});
}
function shadowMicDockSync(){
  /* #dictRoom có transform nên fixed bên trong bị neo theo phòng học;
     đưa thanh mic ra body để luôn dính đáy màn hình. */
  var dock=document.querySelector("#dictModePanel .shadow-mic-dock");
  shadowMicRemoveDock();
  if(dock)document.body.appendChild(dock);
}
function shadowMicBind(){
  document.querySelectorAll("[data-shadow-mic]").forEach(function(b){b.onclick=function(){shadowMicToggle();};});
  if(shadowMic.permState==="unknown"&&!shadowMic.permQuerying)
    shadowMicQueryPermission().then(function(){shadowMicRefresh();});
  document.querySelectorAll("[data-shadow-own]").forEach(function(b){b.onclick=function(){shadowMicPlayOwn();};});
  document.querySelectorAll("[data-shadow-both]").forEach(function(b){b.onclick=function(){shadowMicPlayBoth();};});
  document.querySelectorAll("[data-shadow-consent]").forEach(function(b){b.onclick=function(){
    var d=ensureShadow();d.recogConsent=!d.recogConsent;save();
    toast(d.recogConsent?"✓ Đã bật chấm tự động — bấm Bật mic nói theo nhé!":"Đã tắt chấm tự động — web chỉ ghi âm nghe lại tại chỗ.");
    if($("dictModePanel"))renderDictModePanel();
  };});
  document.querySelectorAll("[data-shadow-retry]").forEach(function(b){b.onclick=function(){shadowMicToggle();};});
  document.querySelectorAll("[data-shadow-next]").forEach(function(b){b.onclick=function(){nextFill(1);};});
  document.querySelectorAll("[data-shadow-goround2]").forEach(function(b){b.onclick=function(){dictSetRound(2,{seek:true});};});
  document.querySelectorAll("[data-shadow-nextvideo]").forEach(function(b){b.onclick=function(){
    dictAdvanceAfterComplete(dictState.source,"rounds",true);
  };});
}
function shadowMicRefresh(){
  var label=shadowMicButtonLabel(),busy=shadowMic.status==="requesting"||shadowMic.status==="stopping";
  document.querySelectorAll("[data-shadow-mic]").forEach(function(b){
    b.textContent=label;b.disabled=busy;
    b.classList.toggle("recording",shadowMic.status==="recording");
    b.setAttribute("aria-label",label);
  });
  document.querySelectorAll("[data-shadow-status-text]").forEach(function(el){el.textContent=shadowMicStatusText();});
  document.querySelectorAll("[data-shadow-hint]").forEach(function(el){el.textContent=shadowMicHintText();});
  document.querySelectorAll(".shadow-mic-card,.shadow-mic-dock").forEach(function(el){
    el.classList.remove("idle","requesting","recording","stopping","recorded","blocked","unsupported","error");
    el.classList.add(shadowMic.status);
  });
  var fb=$("dictShadowFeedback");
  if(fb)fb.innerHTML=shadowMicFeedbackHtml();
  var canPlay=!!shadowMic.url&&shadowMic.status!=="recording"&&shadowMic.status!=="requesting"&&shadowMic.status!=="stopping";
  document.querySelectorAll("[data-shadow-own],[data-shadow-both]").forEach(function(b){b.disabled=!canPlay;});
  var audio=$("dictShadowAudio");
  if(audio){
    if(shadowMic.url){if(audio.getAttribute("src")!==shadowMic.url)audio.src=shadowMic.url;audio.style.display="block";}
    else{audio.removeAttribute("src");audio.style.display="none";}
  }
  shadowMicBind();
}
function shadowMicStartMeter(stream,session){
  try{
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    var ctx=new AC();shadowMic.audioCtx=ctx;
    if(ctx.state==="suspended")ctx.resume();
    var src=ctx.createMediaStreamSource(stream),an=ctx.createAnalyser();
    an.fftSize=256;src.connect(an);shadowMic.analyser=an;
    var data=new Uint8Array(an.frequencyBinCount);
    function tick(){
      if(session!==shadowMic.session||shadowMic.status!=="recording")return;
      an.getByteFrequencyData(data);
      var sum=0;for(var i=0;i<data.length;i++)sum+=data[i];
      var level=Math.min(100,Math.round((sum/data.length)/90*100));
      var bar=document.querySelector("[data-shadow-meter] i");
      if(bar)bar.style.width=level+"%";
      shadowMic.raf=requestAnimationFrame(tick);
    }
    tick();
  }catch(e){shadowMicStopMeter();}
}
function shadowMicToggle(){
  if(shadowMic.status==="recording"){shadowMicStop();return;}
  if(shadowMic.status==="requesting"||shadowMic.status==="stopping")return;
  shadowMicStart();
}
function shadowMicStart(){
  var q=fillCurrent();if(!q)return;
  shadowMicSync(q);
  var session=++shadowMic.session;
  shadowMic.compareToken++;
  if(shadowMic.compareTimer){clearTimeout(shadowMic.compareTimer);shadowMic.compareTimer=null;}
  dictStopSegTimer();
  if(dictPlayerReady()){try{dictPlayer.pauseVideo();}catch(e){}}
  if("speechSynthesis" in window){try{speechSynthesis.cancel();}catch(e){}}
  var own=$("dictShadowAudio");if(own){try{own.pause();}catch(e){}}
  if(shadowMic.url){try{URL.revokeObjectURL(shadowMic.url);}catch(e){}shadowMic.url="";}
  shadowMic.message="";shadowMic.chunks=[];
  shadowMic.recogDone=true;shadowMic.recogFatal=false;shadowMic.recogRestarts=0;shadowMic.recogError="";
  shadowMic.recDone=false;shadowMic.heard="";shadowMic.interim="";shadowMic.score=null;
  shadowMic.scored=false;shadowMic.passed=false;shadowMic.wasDone=false;
  shadowMic.errorName="";shadowMic.errorKind="";shadowMic.needsExternal=false;
  if(!window.isSecureContext||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){
    shadowMic.status="unsupported";
    shadowMic.message=!window.isSecureContext
      ?"Trang chưa ở kết nối an toàn nên chưa dùng được mic trực tiếp. Mở link GitHub của web bằng Chrome nhé."
      :"Trình duyệt này chưa ghi âm trực tiếp được. Mở link GitHub của web bằng Chrome nhé.";
    if(!window.isSecureContext&&shadowMicEmbedded())shadowMic.needsExternal=true;
    shadowMicRefresh();return;
  }
  shadowMic.status="requesting";shadowMicRefresh();
  /* Đọc trạng thái quyền song song, nhưng vẫn gọi getUserMedia ngay khi bấm nút. */
  var permPromise=shadowMicQueryPermission();
  var request=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  request.catch(function(err){
    if(err&&(err.name==="OverconstrainedError"||err.name==="TypeError"))
      return navigator.mediaDevices.getUserMedia({audio:true});
    throw err;
  }).then(function(stream){
    if(session!==shadowMic.session){stream.getTracks().forEach(function(t){t.stop();});return;}
    shadowMic.permState="granted";shadowMic.errorName="";shadowMic.errorKind="";shadowMic.needsExternal=false;
    shadowMic.stream=stream;shadowMic.chunks=[];
    var mime="";
    ["audio/webm;codecs=opus","audio/mp4","audio/webm"].forEach(function(m){
      if(!mime&&window.MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))mime=m;
    });
    var rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
    shadowMic.recorder=rec;
    rec.onerror=function(){
      if(session!==shadowMic.session)return;
      shadowMic.status="error";shadowMic.errorName="MediaRecorderError";shadowMic.errorKind="recorder";
      shadowMic.message="Ghi âm bị lỗi — bấm Bật mic lại nhé.";
      shadowMic.recDone=true;shadowRecogStop(session);
      if(shadowMic.stream){shadowMic.stream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});shadowMic.stream=null;}
      shadowMicRefresh();
    };
    rec.ondataavailable=function(e){if(e.data&&e.data.size)shadowMic.chunks.push(e.data);};
    rec.onstop=function(){
      if(session!==shadowMic.session)return;
      if(shadowMic.timer){clearInterval(shadowMic.timer);shadowMic.timer=null;}
      shadowMicStopMeter();
      var blob=new Blob(shadowMic.chunks,{type:rec.mimeType||mime||"audio/webm"});
      if(shadowMic.url){try{URL.revokeObjectURL(shadowMic.url);}catch(e){}}
      shadowMic.url=URL.createObjectURL(blob);
      if(shadowMic.stream){shadowMic.stream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});shadowMic.stream=null;}
      shadowMic.recorder=null;shadowMic.status="recorded";shadowMic.recDone=true;
      shadowMicRefresh();
      shadowMicMaybeFinish(session);
    };
    rec.start(250);
    shadowMic.status="recording";shadowMic.startedAt=Date.now();
    shadowMic.timer=setInterval(function(){
      if(session!==shadowMic.session||shadowMic.status!=="recording")return;
      if(Date.now()-shadowMic.startedAt>=45000){shadowMicStop();return;}
      var label=shadowMicButtonLabel();
      document.querySelectorAll("[data-shadow-mic]").forEach(function(b){b.textContent=label;b.setAttribute("aria-label",label);});
      document.querySelectorAll("[data-shadow-status-text]").forEach(function(el){el.textContent=shadowMicStatusText();});
      var fb=$("dictShadowFeedback");
      if(fb&&shadowMic.status==="recording"){
        var head=fb.querySelector("b");if(head)head.textContent="🔴 Đang ghi âm "+shadowMicElapsed();
      }
    },250);
    shadowMicRefresh();
    shadowMicStartMeter(stream,session);
    shadowRecogStart(session);
    shadowMicRefresh();
    toast(shadowMic.recogError==="unsupported"
      ?"🎙 Đang ghi âm — nhưng trình duyệt này chưa chấm tự động được, mở link GitHub bằng Chrome nhé!"
      :shadowMic.recogError==="no-consent"
        ?"🎙 Đang ghi âm nghe lại — bấm Đồng ý chấm tự động phía trên để web chấm % nhé!"
        :"🎙 Mic đang bật — nói theo câu mẫu, xong bấm Dừng & chấm điểm nhé!");
  }).catch(function(err){
    if(session!==shadowMic.session)return;
    var waitPerm=Promise.race([permPromise,new Promise(function(r){setTimeout(r,700);})]);
    waitPerm.then(function(){
      if(session!==shadowMic.session)return;
      var d=micDiagnose(err,shadowMic.permState);
      shadowMic.status=d.status;shadowMic.errorName=d.name;shadowMic.errorKind=d.kind;
      shadowMic.needsExternal=d.needsExternal;shadowMic.message=d.message;
      shadowMicRefresh();
    });
  });
}
function shadowMicStop(){
  if(shadowMic.status!=="recording")return;
  shadowMic.status="stopping";
  if(shadowMic.timer){clearInterval(shadowMic.timer);shadowMic.timer=null;}
  shadowRecogStop(shadowMic.session);
  shadowMicRefresh();
  if(shadowMic.recorder&&shadowMic.recorder.state==="recording"){
    try{shadowMic.recorder.stop();}catch(e){shadowMic.status="error";shadowMic.message="Chưa dừng được ghi âm — thử lại nhé.";shadowMicRefresh();}
  }
}
function shadowMicPlayOwn(){
  var audio=$("dictShadowAudio");
  if(!shadowMic.url||!audio){toast("Bấm Bật mic nói theo để ghi âm trước nhé!");return;}
  dictStopSegTimer();
  if(dictPlayerReady()){try{dictPlayer.pauseVideo();}catch(e){}}
  if("speechSynthesis" in window){try{speechSynthesis.cancel();}catch(e){}}
  if(audio.getAttribute("src")!==shadowMic.url)audio.src=shadowMic.url;
  audio.currentTime=0;
  var p=audio.play();
  if(p&&p.catch)p.catch(function(){toast("Bấm nút play trên thanh audio để nghe giọng của bạn nhé!");});
}
function shadowMicPlaySample(cb){
  var q=fillCurrent();if(!q){if(cb)cb();return;}
  var own=$("dictShadowAudio");if(own){try{own.pause();}catch(e){}}
  var seg=dictSentenceSegment();
  if(dictIsVideoSource()&&seg&&dictPlayerReady()){
    if(dictPlaySegment(seg.start,seg.end,cb,seg.idx))return;
  }
  if(dictIsVideoSource()&&dictPlayerReady()){
    dictPlaySentence(false);
    shadowMic.compareTimer=setTimeout(function(){
      if(dictPlayerReady()){try{dictPlayer.pauseVideo();}catch(e){}}
      if(cb)cb();
    },shadowEstMs(q.en,dictState.rate)+900);
    return;
  }
  speakCb(q.en,dictState.voice,dictState.rate,cb);
}
function shadowMicPlayBoth(){
  if(!shadowMic.url){toast("Bấm Bật mic nói theo để ghi âm trước, rồi nghe mẫu → giọng bạn nhé!");return;}
  var token=++shadowMic.compareToken;
  if(shadowMic.compareTimer){clearTimeout(shadowMic.compareTimer);shadowMic.compareTimer=null;}
  toast("▶ Nghe mẫu trước, rồi đến giọng của bạn.");
  shadowMicPlaySample(function(){
    if(token!==shadowMic.compareToken)return;
    setTimeout(function(){if(token===shadowMic.compareToken)shadowMicPlayOwn();},350);
  });
}
/* navigation */
var currentPage="home";
function go(page){
  if(page!=="listen"){
    shadowMicRemoveDock();
    if(shadowMic.status==="recording"||shadowMic.status==="requesting"||shadowMic.status==="stopping"||(shadowMic.recog&&!shadowMic.recogDone))shadowMicReset(shadowMic.key);
  }
  currentPage=page;
  document.querySelectorAll("section.page").forEach(function(s){s.classList.toggle("active",s.id==="page-"+page);s.classList.remove("enter");});
  document.querySelectorAll("#tabs button").forEach(function(b){b.classList.toggle("active",b.dataset.page===page);});
  render(page);
  var sec=$("page-"+page);
  if(sec&&!REDUCED){void sec.offsetWidth;sec.classList.add("enter");setTimeout(function(){sec.classList.remove("enter");},750);}
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("#tabs button").forEach(function(b){b.addEventListener("click",function(){go(b.dataset.page);});});
function render(page){
  if(page==="home")renderHome();
  else if(page==="flash")renderFlash();
  else if(page==="game")renderGame();
  else if(page==="grammar")renderGrammar();
  else if(page==="trans")renderTrans();
  else if(page==="listen")renderListen();
  else if(page==="ielts")renderIelts();
  else if(page==="vault")renderVault();
}
function refreshHeaderStats(){
  var el=$("pomoSess");if(el)el.textContent=(S.pomo[todayKey()]||0)+" phiên hôm nay";
  var sn=$("hudStreakN");if(sn)sn.textContent=streak();
  var xn=$("hudXpN");if(xn)xn.textContent=S.xp+" XP động lực";
  var lv=$("hudLv");if(lv)lv.textContent="Chặng "+levelInfo().lv+"/8";
}
/* ================= TIẾN ĐỘ THẬT: CHẶNG + KIỂM CHỨNG + SẴN SÀNG BAND 6.5 =================
   XP chỉ là điểm động lực. Lên chặng = đủ nhiệm vụ bắt buộc (bằng chứng học thật)
   + đạt bài kiểm tra chặng. Mức sẵn sàng tính từ điểm bài thật, không tính XP. */
function clamp01(x){return Math.max(0,Math.min(1,x||0));}
function avgNum(arr){return arr.length?arr.reduce(function(a,b){return a+b;},0)/arr.length:0;}
function recordIeltsScore(key,pct){
  var p=ensureProgress(),cur=p.ieltsScores[key]||{best:0,attempts:0};
  cur.best=Math.max(cur.best||0,pct);cur.last=pct;cur.attempts=(cur.attempts||0)+1;cur.date=todayKey();
  p.ieltsScores[key]=cur;save();
}
function recordSpeak(part,topic){
  var p=ensureProgress(),t=todayKey();
  var dup=p.speakLog.some(function(x){return x.d===t&&x.part===part&&String(x.topic)===String(topic);});
  if(!dup){p.speakLog.push({d:t,part:part,topic:String(topic)});if(p.speakLog.length>400)p.speakLog=p.speakLog.slice(-400);save();}
}
function recordFlashReview(id,lv){
  var p=ensureProgress();
  if(!p.flashReviews[id]||typeof p.flashReviews[id]!=="object")p.flashReviews[id]={days:{},count:0};
  var r=p.flashReviews[id];
  if(!r.days||typeof r.days!=="object")r.days={};
  r.days[todayKey()]=Math.max(r.days[todayKey()]||0,lv);
  r.count=(r.count||0)+1;save();
}
function recordTransGrade(i,grade){
  var p=ensureProgress(),t=todayKey();
  if(!p.transLog[t]||typeof p.transLog[t]!=="object")p.transLog[t]={};
  if(p.transLog[t][i]===undefined)p.transLog[t][i]=grade;
  save();
}
function evidence(){
  var p=ensureProgress();
  var words=allWords(),counts=[0,0,0],durable=0;
  words.forEach(function(w){
    var lv=wordLevel(w.id);counts[lv]++;
    var r=p.flashReviews[w.id];
    if(lv>=2&&r&&r.days){
      var days=Object.keys(r.days).filter(function(d){return r.days[d]>=2;}).length;
      if(days>=2)durable++;
    }
  });
  var hist=(ensureDict().history||[]).slice();
  var dictUnique={},dictGoodUnique={};
  hist.forEach(function(h){
    var k=String(h.answer||"").toLowerCase().trim();
    if(k){dictUnique[k]=1;if(h.pct>=80)dictGoodUnique[k]=1;}
  });
  Object.keys(ensureDict().progress||{}).forEach(function(k){
    var done=(ensureDict().progress[k]||{}).done||{};
    Object.keys(done).forEach(function(i){
      var en=done[i]&&done[i].en;
      if(en){var kk=String(en).toLowerCase().trim();dictUnique[kk]=1;dictGoodUnique[kk]=1;}
    });
  });
  var extAll=ensureDict().external||{};
  Object.keys(extAll).forEach(function(k){
    var er=extAll[k]||{},prog=(ensureDict().progress||{})[k]||{};
    var syncedDict=Object.keys(prog.done||{}).filter(function(i){return prog.done[i]&&prog.done[i].source==="external";}).length;
    for(var ei=syncedDict;ei<(er.dictDone||0);ei++)dictUnique[k+"|ext-dict|"+ei]=1;
  });
  var recentEntries=hist.map(function(h){return{t:h.t||0,pct:h.pct||0};});
  Object.keys(extAll).forEach(function(k){
    var er=extAll[k]||{};
    if(typeof er.accuracy==="number"&&(er.dictDone||0)>0)
      recentEntries.push({t:er.updatedAt||0,pct:er.accuracy});
  });
  recentEntries.sort(function(a,b){return b.t-a.t;});
  var recent=recentEntries.slice(0,10).map(function(h){return h.pct||0;});
  var shadow=ensureShadow();
  var news=ensureIelts().news;
  function newsStat(level){
    var list=NEWS_ARTICLES.filter(function(a){return a.level===level;});
    var done=list.filter(function(a){return news.done[a.id];});
    var scored=done.filter(function(a){return typeof news.best[a.id]==="number";});
    return{total:list.length,done:done.length,scored:scored.length,
      good:scored.filter(function(a){return news.best[a.id]>=60;}).length,
      avg:Math.round(avgNum(scored.map(function(a){return news.best[a.id];})))};
  }
  var newsBy={};NEWS_LEVELS.forEach(function(lv){newsBy[lv]=newsStat(lv);});
  var newsAll=NEWS_ARTICLES.filter(function(a){return news.done[a.id];});
  var newsScored=newsAll.filter(function(a){return typeof news.best[a.id]==="number";});
  var scores=p.ieltsScores;
  function scoreStat(prefix,filterFn){
    var keys=Object.keys(scores).filter(function(k){
      if(k.indexOf(prefix)!==0)return false;
      return !filterFn||filterFn(parseInt(k.slice(prefix.length),10));
    });
    return{count:keys.length,
      good:keys.filter(function(k){return (scores[k].best||0)>=60;}).length,
      avg:Math.round(avgNum(keys.map(function(k){return scores[k].best||0;})))};
  }
  var doneMap=ensureIelts().done;
  function prefCount(prefix){
    return Object.keys(doneMap).filter(function(k){return k.indexOf(prefix)===0&&doneMap[k];}).length;
  }
  var seenText={},writings=[];
  (S.writings||[]).forEach(function(w){
    var key=String(w.text||"").toLowerCase().replace(/\s+/g," ").slice(0,240);
    if(!key||seenText[key])return;seenText[key]=1;writings.push(w);
  });
  var wCount=writings.filter(function(w){return (w.words||0)>=50;}).length;
  var task1=writings.filter(function(w){return String(w.topic||"").indexOf("Task 1")>=0&&(w.words||0)>=100;}).length;
  var task2=writings.filter(function(w){return String(w.topic||"").indexOf("Task 2")>=0&&(w.words||0)>=150;}).length;
  var longW=writings.filter(function(w){return (w.words||0)>=150;}).length;
  var long250=writings.filter(function(w){return (w.words||0)>=250;}).length;
  var transTotal=0;Object.keys(S.transDone||{}).forEach(function(d){transTotal+=(S.transDone[d]||[]).length;});
  var grades=[];
  Object.keys(p.transLog).forEach(function(d){
    Object.keys(p.transLog[d]).forEach(function(i){grades.push((p.transLog[d][i]||0)*10);});
  });
  var camBy={listening:0,reading:0,writing:0,speaking:0},camTotal=0;
  ensureIelts().camBooks.forEach(function(b){
    Object.keys(b.tests||{}).forEach(function(k){
      if(!b.tests[k])return;camTotal++;
      var sk=k.split("|")[1];if(camBy[sk]!==undefined)camBy[sk]++;
    });
  });
  var dailyFull=0;
  Object.keys(S.daily||{}).forEach(function(d){
    var plan=S.daily[d];
    try{if(dayRation(d).complete)dailyFull++;}catch(e){}
  });
  var gatePassed=Object.keys(p.gate).filter(function(k){return p.gate[k]&&p.gate[k].passed;}).length;
  return{
    words:words.length,understood:counts[1]+counts[2],mastered:counts[2],durable:durable,
    everyday:playlistDone(),everydayTotal:playlistTotal(),
    podcast:podDoneAll(),podcastTotal:167,podBy:{A2:podDoneCount("A2"),B1:podDoneCount("B1")},
    dictCount:Object.keys(dictUnique).length,dictGood:Object.keys(dictGoodUnique).length,
    dictAttempts:hist.length,dictAvg:recent.length?Math.round(avgNum(recent)):0,
    shadowTotal:shadow.total||0,shadowUnique:(function(){
      var keys={};
      Object.keys(shadow.counts||{}).forEach(function(k){keys[k]=1;});
      Object.keys(ensureDict().progress||{}).forEach(function(k){
        var sd=(ensureDict().progress[k]||{}).shadowDone||{};
        Object.keys(sd).forEach(function(i){
          if(sd[i]&&sd[i].en)keys[dictHash(dictNormKey(sd[i].en))]=1;
        });
      });
      Object.keys(extAll).forEach(function(k){
        var er=extAll[k]||{},prog=(ensureDict().progress||{})[k]||{};
        var synced=Object.keys(prog.shadowDone||{}).filter(function(i){
          return prog.shadowDone[i]&&prog.shadowDone[i].source==="external";
        }).length;
        for(var ei=synced;ei<(er.shadowDone||0);ei++)keys[k+"|ext-shadow|"+ei]=1;
      });
      return Object.keys(keys).length;
    })(),
    newsBy:newsBy,newsDone:newsAll.length,newsScored:newsScored.length,
    newsAvg:newsScored.length?Math.round(avgNum(newsScored.map(function(a){return news.best[a.id];}))):0,
    listen:scoreStat("l-"),
    listenP12:scoreStat("l-",function(i){return IELTS_LISTENING[i]&&IELTS_LISTENING[i].part<=2;}),
    listenP34:scoreStat("l-",function(i){return IELTS_LISTENING[i]&&IELTS_LISTENING[i].part>=3;}),
    read:scoreStat("r-"),
    writings:writings,wCount:wCount,task1:task1,task2:task2,longW:longW,long250:long250,
    sp1:prefCount("s1-sp1-"),sp2:prefCount("s2-sp2-"),sp3:prefCount("s3-sp3-"),
    speakLog:p.speakLog.length,
    transTotal:transTotal,transAvg:grades.length?Math.round(avgNum(grades)):0,transGraded:grades.length,
    camBy:camBy,camTotal:camTotal,camMin:Math.min(camBy.listening,camBy.reading,camBy.writing,camBy.speaking),
    grammarDone:grammarDoneCount(),
    dailyFull:dailyFull,studyDays:Object.keys(S.studyDays||{}).length,gatePassed:gatePassed
  };
}
function readiness(ev){
  ev=ev||evidence();
  var newsWeighted=((ev.newsBy["A1"]?ev.newsBy["A1"].done:0)*0.35+ev.newsBy["A2"].done*0.5+ev.newsBy["B1"].done*0.75+ev.newsBy["B2"].done*1+ev.newsBy["Band 6.5+"].done*1.25)/14;
  var rows=[
    {id:"listening",name:"🎧 Listening",color:"#3E9BD6",act:{page:"listen"},
     pct:Math.round(15*clamp01(ev.everyday/66)+15*clamp01(ev.podcast/150)+
       25*clamp01(ev.dictCount/80)*(ev.dictAvg/100)+
       30*clamp01(ev.listen.count/8)*(ev.listen.avg/100)+15*clamp01(ev.camBy.listening/8)),
     ev:"Everyday "+ev.everyday+"/66 · Podcast A2 "+ev.podBy.A2+"/67 · B1 "+ev.podBy.B1+"/100 · Dictation "+ev.dictCount+" câu, TB "+ev.dictAvg+"% · IELTS "+ev.listen.count+"/8 bài, TB "+ev.listen.avg+"%"},
    {id:"reading",name:"📖 Reading",color:"#1FA8A0",act:{tab:"reading"},
     pct:Math.round(30*clamp01(newsWeighted)+25*clamp01(ev.newsScored/20)*(ev.newsAvg/100)+
       25*clamp01(ev.read.count/3)*(ev.read.avg/100)+20*clamp01(ev.camBy.reading/8)),
     ev:"Báo "+ev.newsDone+"/"+NEWS_ARTICLES.length+" bài, điểm TB "+ev.newsAvg+"% · IELTS Reading "+ev.read.count+"/3 đoạn, TB "+ev.read.avg+"% · Cambridge R "+ev.camBy.reading+" test"},
    {id:"writing",name:"✍️ Writing",color:"#F27AA5",act:{tab:"writing",task:2,idx:0},
     pct:Math.round(25*clamp01(ev.wCount/30)+20*clamp01((ev.task1+ev.task2)/10)+20*clamp01(ev.longW/12)+
       20*clamp01(ev.transTotal/250)*(ev.transGraded?ev.transAvg/100:0.6)+15*clamp01(ev.camBy.writing/8)),
     ev:ev.wCount+" bài viết ≥50 từ · Task 1: "+ev.task1+" · Task 2: "+ev.task2+" · Dịch "+ev.transTotal+" câu"+(ev.transGraded?", tự chấm TB "+ev.transAvg+"%":"")},
    {id:"speaking",name:"🎤 Speaking",color:"#4CAF6D",act:{tab:"speaking",topic:0,part:1},
     pct:Math.round(25*clamp01(ev.shadowUnique/80)+35*clamp01(Math.max(ev.speakLog,ev.sp1+ev.sp2+ev.sp3)/24)+
       20*clamp01(ev.sp3/6)+20*clamp01(ev.camBy.speaking/8)),
     ev:"Shadowing "+ev.shadowUnique+" câu khác nhau · Buổi nói/ghi âm "+Math.max(ev.speakLog,ev.sp1+ev.sp2+ev.sp3)+" · Part 3: "+ev.sp3+"/6 chủ đề"},
    {id:"vocab",name:"🖼️ Từ vựng",color:"#8B7BD8",act:{page:"flash"},
     pct:Math.round(30*clamp01(ev.understood/Math.max(ev.words,1))+35*clamp01(ev.mastered/40)+35*clamp01(ev.durable/34)),
     ev:"Đã hiểu "+ev.understood+"/"+ev.words+" cụm · Làm chủ "+ev.mastered+" · Thuộc bền (ôn ≥2 ngày) "+ev.durable}
  ];
  var overall=Math.round(avgNum(rows.map(function(r){return r.pct;})));
  var weak=rows.slice().sort(function(a,b){return a.pct-b.pct;})[0];
  return{rows:rows,overall:overall,weak:weak};
}

var PROG_STAGES=[
{n:1,sem:"Kỳ 1",code:"A2",name:"Nền tảng 1",pass:70,focus:"Everyday Activities (A1–A2) + từ hình ảnh"},
{n:2,sem:"Kỳ 1–2",code:"A2→B1",name:"Nền tảng 2",pass:70,focus:"Dictation chắc hơn + báo A2/B1"},
{n:3,sem:"Kỳ 2",code:"B1",name:"B1 vững",pass:72,focus:"Podcast B1 + IELTS Part 1–2"},
{n:4,sem:"Kỳ 3",code:"B1→B2",name:"Tăng tốc IELTS",pass:72,focus:"Listening Part 1–3 + Writing/Speaking theo chủ đề"},
{n:5,sem:"Kỳ 3–4",code:"B2",name:"Chạm Band 6.0",pass:75,focus:"Part 3–4 + Task 1/2 + bắt đầu Cambridge"},
{n:6,sem:"Kỳ 4",code:"6.0–6.5",name:"Về đích 6.5",pass:75,focus:"Đề Cambridge bấm giờ + vá kỹ năng yếu"},
{n:7,sem:"Kỳ 5",code:"Thi thử",name:"Luyện đề đều",pass:75,focus:"Thi thử Cambridge + sẵn sàng đăng ký thi"},
{n:8,sem:"Kỳ 6",code:"Thi thật",name:"Sẵn sàng thi",pass:78,focus:"Thi thật + dự phòng thi lại"}];
var ACT={listen:{page:"listen"},flash:{page:"flash"},trans:{page:"trans"},write:{tab:"writing",task:2,idx:0},
  newsA1:{tab:"reading",newsLevel:"A1"},newsA2:{tab:"reading",newsLevel:"A2"},newsB1:{tab:"reading",newsLevel:"B1"},
  newsB2:{tab:"reading",newsLevel:"B2"},news65:{tab:"reading",newsLevel:"Band 6.5+"},
  iListen:{tab:"listening",idx:0},iRead:{tab:"reading",idx:0},
  iWrite1:{tab:"writing",task:1,idx:0},iWrite2:{tab:"writing",task:2,idx:0},
  iSpeak1:{tab:"speaking",topic:0,part:1},iSpeak2:{tab:"speaking",topic:0,part:2},iSpeak3:{tab:"speaking",topic:0,part:3},
  grammar:{page:"grammar"},cam:{page:"ielts",anchor:"camShelf"}};
function stageTasks(n,ev){
  ev=ev||evidence();
  function T(skill,label,cur,goal,act){return{skill:skill,label:label,cur:Math.round(cur),goal:goal,act:act,done:cur>=goal};}
  var dictAvgCur=ev.dictCount>=5?ev.dictAvg:0;
  function newsGoodFrom(level){ /* bài mức cao hơn cũng tính cho mức thấp */
    var idx=NEWS_LEVELS.indexOf(level);
    return NEWS_LEVELS.reduce(function(s,lv,i){
      return i>=idx?s+((ev.newsBy[lv]||{}).good||0):s;
    },0);
  }
  if(n===1)return[
    T("Listening","Video Everyday Activities",ev.everyday,10,ACT.listen),
    T("Listening","Video Podcast A2→B1",ev.podcast,10,ACT.listen),
    T("Listening","Câu dictation khác nhau",ev.dictCount,10,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,70,ACT.listen),
    T("Từ vựng","Cụm từ đã hiểu",ev.understood,20,ACT.flash),
    T("Từ vựng","Cụm từ làm chủ",ev.mastered,8,ACT.flash),
    T("Reading","Bài báo B1 đạt ≥60%",newsGoodFrom("B1"),2,ACT.newsB1),
    T("Ngữ pháp","Bài ngữ pháp nền đã qua",ev.grammarDone,5,ACT.grammar),
    T("Speaking","Câu shadowing khác nhau (nói theo mẫu)",ev.shadowUnique,15,ACT.listen),
    T("Listening","IELTS Listening Part 1 đạt ≥60%",ev.listenP12.good,1,ACT.iListen),
    T("Writing","Câu dịch đã chấm",ev.transTotal,30,ACT.trans)];
  if(n===2)return[
    T("Listening","Video Everyday Activities",ev.everyday,30,ACT.listen),
    T("Listening","Video Podcast A2→B1",ev.podcast,30,ACT.listen),
    T("Listening","Câu dictation khác nhau",ev.dictCount,30,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,75,ACT.listen),
    T("Từ vựng","Cụm từ làm chủ",ev.mastered,18,ACT.flash),
    T("Từ vựng","Cụm thuộc bền (ôn ≥2 ngày)",ev.durable,8,ACT.flash),
    T("Reading","Bài báo B1 đạt ≥60%",newsGoodFrom("B1"),4,ACT.newsB1),
    T("Ngữ pháp","Bài ngữ pháp nền đã qua",ev.grammarDone,13,ACT.grammar),
    T("Reading","IELTS Reading đạt ≥60%",ev.read.good,1,ACT.iRead),
    T("Speaking","Câu shadowing khác nhau (nói theo mẫu)",ev.shadowUnique,40,ACT.listen),
    T("Writing","Câu dịch đã chấm",ev.transTotal,80,ACT.trans)];
  if(n===3)return[
    T("Listening","Video Everyday Activities",ev.everyday,50,ACT.listen),
    T("Listening","Video Podcast A2→B1",ev.podcast,50,ACT.listen),
    T("Listening","Câu dictation khác nhau",ev.dictCount,50,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,80,ACT.listen),
    T("Từ vựng","Cụm từ làm chủ",ev.mastered,28,ACT.flash),
    T("Từ vựng","Cụm thuộc bền (ôn ≥2 ngày)",ev.durable,16,ACT.flash),
    T("Reading","Bài báo B1 đạt ≥60%",newsGoodFrom("B1"),6,ACT.newsB1),
    T("Listening","IELTS Listening Part 1–2 đạt ≥60%",ev.listenP12.good,2,ACT.iListen),
    T("Reading","IELTS Reading đạt ≥60%",ev.read.good,1,ACT.iRead),
    T("Writing","Bài viết ≥50 từ",ev.wCount,10,ACT.write),
    T("Speaking","Speaking Part 1 (chủ đề)",ev.sp1,5,ACT.iSpeak1),
    T("Writing","Câu dịch đã chấm",ev.transTotal,140,ACT.trans)];
  if(n===4)return[
    T("Listening","Video Everyday Activities",ev.everyday,66,ACT.listen),
    T("Listening","Video Podcast A2→B1",ev.podcast,75,ACT.listen),
    T("Listening","Câu dictation khác nhau",ev.dictCount,70,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,82,ACT.listen),
    T("Từ vựng","Cụm từ làm chủ",ev.mastered,34,ACT.flash),
    T("Từ vựng","Cụm thuộc bền (ôn ≥2 ngày)",ev.durable,24,ACT.flash),
    T("Reading","Bài báo B2 đạt ≥60%",ev.newsBy["B2"].good,2,ACT.newsB2),
    T("Listening","IELTS Listening đạt ≥60% (bài)",ev.listen.good,4,ACT.iListen),
    T("Reading","IELTS Reading đạt ≥60%",ev.read.good,2,ACT.iRead),
    T("Writing","Bài viết ≥50 từ",ev.wCount,16,ACT.write),
    T("Writing","Writing Task 2 ≥150 từ",ev.task2,3,ACT.iWrite2),
    T("Speaking","Speaking Part 2 (chủ đề)",ev.sp2,3,ACT.iSpeak2),
    T("Writing","Câu dịch đã chấm",ev.transTotal,200,ACT.trans)];
  if(n===5)return[
    T("Listening","Video Podcast A2→B1",ev.podcast,100,ACT.listen),
    T("Listening","Câu dictation khác nhau",ev.dictCount,90,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,85,ACT.listen),
    T("Từ vựng","Tổng cụm trong kho (thêm từ mới)",ev.words,50,ACT.flash),
    T("Từ vựng","Cụm thuộc bền (ôn ≥2 ngày)",ev.durable,30,ACT.flash),
    T("Reading","Bài báo B2 đạt ≥60%",ev.newsBy["B2"].good,4,ACT.newsB2),
    T("Listening","IELTS Listening Part 3–4 đạt ≥60%",ev.listenP34.good,2,ACT.iListen),
    T("Reading","IELTS Reading đạt ≥60%",ev.read.good,3,ACT.iRead),
    T("Writing","Bài viết ≥50 từ",ev.wCount,22,ACT.write),
    T("Writing","Task 1 ≥100 từ / Task 2 ≥150 từ",Math.min(ev.task1,2)+Math.min(ev.task2,4),6,ACT.iWrite2),
    T("Speaking","Speaking Part 2 (chủ đề)",ev.sp2,5,ACT.iSpeak2),
    T("Speaking","Speaking Part 3 (chủ đề)",ev.sp3,2,ACT.iSpeak3),
    T("IELTS","Test Cambridge đã làm",ev.camTotal,4,ACT.cam)];
  if(n===6)return[
    T("Listening","Câu dictation khác nhau",ev.dictCount,110,ACT.listen),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,87,ACT.listen),
    T("Từ vựng","Tổng cụm trong kho",ev.words,60,ACT.flash),
    T("Từ vựng","Cụm thuộc bền (ôn ≥2 ngày)",ev.durable,34,ACT.flash),
    T("Reading","Bài báo Band 6.5+ đạt ≥60%",ev.newsBy["Band 6.5+"].good,2,ACT.news65),
    T("Listening","IELTS Listening đạt ≥60% (bài)",ev.listen.good,6,ACT.iListen),
    T("Reading","IELTS Reading TB điểm cao nhất (%)",ev.read.count>=3?ev.read.avg:0,70,ACT.iRead),
    T("Writing","Bài viết ≥50 từ",ev.wCount,30,ACT.write),
    T("Writing","Bài viết ≥250 từ",ev.long250,4,ACT.iWrite2),
    T("Speaking","Speaking Part 3 (chủ đề)",ev.sp3,4,ACT.iSpeak3),
    T("IELTS","Test Cambridge đã làm",ev.camTotal,12,ACT.cam)];
  if(n===7)return[
    T("IELTS","Test Cambridge đã làm",ev.camTotal,24,ACT.cam),
    T("IELTS","Cambridge mỗi kỹ năng (test thấp nhất)",ev.camMin,4,ACT.cam),
    T("Reading","Bài báo Band 6.5+ đạt ≥60%",ev.newsBy["Band 6.5+"].good,4,ACT.news65),
    T("Listening","IELTS Listening TB điểm cao nhất (%)",ev.listen.count>=6?ev.listen.avg:0,75,ACT.iListen),
    T("Reading","IELTS Reading TB điểm cao nhất (%)",ev.read.count>=3?ev.read.avg:0,75,ACT.iRead),
    T("Writing","Bài viết ≥50 từ",ev.wCount,36,ACT.write),
    T("Speaking","Buổi nói / ghi âm",Math.max(ev.speakLog,ev.sp1+ev.sp2+ev.sp3),20,ACT.iSpeak3),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,88,ACT.listen)];
  var rd=readiness(ev);
  return[
    T("IELTS","Test Cambridge đã làm",ev.camTotal,32,ACT.cam),
    T("IELTS","Cambridge mỗi kỹ năng (test thấp nhất)",ev.camMin,6,ACT.cam),
    T("IELTS","Mức sẵn sàng Band 6.5 tổng (%)",rd.overall,80,{page:"home"}),
    T("Listening","IELTS Listening TB điểm cao nhất (%)",ev.listen.count>=6?ev.listen.avg:0,80,ACT.iListen),
    T("Reading","Đọc báo TB điểm cao nhất (%)",ev.newsScored>=12?ev.newsAvg:0,75,ACT.news65),
    T("Writing","Bài viết ≥50 từ",ev.wCount,42,ACT.write),
    T("Speaking","Buổi nói / ghi âm",Math.max(ev.speakLog,ev.sp1+ev.sp2+ev.sp3),26,ACT.iSpeak3),
    T("Listening","Dictation TB 10 câu gần nhất (%)",dictAvgCur,90,ACT.listen)];
}
function currentStage(){
  var p=ensureProgress(),n=1;
  while(n<=8&&p.gate[n]&&p.gate[n].passed)n++;
  return Math.min(n,8);
}
function allStagesPassed(){
  var p=ensureProgress();
  return !!(p.gate[8]&&p.gate[8].passed);
}
function stageInfo(){
  var ev=evidence(),stage=currentStage();
  var tasks=stageTasks(stage,ev);
  var done=tasks.filter(function(t){return t.done;}).length;
  var gate=ensureProgress().gate[stage]||null;
  return{stage:stage,meta:PROG_STAGES[stage-1],tasks:tasks,doneTasks:done,totalTasks:tasks.length,
    pct:tasks.length?Math.round(done/tasks.length*100):0,ev:ev,gate:gate,
    tasksDone:done>=tasks.length,finished:allStagesPassed()};
}
/* ----- Lịch học kỳ Học viện Ngân hàng -----
   Năm nhất: Kỳ 1 tháng 9–đầu tháng 1, Kỳ 2 đầu tháng 1–tháng 6.
   Từ năm hai: kỳ lẻ tháng 8–12, kỳ chẵn đầu tháng 1–tháng 6. Kỳ 5 = sẵn sàng thi, Kỳ 6 = thi/dự phòng. */
function semesterMeta(sem,startYear){
  var y=startYear;
  var map={
    1:{months:"09/"+y+" – đầu 01/"+(y+1),code:"A2→B1",focus:"Everyday Activities (A1–A2), hết bài + đậu test thì lên Podcast A2 + từ vựng hình ảnh + đọc báo B1 hằng ngày (A1/A2 chỉ là mức dễ tùy chọn)",milestone:"Chặng 1–2",expectStage:2,minStage:1},
    2:{months:"đầu 01 – 06/"+(y+1),code:"B1",focus:"Hoàn thành Everyday · Podcast A2→B1 · dictation ≥80% · báo B1 · Speaking Part 1",milestone:"Chặng 3",expectStage:3,minStage:2},
    3:{months:"08 – 12/"+(y+1),code:"B1→B2",focus:"IELTS Listening Part 1–3 · Reading/Writing/Speaking theo chủ đề · báo B1/B2",milestone:"Chặng 4–5",expectStage:5,minStage:3},
    4:{months:"đầu 01 – 06/"+(y+2),code:"6.0–6.5",focus:"Listening Part 4 · Writing Task 1+2 trọn bài · Speaking Part 2–3 · đề Cambridge bấm giờ",milestone:"Chặng 6",expectStage:6,minStage:5},
    5:{months:"08 – 12/"+(y+2),code:"Thi thử",focus:"Luyện đề Cambridge đều · thi thử · vá kỹ năng yếu · sẵn sàng đăng ký thi",milestone:"Chặng 7",expectStage:7,minStage:6},
    6:{months:"đầu 01 – 06/"+(y+3),code:"Thi thật",focus:"Thi thật + dự phòng thi lại nếu cần",milestone:"Chặng 8",expectStage:8,minStage:7}
  };
  return map[sem];
}
function autoSemester(now){
  var p=ensureProgress(),y=p.startYear;
  var m=(now.getFullYear()-y)*12+(now.getMonth()+1-9); /* tháng kể từ 09/năm nhập học */
  if(m<0)return{sem:1,note:"sắp bắt đầu"};
  if(m<=3)return{sem:1,note:""};
  if(m<=9)return{sem:2,note:""};
  if(m===10)return{sem:3,note:"nghỉ hè → Kỳ 3"};
  if(m<=15)return{sem:3,note:""};
  if(m<=21)return{sem:4,note:""};
  if(m===22)return{sem:5,note:"nghỉ hè → Kỳ 5"};
  if(m<=27)return{sem:5,note:""};
  return{sem:6,note:m>33?"đã qua Kỳ 6":""};
}
function semesterInfo(){
  var p=ensureProgress(),now=new Date(),auto=autoSemester(now);
  var sem=p.semesterOverride||auto.sem;
  var ky5Start=new Date(p.startYear+2,7,1); /* 01/08 năm ba */
  var monthsLeft=Math.max(0,(ky5Start.getFullYear()-now.getFullYear())*12+(ky5Start.getMonth()-now.getMonth()));
  var weeksLeft=Math.max(0,Math.ceil((ky5Start-now)/(7*86400000)));
  return{sem:sem,autoSem:auto.sem,autoNote:auto.note,manual:!!p.semesterOverride,
    meta:semesterMeta(sem,p.startYear),monthsLeft:monthsLeft,weeksLeft:weeksLeft,
    ky5Label:"08/"+(p.startYear+2),startYear:p.startYear};
}

/* ================= KỶ LUẬT HẰNG NGÀY =================
   Chuỗi ngày chỉ tính khi đủ khẩu phần theo giai đoạn: Everyday Activities
   (2 video + dictation/shadowing + 1 bài báo + 1 IELTS luân phiên), từ
   Podcast A2 thêm 1 video Podcast mỗi ngày. Mở web / chơi game không tính chuỗi. */
var RATION_KEYS=["videos","podcast","dict","news","ielts"];
function rationKeysV4(){
  return podRationCode()?["videos","podcast","dict","news","ielts"]
                        :["videos","dict","news","ielts"];
}
function rationKeysNow(){
  return podRationCode()?["videos","podcast","dict","news","grammar","ielts"]
                        :["videos","dict","news","grammar","ielts"];
}
function rationLabel(key){
  return{videos:"2 video Everyday",podcast:"1 Podcast "+(podRationCode()||"A2"),
    dict:"Dictation + Shadowing",news:"1 bài báo · Reading",grammar:"1 bài ngữ pháp nền",
    ielts:"1 nhiệm vụ IELTS"}[key]||key;
}
function ensureDiscipline(){
  var p=ensureProgress();
  if(!p.freezeUsed||typeof p.freezeUsed!=="object")p.freezeUsed={};
  if(typeof p.commitDays!=="number"||p.commitDays<3||p.commitDays>7)p.commitDays=6;
  if(!p.remind||typeof p.remind!=="object")p.remind={on:false,time:"20:00"};
  if(typeof p.remind.time!=="string"||!/^\d{2}:\d{2}$/.test(p.remind.time))p.remind.time="20:00";
  if(!p.rationV2From)p.rationV2From=todayKey();
  if(!p.rationV3From)p.rationV3From=todayKey();
  if(!p.rationV4From)p.rationV4From=todayKey();
  if(!p.rationV5From)p.rationV5From=todayKey();
  if(!Array.isArray(p.ieltsLog))p.ieltsLog=[];
  return p;
}
function dateKeyOf(d){return todayKey(d);}
function addDaysKey(key,n){
  var parts=key.split("-"),d=new Date(+parts[0],+parts[1]-1,+parts[2]);
  d.setDate(d.getDate()+n);return todayKey(d);
}
function dayRation(key){
  var p=ensureDiscipline(),doneMap={};
  if(key===todayKey()){
    try{doneMap=dailyEffective();}catch(e){doneMap={};}
  }else{
    var plan=(S.daily||{})[key];
    var done=(plan&&plan.done)||{};
    ["videos","book","podcast","dict","news","grammar","ielts"].forEach(function(k){doneMap[k]=!!done[k];});
    if(!doneMap.grammar)doneMap.grammar=ensureGrammar().log.some(function(x){return x.date===key;});
    if(!doneMap.ielts&&plan&&plan.ielts&&plan.ielts.itemId){
      doneMap.ielts=(ensureDiscipline().ieltsLog||[]).some(function(x){
        return x.date===key&&x.itemId===plan.ielts.itemId;
      });
    }
    if(!doneMap.dict)doneMap.dict=extCompletedOn(key);
    if(!doneMap.news){
      var rd=ensureIelts().news.readDates||{};
      doneMap.news=Object.keys(rd).some(function(id){return rd[id]===key;});
    }
  }
  /* Ngày cũ giữ tiêu chí cũ để không mất chuỗi; khẩu phần theo giai đoạn
     được lưu trong plan của từng ngày (rationKeys). */
  var planKeys=(S.daily||{})[key]&&(S.daily[key].rationKeys);
  var keys=Array.isArray(planKeys)&&planKeys.length?planKeys
    :key>=p.rationV5From?rationKeysNow()
    :key>=p.rationV4From?rationKeysV4()
    :key>=p.rationV3From?RATION_KEYS
    :key>=p.rationV2From?["videos","podcast","dict","news"]:["videos","book","podcast","dict"];
  var doneCount=keys.filter(function(k){return doneMap[k];}).length;
  return{key:key,doneMap:doneMap,done:doneCount,total:keys.length,
    pct:Math.round(doneCount/keys.length*100),complete:doneCount>=keys.length,
    missing:keys.filter(function(k){return !doneMap[k];})};
}
function rationCompleteToday(){return dayRation(todayKey()).complete;}
function isFrozenDay(key){
  var p=ensureDiscipline();
  return Object.keys(p.freezeUsed).some(function(m){return p.freezeUsed[m]===key;});
}
function freezeLeftThisMonth(){
  var p=ensureDiscipline(),m=todayKey().slice(0,7);
  return p.freezeUsed[m]?0:1;
}
function useFreeze(key){
  var p=ensureDiscipline(),m=key.slice(0,7);
  if(p.freezeUsed[m]){toast("Tháng này đã dùng đóng băng chuỗi rồi.");return false;}
  if(dayRation(key).complete){toast("Ngày này đã đủ khẩu phần, không cần đóng băng.");return false;}
  p.freezeUsed[m]=key;save();
  toast("🧊 Đã đóng băng chuỗi cho "+key.split("-").reverse().join("/")+". Mai học đủ để nối chuỗi nhé!");
  return true;
}
function rationStreak(){
  var today=todayKey(),n=0,key=today,frozenBridge=0;
  if(!dayRation(today).complete&&!isFrozenDay(today))key=addDaysKey(today,-1);
  for(var i=0;i<1500;i++){
    if(dayRation(key).complete){n++;frozenBridge=0;}
    else if(isFrozenDay(key)&&frozenBridge<1){frozenBridge++;}
    else break;
    key=addDaysKey(key,-1);
  }
  return n;
}
function longestRationStreak(){
  var keys=Object.keys(S.daily||{}).sort();
  if(!keys.length)return rationStreak();
  var start=keys[0],today=todayKey(),best=0,run=0,frozenBridge=0,key=start;
  for(var i=0;i<2200&&key<=today;i++){
    if(dayRation(key).complete){run++;frozenBridge=0;if(run>best)best=run;}
    else if(isFrozenDay(key)&&run>0&&frozenBridge<1){frozenBridge++;}
    else{run=0;frozenBridge=0;}
    key=addDaysKey(key,1);
  }
  return Math.max(best,rationStreak());
}
function studyHours(ev){
  var pomoTotal=0;
  Object.keys(S.pomo||{}).forEach(function(d){pomoTotal+=S.pomo[d]||0;});
  var minutes=pomoTotal*25+(ev?ev.dailyFull:0)*60;
  return{hours:Math.round(minutes/60*10)/10,pomo:pomoTotal};
}
function weekBounds(){
  var now=new Date(),day=(now.getDay()+6)%7; /* Thứ 2 = 0 */
  var mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-day);
  return{mon:todayKey(mon),sun:addDaysKey(todayKey(mon),6)};
}
function countFullDays(fromKey,toKey){
  var n=0,key=fromKey;
  for(var i=0;i<400&&key<=toKey;i++){
    if(dayRation(key).complete)n++;
    key=addDaysKey(key,1);
  }
  return n;
}
function weeklySummary(ev){
  var p=ensureDiscipline(),wb=weekBounds(),today=todayKey();
  var full=countFullDays(wb.mon,today);
  var last14From=addDaysKey(today,-13);
  var full14=countFullDays(last14From,today);
  var firstKey=Object.keys(S.daily||{}).sort()[0]||today;
  var trackedFrom=firstKey>last14From?firstKey:last14From;
  var trackedDays=0,k=trackedFrom;
  for(var i=0;i<20&&k<=today;i++){trackedDays++;k=addDaysKey(k,1);}
  var expected14=trackedDays>=7?Math.round(p.commitDays*trackedDays/7):0;
  var behind14=Math.max(0,expected14-full14);
  var daysLeftWeek=0,k2=today;
  for(var j=0;j<8&&k2<=wb.sun;j++){daysLeftWeek++;k2=addDaysKey(k2,1);}
  var needWeek=Math.max(0,p.commitDays-full);
  var makeupWeek=Math.min(needWeek,daysLeftWeek);
  var carryWeek=needWeek-makeupWeek;
  var rd=readiness(ev);
  return{mon:wb.mon,sun:wb.sun,full:full,commit:p.commitDays,
    full14:full14,expected14:expected14,behind14:behind14,
    daysLeftWeek:daysLeftWeek,makeupWeek:makeupWeek,carryWeek:carryWeek,
    weak:rd.weak,overall:rd.overall};
}
function weeklyReportText(){
  var si=stageInfo(),sem=semesterInfo(),ws=weeklySummary(si.ev),r=dayRation(todayKey());
  var iw=ieltsWeeklyProgress(),todayIelts=ensureDailyPlan().ielts;
  var missing=si.tasks.filter(function(t){return !t.done;}).slice(0,3)
    .map(function(t){return t.label+" "+t.cur+"/"+t.goal;}).join("; ");
  return[
    "Báo cáo tuần IELTS của Linh",
    "Kỳ "+sem.sem+" ("+sem.meta.months+") · còn ~"+sem.monthsLeft+" tháng tới Kỳ 5 ("+sem.ky5Label+")",
    "Chặng "+si.stage+"/8 · "+si.meta.code+" "+si.meta.name+" · nhiệm vụ bắt buộc "+si.doneTasks+"/"+si.totalTasks,
    "Tuần này: "+ws.full+"/"+ws.commit+" ngày đủ khẩu phần · chuỗi "+rationStreak()+" ngày (dài nhất "+longestRationStreak()+")",
    "Hôm nay: khẩu phần "+r.done+"/"+r.total+" ("+r.pct+"%)"+(r.missing.length?" · còn thiếu: "+r.missing.map(rationLabel).join(", "):" · đã đủ"),
    (function(){var ew=extWeeklySummary();return "Dictation & shadowing trong web tuần này: "+ew.dict+" câu dictation · "+ew.shadow+" câu shadowing · "+ew.lessons+" bài hoàn thành đủ cả hai"+(ew.accuracy!=null?" · độ chính xác dictation TB "+ew.accuracy+"%":"");})(),
    "Nhiệm vụ IELTS hôm nay: "+(todayIelts?todayIelts.title:"—")+" · "+(r.doneMap.ielts?"✓ đã hoàn thành":"chưa hoàn thành"),
    swUnlocked()
      ? "Nhiệm vụ IELTS tuần này (Kỳ "+sem.sem+"): Listening "+iw.listening.done+"/"+iw.listening.goal+" · Speaking "+iw.speaking.done+"/"+iw.speaking.goal+" · Writing "+iw.writing.done+"/"+iw.writing.goal+" · Reading "+iw.reading.done+"/"+iw.reading.goal
      : "Nhiệm vụ tuần này (giai đoạn nền A2): Listening "+iw.listening.done+"/"+iw.listening.goal+" · Reading "+iw.reading.done+"/"+iw.reading.goal+" · Ngữ pháp "+iw.grammar.done+"/"+iw.grammar.goal+" · Speaking/Writing khóa tới khi nghe hết A2 và đậu test lên B1",
    "Mức sẵn sàng Band 6.5: "+ws.overall+"% · yếu nhất: "+ws.weak.name+" "+ws.weak.pct+"%",
    "Còn thiếu để qua chặng: "+(missing||"đủ nhiệm vụ, chờ bài kiểm tra chặng"),
    "XP động lực: "+S.xp+" (không tính lên chặng)"
  ].join("\n");
}
var remindTimer=null;
function checkReminder(){
  var p=ensureDiscipline();
  if(!p.remind.on)return;
  var now=new Date();
  var hhmm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
  if(hhmm<p.remind.time)return;
  if(p.lastRemind===todayKey())return;
  if(rationCompleteToday())return;
  p.lastRemind=todayKey();save();
  var r=dayRation(todayKey());
  var msg="⏰ Tới giờ học rồi Linh — khẩu phần hôm nay còn thiếu: "+r.missing.map(rationLabel).join(", ")+".";
  toast(msg);
  if("Notification" in window&&Notification.permission==="granted"){
    try{new Notification("IELTS QUEST PRO",{body:msg});}catch(e){}
  }
}
function startReminderLoop(){
  if(remindTimer)clearInterval(remindTimer);
  checkReminder();
  remindTimer=setInterval(checkReminder,30000);
}

/* ----- Bài kiểm tra chặng: nghe điền từ · từ hình ảnh · đọc hiểu · dịch · viết/nói ngắn ----- */
var gateState=null,progActs=[];
function gateRng(seed){
  var a=seed>>>0;
  return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
}
function gateShuffle(arr,rng){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){var j=Math.floor(rng()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}
function gateQuestions(stage){
  var p=ensureProgress(),attempts=(p.gate[stage]&&p.gate[stage].attempts)||0;
  var rng=gateRng(stage*7919+attempts*104729+13);
  var qs=[];
  /* Listening: nghe câu, điền từ còn thiếu */
  var pool=gateShuffle(dictPool(),rng);
  for(var li=0;li<2;li++){
    var sent=pool[li%pool.length];
    var words=sent.en.replace(/[.,!?]/g,"").split(/\s+/);
    var cand=words.map(function(w,i){return{w:w,i:i};}).filter(function(x){return x.i>0&&x.w.length>=4;});
    var blank=cand.length?cand[Math.floor(rng()*cand.length)]:{w:words[words.length-1],i:words.length-1};
    var shown=words.map(function(w,i){return i===blank.i?"___":w;}).join(" ");
    qs.push({skill:"Listening",type:"listen",title:"Nghe câu và điền từ còn thiếu",
      prompt:shown,say:sent.en,answer:blank.w.toLowerCase()});
  }
  /* Từ vựng hình ảnh */
  var vpool=gateShuffle(allWords().filter(function(w){return (w.photoKey||w.hasImg||w.picUrl)&&wordIsConcrete(w);}),rng);
  for(var vi=0;vi<2&&vpool.length>=4;vi++){
    var target=vpool[vi*4%vpool.length];
    var opts=gateShuffle([target].concat(vpool.filter(function(w){return w.id!==target.id;}).slice(0,3)),rng);
    qs.push({skill:"Từ vựng",type:"vocab",title:"Nhìn hình thật, chọn cụm từ đúng",word:target,
      options:opts.map(function(w){return w.word;}),answer:opts.indexOf(target)});
  }
  /* Reading: bài báo theo trình độ chặng */
  var lvMap=["B1","B1","B1","B2","B2","B2","Band 6.5+","Band 6.5+"];
  var arts=NEWS_ARTICLES.filter(function(a){return a.level===lvMap[stage-1];});
  var art=arts[Math.floor(rng()*arts.length)]||NEWS_ARTICLES[0];
  var artQs=gateShuffle(art.qs,rng).slice(0,2);
  artQs.forEach(function(q,qi){
    qs.push({skill:"Reading",type:"reading",title:"Đọc hiểu · "+art.title+" ("+art.level+")",
      excerpt:qi===0?art.paras.slice(0,2).join("\n\n"):"",prompt:q.q,
      options:q.type==="mc"?q.opts:null,answer:q.type==="mc"?q.a:q.a,fill:q.type==="fill"});
  });
  /* Dịch câu */
  var tlv=stage<=2?"A2":stage<=4?"B1":"B2";
  var tpool=gateShuffle(TRANS[tlv],rng);
  for(var ti=0;ti<2;ti++){
    var item=tpool[ti%tpool.length];
    var distract=gateShuffle(tpool.filter(function(x){return x!==item;}),rng).slice(0,2).map(function(x){return x[1];});
    var topts=gateShuffle([item[1]].concat(distract),rng);
    qs.push({skill:"Writing",type:"trans",title:"Dịch câu ("+tlv+") — chọn bản dịch đúng",
      prompt:item[0],options:topts,answer:topts.indexOf(item[1])});
  }
  if(!swUnlocked()){
    var gpool=gateShuffle(GRAMMAR_LESSONS.slice(0,Math.min(GRAMMAR_LESSONS.length,3+stage*2)),rng);
    for(var gi=0;gi<2&&gi<gpool.length;gi++){
      var gl2=gpool[gi],gq=gl2.qs[gi%gl2.qs.length];
      if(gq.t==="mc")qs.push({skill:"Ngữ pháp",type:"grammar",title:"Ngữ pháp · "+gl2.title,
        prompt:gq.q,options:gq.opts,answer:gq.a});
      else if(gq.t==="fill")qs.push({skill:"Ngữ pháp",type:"grammar",title:"Ngữ pháp · "+gl2.title,
        prompt:gq.q,answer:gq.a,fill:true});
      else qs.push({skill:"Ngữ pháp",type:"grammar",title:"Ngữ pháp · "+gl2.title,
        prompt:"Sắp xếp thành câu đúng: "+gq.words.join(" / "),answer:[gq.a],fill:true});
    }
    return qs;
  }
  /* Viết ngắn */
  var wtopics=["your daily routine and study habits","learning English at university","a healthy lifestyle for students",
    "technology in education","protecting the environment in your city","your plans after graduation"];
  var targetWord=vpool.length?vpool[8%vpool.length]:allWords()[0];
  qs.push({skill:"Writing",type:"write",title:"Viết ngắn 3–5 câu",
    prompt:"Write 3–5 sentences about "+wtopics[(stage-1)%wtopics.length]+". Use the phrase: “"+targetWord.word+"”.",
    target:targetWord.word});
  /* Nói ngắn */
  var sp=SPEAKING[stage>=5?"p2":"p1"];
  var sq=sp[Math.floor(rng()*sp.length)];
  qs.push({skill:"Speaking",type:"speak",title:"Nói ngắn 30–60 giây rồi ghi lại nội dung đã nói",
    prompt:sq.q,target:(sq.hints&&sq.hints[0])||""});
  return qs;
}
function gateScore(q,ans){
  if(q.type==="listen"){
    var user=dictUnits(ans||"").map(function(u){return u.norm;}).join(" ");
    var ok=dictUnits(q.answer).map(function(u){return u.norm;}).join(" ");
    return user&&user===ok?10:0;
  }
  if(q.type==="vocab"||q.type==="trans")return ans===q.answer?10:0;
  if(q.type==="grammar"){
    if(q.fill)return ieltsFillOk({a:q.answer},ans)?10:0;
    return ans===q.answer?10:0;
  }
  if(q.type==="reading"){
    if(q.fill)return ieltsFillOk({a:q.answer},ans)?10:0;
    return ans===q.answer?10:0;
  }
  if(q.type==="write"||q.type==="speak"){
    var text=String(ans||"").trim();
    var n=text?text.split(/\s+/).length:0,pts=0;
    if(n>=(q.type==="write"?25:20))pts+=4;
    if(n>=(q.type==="write"?45:40))pts+=2;
    if(q.target&&text.toLowerCase().indexOf(q.target.toLowerCase())>=0)pts+=2;
    var sents=text.split(/[.!?]+/).filter(function(s){return s.trim().length>2;}).length;
    if(sents>=2)pts+=1;
    if(q.type==="write"&&!checkErrors(text).length&&n>=20)pts+=1;
    if(q.type==="speak"&&sents>=3)pts+=1;
    return Math.min(10,pts);
  }
  return 0;
}
function startGate(){
  var si=stageInfo();
  if(si.finished){toast("Bạn đã qua cả 8 chặng kiểm chứng rồi!");return;}
  if(!si.tasksDone){
    toast("Chưa mở kiểm tra chặng: còn thiếu "+(si.totalTasks-si.doneTasks)+" nhiệm vụ bắt buộc.");
    return;
  }
  gateState={stage:si.stage,qs:gateQuestions(si.stage),answers:{},result:null};
  renderHome();
  setTimeout(function(){var el=$("gatePanel");if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},80);
}
function submitGate(){
  if(!gateState||gateState.result)return;
  var stage=gateState.stage,si=stageInfo();
  gateState.qs.forEach(function(q,i){
    if(q.type==="listen"||q.fill||q.type==="write"||q.type==="speak"){
      var inp=$("gateIn"+i);gateState.answers[i]=inp?inp.value:"";
    }
  });
  var perSkill={},total=0,max=gateState.qs.length*10;
  gateState.qs.forEach(function(q,i){
    var pts=gateScore(q,gateState.answers[i]);
    q.pts=pts;total+=pts;
    if(!perSkill[q.skill])perSkill[q.skill]={pts:0,max:0};
    perSkill[q.skill].pts+=pts;perSkill[q.skill].max+=10;
  });
  var pct=Math.round(total/max*100);
  var weak=Object.keys(perSkill).filter(function(s){return perSkill[s].pts/perSkill[s].max<0.7;});
  var pass=pct>=PROG_STAGES[stage-1].pass&&si.tasksDone&&si.stage===stage;
  var p=ensureProgress();
  var rec=p.gate[stage]||{attempts:0,best:0};
  rec.attempts=(rec.attempts||0)+1;rec.best=Math.max(rec.best||0,pct);rec.last=pct;
  rec.weak=weak;rec.date=todayKey();
  if(pass){rec.passed=true;rec.passedDate=todayKey();}
  p.gate[stage]=rec;save();
  gateState.result={pct:pct,pass:pass,weak:weak,perSkill:perSkill};
  if(pass){
    confettiBurst(true);
    addXP(30,"🏆 Qua bài kiểm tra Chặng "+stage+" ("+pct+"%) — lên Chặng "+Math.min(stage+1,8)+"!",
      {kind:"once",key:"gate-pass-"+stage});
  }else{
    toast("Kiểm tra chặng: "+pct+"% — chưa đạt ngưỡng "+PROG_STAGES[stage-1].pass+"%. Ôn phần yếu rồi thử lại nhé.");
  }
  renderHome();
  setTimeout(function(){var el=$("gatePanel");if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},80);
}
function progGo(act){
  if(!act)return;
  if(act.page){
    go(act.page);
    if(act.anchor)setTimeout(function(){var el=$(act.anchor);if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},140);
    return;
  }
  if(act.tab){
    if((act.tab==="speaking"||act.tab==="writing")&&!swUnlocked()){
      ieltsState.tab=act.tab;go("ielts");scrollToId("ieltsExercise");
      toast("🔒 "+(act.tab==="speaking"?"Speaking":"Writing")+" IELTS "+swLockLabel().replace("🔒 ","")+". "+swLockCondition());
      return;
    }
    go("ielts");
    if(act.tab==="listening"){ieltsState.listenIdx=act.idx||0;ieltsState.listenChecked=false;ieltsState.listenAnswers={};}
    if(act.tab==="reading"){
      if(act.newsLevel){
        ieltsState.newsLevel=act.newsLevel;
        var first=NEWS_ARTICLES.filter(function(a){return a.level===act.newsLevel&&!ensureIelts().news.done[a.id];})[0]||
          NEWS_ARTICLES.filter(function(a){return a.level===act.newsLevel;})[0];
        if(first)openNewsArticle(first.id);
      }else{ieltsState.readIdx=act.idx||0;ieltsState.readChecked=false;ieltsState.readAnswers={};}
    }
    if(act.tab==="writing"){ieltsState.writeTask=act.task||2;ieltsState.writeIdx=act.idx||0;}
    if(act.tab==="speaking"){ieltsState.speakTopic=act.topic||0;ieltsState.speakPart=act.part||1;ieltsState.showSample=false;}
    ieltsState.tab=act.tab;
    renderIelts();
    setTimeout(function(){
      var el=(act.newsLevel&&$("newsReader"))||$("ieltsExercise");
      if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
    },90);
  }
}
function actBtn(act,label,cls){
  progActs.push(act);
  return "<button class='"+(cls||"btn small terra")+"' data-prog-act='"+(progActs.length-1)+"'>"+label+"</button>";
}
var SKILL_ICON={"Listening":"🎧","Reading":"📖","Writing":"✍️","Speaking":"🎤","Ngữ pháp":"📘","Từ vựng":"🖼️","IELTS":"🎯"};
var SKILL_SOFT={"Listening":"#DDF0FB","Reading":"#D8F3F1","Writing":"#FDE3EE","Speaking":"#DFF3E2","Ngữ pháp":"#DFF3E2","Từ vựng":"#ECE8FB","IELTS":"#FBE7D8"};

function calendarHtml(){
  var now=new Date(),y=now.getFullYear(),m=now.getMonth();
  var first=new Date(y,m,1),daysInMonth=new Date(y,m+1,0).getDate();
  var lead=(first.getDay()+6)%7,today=todayKey();
  var startKey=Object.keys(S.daily||{}).sort()[0]||today;
  var cells="";
  ["T2","T3","T4","T5","T6","T7","CN"].forEach(function(d){
    cells+="<span style='text-align:center;font-family:\"Space Mono\",monospace;font-size:11px;font-weight:700;color:var(--ink2)'>"+d+"</span>";
  });
  for(var i=0;i<lead;i++)cells+="<span></span>";
  for(var d=1;d<=daysInMonth;d++){
    var key=y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
    var bg="#fff",label=String(d),title=key.split("-").reverse().join("/");
    if(key>today){bg="#F6EBD8";title+=" · sắp tới";}
    else if(isFrozenDay(key)){bg="#BFE0F2";label="🧊";title+=" · đóng băng chuỗi";}
    else{
      var r=dayRation(key);
      if(r.complete){bg="#4CAF6D";label="✓";title+=" · đủ khẩu phần";}
      else if(r.done>0){bg="#FFD34D";title+=" · thiếu "+r.missing.map(rationLabel).join(", ");}
      else if(key>=startKey){bg="#FBE0DE";title+=" · chưa học đủ";}
      else{bg="#F6EBD8";}
    }
    cells+="<span title='"+esc(title)+"' style='text-align:center;border:2px solid var(--line);border-radius:9px;padding:5px 0;font-size:12.5px;font-weight:800;background:"+bg+
      (key===today?";outline:3px solid var(--coral);outline-offset:1px":"")+
      (bg==="#4CAF6D"?";color:#fff":"")+"'>"+label+"</span>";
  }
  return "<div><div class='small' style='font-weight:800;margin-bottom:7px'>Lịch tháng "+(m+1)+"/"+y+
    " · <span style='color:var(--sage-d)'>✓ đủ</span> · <span style='color:#B8860B'>vàng thiếu</span> · 🧊 đóng băng</div>"+
    "<div style='display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;max-width:430px'>"+cells+"</div></div>";
}
function disciplineHtml(si,sem){
  var p=ensureDiscipline(),r=dayRation(todayKey()),yKey=addDaysKey(todayKey(),-1),yr=dayRation(yKey);
  var ws=weeklySummary(si.ev),hours=studyHours(si.ev);
  var started=Object.keys(S.daily||{}).some(function(k){return k<yKey;});
  var makeup=(!yr.complete&&started&&!isFrozenDay(yKey))?
    "<div class='prog-chips' style='margin-top:11px'><span class='prog-chip warn'>⚠ Nhiệm vụ bù hôm qua: "+yr.missing.map(rationLabel).join(" · ")+"</span>"+
    yr.missing.map(function(k){return "<button class='btn small' data-ration-go='"+k+"'>Bù: "+rationLabel(k)+" →</button>";}).join("")+"</div>":"";
  var freezeBtns="";
  if(!r.complete&&freezeLeftThisMonth()>0)
    freezeBtns+="<button class='btn small ice' id='freezeToday'>🧊 Đóng băng chuỗi hôm nay</button>";
  if(!yr.complete&&started&&!isFrozenDay(yKey)&&!p.freezeUsed[yKey.slice(0,7)])
    freezeBtns+="<button class='btn small ice' id='freezeYesterday'>🧊 Đóng băng hôm qua</button>";
  var paceWarn=ws.behind14>0?
    "<span class='prog-chip warn'>⚠ Chậm nhịp: đủ "+ws.full14+"/"+ws.expected14+" ngày theo cam kết · bù tuần này "+ws.makeupWeek+" ngày còn lại"+(ws.carryWeek>0?" · chuyển "+ws.carryWeek+" ngày sang tuần sau":"")+"</span>":
    "<span class='prog-chip good'>✓ Đúng nhịp cam kết "+ws.commit+" ngày/tuần · tuần này cần thêm "+ws.makeupWeek+" ngày đủ</span>";
  return "<div class='card' style='margin-top:18px;border-color:var(--line);background:linear-gradient(140deg,#FFFDF7,#FFF6E6)'>"+
  "<div class='prog-head'><div><span class='kicker'>🔥 Kỷ luật hôm nay · Kỳ "+sem.sem+" · còn ~"+sem.monthsLeft+" tháng tới Kỳ 5</span>"+
  "<h3 style='font-size:26px;margin-top:8px'>Chuỗi ngày & nhịp học</h3></div>"+
  "<div class='prog-chips'><span class='prog-chip gold'>🔥 Chuỗi "+rationStreak()+" ngày</span>"+
  "<span class='prog-chip'>Dài nhất "+longestRationStreak()+" ngày</span>"+
  "<span class='prog-chip'>🧊 Đóng băng còn "+freezeLeftThisMonth()+"/tháng</span>"+
  "<span class='prog-chip'>⏱ ≈"+hours.hours+" giờ học tích lũy</span></div></div>"+
  (r.complete?"<div class='prog-chips' style='margin-top:11px'><span class='prog-chip good'>✓ Đủ khẩu phần hôm nay — chuỗi được tính</span></div>":"")+
  makeup+
  "<div class='grid g2' style='margin-top:16px;align-items:start'>"+calendarHtml()+
  "<div style='display:grid;gap:12px'>"+
    "<div class='prog-chips'>"+paceWarn+"</div>"+
    "<div class='row'><label class='small' style='font-weight:800' for='commitSel'>Cam kết tuần</label>"+
    "<select id='commitSel' class='sem-sel'>"+[4,5,6,7].map(function(n){
      return "<option value='"+n+"'"+(p.commitDays===n?" selected":"")+">"+n+" ngày/tuần</option>";}).join("")+"</select>"+
    "<span class='prog-chip'>Tuần này "+ws.full+"/"+ws.commit+" ngày đủ</span>"+
    "<span class='prog-chip'>Yếu nhất: "+ws.weak.name+" "+ws.weak.pct+"%</span>"+
    "<button class='btn small' id='copyWeekReport'>📋 Sao chép báo cáo tuần</button></div>"+
    "<div class='row'><label class='small' style='font-weight:800' for='remindTime'>Nhắc học</label>"+
    "<input type='time' id='remindTime' value='"+esc(p.remind.time)+"' style='width:auto;padding:7px 11px;font-weight:800;border-radius:11px'>"+
    "<button class='btn small "+(p.remind.on?"green":"")+"' id='remindToggle'>"+(p.remind.on?"🔔 Đang bật nhắc":"🔕 Bật nhắc hằng ngày")+"</button>"+
    "<span class='small muted' style='font-weight:700'>Nhắc khi web đang mở; đóng web thì trình duyệt có thể không nhắc.</span></div>"+
    (freezeBtns?"<div class='row'>"+freezeBtns+"</div>":"")+
  "</div></div></div>";
}
function gatePanelHtml(si){
  if(!gateState)return "";
  var stage=gateState.stage,meta=PROG_STAGES[stage-1],res=gateState.result;
  var head="<div class='prog-head'><div><span class='kicker'>📝 Bài kiểm tra Chặng "+stage+" · đạt ≥"+meta.pass+"%</span>"+
    "<h3 style='font-size:23px;margin-top:7px'>"+meta.code+" · "+meta.name+"</h3></div>"+
    (res?"<span class='prog-chip "+(res.pass?"good":"warn")+"'>"+(res.pass?"✓ ĐẠT "+res.pct+"% — đã lên chặng":"✗ "+res.pct+"% — chưa đạt")+"</span>":
      "<span class='prog-chip gold'>"+gateState.qs.length+" câu · nghe · từ hình · đọc · dịch · viết/nói</span>")+"</div>";
  var body=gateState.qs.map(function(q,i){
    var cls=res?(q.pts>=10?" right":q.pts>0?"":" wrong"):"";
    var inner="<div class='gq-skill'>Câu "+(i+1)+" · "+esc(q.skill)+" · "+esc(q.title)+
      (res?" · <b>"+q.pts+"/10 điểm</b>":"")+"</div>";
    if(q.type==="vocab")inner+=vocabScene(q.word,"md","Hình minh họa của cụm từ cần chọn");
    if(q.excerpt)inner+="<div class='news-reader-text' style='margin-top:9px'>"+q.excerpt.split("\n\n").map(function(par){return "<p>"+esc(par)+"</p>";}).join("")+"</div>";
    if(q.prompt)inner+="<p style='font-weight:700;margin:9px 0 0'>"+esc(q.prompt)+"</p>";
    if(q.type==="listen")inner+="<div class='row' style='margin-top:10px'><button class='btn small ice' data-gate-say='"+i+"'>🔊 Nghe câu</button>"+
      "<button class='btn small' data-gate-say-slow='"+i+"'>🐢 Nghe chậm</button></div>";
    if(q.options){
      inner+="<div class='gate-opts'>"+q.options.map(function(o,j){
        var sel=gateState.answers[i]===j;
        var mark=res?(j===q.answer?" ✓":sel?" ✗":""):"";
        return "<button class='chip"+(sel?" active":"")+"' data-gate-opt='"+i+":"+j+"'"+(res?" disabled":"")+">"+esc(o)+mark+"</button>";
      }).join("")+"</div>";
    }else if(q.type==="write"||q.type==="speak"){
      if(q.type==="speak")inner+="<div class='row' style='margin-top:10px'><button class='btn small terra' data-gate-rec='"+i+"'>🎙 Ghi âm câu trả lời</button>"+
        "</div>"+
        "<audio id='gateAudio"+i+"' controls style='display:none'></audio>";
      inner+="<textarea id='gateIn"+i+"' rows='3' style='margin-top:10px' placeholder='"+
        (q.type==="write"?"Viết 3–5 câu tiếng Anh tại đây…":"Gõ lại nội dung bạn vừa nói…")+
        "'"+(res?" readonly":"")+">"+esc(gateState.answers[i]||"")+"</textarea>";
    }else{
      inner+="<input type='text' id='gateIn"+i+"' value='"+esc(gateState.answers[i]||"")+
        "' placeholder='Điền từ còn thiếu…' autocomplete='off' style='max-width:340px;margin-top:10px'"+(res?" readonly":"")+">";
    }
    if(res&&q.pts<10){
      var ansText=q.options?q.options[q.answer]:(q.type==="listen"||q.fill)?(Array.isArray(q.answer)?q.answer[0]:q.answer):"";
      if(ansText)inner+="<p class='small' style='margin:9px 0 0'><b>Đáp án:</b> "+esc(ansText)+"</p>";
    }
    return "<div class='gate-q"+cls+"'>"+inner+"</div>";
  }).join("");
  var foot="";
  if(res&&!res.pass){
    var actMap={"Listening":ACT.listen,"Reading":ACT.newsB1,"Writing":ACT.write,"Speaking":ACT.iSpeak1,"Ngữ pháp":ACT.grammar,"Từ vựng":ACT.flash};
    foot="<div class='prog-chips' style='margin-top:14px'><span class='prog-chip warn'>Phần yếu: "+(res.weak.join(", ")||"—")+"</span>"+
      res.weak.map(function(s){return actBtn(actMap[s]||ACT.listen,"Ôn "+s+" →","btn small");}).join("")+
      "<button class='btn small terra' id='gateRetry'>↻ Làm lại bài kiểm tra (đề mới)</button></div>";
  }else if(res&&res.pass){
    foot="<p class='small' style='font-weight:800;margin:14px 0 0'>🏆 Đã qua cổng Chặng "+stage+". Nhiệm vụ Chặng "+Math.min(stage+1,8)+" ở trên là mục tiêu tiếp theo.</p>";
  }else{
    foot="<div class='row' style='margin-top:15px'><button class='btn terra' id='gateSubmit'>✓ Nộp bài kiểm tra chặng</button>"+
      "<button class='btn' id='gateCancel'>Để sau</button></div>";
  }
  return "<div class='gate-box' id='gatePanel'>"+head+body+foot+"</div>";
}
function stageCardHtml(si,sem){
  var gate=si.gate;
  var tasks=si.tasks.map(function(t){
    progActs.push(t.act);
    var pct=Math.min(100,Math.round(t.cur/t.goal*100));
    return "<button class='task-row"+(t.done?" done":"")+"' data-prog-act='"+(progActs.length-1)+"' style='--tc-soft:"+(SKILL_SOFT[t.skill]||"#FFF0C2")+"'>"+
      "<span class='tic'>"+(t.done?"✓":(SKILL_ICON[t.skill]||"⭐"))+"</span>"+
      "<span class='tbody'><span class='tt'>"+esc(t.label)+"</span>"+
      "<span class='ts' style='display:block'>"+esc(t.skill)+" · "+t.cur+"/"+t.goal+(t.done?" · ✓ đủ":" · còn thiếu "+(t.goal-t.cur))+"</span>"+
      "<span class='bar tbar' style='display:block'><i style='width:"+pct+"%'></i></span></span>"+
      "<span class='tgo'>"+(t.done?"Ôn lại ↻":"Học ngay →")+"</span></button>";
  }).join("");
  var gateBtn=si.finished?"<span class='prog-chip good'>🏁 Đã qua cả 8 chặng kiểm chứng</span>":
    si.tasksDone?"<button class='btn terra' id='gateStart'>📝 Làm bài kiểm tra Chặng "+si.stage+" (đạt ≥"+si.meta.pass+"%)</button>":
    "<button class='btn' id='gateStart' disabled>🔒 Kiểm tra chặng mở khi đủ nhiệm vụ (còn thiếu "+(si.totalTasks-si.doneTasks)+")</button>";
  return "<div class='card' style='margin-top:18px' id='stageCard'>"+
  "<div class='prog-head'><div><span class='kicker'>🧭 Lên chặng bằng nhiệm vụ thật · XP không tính</span>"+
  "<h3 style='font-size:27px;margin-top:8px'>Chặng "+si.stage+"/8 · "+si.meta.code+" — "+si.meta.name+"</h3>"+
  "<p class='small muted' style='margin:5px 0 0;font-weight:700'>"+si.meta.sem+" · "+esc(si.meta.focus)+" · Nhiệm vụ bắt buộc "+si.doneTasks+"/"+si.totalTasks+"</p></div>"+
  "<div class='prog-chips'><span class='prog-chip gold'>⭐ "+S.xp+" XP động lực</span>"+
  (gate&&gate.attempts?"<span class='prog-chip'>Kiểm tra: cao nhất "+gate.best+"% · "+gate.attempts+" lần</span>":"")+"</div></div>"+
  "<div class='bar gold' style='margin-top:13px'><i style='width:"+si.pct+"%'></i></div>"+
  "<div class='task-grid'>"+tasks+"</div>"+
  "<div class='row' style='margin-top:15px'>"+gateBtn+
  "<span class='small muted' style='font-weight:700'>Đủ nhiệm vụ + đạt bài kiểm tra mới lên chặng. Lặp lại bài cũ không mở cổng.</span></div>"+
  gatePanelHtml(si)+"</div>";
}
function readinessHtml(ev){
  var rd=readiness(ev);
  var rows=rd.rows.map(function(r){
    progActs.push(r.act);
    var locked=!swUnlocked()&&(r.id==="writing"||r.id==="speaking");
    return "<div class='ready-row"+(r.id===rd.weak.id?" weak":"")+"'>"+
    "<div class='spread'><b>"+r.name+(locked?" 🔒":"")+(r.id===rd.weak.id?" · yếu nhất":"")+"</b><span class='rpct' style='color:"+r.color+"'>"+r.pct+"%</span></div>"+
    (locked?"<div style='margin-top:7px'><span class='lock-tag'>"+swLockLabel()+"</span> <span class='small muted' style='font-weight:700'>"+swLockCondition()+"</span></div>":"")+
    "<div class='bar' style='margin:9px 0'><i style='width:"+r.pct+"%;background:repeating-linear-gradient(-45deg,"+r.color+" 0 12px,color-mix(in srgb,"+r.color+" 60%,#fff) 12px 24px);background-size:34px 100%'></i></div>"+
    "<p class='small muted' style='margin:0;font-weight:700'>"+esc(r.ev)+"</p>"+
    "<button class='btn small' style='margin-top:10px' data-prog-act='"+(progActs.length-1)+"'>"+(locked?"🔒 "+swLockLabel().replace("🔒 ","")+" — xem điều kiện":"Luyện "+r.name.replace(/^\S+\s/,"")+" →")+"</button></div>";
  }).join("");
  return "<div class='card' style='margin-top:18px'>"+
  "<div class='prog-head'><div><span class='kicker'>🎯 Mức sẵn sàng Band 6.5 · tính từ bài thật, không tính XP</span>"+
  "<h3 style='font-size:27px;margin-top:8px'>Sẵn sàng tổng: "+rd.overall+"%</h3></div>"+
  "<span class='prog-chip warn'>Ưu tiên tiếp theo: "+rd.weak.name+" ("+rd.weak.pct+"%)</span></div>"+
  "<div class='ready-grid'>"+rows+"</div></div>";
}
function semesterHtml(si,sem){
  var p=ensureDiscipline(),ev=si.ev,ws=weeklySummary(ev);
  var colors=["#F5B301","#4CAF6D","#3E9BD6","#8B7BD8","#E07A4A","#FF6B5E"];
  var cards=[1,2,3,4,5,6].map(function(n){
    var meta=semesterMeta(n,sem.startYear);
    var cls=n===sem.sem?" now":n<sem.sem?" past":"";
    return "<div class='sem-card"+cls+"' style='--sc:"+colors[n-1]+"'>"+
    "<span class='sem-months'>KỲ "+n+" · "+meta.months+"</span>"+
    "<h4>"+meta.code+(n===sem.sem?" · đang ở đây":"")+"</h4>"+
    "<p class='small' style='margin:4px 0;font-weight:600'>"+esc(meta.focus)+"</p>"+
    "<span class='prog-chip'>Mốc: "+meta.milestone+"</span></div>";
  }).join("");
  var behind=si.stage<sem.meta.minStage;
  var paceEveryday=sem.weeksLeft>0?Math.ceil(Math.max(0,66-ev.everyday)/sem.weeksLeft):0;
  var pacePod=sem.weeksLeft>0?Math.ceil(Math.max(0,100-ev.podcast)/sem.weeksLeft):0;
  var podCode=podRationCode(); /* giai đoạn Everyday chưa nhắc Podcast; từ A2/B1 mới thêm */
  var monthFrom=addDaysKey(todayKey(),-29);
  var monthFull=countFullDays(monthFrom,todayKey());
  var transMonth=0;
  Object.keys(S.transDone||{}).forEach(function(d){if(d>=monthFrom)transMonth+=(S.transDone[d]||[]).length;});
  return "<div class='card' style='margin-top:18px'>"+
  "<div class='prog-head'><div><span class='kicker'>🎓 Lộ trình Học viện Ngân hàng · đích thi Kỳ 5–6 năm ba</span>"+
  "<h3 style='font-size:27px;margin-top:8px'>Kỳ "+sem.sem+" · "+sem.meta.months+" · còn ~"+sem.monthsLeft+" tháng tới Kỳ 5</h3></div>"+
  "<div class='row'><label class='small' style='font-weight:800' for='semSel'>Kỳ hiện tại</label>"+
  "<select id='semSel' class='sem-sel'><option value='auto'"+(!sem.manual?" selected":"")+">Tự động theo tháng (Kỳ "+sem.autoSem+")</option>"+
  [1,2,3,4,5,6].map(function(n){return "<option value='"+n+"'"+(sem.manual&&sem.sem===n?" selected":"")+">Kỳ "+n+"</option>";}).join("")+
  "</select></div></div>"+
  "<div class='prog-chips' style='margin-top:11px'>"+
  (behind?"<span class='prog-chip warn'>⚠ Chậm hơn mốc Kỳ "+sem.sem+": đang Chặng "+si.stage+", mốc tối thiểu Chặng "+sem.meta.minStage+"</span>":
    "<span class='prog-chip good'>✓ Đúng nhịp Kỳ "+sem.sem+" · Chặng "+si.stage+" · mốc kỳ: "+sem.meta.milestone+"</span>")+
  (sem.autoNote?"<span class='prog-chip'>"+esc(sem.autoNote)+"</span>":"")+
  "<span class='prog-chip gold'>⏳ Kỳ 5 bắt đầu "+sem.ky5Label+" · còn ~"+sem.weeksLeft+" tuần</span></div>"+
  "<div class='pace-grid'>"+
    "<div class='pace-box'><b>"+p.commitDays+" ngày/tuần</b><span>khẩu phần đủ · tuần này "+ws.full+"/"+ws.commit+"</span></div>"+
    "<div class='pace-box'><b>"+(p.commitDays*2)+" video Everyday"+(podCode?" + "+p.commitDays+" Podcast "+podCode:"")+" + "+p.commitDays+" IELTS</b><span>mỗi tuần theo khẩu phần "+p.commitDays+" ngày · bài báo tính Reading</span></div>"+
    "<div class='pace-box'><b>"+(podCode?paceEveryday+" Everyday · "+pacePod+" Podcast "+podCode:paceEveryday+" video Everyday Activities")+"</b><span>"+(podCode?"tối thiểu/tuần để hết nền trước Kỳ 5":"tối thiểu/tuần để hết Everyday Activities trước Kỳ 5")+"</span></div>"+
    "<div class='pace-box'><b>"+monthFull+" ngày đủ · "+transMonth+" câu dịch</b><span>30 ngày qua · mục tiêu tháng: "+(p.commitDays*4)+" ngày đủ</span></div>"+
  "</div>"+
  "<div class='sem-grid'>"+cards+"</div></div>";
}
function bindProgressHome(){
  document.querySelectorAll("[data-prog-act]").forEach(function(b){
    b.onclick=function(){progGo(progActs[parseInt(b.dataset.progAct,10)]);};
  });
  document.querySelectorAll("[data-ration-go]").forEach(function(b){
    b.onclick=function(){
      var k=b.dataset.rationGo;
      if(k==="news"){var na=suggestedNewsArticle();openNewsFromHome(na.id);}
      else goDaily(k);
    };
  });
  var semSel=$("semSel");
  if(semSel)semSel.onchange=function(){
    var p=ensureProgress();
    p.semesterOverride=this.value==="auto"?null:parseInt(this.value,10);
    save();renderHome();
    toast(p.semesterOverride?"Đã đặt kỳ hiện tại: Kỳ "+p.semesterOverride:"Kỳ hiện tại: tự động theo tháng.");
  };
  var commitSel=$("commitSel");
  if(commitSel)commitSel.onchange=function(){
    ensureDiscipline().commitDays=parseInt(this.value,10);save();renderHome();
    toast("Cam kết tuần: "+this.value+" ngày đủ khẩu phần.");
  };
  if($("freezeToday"))$("freezeToday").onclick=function(){if(useFreeze(todayKey()))renderHome();};
  if($("freezeYesterday"))$("freezeYesterday").onclick=function(){if(useFreeze(addDaysKey(todayKey(),-1)))renderHome();};
  if($("copyWeekReport"))$("copyWeekReport").onclick=function(){
    copyText(weeklyReportText()).then(function(ok){
      toast(ok?"📋 Đã sao chép báo cáo tuần — dán vào chat Muse để gửi.":"Chưa sao chép được, thử lại nhé.");
    });
  };
  if($("remindToggle"))$("remindToggle").onclick=function(){
    var p=ensureDiscipline();
    var timeEl=$("remindTime");
    if(timeEl&&/^\d{2}:\d{2}$/.test(timeEl.value))p.remind.time=timeEl.value;
    p.remind.on=!p.remind.on;save();
    if(p.remind.on&&"Notification" in window&&Notification.permission==="default"){
      Notification.requestPermission().then(function(){startReminderLoop();});
    }
    startReminderLoop();renderHome();
    toast(p.remind.on?"🔔 Sẽ nhắc lúc "+p.remind.time+" khi web đang mở và khẩu phần chưa đủ.":"Đã tắt nhắc học.");
  };
  if($("remindTime"))$("remindTime").onchange=function(){
    var p=ensureDiscipline();
    if(/^\d{2}:\d{2}$/.test(this.value)){p.remind.time=this.value;save();}
  };
  if($("gateStart"))$("gateStart").onclick=startGate;
  if($("gateSubmit"))$("gateSubmit").onclick=submitGate;
  if($("gateCancel"))$("gateCancel").onclick=function(){gateState=null;renderHome();};
  if($("gateRetry"))$("gateRetry").onclick=function(){gateState=null;startGate();};
  document.querySelectorAll("[data-gate-opt]").forEach(function(b){
    b.onclick=function(){
      var parts=b.dataset.gateOpt.split(":");
      gateState.answers[parseInt(parts[0],10)]=parseInt(parts[1],10);
      /* giữ nội dung đã gõ ở các câu khác */
      gateState.qs.forEach(function(q,i){
        var inp=$("gateIn"+i);if(inp)gateState.answers[i]=inp.value;
      });
      renderHome();
      setTimeout(function(){var el=$("gatePanel");if(el)el.scrollIntoView({behavior:"auto",block:"start"});},30);
    };
  });
  document.querySelectorAll("[data-gate-say]").forEach(function(b){
    b.onclick=function(){speak(gateState.qs[parseInt(b.dataset.gateSay,10)].say,"en-US",0.92);};
  });
  document.querySelectorAll("[data-gate-say-slow]").forEach(function(b){
    b.onclick=function(){speak(gateState.qs[parseInt(b.dataset.gateSaySlow,10)].say,"en-US",0.62);};
  });
  document.querySelectorAll("[data-gate-rec]").forEach(function(b){
    b.onclick=function(){
      var i=parseInt(b.dataset.gateRec,10);
      toggleRecord(this,$("gateAudio"+i),function(){recordSpeak("gate","stage"+gateState.stage);});
    };
  });
}

/* ================= HOME ================= */

function renderHome(){
  progActs=[];
  var si=stageInfo(),sem=semesterInfo(),li=levelInfo(),words=allWords(),c=counters();
  var counts=[0,0,0];words.forEach(function(w){counts[wordLevel(w.id)]++;});
  var IC={
    flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.8 3.2-.6 5-2.2 6.8C8.3 11 7 12.6 7 15a5 5 0 0 0 10 0c0-1.6-.7-2.9-1.6-4.2-.5 1-1.2 1.7-2.1 2.2.3-3.6-.4-7.6-1.3-10.5Z"/></svg>',
    gem:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10L21 9l-9 11.5L3 9z"/><path d="M3 9h18M12 20.5 8.5 9l2-5.5M12 20.5 15.5 9l-2-5.5"/></svg>',
    target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
    crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6z"/></svg>',
    cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2.5" transform="rotate(-6 9.5 13.5)"/><path d="M8.5 3.5h10A2.5 2.5 0 0 1 21 6v11"/></svg>',
    lang:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h9M8.5 3v2c0 4-2.5 7.5-5.5 9.5M5.5 8.5c1.8 3 4.8 5.6 8 6.5"/><path d="m13 21 4.5-10L22 21M14.8 17h5.4"/></svg>',
    head:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="2"/><rect x="16.5" y="14" width="4.5" height="7" rx="2"/><path d="M19 21a3 3 0 0 1-3 0h-2"/></svg>',
    game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10a5 5 0 0 1 5 5c0 2-1.6 3.5-3.4 3.5-1 0-1.9-.5-2.6-1.3H8c-.7.8-1.6 1.3-2.6 1.3C3.6 16.5 2 15 2 13a5 5 0 0 1 5-5Z"/><path d="M7.5 11v4M5.5 13h4"/><circle cx="16" cy="11.5" r=".6" fill="currentColor"/><circle cx="18.5" cy="14" r=".6" fill="currentColor"/></svg>',
    pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3.5a2.8 2.8 0 1 1 4 4L8 20.5l-5 1.2 1.2-5z"/><path d="m14.5 6 3.5 3.5"/></svg>',
    star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>'
  };
  var tasks=[
    {label:"Thu thập 5 thẻ hình ảnh",sub:"Nhìn hình đoán cụm, lật thẻ, tự đặt câu",done:Math.min(c.flash,5),goal:5,page:"flash",xp:"XP theo mức nhớ",ic:IC.cards,qc:"#8B7BD8",qcd:"#6F5CC4",qs:"#ECE8FB"},
    {label:"Vượt ải dịch 10 câu",sub:"A2 đời sống → B2 học thuật, đổi đề mỗi ngày",done:Math.min(c.trans,10),goal:10,page:"trans",xp:"XP 1 lần/câu",ic:IC.lang,qc:"#FF6B5E",qcd:"#E04E40",qs:"#FFE3DE"},
  ];
  var doneCount=tasks.filter(function(t){return t.done>=t.goal;}).length;
  var days=[],labels=["CN","T2","T3","T4","T5","T6","T7"];
  for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);days.push({k:todayKey(d),lab:i===0?"Hôm nay":labels[d.getDay()],xp:S.activity[todayKey(d)]||0,today:i===0});}
  var maxXp=Math.max.apply(null,days.map(function(d){return d.xp;}).concat([40]));
  var barColors=["#FF6B5E","#F5B301","#4CAF6D","#3E9BD6","#8B7BD8","#F27AA5","#1FA8A0"];
  var chart=days.map(function(d,idx){return "<div class='col'><span class='colval'>"+(d.xp||"")+"</span><div class='colbar' style='height:"+Math.max(7,Math.round(d.xp/maxXp*82))+"px;background:"+(d.today?"linear-gradient(180deg,#FFC53D,#FF6B5E)":barColors[idx])+"'></div><span class='collab'>"+d.lab+"</span></div>";}).join("");
  /* quest map stages */
  var stages=[
    {code:"A2",name:"Nền tảng",x:11,y:70},
    {code:"B1",name:"Tự tin",x:37,y:36},
    {code:"B2",name:"Học thuật",x:63,y:66},
    {code:"6.5+",name:"Đích đến",x:88,y:28}
  ];
  var cur=si.stage<=2?0:si.stage<=4?1:si.stage<=6?2:3;
  var pathPct=Math.max(5,Math.min(97,Math.round(((si.stage-1)+si.pct/100)/8*100)));
  var nodes=stages.map(function(st,idx){
    var cls=idx<cur?"done":idx===cur?"now":"locked";
    var inner=idx<cur?"✓":idx>cur?"🔒":st.code;
    var note=idx===cur?"Chặng "+si.stage+"/8 · "+si.meta.code:idx<cur?"Đã qua kiểm chứng":"Mở bằng nhiệm vụ + kiểm tra";
    return "<div class='map-node "+cls+"' style='left:"+st.x+"%;top:"+st.y+"%'>"+
      (idx===cur?"<span class='you'>▼ Linh</span>":"")+
      "<div class='pin'>"+inner+"</div>"+
      "<span class='lab'>"+st.code+" · "+st.name+"<small>"+note+"</small></span></div>";
  }).join("");
  var mapSvg="<svg class='scene' viewBox='0 0 600 300' preserveAspectRatio='none' aria-hidden='true'>"+
    "<circle cx='528' cy='52' r='30' fill='#FFD34D' stroke='#3B2A20' stroke-width='2.5'/>"+
    "<g fill='rgba(255,255,255,.92)'><ellipse cx='105' cy='48' rx='46' ry='17'/><ellipse cx='140' cy='38' rx='34' ry='15'/><ellipse cx='330' cy='34' rx='40' ry='14'/><ellipse cx='360' cy='26' rx='28' ry='12'/></g>"+
    "<ellipse cx='60' cy='322' rx='230' ry='86' fill='#A9D98C'/><ellipse cx='545' cy='330' rx='260' ry='96' fill='#8CCB72'/><ellipse cx='300' cy='345' rx='300' ry='80' fill='#BCE3A2'/>"+
    "<path d='M66 210 C 150 110, 190 150, 222 108 C 260 58, 330 235, 378 198 C 430 158, 470 105, 528 84' fill='none' stroke='rgba(255,253,247,.95)' stroke-width='13' stroke-linecap='round' stroke-dasharray='1 20'/>"+
    "<path d='M66 210 C 150 110, 190 150, 222 108 C 260 58, 330 235, 378 198 C 430 158, 470 105, 528 84' fill='none' stroke='#FF6B5E' stroke-width='6' stroke-linecap='round' pathLength='100' stroke-dasharray='"+pathPct+" 100'/>"+
    "<g font-size='17'><text x='36' y='272'>🌳</text><text x='452' y='262'>🌲</text><text x='292' y='282'>🌳</text><text x='150' y='250'>🌼</text><text x='505' y='150'>⭐</text></g></svg>";
  var rationToday=dayRation(todayKey());
  var greet=rationToday.complete?"Đủ khẩu phần hôm nay rồi — chuỗi được tính. Nghỉ ngơi xứng đáng!":
    "Kỳ "+sem.sem+" · còn ~"+sem.monthsLeft+" tháng tới Kỳ 5 ("+sem.ky5Label+"). Hôm nay còn thiếu: "+rationToday.missing.map(rationLabel).join(", ")+".";
  $("page-home").innerHTML=
  "<div class='hero'><div class='hero-grid'><div>"+
    "<span class='sticker'>★ Chặng hôm nay · "+todayKey().split("-").reverse().join("/")+"</span>"+
    "<h1>Linh ơi, lên đường<br>chinh phục <span class='hl'>Band 6.5+</span>!</h1>"+
    "<p class='hero-sub'>"+greet+"</p>"+
    "<div class='hero-cta'><button class='btn terra' onclick=\"go('trans')\">▶ Chơi nhiệm vụ dịch câu</button><button class='btn' style='--b:#8B7BD8;--bd:#6F5CC4;color:#fff' onclick=\"go('flash')\">🖼️ Flashcard hình ảnh</button></div>"+
    "<div class='hero-mini'><span style='color:var(--coral-d)'>"+IC.flame+" Chuỗi "+streak()+" ngày đủ khẩu phần</span><span style='color:var(--mustard-d)'>"+IC.star+" Chặng "+si.stage+"/8 · "+si.meta.code+" · nhiệm vụ "+si.doneTasks+"/"+si.totalTasks+"</span><span style='color:var(--sky-d)'>"+IC.target+" Kỳ "+sem.sem+" · còn ~"+sem.monthsLeft+" tháng tới Kỳ 5</span></div>"+
  "</div><div class='map' role='img' aria-label='Bản đồ hành trình từ A2 đến Band 6.5, hiện tại ở chặng "+stages[cur].code+"'>"+mapSvg+"<span class='map-flag' style='right:4%;top:6%'>🏁</span>"+nodes+"</div></div></div>"+

  "<div class='grid g4' style='margin-top:18px'>"+
    "<div class='card flat stat-card' style='--sc:#FF6B5E'><div class='sic'>"+IC.flame+"</div><div class='stat-num'>"+streak()+" ngày</div><div class='stat-lab'>Chuỗi đủ khẩu phần</div><p class='small muted' style='margin:8px 0 0'>Dài nhất "+longestRationStreak()+" ngày · đóng băng còn "+freezeLeftThisMonth()+"/tháng</p></div>"+
    "<div class='card flat stat-card' style='--sc:#F5B301'><div class='sic'>"+IC.gem+"</div><div class='stat-num'>"+S.xp+" XP</div><div class='stat-lab'>Điểm động lực · không lên chặng</div><p class='small muted' style='margin:8px 0 0'>XP lặp có trần mỗi ngày, không farm được · Chặng "+si.stage+"/8 tính bằng nhiệm vụ + kiểm tra</p><div class='bar gold' style='margin-top:9px'><i style='width:"+si.pct+"%'></i></div></div>"+
    "<div class='card flat stat-card' style='--sc:#4CAF6D'><div class='sic'>"+IC.target+"</div><div class='stat-num'>"+doneCount+"/"+tasks.length+"</div><div class='stat-lab'>Nhiệm vụ hôm nay</div><div class='bar green' style='margin-top:11px'><i style='width:"+Math.round(doneCount/tasks.length*100)+"%'></i></div></div>"+
    "<div class='card flat stat-card' style='--sc:#8B7BD8'><div class='sic'>"+IC.crown+"</div><div class='stat-num'>"+counts[2]+" cụm</div><div class='stat-lab'>Đã làm chủ / "+words.length+" cụm</div><p class='small muted' style='margin:8px 0 0'>Mục tiêu: biến cả kho thành phản xạ.</p></div>"+
  "</div>"+
  disciplineHtml(si,sem)+
  stageCardHtml(si,sem)+
  readinessHtml(si.ev)+
  semesterHtml(si,sem)+
  dailyPlanHtml()+
  "<div class='grid g2' style='margin-top:18px;align-items:start'>"+
    "<div class='card'><div class='spread'><div><span class='kicker'>Bảng nhiệm vụ</span><h3 style='font-size:26px;margin-top:8px'>Nhiệm vụ hôm nay</h3></div><span class='xp-badge'>"+IC.star+" XP động lực · không lên chặng</span></div>"+
    "<div class='quest-list' style='margin-top:16px'>"+
      tasks.map(function(t){var d=t.done>=t.goal,pct=Math.round(t.done/t.goal*100);
        return "<button class='quest-card"+(d?" done":"")+"' style='--qc:"+t.qc+";--qc-d:"+t.qcd+";--qc-soft:"+t.qs+"' onclick=\""+(t.dailyKey?"goDaily('"+t.dailyKey+"')":t.newsId?"openNewsFromHome('"+t.newsId+"')":"go('"+t.page+"')")+"\">"+
        (d?"<span class='stamp'>Hoàn thành ✓</span>":"")+
        "<span class='qic'>"+t.ic+"</span><span class='qbody'><span class='qtitle'>"+t.label+"</span><span class='qsub' style='display:block'>"+t.sub+" · <b>"+t.done+"/"+t.goal+"</b></span>"+
        "<span class='bar qbar' style='display:block'><i style='width:"+pct+"%;background:repeating-linear-gradient(-45deg,"+t.qc+" 0 12px,"+t.qs+" 12px 24px);background-size:34px 100%'></i></span></span>"+
        "<span class='qside'><span class='xp-badge'>"+IC.star+" "+t.xp+"</span><span class='quest-go'>"+(d?"Chơi lại ↻":"Vào chơi →")+"</span></span></button>";}).join("")+
    "</div></div>"+
    "<div class='grid' style='gap:18px'>"+
      "<div class='card'><span class='kicker' style='--acc:#3E9BD6;--acc-d:#2B7DB3;--acc-soft:#DDF0FB'>Nhịp học 7 ngày</span><h3 style='font-size:24px;margin-top:8px'>XP động lực mỗi ngày</h3><div class='chart'>"+chart+"</div></div>"+
      "<div class='card'><span class='kicker' style='--acc:#8B7BD8;--acc-d:#6F5CC4;--acc-soft:#ECE8FB'>Kho báu từ vựng</span><h3 style='font-size:24px;margin:8px 0 14px'>3 tầng làm chủ</h3><div style='display:grid;gap:13px'>"+
      LVL_NAMES.map(function(n,idx){var pct=words.length?Math.round(counts[idx]/words.length*100):0;
        var cols=["#F5B301","#3E9BD6","#4CAF6D"],soft=["#FFF0C2","#DDF0FB","#DFF3E2"],icons=["🌱","🌿","🌳"];
        return "<div><div class='spread small'><b>"+icons[idx]+" "+n+"</b><span class='muted'>"+counts[idx]+" cụm · "+pct+"%</span></div><div class='bar' style='margin-top:5px'><i style='width:"+pct+"%;background:repeating-linear-gradient(-45deg,"+cols[idx]+" 0 12px,"+soft[idx]+" 12px 24px);background-size:34px 100%'></i></div></div>";}).join("")+
      "</div><p class='small muted' style='margin:14px 0 0'>Tổng "+words.length+" cụm trong kho. <a href='#' onclick=\"go('vault');return false;\" style='color:var(--teal-d);font-weight:800'>Mở kho báu →</a></p></div>"+
    "</div></div>"+

  "<div class='card' style='margin-top:18px'><span class='kicker'>Thẻ kỹ năng</span><h3 style='font-size:26px;margin:8px 0 4px'>6 công thức câu dùng mãi không chán</h3><p class='muted small' style='margin:0 0 16px'>Bỏ túi các khung câu này cho Writing &amp; Speaking — bấm loa để nghe và nói theo.</p><div class='grid g3 skill-grid'>"+
    FORMULAS.map(function(f){return "<div class='formula'><span class='f'>"+esc(f[0])+"</span><div><b>"+esc(f[1])+"</b> <button class='btn small' onclick=\"speak('"+esc(f[1]).replace(/'/g,"\'")+"')\">🔊</button></div><div class='small muted' style='margin-top:5px'>"+esc(f[2])+"</div></div>";}).join("")+
  "</div></div>"+

  "<div class='card' style='margin-top:18px;background:repeating-linear-gradient(-45deg,var(--paper) 0 22px,#FFF6E6 22px 44px)'><span class='kicker' style='--acc:#1FA8A0;--acc-d:#14857F;--acc-soft:#D8F3F1'>Sao lưu tiến độ</span><h3 style='font-size:24px;margin:8px 0 8px'>Dữ liệu của bạn, bạn giữ</h3>"+
  "<p class='muted small' style='max-width:640px;margin:0'>Xuất file JSON để sao lưu hoặc chuyển sang link/thiết bị khác, rồi nhập lại ở đó. Nếu trình duyệt chặn tải file, bấm Xuất sẽ hiện ô văn bản để Copy rồi dán sang nút Nhập dữ liệu ở nơi kia.</p>"+
  "<div class='row' style='margin-top:14px'><button class='btn primary' id='btnExport'>⬇ Xuất dữ liệu (JSON)</button><button class='btn ice' id='btnImport'>⬆ Nhập dữ liệu</button><button class='btn' id='btnReset' style='color:var(--red)'>Đặt lại tiến độ</button></div></div>";

  bindDailyPlan();
  bindProgressHome();
  $("btnExport").onclick=exportData;
  $("btnImport").onclick=showImportBox;
  $("btnReset").onclick=function(){confirmBox("Đặt lại toàn bộ tiến độ?","XP, streak, kho từ tự thêm, sổ lỗi và bài viết sẽ bị xoá khỏi trình duyệt này. Hãy xuất file sao lưu trước nếu bạn muốn giữ lại.","Xoá hết, bắt đầu lại",function(){S=defaultState();gateState=null;save();toast("Đã đặt lại. Chào mừng bạn quay lại vạch xuất phát!");renderHome();refreshHeaderStats();});};
}

/* Xuất/nhập tiến độ: giữ nguyên schema S. Khung nhúng (Muse/link chia sẻ) có thể
   chặn tải file mà không báo lỗi, nên Xuất luôn kèm ô văn bản + nút Copy để dán
   sang nút Nhập dữ liệu ở link kia; Nhập nhận cả file JSON lẫn văn bản đã dán. */
function backupJsonText(){return JSON.stringify(S,null,2);}
function tryDownloadBackup(text){
  try{
    var blob=new Blob([text],{type:"application/json;charset=utf-8"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url;a.download="ielts-quest-pro-backup-"+todayKey()+".json";
    a.style.display="none";document.body.appendChild(a);a.click();
    setTimeout(function(){a.remove();try{URL.revokeObjectURL(url);}catch(e){}},4000);
    return true;
  }catch(e){return false;}
}
function exportData(){
  var text=backupJsonText();
  tryDownloadBackup(text);
  var customN=Array.isArray(S.custom)?S.custom.length:0;
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:8px'>⬇ Xuất dữ liệu (JSON)</h3>"+
  "<p class='muted small' style='margin:0 0 10px'>File sao lưu đang được tải xuống (<b>"+S.xp+" XP</b> · "+customN+" từ tự thêm). "+
  "Nếu không thấy file nào tải về (khung Muse hay chặn tải file), bấm <b>Copy toàn bộ JSON</b> rồi mở link kia, bấm <b>⬆ Nhập dữ liệu</b> và dán vào ô văn bản.</p>"+
  "<textarea id='exportJson' rows='8' readonly spellcheck='false' style='font-family:\"Space Mono\",monospace;font-size:12px;line-height:1.45;white-space:pre-wrap;word-break:break-all'></textarea>"+
  "<div class='row' style='margin-top:14px'><button class='btn primary' id='exportCopy'>📋 Copy toàn bộ JSON</button>"+
  "<button class='btn' id='exportAgain'>⬇ Tải lại file JSON</button><button class='btn' id='exportClose'>Đóng</button></div>";
  var ta=$("exportJson");ta.value=text;
  $("modal").classList.add("show");
  ta.focus();ta.select();try{ta.setSelectionRange(0,text.length);}catch(e){}
  $("exportClose").onclick=function(){$("modal").classList.remove("show");};
  $("exportAgain").onclick=function(){tryDownloadBackup(text);toast("Đang tải file sao lưu JSON…");};
  $("exportCopy").onclick=function(){
    copyText(text).then(function(ok){
      if(ok)toast("Đã copy toàn bộ JSON ("+S.xp+" XP) — dán vào Nhập dữ liệu ở link kia nhé!");
      else{ta.focus();ta.select();try{ta.setSelectionRange(0,text.length);}catch(e){}
        toast("Chưa copy tự động được — đoạn JSON đã được bôi đen, bấm Ctrl+C để copy.");}
    });
  };
}
function applyImportedData(text){
  var p=JSON.parse(text);
  if(typeof p!=="object"||p===null||Array.isArray(p)||typeof p.xp!=="number")throw new Error("bad");
  var ns=defaultState();for(var k in p){if(k!=="__proto__"&&k!=="constructor"&&k!=="prototype")ns[k]=p[k];}
  S=ns;gateState=null;ensurePicState();ensureProgress();save();
  vocabImgsLoaded=false;loadVocabImages(true);
  return S.xp;
}
function showImportBox(){
  $("modalBox").innerHTML="<h3 style='font-size:22px;margin-bottom:8px'>⬆ Nhập dữ liệu</h3>"+
  "<p class='muted small' style='margin:0 0 10px'>Chọn file JSON đã xuất, hoặc dán đoạn JSON đã Copy từ nút <b>⬇ Xuất dữ liệu</b> ở link cũ vào ô dưới rồi bấm Nhập. Tiến độ hiện tại trên link này sẽ được thay bằng dữ liệu nhập vào.</p>"+
  "<textarea id='importJson' rows='8' spellcheck='false' placeholder='Dán đoạn JSON vào đây…' style='font-family:\"Space Mono\",monospace;font-size:12px;line-height:1.45;white-space:pre-wrap;word-break:break-all'></textarea>"+
  "<div class='row' style='margin-top:14px'><button class='btn primary' id='importPasteBtn'>⬆ Nhập từ đoạn đã dán</button>"+
  "<button class='btn ice' id='importFileBtn'>📁 Chọn file JSON</button><button class='btn' id='importClose'>Đóng</button></div>";
  $("modal").classList.add("show");
  $("importJson").focus();
  $("importClose").onclick=function(){$("modal").classList.remove("show");};
  $("importFileBtn").onclick=function(){$("importFile").click();};
  $("importPasteBtn").onclick=function(){
    var text=$("importJson").value.trim();
    if(!text){toast("Ô dán đang trống — dán đoạn JSON đã Copy vào trước nhé.");$("importJson").focus();return;}
    try{
      var xp=applyImportedData(text);
      $("modal").classList.remove("show");
      toast("Nhập dữ liệu thành công! Đã khôi phục "+xp+" XP và toàn bộ tiến độ.");
      go("home");refreshHeaderStats();
    }catch(e){toast("Đoạn dán không hợp lệ. Hãy Copy lại toàn bộ JSON từ nút Xuất dữ liệu ở link cũ.");}
  };
}
$("importFile").addEventListener("change",function(){
  var f=this.files[0];this.value="";if(!f)return;
  var r=new FileReader();
  r.onload=function(){
    try{
      var xp=applyImportedData(r.result);
      $("modal").classList.remove("show");
      toast("Nhập dữ liệu thành công! Đã khôi phục "+xp+" XP và toàn bộ tiến độ.");
      go("home");refreshHeaderStats();
    }catch(e){toast("File không hợp lệ. Hãy chọn đúng file JSON đã xuất từ trang này.");}
  };
  r.readAsText(f);
});
/* ================= FLASHCARD ================= */
var flashTopic="Tất cả",flashIdx=0,flashFlipped=false,flashMode="flip";
var VG_MODES=[
  ["flip","🖼️","Nhìn hình đoán từ","Từ cụ thể + ảnh thật khớp nghĩa"],
  ["listen","🎧","Nghe từ chọn hình","Nghe phát âm, chọn đúng hình"],
  ["match","🧩","Nối từ – hình","Ghép từ cụ thể với ảnh của nó"],
  ["context","📝","Học trong câu","Cụm trừu tượng: điền vào câu, chọn nghĩa"],
  ["type","⌨️","Gõ từ này","Nhìn nghĩa + ảnh, gõ đúng từng chữ · luyện gõ 10 ngón"],
  ["scramble","🔀","Sentence Scramble","Sắp xếp từ thành câu đúng"],
  ["colloc","🔗","Collocation Match","Nối động từ với cụm đi kèm"]];
function vgModeBarHtml(){
  return "<div class='vg-modes' role='group' aria-label='Trò chơi từ vựng'>"+VG_MODES.map(function(m){
    return "<button class='vg-mode"+(flashMode===m[0]?" active":"")+"' data-vg-mode='"+m[0]+"' aria-pressed='"+(flashMode===m[0])+"'>"+
    "<span class='vg-ic'>"+m[1]+"</span><span><b>"+m[2]+"</b><small>"+m[3]+"</small></span></button>";
  }).join("")+"</div>";
}
function bindVgModeBar(){
  document.querySelectorAll("[data-vg-mode]").forEach(function(b){b.onclick=function(){
    if(flashMode===b.dataset.vgMode)return;
    flashMode=b.dataset.vgMode;flashFlipped=false;
    vgResetRound();
    renderGameOrFlash();
  };});
}
function flashList(){return allWords().filter(function(w){return flashTopic==="Tất cả"||w.topic===flashTopic;});}
var FLIP_TOPICS=["Tất cả","Education","Environment","Technology","Society","Health","Work","Listening","IELTS"];
function flipTopicsHtml(){
  return "<div class='chips' style='margin-bottom:16px'>"+FLIP_TOPICS.map(function(t){
    return "<button class='chip"+(t===flashTopic?" active":"")+"' data-topic='"+t+"'>"+t+"</button>";
  }).join("")+"</div>";
}
function renderFlash(){
  var head="<div class='page-head'><span class='kicker'>[02] Flashcard</span><h2>Nhìn hình, đoán cụm từ</h2>"+
  "<p>Từ cụ thể học bằng ảnh thật khớp nghĩa; cụm trừu tượng học trong câu ngữ cảnh — không đoán mò theo hình. "+
  "Các trò chơi từ vựng nằm ở tab <b>Game</b> trên thanh điều hướng.</p></div>"+flipTopicsHtml();
  renderFlipInto(head,"page-flash");
}
function renderGame(){
  var head="<div class='page-head'><span class='kicker'>Game từ vựng</span><h2>Chơi mà thuộc từ</h2>"+
  "<p>Game hình chỉ dùng từ cụ thể có ảnh khớp nghĩa; cụm trừu tượng học trong câu. Nhìn hình đoán từ · Nghe từ chọn hình · Nối từ–hình · Học trong câu · Gõ từ này luyện gõ 10 ngón · Sentence Scramble · Collocation Match. "+
  "Chơi đúng tính tiến độ thuộc từ thật; XP game giảm dần khi chơi lại, trần "+GAME_XP_CAP+" XP/ngày và mở sau khi đủ khẩu phần.</p></div>"+
  vgModeBarHtml()+flipTopicsHtml();
  if(flashMode==="flip")renderFlipInto(head,"page-game",vgPool());
  else if(flashMode==="context")renderVgContext(head,vgContextPool());
  else if(flashMode==="scramble")renderVgScramble(head);
  else if(flashMode==="colloc")renderVgColloc(head);
  else renderVocabGame(head);
}
function renderGameOrFlash(){
  if(currentPage==="game")renderGame();else renderFlash();
}
function vgPageId(){return currentPage==="game"?"page-game":"page-flash";}
function renderFlipInto(head,pageId,listOverride){
  var list=listOverride||flashList();
  if(flashIdx>=list.length)flashIdx=0;
  var w=list[flashIdx];
  if(!w){$(pageId).innerHTML=head+"<div class='empty'>Chủ đề này chưa có từ cụ thể nào có ảnh khớp nghĩa để chơi hình.<br><button class='btn primary' style='margin-top:12px' onclick=\"flashTopic='Tất cả';flashIdx=0;renderGameOrFlash()\">Xem tất cả chủ đề →</button></div>";bindFlashChips();bindVgModeBar();return;}
  var lv=wordLevel(w.id);
  var dots=[0,1,2].map(function(i){return "<i class='"+(i<=lv?"on":"")+"'></i>";}).join("");
  $(pageId).innerHTML=head+
  "<div class='spread' style='margin-bottom:12px'><span class='mono small'>Thẻ "+(flashIdx+1)+" / "+list.length+" · "+esc(w.topic)+"</span><span class='row'><span class='lvl-dots'>"+dots+"</span><span class='tag'>"+LVL_NAMES[lv]+"</span></span></div>"+
  "<div class='flip"+(flashFlipped?" flipped":"")+"' id='flipCard'><div class='flip-in'>"+
    "<div class='face front'><span class='kicker'>"+(wordIsConcrete(w)?"🖼️ Nhìn hình đoán từ":"🧩 Học trong câu · cụm trừu tượng")+" · bấm vào thẻ để lật</span>"+
    (wordIsConcrete(w)?vocabScene(w,"lg","Hình minh họa gợi ý nghĩa: "+w.meaning):contextPanelHtml(w))+
    "<div class='flash-hint'><div class='small muted' style='font-weight:800'>Gợi ý nghĩa</div>"+
    "<div class='fh-meaning'>"+esc(w.meaning)+"</div>"+
    "<p class='small muted' style='margin:8px 0 0;font-weight:700'>"+(wordIsConcrete(w)?"Cụm từ tiếng Anh là gì nhỉ?":"Cụm còn thiếu trong câu là gì nhỉ?")+" Nói to lên rồi lật thẻ kiểm tra nhé!</p></div>"+
    "<div class='row' style='margin-top:auto;justify-content:center'><button class='btn primary' id='flipBtn'>Lật thẻ xem đáp án ↻</button></div></div>"+
    "<div class='face back'><span class='kicker'>Đáp án &amp; gợi ý</span>"+
    "<div class='flash-back-top'>"+(wordIsConcrete(w)?vocabScene(w,"xs"):"<span class='gram-num' style='flex-basis:52px;width:52px;height:52px;font-size:24px'>🧩</span>")+
    "<div style='min-width:0'><div class='word'>"+esc(w.word)+"</div><div class='ipa'>"+esc(w.ipa||"")+"</div>"+
    "<div style='font-weight:800;margin-top:2px'>"+esc(w.meaning)+"</div></div></div>"+
    "<div class='row' style='margin-top:13px'><button type='button' class='btn small ice' id='sayUS'>🔊 Giọng US</button><button type='button' class='btn small ice' id='sayUK'>🔊 Giọng UK</button>"+
    (wordIsConcrete(w)?"<button class='btn small' id='flashFind'>🔎 Tìm ảnh thật</button><button class='btn small' id='flashUpload'>🖼️ Ảnh của tôi</button>":"")+
    (w.hasImg?"<button class='btn small' id='flashDelImg' style='color:var(--red)'>Xoá ảnh</button>":"")+"</div>"+
    "<input type='file' id='flashImgFile' accept='image/*' hidden>"+
    "<p style='margin:13px 0 6px'><b>Collocation hay dùng:</b><br><span class='serif' style='font-size:20px'>"+esc(w.colloc||w.word)+"</span> <button type='button' class='btn small' id='sayColloc' aria-label='Nghe collocation'>🔊</button></p>"+
    (w.example?"<p style='margin:8px 0'><b>Ví dụ:</b> "+esc(w.example)+" <button type='button' class='btn small' id='sayEx' aria-label='Nghe câu ví dụ'>🔊</button></p>":"")+
    "<div style='margin-top:auto'><label class='f' for='mySentence'>✍️ Tự đặt câu với cụm này:</label><input type='text' id='mySentence' placeholder='Ví dụ: I want to "+esc(w.word)+"…' autocomplete='off'>"+
    "<div class='row' style='margin-top:10px'><button class='btn small gemini' id='gemFlash'>✨ Gemini chấm câu của tôi</button>"+
    "<button class='btn small' id='saveErr'>📌 Lưu vào sổ lỗi</button><span class='small muted'>Bấm vào thẻ để lật lại</span></div></div></div>"+
  "</div></div>"+
  "<div class='grid g3' style='margin-top:16px'>"+
    "<button class='btn' id='rate0' style='background:var(--red2)'>😵 Chưa thuộc<br><span class='small muted'>hạ về Mới nạp</span></button>"+
    "<button class='btn ice' id='rate1'>🙂 Đã hiểu<br><span class='small muted'>+5 XP</span></button>"+
    "<button class='btn green' id='rate2'>🏆 Làm chủ<br><span class='small muted'>+10 XP</span></button></div>"+
  "<div class='row' style='margin-top:14px;justify-content:space-between'><button class='btn' id='prevCard'>← Thẻ trước</button><button class='btn' id='shuffleCard'>🔀 Xáo trộn</button><button class='btn' id='nextCard'>Thẻ tiếp →</button></div>";
  bindFlashChips();bindVgModeBar();
  loadVocabImages();
  var flip=$("flipCard");
  function doFlip(){flashFlipped=!flashFlipped;flip.classList.toggle("flipped",flashFlipped);}
  flip.addEventListener("click",function(e){
    if(e.target.closest("button")||e.target.closest("input")||e.target.closest("label"))return;
    doFlip();
  });
  $("flipBtn").onclick=doFlip;
  $("gemFlash").onclick=function(){
    var sent=$("mySentence").value.trim();
    if(!sent){toast("Viết bài trước đã nhé ✍️");$("mySentence").focus();return;}
    geminiGrade(flashPrompt(w,sent));
  };
  $("sayUS").onclick=function(e){e.stopPropagation();speak(w.word,"en-US",0.92,this);};
  $("sayUK").onclick=function(e){e.stopPropagation();speak(w.word,"en-GB",0.92,this);};
  $("sayColloc").onclick=function(e){e.stopPropagation();speak(w.colloc||w.word,"en-US",0.92,this);};
  if($("sayEx"))$("sayEx").onclick=function(e){e.stopPropagation();speak(w.example||w.word,"en-US",0.92,this);};
  if($("flashFind"))$("flashFind").onclick=function(){
    openPhotoFinder(w.word,function(blob,meta){applyFoundPhoto(w.id,blob,meta,w.word,renderGameOrFlash);});
  };
  if($("flashUpload"))$("flashUpload").onclick=function(){$("flashImgFile").click();};
  $("flashImgFile").addEventListener("change",function(){
    var f=this.files[0];this.value="";if(!f)return;
    saveVocabImage(w.id,f).then(function(){
      toast("Đã gắn ảnh của bạn cho '"+w.word+"' — ảnh lưu trên máy này.");
      renderGameOrFlash();
    }).catch(function(){toast("Chưa lưu được ảnh. Hãy chọn file ảnh (JPG/PNG) rồi thử lại nhé.");});
  });
  if($("flashDelImg"))$("flashDelImg").onclick=function(){
    deleteVocabImage(w.id).then(function(){toast("Đã xoá ảnh bạn chọn, quay lại ảnh thật sẵn có.");renderGameOrFlash();});
  };
  $("saveErr").onclick=function(){
    S.errors.unshift({id:Date.now(),type:"Chưa thuộc cụm từ",detail:w.word+" — "+w.meaning,fix:w.colloc||"",date:todayKey()});save();
    toast("Đã lưu '"+w.word+"' vào sổ lỗi để ôn lại.");
  };
  function rate(newLv,xp,msg){
    var oldLv=S.levels[w.id]||0;
    S.levels[w.id]=newLv;bump("flash");recordFlashReview(w.id,newLv);
    if(newLv>oldLv)addXP(xp,msg,{kind:"once",key:"flash-lv-"+w.id+"-"+newLv});
    else addXP(1,msg+" (ôn lại)",{kind:"repeat",key:"flash-review",cap:10});
    flashFlipped=false;flashIdx=(flashIdx+1)%list.length;renderGameOrFlash();
  }
  $("rate0").onclick=function(){rate(0,1,"Không sao, thẻ này sẽ quay lại. Cứ ôn tiếp!");};
  $("rate1").onclick=function(){rate(Math.max(1,lv),5,"Tốt lắm! '"+w.word+"' đã lên tầng Đã hiểu.");};
  $("rate2").onclick=function(){rate(2,10,"Xuất sắc! Bạn đã làm chủ '"+w.word+"'.");};
  $("prevCard").onclick=function(){flashFlipped=false;flashIdx=(flashIdx-1+list.length)%list.length;renderGameOrFlash();};
  $("nextCard").onclick=function(){flashFlipped=false;flashIdx=(flashIdx+1)%list.length;renderGameOrFlash();};
  $("shuffleCard").onclick=function(){flashFlipped=false;flashIdx=Math.floor(Math.random()*list.length);renderGameOrFlash();};
}
function bindFlashChips(){
  document.querySelectorAll("[data-topic]").forEach(function(b){b.onclick=function(){flashTopic=b.dataset.topic;flashIdx=0;flashFlipped=false;vgResetRound();renderGameOrFlash();};});
}
/* ================= DỊCH CÂU ================= */
function dailySentences(){
  var day=Math.floor(Date.now()/86400000);
  function pick(arr,n,seed){var out=[];for(var i=0;i<n;i++)out.push(arr[(seed+i*3)%arr.length]);return out;}
  var a=pick(TRANS.A2,3,day).map(function(s){return{lv:"A2",s:s};});
  var b=pick(TRANS.B1,4,day*2+1).map(function(s){return{lv:"B1",s:s};});
  var c=pick(TRANS.B2,3,day*3+2).map(function(s){return{lv:"B2",s:s};});
  return a.concat(b).concat(c);
}
var ERROR_RULES=[
{re:/although[^.]*\bbut\b/i,type:"Although…but…",msg:"Đã dùng Although thì không dùng thêm but. Chọn một trong hai: “Although…, …” hoặc “… , but …”."},
{re:/\baffect(s|ed)? to\b/i,type:"affect to",msg:"affect là ngoại động từ, không đi với to: “affect people's health” (không phải affect to)."},
{re:/\bspend(s|ing)?\b[^.]*\bto (learn|study|do|work|practise|practice|play|read)\b/i,type:"spend time to V",msg:"spend time + V-ing: “spend two hours learning English” (không phải spend time to learn)."},
{re:/\bdiscuss about\b/i,type:"discuss about",msg:"discuss không đi với about: “discuss the problem”."},
{re:/\bdepend of\b/i,type:"depend of",msg:"depend đi với on: “depend on my parents”."},
{re:/\bmore (better|easier|faster|harder|bigger)\b/i,type:"more + tính từ so sánh",msg:"Không dùng more với tính từ đã ở dạng so sánh: chỉ “better / easier / faster”."},
{re:/\bpeoples\b|\binformations\b|\badvices\b|\bhomeworks\b/i,type:"Danh từ không đếm được",msg:"people / information / advice / homework không thêm -s."},
{re:/\bi am agree\b/i,type:"I am agree",msg:"agree là động từ: “I agree” (không phải I am agree)."},
{re:/\bmarried with\b/i,type:"married with",msg:"married đi với to: “married to someone”."},
{re:/\bdespite of\b/i,type:"despite of",msg:"despite không đi với of: “despite the rain” hoặc “in spite of the rain”."},
{re:/\blisten music\b/i,type:"listen music",msg:"listen đi với to: “listen to music”."},
{re:/\bgo to home\b/i,type:"go to home",msg:"home ở đây là trạng từ: “go home” (không có to)."}
];
function checkErrors(text){return ERROR_RULES.filter(function(r){return r.re.test(text);});}
function renderTrans(){
  var list=dailySentences(),t=todayKey();
  var done=S.transDone[t]||[];
  $("page-trans").innerHTML=
  "<div class='page-head'><span class='kicker'>[03] Dịch câu mỗi ngày</span><h2>10 câu hôm nay: A2 → B2</h2><p>3 câu đời sống A2 · 4 câu B1 · 3 câu học thuật B2. Gõ bản dịch của bạn trước, rồi xem đáp án tự nhiên và bản nâng cấp để tự chấm. Bộ câu đổi mỗi ngày.</p></div>"+
  "<div class='card flat' style='margin-bottom:16px'><div class='spread'><b>Tiến độ hôm nay: "+done.length+"/10 câu</b><span class='mono small'>"+(done.length>=10?"Hoàn thành! 🎉":"Cố lên, từng câu một.")+"</span></div><div class='bar green' style='margin-top:10px'><i style='width:"+(done.length*10)+"%'></i></div>"+
  "<div class='row' style='margin-top:12px'><button class='btn gemini' id='gemAll'>✨ Gemini chấm cả bộ</button></div></div>"+
  "<div class='grid' style='gap:16px'>"+list.map(function(item,i){
    var s=item.s,isDone=done.indexOf(i)>=0;
    return "<div class='card' id='transCard"+i+"'><div class='spread'><span class='row'><span class='mono' style='font-weight:700;color:var(--terra)'>Câu "+(i+1)+"/10</span><span class='tag "+item.lv.toLowerCase()+"'>"+item.lv+"</span></span>"+(isDone?"<span class='tag' style='background:var(--green2)'>✓ Đã chấm</span>":"")+"</div>"+
    "<p class='serif' style='font-size:21px;font-weight:700;margin:12px 0'>"+esc(s[0])+"</p>"+
    "<textarea id='transIn"+i+"' placeholder='Gõ bản dịch tiếng Anh của bạn vào đây…' rows='2'></textarea>"+
    "<div class='row' style='margin-top:12px'><button class='btn primary' data-check='"+i+"'>Kiểm tra &amp; xem đáp án</button><button class='btn gemini' data-gem='"+i+"'>✨ Gemini chấm</button></div>"+
    "<div id='transAns"+i+"'></div></div>";
  }).join("")+"</div>";
  list.forEach(function(item,i){
    document.querySelector("[data-check='"+i+"']").onclick=function(){showTransAnswer(i,item);};
    document.querySelector("[data-gem='"+i+"']").onclick=function(){
      var text=$("transIn"+i).value.trim();
      if(!text){toast("Viết bài trước đã nhé ✍️");$("transIn"+i).focus();return;}
      geminiGrade(transPrompt(item,text));
    };
  });
  $("gemAll").onclick=function(){
    var items=[],answers=[];
    list.forEach(function(item,i){
      var text=$("transIn"+i).value.trim();
      if(text){items.push(item);answers.push(text);}
    });
    if(!items.length){toast("Viết bài trước đã nhé ✍️");$("transIn0").focus();return;}
    geminiGrade(transAllPrompt(items,answers));
  };
}
function showTransAnswer(i,item){
  var s=item.s,text=$("transIn"+i).value.trim();
  if(!text){toast("Hãy gõ bản dịch của bạn trước đã nhé!");$("transIn"+i).focus();return;}
  var errs=checkErrors(text);
  var warnHtml=errs.length?"<div class='warn'><b>⚠️ Kiểm tra theo quy tắc phát hiện lỗi phổ biến:</b><ul style='margin:8px 0 0;padding-left:20px'>"+errs.map(function(e){return "<li><b>"+esc(e.type)+":</b> "+esc(e.msg)+"</li>";}).join("")+"</ul><button class='btn small' style='margin-top:10px' id='saveErrs"+i+"'>📌 Lưu các lỗi này vào sổ lỗi</button></div>"
    :"<div class='ans' style='background:var(--ice2)'><b>✓ Kiểm tra theo quy tắc:</b> không phát hiện lỗi phổ biến nào (Although…but, affect to, spend time to…). Hãy so với đáp án mẫu bên dưới để tự chấm.</div>";
  $("transAns"+i).innerHTML=warnHtml+
  "<div class='ans'><span class='kicker'>Đáp án tự nhiên</span><p class='serif' style='font-size:20px;font-weight:700;margin:8px 0'>"+esc(s[1])+" <button class='btn small' id='sayAns"+i+"'>🔊 Nghe</button></p>"+
  "<div class='up'><span class='kicker'>Bản nâng cấp (Band 6.5+)</span><p style='margin:6px 0'><b>"+esc(s[2])+"</b> <button class='btn small' id='sayUp"+i+"'>🔊 Nghe</button></p></div>"+
  "<p style='margin:12px 0 0'><b>Collocation đáng nhớ:</b> <span class='tag'>"+esc(s[3])+"</span> <button class='btn small ice' id='saveColloc"+i+"'>+ Lưu vào kho từ</button></p></div>"+
  "<p class='small muted' style='margin:14px 0 8px'><b>Tự chấm:</b> so bài của bạn với đáp án mẫu:</p>"+
  "<div class='row'><button class='btn' data-grade='2' style='background:var(--red2)'>😵 Chưa được · +2 XP</button><button class='btn ice' data-grade='5'>🙂 Gần đúng · +5 XP</button><button class='btn green' data-grade='10'>🏆 Tốt · +10 XP</button></div>";
  $("sayAns"+i).onclick=function(){speak(s[1],"en-US");};
  $("sayUp"+i).onclick=function(){speak(s[2],"en-US");};
  $("saveColloc"+i).onclick=function(){
    var exists=allWords().some(function(w){return w.word.toLowerCase()===s[3].toLowerCase();});
    if(exists){toast("Cụm '"+s[3]+"' đã có trong kho từ rồi.");return;}
    S.custom.unshift({id:"c"+Date.now(),word:s[3],ipa:"",meaning:"(từ bài dịch "+item.lv+") "+s[0],colloc:s[3],example:s[2],topic:"Society",pic:suggestPic(s[3],s[0],"Society"),custom:true});
    save();toast("Đã lưu '"+s[3]+"' vào kho từ. Vào Flashcard để ôn nhé!");
  };
  if(errs.length)$("saveErrs"+i).onclick=function(){
    errs.forEach(function(e){S.errors.unshift({id:Date.now()+Math.random(),type:e.type,detail:"Bài dịch: “"+text+"”",fix:e.msg,date:todayKey()});});
    save();toast("Đã lưu "+errs.length+" lỗi vào sổ lỗi.");
  };
  $("transAns"+i).querySelectorAll("[data-grade]").forEach(function(btn){
    btn.onclick=function(){
      var t=todayKey();if(!S.transDone[t])S.transDone[t]=[];
      var first=S.transDone[t].indexOf(i)<0;
      if(first){S.transDone[t].push(i);bump("trans");recordTransGrade(i,parseInt(btn.dataset.grade,10));}
      if(first)addXP(parseInt(btn.dataset.grade,10),"Đã chấm câu "+(i+1)+"!");
      else toast("Chấm lại câu "+(i+1)+" — ôn lại là tốt, XP câu này đã nhận hôm nay rồi (+0 XP).");
      if(S.transDone[t].length>=10&&first)addXP(20,"🎉 Hoàn thành đủ 10 câu hôm nay! Thưởng thêm",{kind:"once",key:"trans-bonus-"+t});
      renderTrans();
      var card=$("transCard"+Math.min(i+1,9));if(card)card.scrollIntoView({behavior:"smooth",block:"center"});
    };
  });
}
/* ================= PHÒNG LUYỆN NGHE (tài liệu của Linh) ================= */
var YT_PLAYLIST="https://youtube.com/playlist?list=PLu5pfIQClZBAf2ZvXK65VKqUaWSlqM9rM";
var PLAYLIST_GROUPS=[
["Buổi sáng & vệ sinh cá nhân","#F5B301",["01 · First Thing in the Morning","02 · Brushing Your Teeth / Flossing","03 · Taking a Shower","04 · Getting Dressed (A Man)","05 · Getting Dressed (A Woman)","06 · Making a Bed","34 · Going to Bed"]],
["Ăn uống & nấu nướng","#FF6B5E",["07 · Making Coffee / Tea","08 · Cold Cereal & Toast","09 · Frying an Egg","10 · Eating Breakfast","21 · Making a Salad","22 · Preparing Vegetables","23 · Making Spaghetti","24 · Cooking Rice","25 · Eating Dinner","61 · Fast Food Restaurant"]],
["Di chuyển","#3E9BD6",["11 · Leaving the House","12 · Taking a Bus","13 · Starting Out","14 · Operating a Car","15 · Driving Along","16 · Taking a Train","17 · Taking a Taxi","18 · Walking Somewhere","19 · Riding a Bicycle","20 · Returning Home"]],
["Việc nhà & chăm sóc nhà cửa","#4CAF6D",["26 · Clearing the Table","27 · Doing Dishes","35 · Doing Laundry","36 · Cleaning the House","37 · Taking Care of a Cat","38 · Taking Care of a Dog","39 · Taking Care of a Lawn","40 · Gardening","41 · Cleaning a Car","42 · Car to a Garage","43 · Changing a Flat Tire","44 · Dealing with Power Failure","45 · Working with Wood","46 · Joining Things with Bolts"]],
["Mua sắm & ngân hàng","#F27AA5",["47 · Shopping for Groceries","48 · Paying for Things","49 · Going to a Bank","50 · Using an ATM"]],
["Điện thoại & thư từ","#8B7BD8",["51 · Making a Phone Call","52 · Answering a Telephone","53 · Leaving a Message","54 · Taking a Message","55 · Using an Answering Machine","56 · Writing a Personal Letter","57 · Mailing a Letter"]],
["Giải trí & đời sống xã hội","#1FA8A0",["28 · Using the Internet","29 · Using a Portable Media Player","30 · Reading","31 · Watching Television","32 · Watching a DVD","33 · Babysitting","58 · Going to a Birthday Party","59 · Going to a Dinner Party","60 · Going to a Movie"]],
["Ôn tập Day 1–5 (A1–A2)","#E07A4A",["Day 1 · Waking Up — 30 Easy Sentences","Day 2 · Brushing Teeth & Washing Face","Day 3 · Making Breakfast","Day 4 · Leaving the House","Day 5 · Taking the Bus"]]];
function ensureListen(){
  if(!S.listenRoom||typeof S.listenRoom!=="object")S.listenRoom={};
  ["checklist","playlist","notes","xpChecklist","xpPlaylist","bookDone","videoSteps","videoStepsXp","bookMarks","bookNotes"].forEach(function(k){if(!S.listenRoom[k]||typeof S.listenRoom[k]!=="object")S.listenRoom[k]={};});
  if(typeof S.listenRoom.currentLesson!=="string")S.listenRoom.currentLesson="";
  if(typeof S.listenRoom.currentPage!=="number"||S.listenRoom.currentPage<1)S.listenRoom.currentPage=1;
  if(typeof S.listenRoom.autoNext!=="boolean")S.listenRoom.autoNext=true;
  return S.listenRoom;
}
function playlistTotal(){return PLAYLIST_GROUPS.reduce(function(a,g){return a+g[2].length;},0);}
function playlistDone(){var lr=ensureListen();return Object.keys(lr.playlist).filter(function(k){return lr.playlist[k];}).length;}
/* ===== BÀI HỌC EVERYDAY ACTIVITIES: video playlist; sách chỉ mở qua Google Drive ===== */
var BOOK_PAGE={1:6,2:8,3:9,4:10,5:12,6:14,7:15,8:16,9:17,10:18,11:19,12:20,13:22,14:23,15:24,16:26,17:27,18:28,19:29,20:30,21:32,22:33,23:34,24:36,25:37,26:38,27:39,28:40,29:42,30:43,31:44,32:45,33:46,34:48,35:50,36:52,37:53,38:54,39:55,40:56,41:58,42:60,43:61,44:62,45:64,46:66,47:67,48:68,49:69,50:70,51:71,52:72,53:74,54:75,55:76,56:77,57:78};
var BOOK_TWO={1:1,4:1,5:1,12:1,15:1,20:1,23:1,28:1,33:1,34:1,35:1,40:1,41:1,44:1,45:1,52:1,57:1};
var VIDEO_UNIT={};
for(var _vi=1;_vi<=32;_vi++)VIDEO_UNIT[_vi]=_vi;
VIDEO_UNIT[33]=0;VIDEO_UNIT[34]=33;VIDEO_UNIT[35]=34;VIDEO_UNIT[36]=35;VIDEO_UNIT[37]=36;VIDEO_UNIT[38]=37;
VIDEO_UNIT[39]=0;VIDEO_UNIT[40]=0;VIDEO_UNIT[41]=38;VIDEO_UNIT[42]=39;
VIDEO_UNIT[43]=0;VIDEO_UNIT[44]=0;VIDEO_UNIT[45]=0;VIDEO_UNIT[46]=0;
VIDEO_UNIT[47]=40;VIDEO_UNIT[48]=41;VIDEO_UNIT[49]=42;VIDEO_UNIT[50]=43;
VIDEO_UNIT[51]=46;VIDEO_UNIT[52]=47;VIDEO_UNIT[53]=48;VIDEO_UNIT[54]=49;VIDEO_UNIT[55]=50;
VIDEO_UNIT[56]=51;VIDEO_UNIT[57]=52;VIDEO_UNIT[58]=53;VIDEO_UNIT[59]=54;VIDEO_UNIT[60]=55;VIDEO_UNIT[61]=56;
var BOOK_ONLY=[{unit:44,title:"Getting and Sending Email",group:5},{unit:45,title:"Using a Cell Phone / Texting",group:5},{unit:57,title:"Having Coffee at a Coffee Shop",group:6}];
function pad2(n){return (n<10?"0":"")+n;}
var LESSON_BY_ID={},LESSON_SEQ=[];
PLAYLIST_GROUPS.forEach(function(g,gi){
  g[2].forEach(function(item,ii){
    var m=item.match(/^(\d+) · (.+)$/),d=item.match(/^Day (\d+) · (.+)$/),L=null;
    if(m){var num=parseInt(m[1],10);L={id:"v"+pad2(num),kind:"video",num:num,title:m[2],unit:VIDEO_UNIT[num]||0,plKey:gi+"-"+ii,group:gi,order:num};}
    else if(d){var dn=parseInt(d[1],10);L={id:"day"+dn,kind:"day",num:dn,title:d[2],unit:0,plKey:gi+"-"+ii,group:gi,order:70+dn};}
    if(L)LESSON_BY_ID[L.id]=L;
  });
});
BOOK_ONLY.forEach(function(b){
  var order=b.unit===44?50.4:(b.unit===45?50.6:61.5);
  LESSON_BY_ID["book"+b.unit]={id:"book"+b.unit,kind:"book",num:b.unit,title:b.title,unit:b.unit,plKey:"",group:b.group,order:order};
});
LESSON_SEQ=Object.keys(LESSON_BY_ID).map(function(k){return LESSON_BY_ID[k];}).filter(function(L){return L.kind!=="book";}).sort(function(a,b){return a.order-b.order;});
function currentLesson(){
  var lr=ensureListen();
  if(LESSON_BY_ID[lr.currentLesson]&&LESSON_BY_ID[lr.currentLesson].kind!=="book")return LESSON_BY_ID[lr.currentLesson];
  for(var i=0;i<LESSON_SEQ.length;i++){var L=LESSON_SEQ[i];if(L.plKey&&!lr.playlist[L.plKey]){lr.currentLesson=L.id;lr.currentPage=1;save();return L;}}
  lr.currentLesson="v01";save();return LESSON_BY_ID.v01;
}
function lessonPages(L){
  if(!L||!L.unit||!BOOK_PAGE[L.unit])return null;
  var p=BOOK_PAGE[L.unit];
  return BOOK_TWO[L.unit]?[p,p+1]:[p];
}
function lessonPdfPage(L){
  var pages=lessonPages(L);if(!pages)return 0;
  var lr=ensureListen(),idx=Math.min(Math.max(lr.currentPage,1),pages.length);
  return pages[idx-1]-3;
}
function lessonName(L){
  if(L.kind==="video")return pad2(L.num)+" · "+L.title;
  if(L.kind==="day")return "Day "+L.num+" · "+L.title;
  return "Unit "+L.unit+" · "+L.title;
}
function lessonPdfPages(L){
  var pages=lessonPages(L);
  return pages?pages.map(function(p){return p-3;}):null;
}
function rangeStr(a){return a.length>1?a[0]+"–"+a[1]:String(a[0]);}
function lessonMeta(L){
  if(L.kind==="day")return "Day "+L.num+" • Video Everyday Activities";
  return "Bài "+pad2(L.num)+(L.unit?" • Unit "+L.unit:"")+" • Video Everyday Activities";
}
function lessonMetaShort(L){
  return L.unit?"Unit "+L.unit:"Video Everyday Activities";
}
function isLessonDone(L){
  var lr=ensureListen();
  return L.kind==="book"?!!lr.bookDone[L.unit]:!!lr.playlist[L.plKey];
}
var YT_LIST_ID="PLu5pfIQClZBAf2ZvXK65VKqUaWSlqM9rM";
/* Chỉ khi mở file HTML trực tiếp (đúng giao thức file:) YouTube mới chặn
   nhúng (lỗi 153, không có referer/origin): lúc đó thay khung nhúng bằng ảnh
   bìa + nút phát mở đúng video trên YouTube tại mốc câu đang học; nghe từng
   câu bằng giọng đọc trong trang.
   Mọi trường hợp còn lại — link http/https trực tiếp, kể cả khi trang xem
   trước bọc web trong khung blob:/about:srcdoc — đều nhúng trình phát
   YouTube ngay trong trang bằng IFrame API, không bắt mở YouTube riêng. */
var IS_FILE_MODE=location.protocol==="file:";
var EV_VIDEO_IDS={1:"j09CRJbPvO0",2:"ZnIshbEnYXg",3:"3Dg9y4OyGgE",4:"Pl-vdVpLpgk",5:"gP9iDCPMwU4",6:"R640JUcNr_Y",7:"6TrjIetSCiI",8:"fXveklA01PU",9:"Fgku-eBEfgY",10:"RFDOTUib0aI",11:"3BIB3Eu4S2g",12:"96iaWItdBR0",13:"Tf54zCxkbBU",14:"lwyprUdqScY",15:"YAlNhQlUmBg",16:"tHRREcPqOHA",17:"blFcyVAxXbE",18:"8UQtQgsVbLc",19:"q5ZC0SBw1H0",20:"B5-mjbC8nfY",21:"fCDI20OWlsI",22:"gQzU-Fwp3x0",23:"lgBNWZTYpRY",24:"yWhkGXNEn70",25:"1c0MkUADQ6o",26:"Ng1wIxbfi3g",27:"wigGXHAjCCU",28:"-CzRsDLvl54",29:"opr9qX9mMtM",30:"TX40DsH-Q8c",31:"DkQ3-9S-GTg",32:"MckDiYfmJxw",33:"We_qdo0d4iU",34:"W6JX4y6ZWMs",35:"CnvHrfdwiaI",36:"Wufu81fOEN8",37:"5Qi8wHZdjqU",38:"sc7Xofk7kQQ",39:"Kh1OhHDWN3A",40:"D5GBu0awkPk",41:"g66G2N9U6GE",42:"2DyIeH3C84A",43:"5tlkUPArQtU",44:"OsCXv4RP1mI",45:"Mve86xAAQxY",46:"geRFI9dE5qg",47:"DG4d2YvZA5U",48:"Rjj2GbrlrBE",49:"dLsn37I8Oxo",50:"U4QCsqsTlAk",51:"hcBwAhGFGCY",52:"Bx_hK0HuqjU",53:"GxOcsNRNx6c",54:"D55rjCYMjHs",55:"F-k_qaVzp2w",56:"kx_rUGHreLk",57:"jmMhPulW5oI",58:"5I1Df_l1tFA",59:"n-hHi9Jtg_U",60:"xPalvrc-rFc",61:"VcvSUTLksZ0",day1:"CHWnYJBR3q8",day2:"MlviGvWp1qw",day3:"racUVA9Coro",day4:"rxfR1Ku6SCM",day5:"7KF8t10Eujo"};
var POD_VIDEO_IDS={A2:["ZlIg18rKtX4","-oVqqrpVEvo","5yWGbm8cbvI","s4FBnSBZssc","JcFwzwUkWJE","ProlGLuGriQ","I1N_MPqXiI0","goLHiPUS_fs","87Nt-7nVCTI","INGdtGoHSv8","jtexMLr6Yxs","9XoSH-UCBn8","8pzPtQwsUeg","5BcuIWIx2E0","WUaRqlnenq4","0W8puiJv6VI","03_Ajexxut0","DtofL_9_AjQ","c-rI2L21KjA","OMmgZLGvdMc","tGvePkiUPNQ","q_ilbziDXOk","WD7vbWoRRHE","9MZYgioQ4c0","CZFy-Ymk6fs","RU7TUBGpF0g","JcXs_EMYakY","-lrX0zBbNG8","AWp_VfnirTw","70t4n1nJQQE","w1x7ZvrM07o","1TzyFniFanw","7YJ5fjfEQxo","thsd0iSDsNk","16rPb6O984k","4RQDUuGtdpg","HGAn-OrNdD0","IHudPAVLpIs","QU_WDQGj0Z8","kZ76rM8hG80","iZpOcYz3JGA","qp9qqeeCXlw","KOiAztXaxyI","iXOKecbR5Rw","lrtHKLpzMPo","XfmTwDHBXwY","xLV5xMtCO-8","N7mBGVn7EBs","4NHWZev5gZI","v61vsT9kALE","lzc2cSueuw0","RVA8yov3KOE","gT00ySa_Uck","XADlqr_bDcI","yjiRi_K_l_Q","jbwPXvc1peY","Jyw3wj_EMp8","FZjg39Oazks","R_s7uSzSc44","ny1wb1nUPEE","6XYCpzBDU1I","HYkC60OsP_I","kGF8a3sAyAU","r_bFApIaz0U","Fs5eUftLcAU","y02Kf4e4HZ4","zwoz8yzTtZA"],B1:["2hxzho5Kyvk","9wjSehO_CFA","KAoNRlu_ajk","Ltj-NvNp8-0","rVtvQ8C51pw","m7TjnfFurSU","CO_4qBY58pk","vFk9pbAiFq0","0JyneMweMQk","_ALLhkXsWIc","7ydNt0up9xM","b9nukP1g1Zk","4tunj4HcUA4","1OrSSIrBUqI","6_tvesgJg6s","ZlQbDRE7jBU","_JOf7RBDCx8","lBHt3sd1TpI","irDiTOV9PEE","Lkc3hWemJz8","HdAqLUdygB8","-RVdUqptaC4","G6x4T_u6EBg","sIF-ulGa6dU","BWfN2JIsV7g","vQIQ-qdGPRU","pTwj0FJfjfA","wr0mSecqJzc","M3qtNiUBkqY","J-_Ky-ipy3E","7oMeyxbYKjM","7vQDN7cJPgQ","xm_ikxINRVU","AXv7q9-dtAY","fsivolr90Sk","4SOLk6pbF18","Z1YF7FXY-NA","fsrjpWIky1E","mMsW5GP22E4","nvOHIHHZe3w","vmyZzpjxBjU","FY1n0tA2kPs","y2RBzlq11rk","t0ioopwSjN0","kNg_h8vTvgs","FpBVjKjJasw","I_BII8CZrP0","1QyBJNaIT3A","_tX1tWySGhM","EhY2p9X-N-Y","Sp3DOyf9-Yc","7bcvr3P-Eew","6pFuhbyVFwI","uv5YUzIbXg4","33oqwYeFgSE","G0aqW3Bx8TA","YPc0ht1Lq_Q","awbtoB1GKnc","Kl8z8BQuoQY","a4QS6Dsq-0o","PldXohlzjG0","0RmIyCn7oI8","4ev2GIM0PC8","d_ePWQ6toaI","JubFWfMWOL4","-Zs3iNBM1ss","hENn9JZPJ40","CHPxEwAgmgI","H9m3pYzHavA","liGeSgjzOqs","q3fPtq1mPYg","7gkIU-OwYJw","-Qw0LhyZiIU","M9HQSNmiDGQ","fgCiWfRCwLY","mMmnduBNN7g","YNuqsjhrz_E","ug5XLTmnegw","onHESqG4bLw","NCbuKoSCmVU","VxPqJko5D0o","aMAmXyRpvtY","J5EtKaFIXa0","mxYKKXccuA8","VJZpGjjGSSk","dNwk5PZ1MFs","gPUarO_Q7Hw","1-inbCUgqMY","FmDGWsV0JKo","ghl9tg_l2sE","j0I0GR2PUxk","QcPALKcyG80","FkVM3Jy2c-U","FEEBOpopzyM","uZgriG0Fx2k","T1WiDdVX1h0","9kgiNYhBnqM","Vu-IrKcP2iQ","k8dBr8Es96c","paW2jthAXsA"]};
function ytIndex(L){return L.kind==="video"?L.num-1:(L.kind==="day"?60+L.num:-1);}
function lessonByYtIndex(idx){
  if(idx>=0&&idx<=60)return LESSON_BY_ID["v"+pad2(idx+1)]||null;
  if(idx>=61&&idx<=65)return LESSON_BY_ID["day"+(idx-60)]||null;
  return null;
}
function ytEmbedSrc(L){
  var base="https://www.youtube.com/embed/videoseries?list="+YT_LIST_ID;
  var idx=ytIndex(L);
  return idx>=0?base+"&index="+idx:base;
}
function ytOpenHref(L){
  var idx=ytIndex(L);
  return idx>=0?"https://www.youtube.com/watch?list="+YT_LIST_ID+"&index="+(idx+1):YT_PLAYLIST;
}
function ytIframeHtml(L){
  return "<iframe src='"+ytEmbedSrc(L)+"' title='Playlist English for Everyday Activities trên YouTube' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' allowfullscreen referrerpolicy='strict-origin-when-cross-origin'></iframe>";
}
function lessonOptionsHtml(cur){
  return PLAYLIST_GROUPS.map(function(g,gi){
    var items=LESSON_SEQ.filter(function(L){return L.group===gi;});
    if(!items.length)return "";
    return "<optgroup label='"+esc(g[0])+"'>"+items.map(function(L){
      var suffix=L.unit?" — Unit "+L.unit:"";
      return "<option value='"+L.id+"'"+(L.id===cur.id?" selected":"")+">"+esc(lessonName(L)+suffix)+"</option>";
    }).join("")+"</optgroup>";
  }).join("");
}
function syncBarHtml(cur){
  var idx=LESSON_SEQ.indexOf(cur),done=isLessonDone(cur),auto=ensureListen().autoNext;
  return "<div class='card room-card sync-bar' id='syncBar' style='--rc:var(--mustard);margin-bottom:16px;padding-top:30px'>"+
  "<div class='spread' style='align-items:flex-start'><div style='flex:1 1 260px;min-width:0'><span class='kicker'>📍 Bài đang học</span>"+
  "<h3 id='syncTitle' style='font-size:clamp(22px,4vw,28px);margin:8px 0 8px'>"+esc(lessonName(cur))+"</h3>"+
  "<span class='sync-meta' id='syncMeta'>"+esc(lessonMeta(cur))+"</span></div>"+
  "<select class='sync-select' id='lessonSelect' aria-label='Chọn bài học'>"+lessonOptionsHtml(cur)+"</select></div>"+
  "<div class='row' style='margin-top:16px'>"+
  "<button class='btn' id='lessonPrev'"+(idx<=0?" disabled":"")+">← Bài trước</button>"+
  "<button class='btn' id='lessonNext'"+(idx>=LESSON_SEQ.length-1?" disabled":"")+">Bài tiếp theo →</button>"+
  "<button class='btn "+(done?"on":"green")+"' id='lessonDoneBtn' aria-pressed='"+done+"'>"+(done?"✓ Đã hoàn thành":"✓ Đánh dấu hoàn thành")+"</button>"+
  "<button class='btn"+(auto?" on":"")+"' id='autoNextBtn' aria-pressed='"+auto+"'>⏭ Tự chuyển bài: "+(auto?"Bật":"Tắt")+"</button>"+
  "</div></div>";
}

function onLessonChanged(){
  dictState.source="lesson";dictState.fillCustom=null;dictState.sideTab="transcript";
  dictState.idxBySource.lesson=0;
  fillReset();refreshDictation();
}

/* ================= PHÒNG DICTATION (nghe – viết – kiểm tra) ================= */
function ensureDict(){
  if(!S.dictation||typeof S.dictation!=="object")S.dictation={};
  var d=S.dictation;
  if(!Array.isArray(d.history))d.history=[];
  if(!d.xpKeys||typeof d.xpKeys!=="object")d.xpKeys={};
  if(typeof d.combo!=="number")d.combo=0;
  if(typeof d.bestCombo!=="number")d.bestCombo=0;
  ["transcripts","progress","notes","writing","structureDraft","external"].forEach(function(k){
    if(!d[k]||typeof d[k]!=="object"||Array.isArray(d[k]))d[k]={};
  });
  if(typeof d.totalSeconds!=="number")d.totalSeconds=0;
  if(!Array.isArray(d.externalLog))d.externalLog=[];
  return d;
}
/*DICT-CORE-START*/
var DICT_CONTRACTIONS={
"i'm":["i","am"],"you're":["you","are"],"he's":["he","is"],"she's":["she","is"],"it's":["it","is"],
"we're":["we","are"],"they're":["they","are"],"i've":["i","have"],"we've":["we","have"],"they've":["they","have"],
"you've":["you","have"],"i'll":["i","will"],"you'll":["you","will"],"he'll":["he","will"],"she'll":["she","will"],
"we'll":["we","will"],"they'll":["they","will"],"don't":["do","not"],"doesn't":["does","not"],"didn't":["did","not"],
"can't":["can","not"],"cannot":["can","not"],"won't":["will","not"],"isn't":["is","not"],"aren't":["are","not"],
"wasn't":["was","not"],"weren't":["were","not"],"haven't":["have","not"],"hasn't":["has","not"],"hadn't":["had","not"],
"wouldn't":["would","not"],"couldn't":["could","not"],"shouldn't":["should","not"],"let's":["let","us"],
"that's":["that","is"],"there's":["there","is"],"what's":["what","is"],"where's":["where","is"],"here's":["here","is"],
"i'd":["i","would"],"you'd":["you","would"],"he'd":["he","would"],"she'd":["she","would"],"we'd":["we","would"],
"they'd":["they","would"],"gonna":["going","to"],"wanna":["want","to"],"gotta":["have","to"]};
var DICT_SPELLING={practise:"practice",favourite:"favorite",colour:"color",organise:"organize",realise:"realize",
centre:"center",travelled:"traveled",programme:"program",licence:"license",defence:"defense",behaviour:"behavior",
neighbour:"neighbor",flavour:"flavor",humour:"humor",labour:"labor",learnt:"learned",spelt:"spelled",grey:"gray"};
function dictUnits(text){
  var units=[];
  String(text||"").split(/\s+/).forEach(function(tok){
    var clean=tok.toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,"");
    if(!clean)return;
    var exp=DICT_CONTRACTIONS[clean];
    if(exp){exp.forEach(function(e){units.push({norm:e,display:e});});return;}
    var n=clean.replace(/[^a-z0-9]/g,"");
    if(!n)return;
    units.push({norm:DICT_SPELLING[n]||n,display:tok.replace(/^[^\w']+|[^\w']+$/g,"")||clean});
  });
  return units;
}
function dictDiff(answerText,userText){
  var A=dictUnits(answerText),U=dictUnits(userText),n=A.length,m=U.length,i,j;
  var dp=[];
  for(i=0;i<=n;i++){dp.push([]);for(j=0;j<=m;j++)dp[i].push(0);}
  for(i=1;i<=n;i++)for(j=1;j<=m;j++)
    dp[i][j]=A[i-1].norm===U[j-1].norm?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
  var ops=[];i=n;j=m;
  while(i>0||j>0){
    if(i>0&&j>0&&A[i-1].norm===U[j-1].norm){ops.push({type:"ok",answer:A[i-1],user:U[j-1]});i--;j--;}
    else if(j>0&&(i===0||dp[i][j-1]>=dp[i-1][j])){ops.push({type:"extra",user:U[j-1]});j--;}
    else{ops.push({type:"miss",answer:A[i-1]});i--;}
  }
  ops.reverse();
  var correct=0,missing=0,extra=0;
  ops.forEach(function(o){if(o.type==="ok")correct++;else if(o.type==="miss")missing++;else extra++;});
  var pct=n+extra===0?0:Math.round(correct/(n+extra)*100);
  return{ops:ops,correct:correct,total:n,missing:missing,extra:extra,pct:pct};
}
function dictPairs(ops){
  var out=[];
  for(var i=0;i<ops.length;i++){
    var a=ops[i],b=ops[i+1];
    if(b&&((a.type==="extra"&&b.type==="miss")||(a.type==="miss"&&b.type==="extra"))){
      out.push({type:"pair",user:a.type==="extra"?a.user:b.user,answer:a.type==="miss"?a.answer:b.answer});i++;
    }else out.push(a);
  }
  return out;
}
/*DICT-CORE-END*/
var dictPoolCache=null;
function dictPool(){
  if(dictPoolCache)return dictPoolCache;
  var out=[];
  LESSONS.forEach(function(l){l.sents.forEach(function(s){out.push({en:s[0],vi:s[1],src:l.title});});});
  dictPoolCache=out;return out;
}
/* Nguồn câu dictation: chỉ transcript thật của đúng video đang mở;
   IELTS/bài nghe sẵn có dùng câu của chính bài đó. */
function dictSourcePool(source){
  var out=[];
  if(source==="ielts"){
    if(typeof IELTS_LISTENING!=="undefined")IELTS_LISTENING.forEach(function(ex){
      ex.script.forEach(function(line){
        splitSentences(line.replace(/^[^:]{1,20}:\s*/,"")).forEach(function(t){
          out.push({en:t,vi:"",src:"IELTS Listening Part "+ex.part+" · "+ex.title});
        });
      });
    });
    if(typeof IELTS_SPEAKING!=="undefined")IELTS_SPEAKING.forEach(function(t){
      t.p2.sample.forEach(function(sent){out.push({en:sent,vi:"",src:"IELTS Speaking · "+t.name});});
    });
    return out;
  }
  if(source==="custom"){
    var ct=dictStored("custom");
    if(ct)return ct.sents.slice();
    return dictState.customSents.slice();
  }
  if(source==="podcast"){
    var pk="podcast:"+podViewingCode()+":"+ensurePodcast().current;
    if(dictState.builtin[pk])return dictState.builtin[pk].slice();
    var pt=dictStored(pk);
    if(pt)return pt.sents.slice();
    var arr=ensurePodcast().sentences[ensurePodcast().current];
    return Array.isArray(arr)?arr.map(function(t){
      return{en:t,vi:"",src:"Podcast "+podViewingCode()+" · "+podName(ensurePodcast().current)};
    }):[];
  }
  var L=currentLesson();
  if(dictState.builtin["lesson:"+L.id])return dictState.builtin["lesson:"+L.id].slice();
  var lt=dictStored("lesson:"+L.id);
  return lt?lt.sents.slice():[];
}
function fillPool(){return dictSourcePool(dictState.source);}
var dictState={source:"lesson",voice:"en-US",rate:1,
  idxBySource:{lesson:0,ielts:0,custom:0,podcast:0},fillLevel:"easy",fillValues:[],fillStatus:[],
  podcastText:"",podcastSents:[],
  fillChecked:false,fillResult:null,fillCountedFor:{},fillFocus:-1,fillCustom:null,
  customText:"",customSents:[],listened:false,mode:"dictation",sideTab:"transcript",autoReplay:false,showVi:false,startedAt:0,keyBound:false,
  type:"fill",started:false,showPaste:false,hintCount:0,arrangeKey:"",arrangeChips:[],arrangeOrder:[],arrangePicked:[],sentText:"",sentHint:"",
  round:1,partsByKey:{},structItems:[],
  builtin:{},builtinLoading:{},builtinMissing:{}};
/* ----- Dictation điền chỗ trống ----- */
var DICT_FUNCTION={the:1,a:1,an:1,to:1,in:1,on:1,at:1,of:1,for:1,with:1,by:1,from:1,into:1,over:1,under:1,after:1,before:1,
and:1,but:1,or:1,so:1,because:1,if:1,when:1,while:1,is:1,are:1,was:1,were:1,be:1,been:1,am:1,do:1,does:1,did:1,
have:1,has:1,had:1,will:1,would:1,can:1,could:1,should:1,i:1,you:1,he:1,she:1,it:1,we:1,they:1,my:1,your:1,his:1,
her:1,its:1,our:1,their:1,me:1,him:1,us:1,them:1,this:1,that:1,these:1,those:1,there:1,here:1,not:1,no:1,very:1,
just:1,as:1,than:1,then:1,up:1,down:1,out:1,off:1,about:1,please:1};
function fillTokens(sentence){
  return String(sentence||"").split(/\s+/).filter(Boolean).map(function(tok){
    var m=tok.match(/^([^\w']*)([\w']+)([^\w']*)$/);
    if(!m)return{raw:tok,lead:"",core:tok,trail:"",norm:"",content:false};
    var units=dictUnits(m[2]);
    var norm=units.map(function(u){return u.norm;}).join(" ");
    var first=units.length?units[0].norm:"";
    return{raw:tok,lead:m[1],core:m[2],trail:m[3],norm:norm,
      content:!!norm&&!(units.length===1&&DICT_FUNCTION[first])};
  });
}
function fillBlankSet(tokens,level){
  var blanks={},contentIdx=[],allIdx=[];
  tokens.forEach(function(t,i){if(t.norm)allIdx.push(i);if(t.content)contentIdx.push(i);});
  if(level==="hard"){allIdx.forEach(function(i){blanks[i]=1;});}
  else if(level==="medium"){
    (contentIdx.length?contentIdx:allIdx).forEach(function(i){blanks[i]=1;});
  }else{ /* easy: ẩn khoảng một nửa từ chính, cách đều nhau */
    var src=contentIdx.length?contentIdx:allIdx;
    var hide=Math.max(1,Math.ceil(src.length/2));
    for(var k=0;k<hide;k++)blanks[src[Math.floor(k*src.length/hide)]]=1;
  }
  return blanks;
}
function fillCurrent(){
  if(dictState.fillCustom)return dictState.fillCustom;
  var pool=fillPool();
  if(!pool.length)return null;
  var idx=dictState.idxBySource[dictState.source]||0;
  if(idx<0||idx>=pool.length)idx=0;
  dictState.idxBySource[dictState.source]=idx;
  return pool[idx];
}
function fillReset(keepListened){
  dictState.fillValues=[];dictState.fillStatus=[];dictState.fillChecked=false;
  dictState.fillResult=null;dictState.fillFocus=-1;dictState.showVi=false;
  dictState.started=false;dictState.hintCount=0;dictState.arrangeKey="";
  dictState.arrangePicked=[];dictState.sentText="";dictState.sentHint="";
  if(typeof dictAutoTimer!=="undefined"&&dictAutoTimer){clearTimeout(dictAutoTimer);dictAutoTimer=null;}
  if(!keepListened)dictState.listened=false;
}
function dictStepsHtml(){
  var q=fillCurrent(),filled=0,total=0;
  if(q){
    var tokens=fillTokens(q.en),blanks=fillBlankSet(tokens,dictState.fillLevel);
    tokens.forEach(function(t,i){
      if(!blanks[i])return;total++;
      if(dictState.fillStatus[i]==="ok"||dictState.fillStatus[i]==="hint"||(dictState.fillValues[i]||"").trim())filled++;
    });
  }
  var cls=["","","","",""];
  if(dictState.fillChecked){cls=["done","done","done","on",""];}
  else if(total&&filled>=total){cls=["done","done","on","",""];}
  else if(dictState.listened||filled>0){cls=["done","on","","",""];}
  else{cls=["on","","","",""];}
  var labels=["Nghe câu","Điền từ còn thiếu","Kiểm tra","Nghe lại câu","Câu tiếp theo"];
  return labels.map(function(l,i){
    return "<span class='dict-step "+cls[i]+"'><span class='n'>"+(cls[i]==="done"?"✓":(i+1))+"</span>"+l+"</span>";
  }).join("");
}
function fillSentenceHtml(){
  var q=fillCurrent();
  if(!q)return "<span class='muted'>Chưa có transcript của đúng video này.</span>";
  var tokens=fillTokens(q.en),blanks=fillBlankSet(tokens,dictState.fillLevel);
  var blankNo=0;
  return tokens.map(function(t,i){
    if(!blanks[i])return "<span class='fill-word'>"+esc(t.raw)+"</span>";
    blankNo++;
    var status=dictState.fillStatus[i]||"";
    var val=status==="hint"?t.core:(dictState.fillValues[i]||"");
    var width=dictState.fillLevel==="hard"?"11ch":Math.min(19,Math.max(7,t.core.length+3.5))+"ch";
    var showAns=dictState.fillChecked&&status==="bad";
    return esc(t.lead)+"<span class='fill-wrap"+(showAns?" show-ans":"")+"'>"+
    "<input type='text' class='fill-in"+(status?" "+status:"")+"' data-fill-i='"+i+"' value='"+esc(val)+"'"+
    " style='width:"+width+"' autocomplete='off' autocapitalize='off' spellcheck='false'"+
    " aria-label='Từ còn thiếu "+blankNo+"'"+(dictState.fillChecked||status==="hint"?" readonly":"")+">"+
    "<span class='fill-ans'>"+esc(t.core)+"</span></span>"+esc(t.trail)+"<span class='fill-word'></span>";
  }).join("");
}
function fillAnswerNorms(i){
  var tokens=fillTokens(fillCurrent().en);
  return tokens[i]?tokens[i].norm:"";
}
function fillInputCorrect(i,value){
  var user=dictUnits(value).map(function(u){return u.norm;}).join(" ");
  return !!user&&user===fillAnswerNorms(i);
}
function fillResultHtml(){
  var r=dictState.fillResult;if(!r)return "";
  var q=fillCurrent(),cls=r.pct>=90?"good":r.pct>=DICT_PASS_PCT?"mid":"low";
  var passed=r.pct>=DICT_PASS_PCT||dictCurrentPassed();
  var lockedNext=!passed&&dictNextLocked(1);
  return "<div class='dict-result'><div class='dict-score'><span class='dict-pct "+cls+"'>"+r.pct+"%</span>"+
  "<span><span class='dict-msg'>"+dictMsg(r.pct)+"</span>"+
  "<span class='dict-break'><span>✓ đúng "+r.correct+"/"+r.total+" "+(dictType()==="fill"?"ô":"từ")+"</span>"+
  (r.hints?"<span>💡 gợi ý "+r.hints+"</span>":"")+
  "<span>"+(passed?"câu tiếp theo đã mở khóa ✓":"cần đạt từ "+DICT_PASS_PCT+"% để mở câu tiếp theo")+"</span></span></span></div>"+
  (passed
    ? "<b>"+esc(q.en)+"</b>"+(q.vi?"<br><span class='muted small'>"+esc(q.vi)+"</span>":"")
    : "<p class='small' style='margin:0;font-weight:750;line-height:1.6'>🔒 Chưa đạt nên câu tiếp theo đang khóa. Bấm <b>Nghe lại câu</b> (video chỉ phát đúng đoạn câu này rồi tự dừng), sửa các ô màu đỏ rồi bấm <b>Kiểm tra lại</b>.</p>")+
  "<div class='row' style='margin-top:13px'><button class='btn ice' data-dict-replay='1'>🔊 Nghe lại câu</button>"+
  (dictParts()&&dictRoundComplete(2)&&!dictRoundComplete(3)
    ? "<button class='btn terra' data-dict-goround='3'>🎙 Sang Lượt 3 Shadowing →</button>"
    : "<button class='btn' data-dict-toshadow='1'>🎙 Nói theo câu này</button>")+
  (dictIsVideoSource()&&dictPoolList().length&&
    (dictParts()?dictRoundsComplete():dictDoneCount()>=dictPoolList().length)?
    "<button class='btn terra' data-dict-next-video='1'>⏭ Video tiếp theo →</button>":
    "<button class='btn terra' data-dict-next='1'"+(lockedNext?" disabled aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+">"+(lockedNext?"🔒 Câu tiếp theo (khóa)":"Câu tiếp theo →")+"</button>")+"</div></div>";
}
function checkFill(){
  if(dictState.fillChecked&&dictState.fillResult&&dictState.fillResult.pct>=DICT_PASS_PCT)return;
  var q=fillCurrent();
  if(!q){toast(dictBuiltinState()==="loading"?"Đang nạp transcript của video này…":"Chưa có câu để kiểm tra.");return;}
  if(!dictState.started){dictStartExercise();return;}
  var type=dictType(),total=0,correct=0,hints=0,userText="",pct=0;
  if(type==="fill"){
    var tokens=fillTokens(q.en),blanks=fillBlankSet(tokens,dictState.fillLevel),userParts=[];
    tokens.forEach(function(t,i){
      if(!blanks[i]){userParts.push(t.core);return;}
      total++;
      var status=dictState.fillStatus[i]||"";
      var val=(dictState.fillValues[i]||"").trim();
      /* Ô đã mở bằng gợi ý: chữ đúng đang hiện sẵn trong ô (vd câu 1 từ
         "Sink." bấm Gợi ý mở từ) nên phải tính là đạt để mở câu tiếp
         theo — trước đây ô gợi ý bị chấm 0, câu ít ô ra 0% và khóa cứng
         không sửa được vì ô gợi ý readonly. XP/combo ở dưới chỉ cộng
         khi không dùng gợi ý, nên mở gợi ý không farm được điểm. */
      if(status==="hint"){hints++;correct++;userParts.push(t.core);return;}
      if(fillInputCorrect(i,val)){correct++;dictState.fillStatus[i]="ok";userParts.push(val);}
      else{dictState.fillStatus[i]="bad";userParts.push(val||"∅");}
    });
    pct=total?Math.round(correct/total*100):0;
    userText=userParts.join(" ");
  }else if(type==="arrange"){
    arrangeEnsure(q);
    userText=dictState.arrangePicked.map(function(ci){return dictState.arrangeChips[ci].core;}).join(" ");
    if(!userText){toast("Bấm các từ để xếp thành câu trước nhé!");return;}
    var diffA=dictDiff(q.en,userText);
    correct=diffA.correct;total=diffA.total;pct=diffA.pct;hints=dictState.hintCount;
  }else{
    userText=(dictState.sentText||"").trim();
    if(!userText){toast("Gõ lại câu bạn nghe được trước nhé!");return;}
    var diffS=dictDiff(q.en,userText);
    correct=diffS.correct;total=diffS.total;pct=diffS.pct;hints=dictState.hintCount;
  }
  /* Chưa đạt 80% thì chưa khóa đáp án: sửa các ô sai rồi Kiểm tra lại,
     và câu tiếp theo vẫn khóa. Đạt rồi mới chốt câu và mở câu sau. */
  dictState.fillChecked=pct>=DICT_PASS_PCT;
  dictState.fillResult={pct:pct,correct:correct,total:total,hints:hints};
  var d=ensureDict();
  var last=d.history[0];
  if(!(last&&last.answer===q.en&&last.user===userText&&last.mode==="fill")){
    d.history.unshift({t:Date.now(),mode:"fill",answer:q.en,user:userText,pct:pct});
    if(d.history.length>240)d.history.length=240;
  }
  var countKey=dictHash(dictNormKey(q.en))+"|"+dictState.fillLevel;
  if(!dictState.fillCountedFor[countKey]){
    dictState.fillCountedFor[countKey]=1;
    if(pct>=90&&hints===0){d.combo++;if(d.combo>d.bestCombo)d.bestCombo=d.combo;}
    else if(pct<90)d.combo=0;
  }
  var poolBefore=dictPoolList(),wasTranscriptComplete=!!(poolBefore.length&&dictDoneCount()>=poolBefore.length);
  var wasRound2Complete=dictParts()?dictRoundComplete(2):false;
  recordDictProgress(pct);
  var transcriptJustComplete=!!(dictIsVideoSource()&&!dictState.fillCustom&&poolBefore.length&&
    !wasTranscriptComplete&&dictDoneCount()>=poolBefore.length);
  var round2JustComplete=!!(dictParts()&&!wasRound2Complete&&dictRoundComplete(2));
  save();
  renderDictModePanel();
  refreshExtPanel();
  refreshDictRoundBar();
  refreshDictSide();
  refreshDictReport();
  updateDictHistory();updateDictCombo();
  if(pct>=80){
    if(dictState.source==="podcast"||dictState.source==="lesson")dailyAwardIf("dict");
    try{ieltsMarkDone("s1-dict",true);}catch(e){}
    if(pct>=90){
      confettiBurst(pct===100);
      var key="f"+dictHash(dictNormKey(q.en))+"|"+dictState.fillLevel;
      if(hints>0)toast("Đạt "+pct+"% — câu tiếp theo đã mở khóa nhé! Câu này dùng gợi ý nên không cộng XP.");
      else if(!d.xpKeys[key]){
        d.xpKeys[key]=1;save();bump("listen");
        addXP(pct===100?15:10,pct===100?"🎯 Dictation chính xác 100%!":"✏️ Dictation đạt "+pct+"%!",{kind:"repeat",key:"dictation",cap:45});
      }else toast("Đạt "+pct+"%! Câu này ở mức này bạn đã nhận XP trước đó rồi.");
    }else toast("Đạt "+pct+"% — câu đã mở trong transcript, câu tiếp theo đã mở khóa nhé!");
    var poolNow=dictPoolList();
    if(round2JustComplete&&dictRoundsComplete()){
      toast("🎉 Xong Dictation lượt 2 và Shadowing lượt 3 — hoàn thành bài!");
      if(dictAutoTimer)clearTimeout(dictAutoTimer);
      dictAutoTimer=setTimeout(function(){
        dictAutoTimer=null;
        if($("dictRoom"))dictAdvanceAfterComplete(dictState.source,"rounds");
      },2600);
    }else if(round2JustComplete){
      toast("✏️ Xong Dictation lượt 2! Sang Lượt 3 Shadowing chậm để hoàn thành bài nhé.");
      if(dictAutoTimer)clearTimeout(dictAutoTimer);
      dictAutoTimer=setTimeout(function(){
        dictAutoTimer=null;
        if($("dictRoom"))dictSetRound(3,{seek:true});
      },2600);
    }else if(transcriptJustComplete&&!dictParts()){
      toast("🎉 Xong toàn bộ transcript của video này!");
      if(dictAutoTimer)clearTimeout(dictAutoTimer);
      dictAutoTimer=setTimeout(function(){
        dictAutoTimer=null;
        if($("dictRoom"))dictAdvanceAfterComplete(dictState.source,"transcript");
      },2600);
    }
  }else toast("Đạt "+pct+"% — chưa đủ "+DICT_PASS_PCT+"% nên câu tiếp theo vẫn khóa. Nghe lại đoạn câu này, sửa các ô đỏ rồi Kiểm tra lại nhé.");
}
/* ================= DICTATION STUDIO 3 CỘT =================
   Trái: chế độ luyện · Giữa: video + điều khiển + câu điền chỗ trống
   Phải: transcript đánh số, chưa đạt thì che bằng dấu chấm. */
var dictPlayer=null,dictReady=false,dictFallback=false,dictSegTimer=null,dictAutoTimer=null,dictPendingPlay=false,dictPendingSeg=null,dictLastIndex=-1,dictSuppressUntil=0,dictActiveSeg=null;
var dictLoop={a:null,b:null,timer:null};
function dictKey(){
  if(dictState.fillCustom)return "custom-sent:"+dictHash(dictNormKey(dictState.fillCustom.en));
  if(dictState.source==="podcast")return "podcast:"+podViewingCode()+":"+ensurePodcast().current;
  if(dictState.source==="ielts")return "ielts";
  if(dictState.source==="custom")return "custom";
  return "lesson:"+currentLesson().id;
}
function dictTitle(){
  if(dictState.fillCustom)return dictState.fillCustom.src||"Câu bạn chọn";
  if(dictState.source==="podcast")return "Podcast "+podViewingCode()+" · "+podName(ensurePodcast().current);
  if(dictState.source==="ielts")return "IELTS Listening & Speaking";
  if(dictState.source==="custom")return "Văn bản của tôi";
  return "English for Everyday Activities · "+lessonName(currentLesson());
}
function dictStored(key){
  var d=ensureDict(),t=d.transcripts[key||dictKey()];
  if(t&&Array.isArray(t.sents)){
    var changed=false;
    t.sents.forEach(function(sent){
      var clean=String(sent.en||"").replace(/^\[\d{1,2}:\d{2}(?::\d{2})?\]\s*/,"");
      if(clean!==sent.en){sent.en=clean;changed=true;}
    });
    if(changed)save();
  }
  return (t&&Array.isArray(t.sents)&&t.sents.length)?t:null;
}
function dictProgressRec(key){
  var d=ensureDict(),k=key||dictKey();
  if(!d.progress[k]||typeof d.progress[k]!=="object")d.progress[k]={done:{},best:{},attempts:0,seconds:0};
  var r=d.progress[k];
  if(!r.done||typeof r.done!=="object")r.done={};
  if(!r.best||typeof r.best!=="object")r.best={};
  if(!r.shadowDone||typeof r.shadowDone!=="object")r.shadowDone={};
  if(!r.shadowBest||typeof r.shadowBest!=="object")r.shadowBest={};
  if(typeof r.attempts!=="number")r.attempts=0;
  if(typeof r.seconds!=="number")r.seconds=0;
  return r;
}

/* ----- Tiến độ dictation & shadowing (làm ngay trong web này) -----
   Dictation chấm ngay trong trang, shadowing ghi âm bằng mic trong trang;
   tiến độ tự ghi theo từng câu vào dictProgressRec, tính vào khẩu phần
   ngày, chuỗi ngày học, XP và điều kiện test chuyển cấp. Dữ liệu
   external/externalLog cũ chỉ còn đọc để giữ tiến độ đã ghi trước đây. */
function extClampInt(v,max){
  var n=parseInt(v,10);
  if(isNaN(n)||n<0)n=0;
  if(typeof max==="number"&&max>0&&n>max)n=max;
  return n;
}
function extTotals(){
  if(dictParts())return{dict:dictRoundTotal(2),shadow:dictRoundTotal(3)};
  var n=dictPoolList().length;
  return{dict:n,shadow:n};
}
function extRec(create){
  var d=ensureDict(),k=dictKey(),r=d.external[k];
  if(!r||typeof r!=="object"){
    var t=extTotals();
    r={dictDone:0,dictTotal:t.dict,shadowDone:0,shadowTotal:t.shadow,
      accuracy:null,date:"",updatedAt:0,xpDictCredited:0,xpShadowCredited:0};
    if(create)d.external[k]=r;
    return r;
  }
  var totals=extTotals();
  if(!(r.dictTotal>0)&&totals.dict>0)r.dictTotal=totals.dict;
  if(!(r.shadowTotal>0)&&totals.shadow>0)r.shadowTotal=totals.shadow;
  r.dictDone=extClampInt(r.dictDone,r.dictTotal||0);
  r.shadowDone=extClampInt(r.shadowDone,r.shadowTotal||0);
  if(typeof r.accuracy!=="number"||r.accuracy<0||r.accuracy>100)r.accuracy=null;
  if(typeof r.xpDictCredited!=="number")r.xpDictCredited=0;
  if(typeof r.xpShadowCredited!=="number")r.xpShadowCredited=0;
  return r;
}
function extDictComplete(r){r=r||extRec(false);return r.dictTotal>0&&r.dictDone>=r.dictTotal;}
function extShadowComplete(r){r=r||extRec(false);return r.shadowTotal>0&&r.shadowDone>=r.shadowTotal;}
function extBothComplete(r){return extDictComplete(r)&&extShadowComplete(r);}
function extCompletedOn(dateKey){
  var log=ensureDict().externalLog||[];
  return log.some(function(x){return x.date===dateKey&&x.bothComplete;});
}
function extSyncToProgress(r,dictDelta,shadowDelta){
  var pool=fillPool(),rec=dictProgressRec();
  if(dictDelta>0)rec.attempts+=dictDelta;
  if(!pool.length)return;
  var dRange=dictParts()?dictRoundRange(2):[0,pool.length];
  var sRange=dictParts()?dictRoundRange(3):[0,pool.length];
  function mapped(done,total,len){
    if(!(total>0)||!(len>0))return 0;
    if(done>=total)return len;
    return Math.min(len,Math.round(done/total*len));
  }
  var dMap=mapped(r.dictDone,r.dictTotal,dRange[1]-dRange[0]);
  var sMap=mapped(r.shadowDone,r.shadowTotal,sRange[1]-sRange[0]);
  var pct=(typeof r.accuracy==="number")?r.accuracy:80;
  for(var i=dRange[0];i<dRange[1];i++){
    if(i-dRange[0]<dMap){
      if(!rec.done[i]||rec.done[i].source==="external")
        rec.done[i]={pct:pct,en:pool[i].en,source:"external"};
      if(typeof rec.best[i]!=="number"||pct>rec.best[i])rec.best[i]=pct;
    }else if(rec.done[i]&&rec.done[i].source==="external")delete rec.done[i];
  }
  for(var j=sRange[0];j<sRange[1];j++){
    if(j-sRange[0]<sMap){
      if(!rec.shadowDone[j]||(rec.shadowDone[j]&&rec.shadowDone[j].source==="external"))
        rec.shadowDone[j]={en:pool[j].en,source:"external"};
    }else if(rec.shadowDone[j]&&rec.shadowDone[j].source==="external")delete rec.shadowDone[j];
  }
}
function extWeeklySummary(){
  var wb=weekBounds(),log=ensureDict().externalLog||[];
  var dict=0,shadow=0,lessons={},accSum=0,accWeight=0;
  log.forEach(function(x){
    if(x.date<wb.mon||x.date>wb.sun)return;
    dict+=x.dictDelta||0;shadow+=x.shadowDelta||0;
    if(x.bothComplete&&x.key)lessons[x.key]=1;
    if(typeof x.accuracy==="number"&&(x.dictDelta||0)>0){
      accSum+=x.accuracy*x.dictDelta;accWeight+=x.dictDelta;
    }
  });
  return{dict:dict,shadow:shadow,lessons:Object.keys(lessons).length,
    accuracy:accWeight?Math.round(accSum/accWeight):null};
}
function extProgressHtml(){
  if(!dictIsVideoSource()||dictState.fillCustom)return "";
  var pool=dictPoolList(),rec=dictProgressRec();
  var dDone,dTotal,sDone,sTotal;
  if(dictParts()){
    dDone=dictRoundDone(2);dTotal=dictRoundTotal(2);
    sDone=dictRoundDone(3);sTotal=dictRoundTotal(3);
  }else{
    dDone=dictDoneCount();dTotal=pool.length;
    sDone=Object.keys(rec.shadowDone||{}).length;sTotal=pool.length;
  }
  var dComplete=dTotal>0&&dDone>=dTotal,sComplete=sTotal>0&&sDone>=sTotal;
  var dPct=dTotal?Math.round(dDone/dTotal*100):0;
  var sPct=sTotal?Math.round(sDone/sTotal*100):0;
  var status;
  if(dComplete&&sComplete)status="🎉 Đã hoàn thành đủ dictation + shadowing của bài này ngay trong web — đã tính vào khẩu phần ngày, XP và chuỗi ngày học.";
  else if(dDone||sDone)status="Tiến độ tự ghi theo từng câu bạn làm ngay trong trang này — không cần ghi tay. Xong cả hai phần sẽ tự chuyển bài tiếp theo.";
  else status="Làm dictation (chấm ngay trong trang) và shadowing (bật mic nói theo, web tự chấm điểm %) ở phòng luyện phía dưới — tiến độ tự ghi theo điểm thật, không cần ghi tay.";
  return "<div class='ext-progress' id='extProgressPanel'>"+
  "<div class='ext-progress-head'><div><h4>🎙 Dictation &amp; Shadowing ngay trong web</h4>"+
  "<p class='ext-sub'>Bài đang học: <b>"+esc(dictTitle())+"</b>. Dictation được chấm ngay tại đây; shadowing bật mic nói theo và web tự chấm điểm % từng câu — đạt từ "+SHADOW_PASS_PCT+"% là câu tự tính vào tiến độ, bạn không phải tự chấm.</p></div>"+
  "<div class='ext-open row'><button class='btn small' id='extCopyYt' type='button'>📋 Copy link YouTube của bài</button></div></div>"+
  "<div class='ext-grid'>"+
  "<div class='ext-box"+(dComplete?" done":"")+"'><div class='ext-box-title'><span>✏️ Dictation"+(dictParts()?" lượt 2":"")+"</span><span>"+dDone+"/"+(dTotal||"—")+" câu"+(dComplete?" · ✓ xong":"")+"</span></div>"+
  "<div class='bar green ext-bar'><i style='width:"+dPct+"%'></i></div></div>"+
  "<div class='ext-box"+(sComplete?" done":"")+"'><div class='ext-box-title'><span>🎙 Shadowing"+(dictParts()?" lượt 3":"")+"</span><span>"+sDone+"/"+(sTotal||"—")+" câu"+(function(){var a=shadowAvgScore();return a?" · điểm TB "+a.avg+"%":"";})()+(sComplete?" · ✓ xong":"")+"</span></div>"+
  "<div class='bar ext-bar'><i style='width:"+sPct+"%'></i></div></div>"+
  "</div>"+
  "<p class='ext-status' id='extStatus' role='status' aria-live='polite'>"+esc(status)+"</p></div>";
}
function refreshExtPanel(){
  var el=$("extProgressPanel");
  if(!el)return;
  el.outerHTML=extProgressHtml();
  bindExtPanel();
}
function bindExtPanel(){
  if(!$("extProgressPanel"))return;
  if($("extCopyYt"))$("extCopyYt").onclick=function(){
    copyText(dictWatchHref(0)).then(function(ok){
      toast(ok?"📋 Đã copy link YouTube của bài.":"Chưa copy được, thử lại nhé.");
    });
  };
}

/* ----- 3 lượt của video Everyday Activities -----
   Cùng một bài lặp 3 lần trong video: lượt 1 nghe hiểu, lượt 2 dictation,
   lượt 3 đọc chậm để shadowing. Mốc chia lượt (chỉ số câu bắt đầu lượt 2/3)
   nạp sẵn trong file transcript; Podcast không lặp 3 lượt nên giữ một lượt. */
function dictParts(){
  if(dictState.source!=="lesson"||dictState.fillCustom)return null;
  var p=dictState.partsByKey[dictKey()],pool=fillPool();
  if(!p||!pool.length)return null;
  if(!(p[0]>0&&p[1]>p[0]&&p[1]<pool.length))return null;
  return{b2:p[0],b3:p[1],n:pool.length};
}
function dictRoundRange(r){
  var p=dictParts();if(!p)return null;
  if(r===1)return[0,p.b2];
  if(r===2)return[p.b2,p.b3];
  return[p.b3,p.n];
}
function dictRoundOfIdx(i){
  var p=dictParts();if(!p)return 0;
  return i<p.b2?1:(i<p.b3?2:3);
}
function dictRoundDone(r){
  var range=dictRoundRange(r);if(!range)return 0;
  var rec=dictProgressRec(),map=r===3?rec.shadowDone:rec.done,n=0;
  for(var i=range[0];i<range[1];i++)if(map[i])n++;
  return n;
}
function dictRoundTotal(r){
  var range=dictRoundRange(r);return range?range[1]-range[0]:0;
}
function dictRoundComplete(r){
  if(r===1)return !!dictProgressRec().listened1;
  var t=dictRoundTotal(r);
  return t>0&&dictRoundDone(r)>=t;
}
function dictRoundsComplete(){
  return !!dictParts()&&dictRoundComplete(2)&&dictRoundComplete(3);
}
function dictRound(){
  if(!dictParts())return 0;
  var r=dictState.round;
  return(r===1||r===2||r===3)?r:1;
}
function dictFirstOpenIdx(r){
  var range=dictRoundRange(r);if(!range)return 0;
  var rec=dictProgressRec(),map=r===3?rec.shadowDone:rec.done;
  for(var i=range[0];i<range[1];i++)if(!map[i])return i;
  return range[0];
}
function dictEnsureIdxInRound(){
  var r=dictRound();if(!r)return;
  var range=dictRoundRange(r),idx=dictState.idxBySource[dictState.source]||0;
  if(idx<range[0]||idx>=range[1])dictState.idxBySource[dictState.source]=dictFirstOpenIdx(r);
}
/* ----- Khóa câu tuần tự: dictation/shadowing phải đạt câu hiện tại mới mở câu sau -----
   Dictation đạt từ 80%, shadowing đạt từ 70% (SHADOW_PASS_PCT) thì câu tính là xong
   và câu kế tiếp mới mở. Câu đã đạt được quay lại ôn; câu sau câu chưa đạt đầu tiên
   (frontier) bị khóa cả ở nút Câu tiếp theo lẫn khi bấm trong transcript. */
var DICT_PASS_PCT=80;
function dictGateMode(){
  if(dictState.fillCustom)return null;
  if(dictParts()){
    var r=dictRound();
    if(r===2)return "dictation";
    if(r===3)return "shadowing";
    return null;
  }
  var m=dictState.mode;
  if(m==="dictation"||m==="shadowing")return m;
  if(m==="structure")return "dictation";
  return null;
}
function dictGateRange(){
  if(dictParts())return dictRoundRange(dictRound());
  var n=dictPoolList().length;
  return n?[0,n]:null;
}
function dictGateDoneMap(mode){
  var rec=dictProgressRec();
  return mode==="shadowing"?rec.shadowDone:rec.done;
}
function dictFrontierIdx(mode){
  mode=mode||dictGateMode();
  var range=dictGateRange();
  if(!mode||!range)return null;
  var map=dictGateDoneMap(mode);
  for(var i=range[0];i<range[1];i++)if(!map[i])return i;
  return range[1];
}
function dictCanGoTo(idx){
  var mode=dictGateMode(),range=dictGateRange();
  if(!mode||!range)return true;
  if(idx<range[0]||idx>=range[1])return false;
  return idx<=dictFrontierIdx(mode);
}
function dictTargetIdx(dir){
  var pool=fillPool();
  if(!pool.length)return null;
  var cur=dictState.idxBySource[dictState.source]||0;
  var range=dictParts()?dictRoundRange(dictRound()):null;
  if(range){
    var len=range[1]-range[0];
    return range[0]+(((cur-range[0]+dir)%len)+len)%len;
  }
  return ((cur+dir)%pool.length+pool.length)%pool.length;
}
function dictNextLocked(dir){
  if(dictState.fillCustom)return false;
  var t=dictTargetIdx(dir||1);
  return t!=null&&!dictCanGoTo(t);
}
function dictCurrentPassed(){
  var mode=dictGateMode();
  if(!mode)return true;
  return !!dictGateDoneMap(mode)[dictCurIdx()];
}
function dictLockMessage(){
  var mode=dictGateMode(),range=dictGateRange(),frontier=dictFrontierIdx(mode);
  var sentNo=(range&&frontier!=null&&frontier<range[1])?(frontier-range[0]+1):null;
  if(mode==="shadowing")
    return "🔒 Hoàn thành câu "+(sentNo||"này")+" trước nhé — bật mic nói theo, web chấm đạt từ "+SHADOW_PASS_PCT+"% mới mở câu tiếp theo.";
  return "🔒 Hoàn thành câu "+(sentNo||"này")+" trước nhé — điền đúng đạt từ "+DICT_PASS_PCT+"% rồi bấm Kiểm tra, câu tiếp theo mới mở.";
}
function dictLockNoteHtml(){
  var mode=dictGateMode();
  if(!mode||dictCurrentPassed()||!dictNextLocked(1))return "";
  var seg=dictSentenceSegment();
  var segTxt=seg?" Video chỉ phát đúng đoạn câu này ("+dictSegmentLabel(seg)+") và tự dừng cuối câu.":"";
  return "<div class='dict-lock-note' role='status'>"+esc(dictLockMessage())+esc(segTxt)+"</div>";
}
/* Mốc đoạn của một câu nằm trong file transcript: start/end là mốc
   phát/dừng, phần tử thứ 4 (audioStart, nếu có) là mốc tiếng thật khi
   mốc slide/phụ đề lệch tiếng. Nhãn transcript/thẻ hiện mốc PHÁT thật.
   Bài 02 (ZnIshbEnYXg) đã chia lại toàn bộ theo tiếng thật nhận dạng
   từ audio (Whisper word timestamps + onset/offset): slide/phụ đề gốc
   TRỄ hơn tiếng khoảng 3,7 giây — Lượt 2 câu 1 "Jenny runs some water
   over her toothbrush." tiếng thật ở 51.0–53.95, còn mốc cũ 54.9 đã là
   câu sau "She squeezes...". Vì hình vẫn là slide câu sau trong lúc
   nghe, khung hình được che toàn bộ khi luyện theo câu
   (dict-slide-cover), che dải chữ ở đáy là chưa đủ. */
function dictAudioStart(q){
  if(!q)return null;
  if(typeof q.audioStart==="number")return q.audioStart;
  return (typeof q.start==="number")?q.start:null;
}
function dictSlideAhead(q){
  return !!(q&&typeof q.audioStart==="number"&&typeof q.start==="number"&&
    q.audioStart-q.start>0.75);
}
function dictPlayStart(q){
  if(!q||typeof q.start!=="number")return null;
  return Math.max(0,dictSlideAhead(q)?q.audioStart:q.start);
}
function dictSentenceSegment(idx){
  var pool=dictPoolList();
  idx=(typeof idx==="number")?idx:dictCurIdx();
  var q=pool[idx];
  if(!q||typeof q.start!=="number")return null;
  var start=dictPlayStart(q);
  var next=pool[idx+1],nextAudio=dictAudioStart(next);
  var end=(typeof q.end==="number"&&q.end>start)?q.end
    :((nextAudio!=null&&nextAudio>start)?nextAudio:start+8);
  if(nextAudio!=null&&nextAudio>start){
    /* end đã nằm trước mốc câu kế (mốc tiếng thật đã chia sát, vd câu
       chia đôi "…into the." / "Sink." nối liền nhau): tin end đó, chỉ
       lùi 0,04 giây để không lố tiếng câu sau — cắt sớm 0,35 giây sẽ
       mất từ cuối. end còn lấn qua câu kế (mốc phụ đề cũ) mới cắt
       sớm 0,35 giây trước tiếng câu kế. */
    var trustedEnd=(typeof q.end==="number"&&q.end<=nextAudio+0.05);
    var cap=nextAudio-(trustedEnd?0.04:0.35);
    if(cap>start+0.6)end=Math.min(end,cap);
    else end=Math.min(end,nextAudio-0.08);
  }
  return{start:start,rawStart:q.start,end:end,idx:idx,
    audioStart:dictAudioStart(q),slideAhead:dictSlideAhead(q)};
}
/* Che TOÀN BỘ khung hình video khi dictation/shadowing theo câu:
   slide trong video gốc đổi sang câu sau trước khi tiếng đọc xong
   (Bài 02 câu 1: tiếng còn là câu Jenny mà hình đã là tube/toothpaste
   của câu sau), và slide cũng in sẵn chữ đáp án — che dải chữ ở đáy
   không đủ. Chỉ nghe tiếng đúng câu đang làm, điều khiển phát/dừng/
   tốc độ bằng thanh ngay bên dưới khung. Lượt 1 nghe hiểu xem video
   bình thường; chế độ Cấu trúc cũng không che. */
function dictCoverNeeded(){
  if(!dictIsVideoSource()||dictState.fillCustom)return false;
  if(dictState.mode!=="dictation"&&dictState.mode!=="shadowing")return false;
  if(dictParts()&&dictRound()===1)return false;
  return !!dictSentenceSegment();
}
function dictCoverHtml(){
  var seg=dictSentenceSegment(),pool=dictPoolList();
  var modeLab=dictState.mode==="shadowing"?"Shadowing":"Dictation";
  var meta=pool.length?dictSentCountLabel()+" · "+modeLab:modeLab;
  if(seg)meta+=" · "+dictSegmentLabel(seg);
  return "<div class='dict-slide-cover' aria-hidden='true'><div class='dict-cover-card'>"+
  "<span class='dict-cover-ic'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.1' stroke-linecap='round' stroke-linejoin='round'><path d='M4 15v-3a8 8 0 0 1 16 0v3'/><rect x='3' y='14' width='4.5' height='7' rx='2'/><rect x='16.5' y='14' width='4.5' height='7' rx='2'/><path d='M19 21a3 3 0 0 1-3 0h-2'/></svg></span>"+
  "<b>Chỉ nghe câu đang làm</b>"+
  "<span class='dict-cover-meta'>"+esc(meta)+"</span>"+
  "<small>Khung hình đã che kín để slide câu sau không lộ đáp án. Bấm ▶ phát / tạm dừng, ↩ nghe lại và chỉnh tốc độ ở thanh điều khiển ngay bên dưới.</small>"+
  "<span class='dict-cover-bars' aria-hidden='true'><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>"+
  "</div></div>";
}
function refreshDictCover(){
  var wrap=$("dictFrameWrap");
  if(!wrap)return;
  var cover=wrap.querySelector(".dict-slide-cover");
  if(cover)cover.outerHTML=dictCoverHtml();
  else wrap.insertAdjacentHTML("beforeend",dictCoverHtml());
  wrap.classList.toggle("dict-cover-on",dictCoverNeeded());
}
function dictSegmentLabel(seg){
  seg=seg||dictSentenceSegment();
  if(!seg)return "";
  return fmtTime(Math.floor(seg.start))+"–"+fmtTime(Math.floor(seg.end));
}
function refreshDictGateUI(){
  var nextBtn=$("dictNextMain"),prevBtn=$("dictPrevMain");
  if(nextBtn){
    var lockedNext=dictNextLocked(1);
    nextBtn.disabled=lockedNext;
    nextBtn.classList.toggle("locked",lockedNext);
    nextBtn.setAttribute("aria-disabled",lockedNext?"true":"false");
    nextBtn.title=lockedNext?dictLockMessage():"Câu tiếp theo (→)";
    nextBtn.innerHTML=(lockedNext?"🔒":"⏭")+"<small>"+(lockedNext?"khóa":"→")+"</small>";
  }
  if(prevBtn){
    var lockedPrev=dictNextLocked(-1);
    prevBtn.disabled=lockedPrev;
    prevBtn.classList.toggle("locked",lockedPrev);
    prevBtn.setAttribute("aria-disabled",lockedPrev?"true":"false");
    prevBtn.title=lockedPrev?dictLockMessage():"Câu trước (←)";
  }
}
function dictInitRound(){
  if(!dictParts())return;
  var rec=dictProgressRec();
  if(rec.round===1||rec.round===2||rec.round===3)dictState.round=rec.round;
  else if(dictRoundComplete(2)&&!dictRoundComplete(3))dictState.round=3;
  else if(rec.listened1||dictRoundDone(2)>0)dictState.round=2;
  else dictState.round=1;
  dictEnsureIdxInRound();
}
function dictRoundTimeLabel(r){
  var pool=fillPool(),range=dictRoundRange(r);
  if(!range||!pool.length)return "";
  var start=r===1?0:(dictPlayStart(pool[range[0]])||0);
  var lastSeg=dictSentenceSegment(range[1]-1);
  var end=lastSeg?lastSeg.end:0;
  return fmtTime(Math.floor(start))+"–"+fmtTime(Math.floor(end));
}
function dictSentCountLabel(){
  var r=dictRound();
  if(r){
    var range=dictRoundRange(r);
    return "Câu "+(dictCurIdx()-range[0]+1)+"/"+(range[1]-range[0])+" · Lượt "+r;
  }
  return "Câu "+(dictCurIdx()+1)+"/"+dictPoolList().length;
}
var DICT_ROUNDS=[
  {r:1,icon:"🎧",name:"Lượt 1 · Nghe hiểu",desc:"Nghe trọn phần 1, bắt ý chính, chưa nhìn chữ"},
  {r:2,icon:"✏️",name:"Lượt 2 · Dictation",desc:"Phần 2 lặp lại — điền từ / sắp xếp / gõ cả câu"},
  {r:3,icon:"🎙",name:"Lượt 3 · Shadowing chậm",desc:"Phần 3 đọc chậm — nói đuổi từng câu, web tự chấm %"}];
function dictRoundBarHtml(){
  if(!dictParts())return "";
  var cur=dictRound();
  return "<div class='dict-roundbar'>"+
  "<p class='rb-note'>Video này lặp cùng một bài <b>3 lượt</b> — học lần lượt từng lượt, transcript bên phải chỉ hiện câu của lượt đang học. Xong <b>Dictation lượt 2 + Shadowing lượt 3</b> ngay trong trang này mới tính hoàn thành bài, tiến độ tự ghi theo từng câu.</p>"+
  "<div class='dict-rounds'>"+DICT_ROUNDS.map(function(m){
    var done=dictRoundComplete(m.r);
    var prog=m.r===1?(done?"✓ Đã nghe xong":"Chưa nghe")
      :(done?"✓ Xong ":"")+dictRoundDone(m.r)+"/"+dictRoundTotal(m.r)+" câu";
    return "<button class='dict-round"+(cur===m.r?" active":"")+(done?" done":"")+"' data-dict-round='"+m.r+"' aria-pressed='"+(cur===m.r)+"'>"+
    "<b>"+m.icon+" "+m.name+"</b><small>"+m.desc+" · "+dictRoundTimeLabel(m.r)+"</small>"+
    "<span class='rb-prog'>"+prog+"</span></button>";
  }).join("")+"</div></div>";
}
function refreshDictRoundBar(){
  ["dictRoundBarWrap","dictRoundBarRail"].forEach(function(id){
    var el=$(id);if(el)el.innerHTML=dictRoundBarHtml();
  });
  bindDictRoundBar();
}
function bindDictRoundBar(){
  document.querySelectorAll("[data-dict-round]").forEach(function(b){b.onclick=function(){
    dictSetRound(parseInt(b.dataset.dictRound,10),{seek:true});
  };});
}
function dictSetRound(r,opts){
  opts=opts||{};
  if(!dictParts())return;
  dictState.round=r;
  var rec=dictProgressRec();rec.round=r;save();
  if(r===2)dictState.mode="dictation";
  if(r===3)dictState.mode="shadowing";
  dictState.idxBySource[dictState.source]=dictFirstOpenIdx(r);
  fillReset();
  document.querySelectorAll("[data-dict-mode]").forEach(function(x){
    var on=x.dataset.dictMode===dictState.mode;
    x.classList.toggle("active",on);x.setAttribute("aria-pressed",on);
  });
  refreshDictRoundBar();
  renderDictModePanel();
  refreshDictSide();
  if(opts.seek){
    if(r===1)dictSeekRoundStart(1,opts.play);
    else if(opts.play===false)dictSeekCurrentSentence(false);
    else{
      if(r===2){dictState.started=true;renderDictModePanel();}
      dictPlaySentence(false);
    }
  }
}
function dictSeekCurrentSentence(play){
  var seg=dictSentenceSegment();
  if(!seg)return false;
  if(play){dictPlaySentence(false);return true;}
  if(dictPlayerReady()){
    dictStopSegTimer();
    try{dictPlayer.seekTo(seg.start,true);dictPlayer.pauseVideo();}catch(e){}
    return true;
  }
  if(dictPlayerCanQueue()){
    dictPendingSeg={start:seg.start,end:seg.end,onEnd:null,pauseOnly:true,key:dictKey(),idx:seg.idx};
    initDictPlayer();
    return true;
  }
  return false;
}
function dictSeekRoundStart(r,play){
  var pool=fillPool(),range=dictRoundRange(r);
  if(!range||!pool.length)return;
  var start=r===1?0:(dictPlayStart(pool[range[0]])||0);
  if(play){
    var last=pool[range[1]-1],afterAudio=dictAudioStart(pool[range[1]]);
    var end=typeof last.end==="number"?last.end+0.4:null;
    if(end!=null&&afterAudio!=null&&end>afterAudio-0.35)end=afterAudio-0.35;
    dictPlaySegment(start,end,r===1?function(){dictMarkListened1(true);}:null);
  }else if(dictPlayerReady()){
    dictStopSegTimer();
    try{dictPlayer.seekTo(Math.max(0,start),true);dictPlayer.pauseVideo();}catch(e){}
  }else if(dictPlayerCanQueue()){
    dictPendingSeg={start:start,end:null,onEnd:null,pauseOnly:true,key:dictKey()};
    initDictPlayer();
  }
}
function dictMarkListened1(fromPlay){
  var rec=dictProgressRec();
  if(!rec.listened1){rec.listened1=true;save();}
  refreshDictRoundBar();
  if(dictRound()===1&&dictMode()!=="structure")renderDictModePanel();
  refreshDictSide();
  if(fromPlay)toast("🎧 Xong lượt 1 nghe hiểu — sang Lượt 2 Dictation nhé!");
}
function dictPoolList(){
  if(dictState.fillCustom)return[dictState.fillCustom];
  return fillPool();
}
function dictCurIdx(){
  if(dictState.fillCustom)return 0;
  return dictState.idxBySource[dictState.source]||0;
}
function dictDoneCount(){
  var pool=dictPoolList(),done=dictProgressRec().done,n=0;
  pool.forEach(function(_,i){if(done[i])n++;});
  return n;
}
function dictMask(en){
  return String(en||"").split(/\s+/).map(function(w){
    var m=w.match(/^([^\w']*)([\w']+)([^\w']*)$/);
    if(!m)return w;
    var dots="";for(var i=0;i<Math.min(m[2].length,12);i++)dots+="•";
    return m[1]+dots+m[3];
  }).join(" ");
}
function dictIsVideoSource(){return dictState.source==="lesson"||dictState.source==="podcast";}
function pad3(n){return (n<100?"0":"")+(n<10?"0":"")+n;}
function dictBuiltinFile(){
  if(dictState.fillCustom)return null;
  if(dictState.source==="lesson"){
    var idx=ytIndex(currentLesson());
    return idx>=0?"assets/transcripts/ev"+pad2(idx+1)+".json":null;
  }
  if(dictState.source==="podcast")
    return "assets/transcripts/"+podViewingCode().toLowerCase()+"-"+pad3(ensurePodcast().current+1)+".json";
  return null;
}
function dictBuiltinState(){
  if(!dictIsVideoSource()||dictState.fillCustom)return "";
  var key=dictKey();
  if(dictState.builtin[key])return "ready";
  if(dictState.builtinMissing[key])return "missing";
  return "loading";
}
function ensureBuiltinTranscript(){
  var file=dictBuiltinFile();
  if(!file)return;
  var key=dictKey();
  if(dictState.builtin[key]||dictState.builtinLoading[key]||dictState.builtinMissing[key])return;
  dictState.builtinLoading[key]=true;
  var title=dictTitle();
  loadTranscriptData(file).then(function(data){
    dictState.builtinLoading[key]=false;
    var sents=(data.s||[]).map(function(a){
      return{en:a[2],vi:"",start:a[0],end:a[1],
        audioStart:(typeof a[3]==="number"?a[3]:null),src:title};
    }).filter(function(x){return x.en;});
    if(!sents.length)throw new Error("empty");
    dictState.builtin[key]=sents;
    if(Array.isArray(data.p)&&data.p.length===2)dictState.partsByKey[key]=data.p;
    if(dictKey()===key)dictInitRound();
    if(dictKey()===key&&dictIsVideoSource()){
      if(dictState.source==="podcast")syncPodcastSentences();
      refreshDictationContent();
      /* Transcript vừa nạp xong: đưa video về đúng đầu đoạn câu đang làm
         (vd Lượt 2 bài 02 câu 1 phát 0:51.0–0:53.95, đúng một câu Jenny
         theo tiếng thật, dừng trước tiếng câu sau ở 0:54.82). */
      var seg=dictSentenceSegment();
      if(seg&&dictGateMode()&&dictState.mode!=="structure"){
        if(dictPendingPlay){dictPendingPlay=false;dictPlaySentence(false);}
        else if(dictPlayerReady()){
          try{if(dictPlayer.getPlayerState()!==1)dictSeekCurrentSentence(false);}catch(e){}
        }else if(dictPlayerCanQueue()&&!dictPendingSeg){
          dictPendingSeg={start:seg.start,end:seg.end,onEnd:null,pauseOnly:true,key:key,idx:seg.idx};
        }
      }
    }
  }).catch(function(){
    dictState.builtinLoading[key]=false;
    dictState.builtinMissing[key]=true;
    if(dictKey()===key&&dictIsVideoSource())refreshDictationContent();
  });
}
function dictVideoList(){
  if(dictState.source==="podcast")return{id:podMeta(podViewingCode()).id,index:ensurePodcast().current};
  var idx=ytIndex(currentLesson());
  return{id:YT_LIST_ID,index:idx>=0?idx:0};
}
/* Tách transcript dán vào: hiểu cả SRT/phụ đề có mốc thời gian lẫn văn bản thường */
function parseTranscript(text){
  var raw=String(text||"").replace(/\r/g,"")
    .replace(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/g,"\n[$1] ")
    .replace(/\((\d{1,2}:\d{2}(?::\d{2})?)\)/g,"\n[$1] ");
  var lines=raw.split("\n"),segs=[],cur=null;
  function tsToSec(s){
    var p=s.replace(",",".").split(":").map(parseFloat);
    if(p.length===3)return p[0]*3600+p[1]*60+p[2];
    if(p.length===2)return p[0]*60+p[1];
    return null;
  }
  lines.forEach(function(line){
    var t=line.trim();
    var m=t.match(/(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)/);
    if(m){cur={start:tsToSec(m[1]),text:""};segs.push(cur);return;}
    var m2=t.match(/^\[?\(?(\d{1,2}:\d{2}(?::\d{2})?)\]?\)?\s+(.+)$/);
    if(m2){segs.push({start:tsToSec(m2[1]),text:m2[2]});cur=null;return;}
    if(/^\d+$/.test(t))return;
    t=t.replace(/<[^>]+>/g,"").trim();
    if(!t)return;
    if(cur)cur.text+=(cur.text?" ":"")+t;
    else segs.push({start:null,text:t});
  });
  /* gộp các đoạn phụ đề thành câu trọn vẹn, giữ mốc bắt đầu của câu */
  var out=[],buf="",bufStart=null;
  function flush(){
    var en=buf.replace(/\s+/g," ").trim();
    if(en.length>1)out.push({en:en,vi:"",start:bufStart});
    buf="";bufStart=null;
  }
  segs.forEach(function(s){
    var parts=String(s.text||"").match(/[^.!?]+[.!?]+["'”)]?\s*|[^.!?]+$/g)||[];
    parts.forEach(function(part){
      if(!buf)bufStart=s.start;
      buf+=(buf?" ":"")+part.trim();
      if(/[.!?]["'”)]?$/.test(part.trim()))flush();
    });
  });
  flush();
  return out.slice(0,200);
}
function recordDictProgress(pct){
  var q=fillCurrent();if(!q)return;
  var rec=dictProgressRec(),idx=dictCurIdx();
  rec.attempts++;
  var now=Date.now();
  if(dictState.startedAt){
    var secs=Math.min(600,Math.round((now-dictState.startedAt)/1000));
    if(secs>0){rec.seconds+=secs;ensureDict().totalSeconds=(ensureDict().totalSeconds||0)+secs;}
  }
  dictState.startedAt=now;
  if(typeof rec.best[idx]!=="number"||pct>rec.best[idx])rec.best[idx]=pct;
  if(pct>=80)rec.done[idx]={pct:Math.max(pct,(rec.done[idx]&&rec.done[idx].pct)||0),en:q.en};
  save();
}
/* ----- điều khiển video trong studio ----- */
function dictPlayerReady(){return dictReady&&dictPlayer;}
function dictStopSegTimer(){if(dictSegTimer){clearInterval(dictSegTimer);dictSegTimer=null;}}
function dictLoopLabel(){
  if(dictLoop.a==null)return "Chưa đặt lặp A–B";
  if(dictLoop.b==null)return "A = "+fmtTime(Math.floor(dictLoop.a))+" · đặt B để lặp";
  return "Đang lặp A–B: "+fmtTime(Math.floor(dictLoop.a))+" → "+fmtTime(Math.floor(dictLoop.b));
}
function dictLoopClear(silent){
  dictLoop.a=null;dictLoop.b=null;
  if(dictLoop.timer){clearInterval(dictLoop.timer);dictLoop.timer=null;}
  document.querySelectorAll(".dict-loop-lab").forEach(function(el){el.textContent=dictLoopLabel();});
  if(!silent)toast("Đã xoá lặp A–B.");
}
function dictNeedPlayer(){
  if(dictPlayerReady())return true;
  toast(IS_FILE_MODE
    ? "Mở file trực tiếp nên video phát trên YouTube — bấm nút ▶ trên ảnh bìa nhé. Nghe từng câu bằng nút Nghe lại ngay trong trang."
    : "Bấm ▶ trực tiếp trên video nhé — nút điều khiển cần trình phát YouTube tải xong.");
  return false;
}
/* Trình phát nhúng đang tải (link http/https): xếp hàng mốc câu/lượt để
   onReady tua đúng mốc, phát và dừng cuối câu — không đẩy sang YouTube riêng
   và không rơi xuống giọng đọc thay thế chỉ vì API chưa tải xong. */
function dictPlayerCanQueue(){
  return !IS_FILE_MODE&&!dictFallback&&!!$("dictFrameWrap");
}
function dictArmSegTimer(start,end,onEnd){
  dictStopSegTimer();
  if(end==null||!(end>start))return;
  dictSegTimer=setInterval(function(){
    if(!dictPlayerReady()){dictStopSegTimer();return;}
    try{
      var t=dictPlayer.getCurrentTime()||0;
      /* end đã được cắt sớm trước tiếng câu sau (dictSentenceSegment);
         dừng ngay khi tiếng câu hiện tại kết thúc, không lố sang câu kế
         trong lúc thẻ dưới vẫn là câu đang làm. */
      if(dictPlayer.getPlayerState()===1&&t>=end-0.06){
        if(dictState.autoReplay&&!onEnd){dictPlayer.seekTo(Math.max(0,start),true);}
        else{
          dictPlayer.pauseVideo();
          try{
            dictPlayer.seekTo(Math.max(start,end-0.15),true);
            dictPlayer.pauseVideo();
          }catch(e2){}
          dictStopSegTimer();if(onEnd)onEnd();
        }
      }
    }catch(e){dictStopSegTimer();}
  },50);
}
function dictPlaySegment(start,end,onEnd,segIdx){
  if(!dictPlayerReady()){
    if(!dictPlayerCanQueue())return false;
    dictPendingSeg={start:start,end:end,onEnd:onEnd||null,key:dictKey(),idx:(typeof segIdx==="number"?segIdx:dictCurIdx())};
    initDictPlayer();
    toast("🎬 Trình phát đang tải — video sẽ phát đúng mốc câu ngay trong trang…");
    return true;
  }
  dictStopSegTimer();
  dictActiveSeg={start:start,end:end,idx:(typeof segIdx==="number"?segIdx:dictCurIdx()),key:dictKey()};
  try{
    dictPlayer.seekTo(Math.max(0,start),true);
    dictPlayer.setPlaybackRate(dictState.rate);
    dictPlayer.playVideo();
  }catch(e){return false;}
  dictArmSegTimer(start,end,onEnd);
  return true;
}
/* Bấm Play trực tiếp trong khung YouTube khi đang dictation/shadowing:
   video vẫn chỉ được phát đoạn câu đang làm ở dưới, không chạy sang câu sau. */
function dictGuardPlaying(){
  if(!dictIsVideoSource()||!dictPlayerReady())return;
  if(dictState.mode!=="dictation"&&dictState.mode!=="shadowing")return;
  if(dictParts()&&dictRound()===1)return;
  var seg=dictSentenceSegment();
  if(!seg)return;
  if(dictSegTimer&&dictActiveSeg&&dictActiveSeg.idx===seg.idx&&dictActiveSeg.key===dictKey())return;
  var t=0;try{t=dictPlayer.getCurrentTime()||0;}catch(e){return;}
  if(t>=seg.start-0.05&&t<seg.end-0.2){
    dictActiveSeg={start:seg.start,end:seg.end,idx:seg.idx,key:dictKey()};
    dictArmSegTimer(seg.start,seg.end,null);
  }else{
    dictPlaySentence(false);
  }
}
function dictPlaySentence(replay){
  var q=fillCurrent();
  if(!q){
    if(dictBuiltinState()==="loading")toast("Đang nạp transcript của video này…");
    else if(dictState.source==="custom"){toast("Dán văn bản của bạn ở cột phải trước nhé!");focusDictPaste();}
    else toast("Video này chưa có transcript nạp sẵn.");
    return;
  }
  dictState.listened=true;
  if(!dictState.startedAt)dictState.startedAt=Date.now();
  var seg=dictSentenceSegment();
  if(dictIsVideoSource()&&seg&&(dictPlayerReady()||dictPlayerCanQueue())){
    dictPlaySegment(seg.start,seg.end,null,seg.idx);
  }else if(dictIsVideoSource()&&seg&&dictFallback&&dictVideoId()){
    /* Khung nhúng dự phòng (không có API): nạp lại đúng đoạn câu, dừng ở cuối câu. */
    var wrap=$("dictFrameWrap");
    if(wrap){wrap.innerHTML="<iframe src='https://www.youtube.com/embed/"+dictVideoId()+
      "?rel=0&playsinline=1&autoplay=1&start="+Math.round(seg.start)+"&end="+Math.max(Math.round(seg.start)+1,Math.round(seg.end))+
      "' title='Video đang học trên YouTube' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' allowfullscreen referrerpolicy='strict-origin-when-cross-origin'></iframe>"+dictCoverHtml();
      refreshDictCover();}
  }else if(dictIsVideoSource()&&dictPlayerReady()&&(dictState.source==="podcast"||dictStored())){
    /* chưa có mốc từng câu: lặp A–B nếu đã đặt, không thì tua lại 5 giây / phát tiếp */
    dictStopSegTimer();
    try{
      dictPlayer.setPlaybackRate(dictState.rate);
      if(dictLoop.a!=null&&dictLoop.b!=null)dictPlayer.seekTo(dictLoop.a,true);
      else if(replay)dictPlayer.seekTo(Math.max(0,(dictPlayer.getCurrentTime()||0)-5),true);
      dictPlayer.playVideo();
    }catch(e){}
  }else if(dictState.autoReplay){
    (function loop(){
      if(!dictState.autoReplay)return;
      speakCb(q.en,dictState.voice,dictState.rate,function(){
        if(dictState.autoReplay&&fillCurrent()===q&&$("dictRoom"))setTimeout(loop,500);
      });
    })();
  }else{
    speak(q.en,dictState.voice,dictState.rate);
  }
  refreshFillBox();
  if(dictState.mode==="dictation"&&dictState.started){
    var first=document.querySelector("[data-fill-i]:not(.ok):not(.hint)")||$("dictSentenceInput");
    if(first)first.focus();
  }
}
function dictPlayPause(){
  if(dictIsVideoSource()&&dictPlayerReady()){
    try{
      if(dictPlayer.getPlayerState()===1){dictPlayer.pauseVideo();dictStopSegTimer();return;}
    }catch(e){}
    /* Dictation/shadowing: Play chỉ phát tiếp trong đoạn câu đang làm;
       đã ở cuối câu hoặc ngoài đoạn thì phát lại đúng câu đó từ đầu. */
    var seg=dictSentenceSegment();
    var inGate=(dictState.mode==="dictation"||dictState.mode==="shadowing")&&!(dictParts()&&dictRound()===1);
    if(seg&&inGate){
      var t=0;try{t=dictPlayer.getCurrentTime()||0;}catch(e){}
      if(t>=seg.start-0.05&&t<seg.end-0.2){
        dictActiveSeg={start:seg.start,end:seg.end,idx:seg.idx,key:dictKey()};
        try{dictPlayer.setPlaybackRate(dictState.rate);dictPlayer.playVideo();}catch(e){}
        dictArmSegTimer(seg.start,seg.end,null);
      }else dictPlaySentence(false);
      return;
    }
    dictStopSegTimer();
    try{dictPlayer.playVideo();}catch(e){}
    return;
  }
  if("speechSynthesis" in window&&speechSynthesis.speaking){speechSynthesis.cancel();return;}
  dictPlaySentence(false);
}
function dictSeekBack(){
  if(dictIsVideoSource()&&(dictState.mode==="dictation"||dictState.mode==="shadowing")&&
     !(dictParts()&&dictRound()===1)&&dictSentenceSegment()){
    dictPlaySentence(true);return;
  }
  if(dictIsVideoSource()&&dictPlayerReady()){
    try{
      dictPlayer.seekTo(Math.max(0,(dictPlayer.getCurrentTime()||0)-5),true);
      dictPlayer.playVideo();
    }catch(e){}
    return;
  }
  dictPlaySentence(true);
}
function dictSetRate(r){
  dictState.rate=r;
  if(dictPlayerReady()){try{dictPlayer.setPlaybackRate(r);}catch(e){}}
  document.querySelectorAll("[data-dictrate]").forEach(function(b){
    b.classList.toggle("active",parseFloat(b.dataset.dictrate)===r);
  });
  ["dictRateMain","dictRateSel"].forEach(function(id){
    var el=$(id);if(el)el.value=String(r);
  });
}
function dictLoopSet(which){
  if(!dictNeedPlayer())return;
  var t=0;try{t=dictPlayer.getCurrentTime()||0;}catch(e){}
  if(which==="a"){
    dictLoop.a=t;
    if(dictLoop.b!=null&&dictLoop.b<=t)dictLoop.b=null;
    toast("Đã đặt A = "+fmtTime(Math.floor(t))+" — phát tới cuối câu rồi bấm Đặt B.");
  }else{
    if(dictLoop.a==null){toast("Đặt A trước nhé — tua tới đầu câu rồi bấm Đặt A.");return;}
    if(t<=dictLoop.a){toast("Điểm B phải sau điểm A — phát thêm một chút rồi đặt B nhé.");return;}
    dictLoop.b=t;
    if(dictLoop.timer)clearInterval(dictLoop.timer);
    dictLoop.timer=setInterval(function(){
      if(!dictPlayerReady()||dictLoop.a==null||dictLoop.b==null)return;
      try{
        if(dictPlayer.getPlayerState()===1&&(dictPlayer.getCurrentTime()||0)>=dictLoop.b)
          dictPlayer.seekTo(dictLoop.a,true);
      }catch(e){}
    },250);
    toast("🔁 Đang lặp đoạn "+fmtTime(Math.floor(dictLoop.a))+" → "+fmtTime(Math.floor(dictLoop.b))+".");
  }
  document.querySelectorAll(".dict-loop-lab").forEach(function(el){el.textContent=dictLoopLabel();});
}
function dictShowFallback(force){
  if(IS_FILE_MODE)return; /* file://: đã có thẻ ảnh bìa, không nhúng iframe lỗi 153 */
  dictFallback=true;dictReady=false;dictPendingSeg=null;
  var wrap=$("dictFrameWrap");
  if(wrap&&(force||!wrap.querySelector("iframe"))){
    /* API lỗi trên http/https vẫn phát ngay trong trang: nhúng thẳng video
       đang học tại mốc câu hiện tại, không bắt mở YouTube riêng. */
    var vid=dictVideoId(),t=dictSentenceStart(),src,seg=dictSentenceSegment();
    if(vid){
      src="https://www.youtube.com/embed/"+vid+"?rel=0&playsinline=1"+(seg?"&start="+Math.round(seg.start)+"&end="+Math.max(Math.round(seg.start)+1,Math.round(seg.end)):(t?"&start="+t:""));
    }else{
      var v=dictVideoList();
      src="https://www.youtube.com/embed/videoseries?list="+v.id+"&index="+v.index;
    }
    wrap.innerHTML="<iframe src='"+src+
    "' title='Video đang học trên YouTube' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' allowfullscreen referrerpolicy='strict-origin-when-cross-origin'></iframe>"+dictCoverHtml();
    refreshDictCover();
  }
}
function dictOpenHref(){
  if(dictState.source==="podcast")return podOpenHref(ensurePodcast().current);
  return ytOpenHref(currentLesson());
}
function dictVideoId(){
  if(dictState.source==="podcast"){
    var arr=POD_VIDEO_IDS[podViewingCode()]||[];
    return arr[ensurePodcast().current]||"";
  }
  var L=currentLesson();
  return (L.kind==="day"?EV_VIDEO_IDS["day"+L.num]:EV_VIDEO_IDS[L.num])||"";
}
function dictSentenceStart(){
  var q=fillCurrent();
  var seg=dictSentenceSegment();
  return seg?Math.floor(seg.start):null;
}
/* Link mở đúng video trên YouTube tại mốc giây của câu/lượt đang học. */
function dictWatchHref(atSec){
  var vid=dictVideoId(),t=(typeof atSec==="number")?atSec:dictSentenceStart();
  if(!vid)return dictOpenHref()+(t?"&t="+t+"s":"");
  var list=dictState.source==="podcast"?podMeta(podViewingCode()).id:YT_LIST_ID;
  return "https://www.youtube.com/watch?v="+vid+(list?"&list="+list:"")+(t?"&t="+t+"s":"");
}
function dictFileCardHtml(){
  var vid=dictVideoId(),title=dictTitle(),t=dictSentenceStart();
  var sub=t
    ? "▶ Mở video trên YouTube tại "+fmtTime(t)+" — mốc câu đang học · nghe từng câu bằng nút Nghe lại trong trang"
    : "▶ Mở video trên YouTube · nghe từng câu bằng nút Nghe lại ngay trong trang";
  return "<div class='embed-wrap embed-yt yt-file-card' id='dictFrameWrap'>"+
  "<a class='yt-file-link' id='dictFilePlay' href='"+dictWatchHref()+"' target='_blank' rel='noopener'"+
  " aria-label='Mở video "+esc(title)+" trên YouTube"+(t?" tại "+fmtTime(t):"")+"'>"+
  (vid?"<img id='dictFileThumb' src='https://i.ytimg.com/vi/"+vid+"/hqdefault.jpg' alt='Ảnh bìa video "+esc(title)+"' loading='lazy' onerror=\"this.style.display='none'\">":"")+
  "<span class='yt-file-shade'></span><span class='yt-file-play' aria-hidden='true'>▶</span>"+
  "<span class='yt-file-cap'><b id='dictFileCapTitle'>"+esc(title)+"</b>"+
  "<small id='dictFileCapSub'>"+esc(sub)+"</small></span></a></div>";
}
/* Cập nhật ảnh bìa/nút phát + link YouTube theo bài và câu đang học. */
function refreshDictFileCard(){
  var open=$("dictOpenLink");
  if(open&&dictIsVideoSource())open.href=dictWatchHref();
  var link=$("dictFilePlay");if(!link)return;
  var vid=dictVideoId(),title=dictTitle(),t=dictSentenceStart();
  link.href=dictWatchHref();
  link.setAttribute("aria-label","Mở video "+title+" trên YouTube"+(t?" tại "+fmtTime(t):""));
  var img=$("dictFileThumb");
  if(img&&vid&&img.getAttribute("src")!=="https://i.ytimg.com/vi/"+vid+"/hqdefault.jpg"){
    img.style.display="";img.src="https://i.ytimg.com/vi/"+vid+"/hqdefault.jpg";
    img.alt="Ảnh bìa video "+title;
  }
  var capT=$("dictFileCapTitle");if(capT)capT.textContent=title;
  var capS=$("dictFileCapSub");
  if(capS)capS.textContent=t
    ? "▶ Mở video trên YouTube tại "+fmtTime(t)+" — mốc câu đang học · nghe từng câu bằng nút Nghe lại trong trang"
    : "▶ Mở video trên YouTube · nghe từng câu bằng nút Nghe lại ngay trong trang";
}
function refreshDictationContent(){
  ensureBuiltinTranscript();
  dictInitRound();
  var title=$("dictVideoTitle");if(title)title.textContent=dictTitle();
  refreshDictFileCard();
  refreshExtPanel();
  refreshDictRoundBar();
  renderDictModePanel();
  refreshDictSide();
  refreshDictReport();
  updateDictCombo();
}
function openDictation(source,mode,opts){
  opts=opts||{};
  var changed=dictState.source!==source||!!dictState.fillCustom;
  dictState.source=source;dictState.fillCustom=null;dictState.sideTab="transcript";
  if(mode)dictState.mode=mode;
  if(opts.play)dictPendingPlay=true;
  fillReset();
  if(changed||opts.force||!$("dictRoom"))refreshDictation();
  else{
    document.querySelectorAll("[data-dict-mode]").forEach(function(x){
      var on=x.dataset.dictMode===dictState.mode;
      x.classList.toggle("active",on);x.setAttribute("aria-pressed",on);
    });
    refreshDictationContent();
    if(opts.play&&dictPlayerReady()){
      try{dictPlayer.playVideo();dictPendingPlay=false;}catch(e){}
    }
  }
  if(opts.scroll){
    var el=$("dictRoom");
    if(el)setTimeout(function(){el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},60);
  }
}
function focusDictPaste(){
  dictState.showPaste=true;dictState.sideTab="transcript";
  refreshDictSide();
  var ta=$("dictTranscriptText");
  if(ta)setTimeout(function(){
    ta.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});
    ta.focus();
  },80);
}
function syncDictVideoIndex(idx){
  if(idx<0||Date.now()<=dictSuppressUntil)return;
  var want=dictVideoList().index;
  if(idx===want){dictLastIndex=idx;return;}
  if(dictState.source==="lesson"){
    var L=lessonByYtIndex(idx);if(!L)return;
    ensureListen().currentLesson=L.id;save();
    refreshSyncUI({});
    dictLastIndex=idx;dictState.idxBySource.lesson=0;fillReset();refreshDictationContent();
      toast("📍 "+lessonName(L)+" • "+lessonMetaShort(L));
  }else if(dictState.source==="podcast"){
    if(idx>=podTotal())return;
    ensurePodcast().current=idx;save();syncPodcastSentences();refreshPodcastUI();
    dictLastIndex=idx;fillReset();refreshDictationContent();
    toast("🎧 Podcast "+podViewingCode()+" · Video "+podName(idx));
  }
}
var dictAdvancing=false;
function dictAdvanceAfterComplete(source,reason,force){
  source=source||dictState.source;
  if(dictAdvancing||(source!=="lesson"&&source!=="podcast"))return false;
  dictAdvancing=true;
  try{
    if(source==="lesson"){
      var cur=currentLesson(),pos=LESSON_SEQ.indexOf(cur),next=LESSON_SEQ[pos+1];
      var awarded=setLessonDone(cur,true);
      if(awarded)addXP(2,"🎬 Đã chinh phục thêm 1 video! ("+playlistDone()+"/"+playlistTotal()+")");
      refreshDailyUI();
      if(!next){toast("🎉 Đã hoàn thành video cuối playlist Everyday Activities rồi!");return false;}
      if(!ensureListen().autoNext&&!force){
        toast("✓ Đã hoàn thành "+lessonName(cur)+" — tự chuyển đang tắt, bấm “Bài tiếp theo” khi sẵn sàng.");
        refreshSyncUI({});refreshDictationContent();
        return false;
      }
      dictPendingPlay=true;
      dictState.idxBySource.lesson=0;
      selectLesson(next.id,{scroll:true});
      toast("⏭ Hoàn thành "+lessonName(cur)+" → chuyển sang "+lessonName(next)+". Transcript của video mới đang được nạp.");
      return true;
    }
    var d=ensurePodcast(),idx=d.current;
    var awardedPod=setPodDone(idx,true);
    if(awardedPod)addXP(2,"🎧 Đã chinh phục Podcast "+podViewingCode()+": "+podName(idx)+"! ("+podDoneCount()+"/"+podTotal()+")");
    if(reason==="transcript")dailyAwardIf("dict");
    refreshDailyUI();
    if(idx>=podTotal()-1){toast("🎉 Đã hoàn thành video cuối playlist Podcast "+podViewingCode()+" rồi!");return false;}
    if(!d.autoNext&&!force){
      toast("✓ Đã hoàn thành Podcast "+podName(idx)+" — tự chuyển đang tắt, bấm “Video tiếp theo” khi sẵn sàng.");
      refreshPodcastUI();refreshDictationContent();
      return false;
    }
    dictState.idxBySource.podcast=0;
    setPodcastCurrent(idx+1,{toast:false,play:true});
    var room=$("dictRoom");
    if(room)setTimeout(function(){room.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},60);
    toast("⏭ Hoàn thành Podcast "+podName(idx)+" → chuyển sang "+podName(idx+1)+". Transcript của video mới đang được nạp.");
    return true;
  }finally{
    setTimeout(function(){dictAdvancing=false;},600);
  }
}
function handleDictEnded(){
  if(!dictIsVideoSource())return;
  var endedIdx=dictLastIndex>=0?dictLastIndex:dictVideoList().index;
  dictLoopClear(true);
  if(dictState.source==="lesson"){
    var lr=ensureListen(),ended=lessonByYtIndex(endedIdx);
    /* xem hết video mới là nghe lượt 1: chưa xong dictation lượt 2 +
       shadowing lượt 3 thì chưa tính hoàn thành bài, không tự chuyển bài */
    if(ended&&ended.id===currentLesson().id&&dictParts()&&!dictRoundsComplete()&&!isLessonDone(ended)){
      dictMarkListened1(false);
      try{dictPlayer.pauseVideo();}catch(e){}
      var needRound=dictRoundComplete(2)?3:2;
      toast("🎧 Đã nghe hết video. Còn "+(needRound===2?"Dictation lượt 2":"Shadowing lượt 3")+" nữa mới hoàn thành bài nhé!");
      dictSetRound(needRound,{seek:true});
      return;
    }
    var awarded=ended?setLessonDone(ended,true):false;
    if(awarded)addXP(2,null);
    if(!lr.autoNext){
      try{dictPlayer.pauseVideo();}catch(e){}
      setTimeout(function(){
        try{if(dictPlayer&&dictPlayer.getPlaylistIndex()!==endedIdx&&dictPlayer.getPlayerState()===1)dictPlayer.pauseVideo();}catch(e){}
      },900);
      return;
    }
    var pos=ended?LESSON_SEQ.indexOf(ended):-1,next=pos>=0?LESSON_SEQ[pos+1]:null;
    if(!next){toast("🎉 Hết playlist Everyday Activities rồi — giỏi quá!");return;}
    dictPendingPlay=true;
    selectLesson(next.id,{});
    toast("⏭ Bài tiếp theo: "+lessonName(next)+(awarded?" (+2 XP)":""));
    return;
  }
  var d=ensurePodcast(),awardedPod=setPodDone(endedIdx,true);
  if(awardedPod)addXP(2,null);
  if(!d.autoNext){
    try{dictPlayer.pauseVideo();}catch(e){}
    setTimeout(function(){
      try{if(dictPlayer&&dictPlayer.getPlaylistIndex()!==endedIdx&&dictPlayer.getPlayerState()===1)dictPlayer.pauseVideo();}catch(e){}
    },900);
    return;
  }
  if(endedIdx>=podTotal()-1){toast("🎉 Hết playlist Podcast "+podViewingCode()+" rồi — giỏi quá!");return;}
  dictPendingPlay=true;
  setPodcastCurrent(endedIdx+1,{toast:false});
  toast("⏭ Podcast tiếp theo: "+podName(endedIdx+1)+(awardedPod?" (+2 XP)":""));
}
function createDictPlayer(){
  if(IS_FILE_MODE||!$("dictPlayer"))return;
  if(dictPlayer){try{dictPlayer.destroy();}catch(e){}dictPlayer=null;}
  dictReady=false;dictFallback=false;
  dictLastIndex=dictVideoList().index;
  dictSuppressUntil=Date.now()+3000;
  try{
    var pv={rel:0,playsinline:1};
    dictPlayer=new YT.Player("dictPlayer",{
      width:"100%",height:"100%",
      playerVars:pv,
      events:{
        onReady:function(){
          dictReady=true;
          var v=dictVideoList();
          dictLastIndex=v.index;dictSuppressUntil=Date.now()+2500;
          var cueSeg=(dictGateMode()&&dictState.mode!=="structure")?dictSentenceSegment():null;
          var cueStart=cueSeg?cueSeg.start:0;
          try{
            if(dictPendingPlay||dictPendingSeg)dictPlayer.loadPlaylist({listType:"playlist",list:v.id,index:v.index,startSeconds:cueStart});
            else dictPlayer.cuePlaylist({listType:"playlist",list:v.id,index:v.index,startSeconds:cueStart});
          }catch(e){}
          /* Transcript chưa nạp xong thì giữ pendingPlay để phát đúng câu khi nạp xong. */
          if(cueSeg||!dictGateMode()||dictBuiltinState()!=="loading")dictPendingPlay=false;
          try{dictPlayer.setPlaybackRate(dictState.rate);}catch(e){}
          /* Mốc câu/lượt đã xếp hàng lúc trình phát đang tải: tua đúng mốc,
             phát trong trang và dừng cuối câu như khi bấm lúc đã sẵn sàng. */
          var seg=dictPendingSeg;dictPendingSeg=null;
          if(seg&&seg.key===dictKey()){
            if(seg.pauseOnly){
              dictStopSegTimer();
              try{dictPlayer.seekTo(Math.max(0,seg.start),true);dictPlayer.pauseVideo();}catch(e){}
            }else dictPlaySegment(seg.start,seg.end,seg.onEnd,seg.idx);
          }
        },
        onStateChange:function(e){
          if(e.data===0){handleDictEnded();return;}
          if(e.data===1||e.data===3||e.data===5){
            var idx=-1;try{idx=dictPlayer.getPlaylistIndex();}catch(err){}
            if(idx>=0)syncDictVideoIndex(idx);
          }
          if(e.data===1)dictGuardPlaying();
        },
        onError:function(e){
          /* Lỗi cấu hình trình phát (5/153) trên http/https: thay bằng khung
             nhúng thẳng trong trang thay vì để khung lỗi bắt mở YouTube riêng. */
          if(e&&(e.data===5||e.data===153)&&!dictFallback){
            try{dictPlayer.destroy();}catch(err){}
            dictPlayer=null;
            dictShowFallback(true);
          }
        }
      }
    });
  }catch(e){dictShowFallback();}
}
function initDictPlayer(){
  if(IS_FILE_MODE||!$("dictPlayer"))return;
  if(window.YT&&window.YT.Player){createDictPlayer();return;}
  if(typeof initYtPlayer==="function")initYtPlayer();
}
/* Transcript của từng video đã được nạp sẵn trong assets/transcripts/
   (phụ đề thật của đúng video, kèm mốc từng câu) — mở bài là học ngay,
   không dán transcript, không tự lấy phụ đề từ trình duyệt. */
function saveDictTranscript(sents,rawText,srcKind,ctx){
  ctx=ctx||{};
  var key=ctx.key||dictKey(),source=ctx.source||dictState.source,title=ctx.title||dictTitle(),d=ensureDict();
  d.transcripts[key]={sents:sents.map(function(s){
      return{en:s.en,vi:s.vi||"",start:(typeof s.start==="number"?s.start:null),src:title};
    }),raw:rawText||"",src:srcKind||"paste",updated:Date.now()};
  d.progress[key]={done:{},best:{},attempts:0,seconds:(d.progress[key]||{}).seconds||0};
  if(source==="podcast"){
    var code=ctx.podCode||podViewingCode();
    var idx=typeof ctx.podIndex==="number"?ctx.podIndex:ensurePodcast().current;
    podState(code).sentences[idx]=sents.map(function(s){return s.en;});
    if(code===podViewingCode()&&idx===ensurePodcast().current){
      dictState.podcastText=sents.map(function(s){return s.en;}).join(" ");
      dictState.podcastSents=sents.map(function(s){
        return{en:s.en,vi:"",start:(typeof s.start==="number"?s.start:null),src:title};
      });
    }
  }
  if(source==="custom"&&dictState.source==="custom"){
    dictState.customText=rawText||sents.map(function(s){return s.en;}).join(" ");
    dictState.customSents=sents.map(function(s){
      return{en:s.en,vi:"",start:(typeof s.start==="number"?s.start:null),src:"Văn bản của tôi"};
    });
  }
  save();
  if(dictKey()===key){
    dictState.idxBySource[dictState.source]=0;
    dictState.fillCustom=null;
    dictState.showPaste=false;
    fillReset();
    refreshDictationContent();
    refreshPodcastUI();
  }
}
/* ----- cột phải: transcript đánh số ----- */
function dictTranscriptListHtml(){
  var pool=dictPoolList(),idx=dictCurIdx(),rec=dictProgressRec();
  if(!pool.length){
    var st=dictBuiltinState();
    var msg=st==="loading"?"⏳ Đang nạp transcript của đúng video này…":
      st==="missing"?"Video này chưa có transcript nạp sẵn — bạn vẫn xem video và học Shadowing bằng nút phát, hoặc chuyển video tiếp theo.":
      dictState.source==="custom"?"Dán văn bản của bạn ở ô dưới đây để web tách thành từng câu đánh số.":
      "Chưa có câu nào ở nguồn này.";
    return "<p class='small muted' style='padding:14px 8px;margin:0'>"+msg+"</p>";
  }
  var r=dictRound(),range=r?dictRoundRange(r):[0,pool.length];
  var doneMap=r===3?rec.shadowDone:rec.done;
  var gateMode=dictGateMode(),frontier=dictFrontierIdx(gateMode);
  var html="";
  for(var i=range[0];i<range[1];i++){
    var s=pool[i];
    var isDone=r!==1&&!!doneMap[i],isCur=i===idx;
    var isLocked=!!gateMode&&frontier!=null&&i>frontier;
    var rowSeg=dictSentenceSegment(i);
    var time=rowSeg?"<span class='ttime'>"+fmtTime(Math.floor(rowSeg.start))+"</span>":"";
    html+="<button class='dict-trow"+(isCur?" current":"")+(isDone?" done":"")+(isLocked?" locked":"")+"' data-dict-sent='"+i+"'"+
    (isLocked?" aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+
    " aria-label='Câu "+(i-range[0]+1)+(r?" của lượt "+r:"")+(isDone?" — đã đạt":isLocked?" — đang khóa, hoàn thành câu trước trước":"")+"'>"+
    "<span class='tnum'>"+(isDone?"✓":isLocked?"🔒":(i-range[0]+1))+"</span>"+
    "<span class='ttext"+(isDone?"":" tmask")+"'>"+esc(isDone?s.en:dictMask(s.en))+"</span>"+time+
    (isDone?"<span class='tdone'>✓</span>":isLocked?"<span class='tlock'>khóa</span>":"")+"</button>";
  }
  return html;
}
function dictSideCounts(){
  var pool=dictPoolList(),r=dictRound();
  if(r){
    var meta=DICT_ROUNDS[r-1];
    if(r===1)return{total:meta.icon+" "+meta.name+" — "+dictRoundTotal(1)+" câu",
      prog:dictRoundComplete(1)?"✓ Đã nghe xong lượt 1":"Chữ đang che — nghe bắt ý",
      pct:dictRoundComplete(1)?100:0,
      hint:"🎧 Lượt 1 chỉ nghe bắt ý chính. Bấm một câu để nghe lại đúng đoạn câu đó."};
    return{total:meta.icon+" "+meta.name+" — "+dictRoundTotal(r)+" câu",
      prog:"Đã đạt "+dictRoundDone(r)+"/"+dictRoundTotal(r)+" câu"+(r===3?(function(){var a=shadowAvgScore();return a?" · điểm TB "+a.avg+"%":"";})():""),
      pct:dictRoundTotal(r)?Math.round(dictRoundDone(r)/dictRoundTotal(r)*100):0,
      hint:r===3?"🎙 Nói theo từng câu — web tự chấm %, đạt từ "+SHADOW_PASS_PCT+"% mới mở câu tiếp theo. Video chỉ phát đúng đoạn câu đang làm rồi tự dừng cuối câu."
                :"✏️ Điền đúng đạt từ "+DICT_PASS_PCT+"% mới mở câu tiếp theo — câu sau đang khóa 🔒. Video chỉ phát đúng đoạn câu đang làm rồi tự dừng cuối câu."};
  }
  var doneN=dictDoneCount();
  return{total:pool.length+" câu",prog:"Đã đạt "+doneN+"/"+pool.length+" câu",
    pct:pool.length?Math.round(doneN/pool.length*100):0,
    hint:dictGateMode()==="shadowing"
      ?"🎙 Nói theo từng câu — web tự chấm %, đạt từ "+SHADOW_PASS_PCT+"% mới mở câu tiếp theo. Video chỉ phát đúng đoạn câu đang làm."
      :"✏️ Điền đúng đạt từ "+DICT_PASS_PCT+"% mới mở câu tiếp theo — câu sau đang khóa 🔒. Video chỉ phát đúng đoạn câu đang làm."};
}
function dictMoreVideosHtml(){
  if(dictState.source==="podcast"){
    var d=ensurePodcast(),total=podTotal(),rows="";
    for(var i=0;i<total;i++){
      rows+="<button class='dict-more-row"+(i===d.current?" current":"")+"' data-dict-pod='"+i+"'>"+
      "<span>"+(d.done[i]?"✓":"🎧")+"</span><span style='flex:1;min-width:0'>"+esc(podName(i))+"</span></button>";
    }
    return rows;
  }
  if(dictState.source==="lesson"){
    var cur=currentLesson();
    return LESSON_SEQ.filter(function(L){return L.kind!=="book";}).map(function(L){
      return "<button class='dict-more-row"+(L.id===cur.id?" current":"")+"' data-dict-lesson='"+L.id+"'>"+
      "<span>"+(isLessonDone(L)?"✓":"🎬")+"</span><span style='flex:1;min-width:0'>"+esc(lessonName(L))+"</span></button>";
    }).join("");
  }
  return "<p class='small muted' style='padding:14px 8px;margin:0'>Chọn nguồn Bài đang học hoặc Podcast ở cột trái để xem danh sách video.</p>";
}
function dictSideHtml(){
  var pool=dictPoolList(),counts=dictSideCounts(),stored=dictStored();
  var tab=dictState.sideTab||"transcript";
  var paste="";
  if(dictState.source==="custom"&&!dictState.fillCustom){
    paste="<div class='dict-paste'><b style='font-family:\"Baloo 2\",sans-serif'>📋 Văn bản của tôi</b>"+
    "<p class='small muted' style='margin:4px 0 9px'>"+(stored?"Đang thay văn bản đã lưu ("+stored.sents.length+" câu). Dán bản mới rồi bấm Lưu.":
      "Dán đoạn tiếng Anh của bạn, web tự tách thành từng câu để luyện.")+"</p>"+
    "<textarea id='dictTranscriptText' rows='4' placeholder='Dán đoạn tiếng Anh của bạn vào đây…'>"+esc(stored?stored.raw||"":"")+"</textarea>"+
    "<div class='row' style='margin-top:9px'><button class='btn small ice' id='dictTranscriptSave'>Lưu &amp; tách câu</button>"+
    (stored?"<button class='btn small' id='dictTranscriptClear'>Xoá văn bản đã lưu</button>":"")+"</div></div>";
  }
  return "<div class='dict-tabs' role='tablist'>"+
  "<button class='"+(tab==="transcript"?"active":"")+"' data-dict-tab='transcript'>Transcript</button>"+
  "<button class='"+(tab==="more"?"active":"")+"' data-dict-tab='more'>Video khác</button></div>"+
  (tab==="more"
    ? "<div class='dict-transcript-list' id='dictMoreList'>"+dictMoreVideosHtml()+"</div>"
    : "<div class='spread' style='margin-bottom:8px'><span class='small' style='font-weight:800' id='dictSentTotal'>"+counts.total+"</span>"+
      "<span class='small muted' id='dictSentProg'>"+counts.prog+"</span></div>"+
      "<div class='bar green' style='margin-bottom:10px'><i id='dictSentBar' style='width:"+counts.pct+"%'></i></div>"+
      (pool.length?"<div class='dict-side-hint'>"+counts.hint+"</div>":"")+
      "<div class='dict-transcript-list' id='dictTranscriptList'>"+dictTranscriptListHtml()+"</div>"+paste);
}
function refreshDictSide(){
  var side=$("dictSide");if(!side)return;
  var list=$("dictTranscriptList");
  var shouldPaste=dictState.source==="custom"&&!dictState.fillCustom;
  var hasPaste=!!side.querySelector(".dict-paste");
  if(list&&(dictState.sideTab||"transcript")==="transcript"&&hasPaste===shouldPaste){
    var pool=dictPoolList(),counts=dictSideCounts();
    var listKey=dictKey()+"|"+pool.length+"|r"+dictRound()+"|g"+(dictGateMode()||"")+"|f"+dictFrontierIdx();
    if(list.dataset.listKey!==listKey){
      /* đổi video/nguồn: dựng lại danh sách câu */
      list.innerHTML=dictTranscriptListHtml();
      list.dataset.listKey=listKey;
      list.querySelectorAll("[data-dict-sent]").forEach(function(b){b.onclick=function(){
        dictJumpTo(parseInt(b.dataset.dictSent,10),true);
      };});
    }else if(pool.length){
      /* cùng video: chỉ cập nhật câu hiện tại + câu đã đạt, tránh dựng lại
         hàng trăm dòng transcript mỗi lần nghe/kiểm tra */
      var idx=dictCurIdx(),rec=dictProgressRec();
      var done=dictRound()===3?rec.shadowDone:rec.done;
      var prev=list.querySelector(".dict-trow.current");
      if(prev&&parseInt(prev.dataset.dictSent,10)!==idx)prev.classList.remove("current");
      var curRow=list.querySelector("[data-dict-sent='"+idx+"']");
      if(curRow)curRow.classList.add("current");
      if(dictRound()!==1&&done[idx]&&curRow&&!curRow.classList.contains("done")){
        curRow.classList.add("done");
        var num=curRow.querySelector(".tnum");if(num)num.textContent="✓";
        var txt=curRow.querySelector(".ttext");
        if(txt){txt.classList.remove("tmask");txt.textContent=pool[idx].en;}
        if(!curRow.querySelector(".tdone")){
          var tick=document.createElement("span");tick.className="tdone";tick.textContent="✓";
          curRow.appendChild(tick);
        }
      }
    }
    var hintEl=side.querySelector(".dict-side-hint");
    if(pool.length&&!hintEl){
      hintEl=document.createElement("div");
      hintEl.className="dict-side-hint";
      list.parentNode.insertBefore(hintEl,list);
    }
    if(hintEl)hintEl.textContent=counts.hint;
    if($("dictSentTotal"))$("dictSentTotal").textContent=counts.total;
    if($("dictSentProg"))$("dictSentProg").textContent=counts.prog;
    if($("dictSentBar"))$("dictSentBar").style.width=counts.pct+"%";
    var cur=list.querySelector(".dict-trow.current");
    if(cur){
      var top=cur.offsetTop,bottom=top+cur.offsetHeight;
      if(top<list.scrollTop||bottom>list.scrollTop+list.clientHeight)
        list.scrollTop=Math.max(0,top-60);
    }
    return;
  }
  side.innerHTML=dictSideHtml();
  bindDictSide();
}
function bindDictSide(){
  document.querySelectorAll("[data-dict-tab]").forEach(function(b){b.onclick=function(){
    dictState.sideTab=b.dataset.dictTab;refreshDictSide();
  };});
  document.querySelectorAll("[data-dict-sent]").forEach(function(b){b.onclick=function(){
    dictJumpTo(parseInt(b.dataset.dictSent,10),true);
  };});
  document.querySelectorAll("[data-dict-lesson]").forEach(function(b){b.onclick=function(){
    selectLesson(b.dataset.dictLesson,{});
  };});
  document.querySelectorAll("[data-dict-pod]").forEach(function(b){b.onclick=function(){
    setPodcastCurrent(parseInt(b.dataset.dictPod,10),{toast:false});
  };});
  if($("dictTranscriptSave"))$("dictTranscriptSave").onclick=function(){
    var text=$("dictTranscriptText").value.trim();
    var sents=parseTranscript(text);
    if(!sents.length){toast("Dán văn bản tiếng Anh vào ô trước nhé!");return;}
    saveDictTranscript(sents,text,"paste");
    toast("📋 Đã tách thành "+sents.length+" câu.");
    dictPlaySentence(false);
  };
  if($("dictTranscriptClear"))$("dictTranscriptClear").onclick=function(){
    var d=ensureDict();
    delete d.transcripts[dictKey()];
    d.progress[dictKey()]={done:{},best:{},attempts:0,seconds:0};
    if(dictState.source==="podcast"){
      var pd=ensurePodcast();
      delete pd.sentences[pd.current];
      syncPodcastSentences();
    }
    dictState.idxBySource[dictState.source]=0;
    fillReset();save();refreshDictationContent();refreshPodcastUI();
    toast("Đã xoá văn bản đã lưu.");
  };
}
function dictJumpTo(i,play){
  var pool=dictPoolList();
  if(i<0||i>=pool.length)return;
  if(!dictState.fillCustom&&dictGateMode()&&!dictCanGoTo(i)){
    toast(dictLockMessage());
    refreshDictGateUI();
    return;
  }
  if(dictState.fillCustom)dictState.fillCustom=null;
  if(dictParts()){
    var r=dictRoundOfIdx(i);
    if(r!==dictRound()){
      dictState.round=r;
      var rec=dictProgressRec();rec.round=r;save();
      if(r===2)dictState.mode="dictation";
      if(r===3)dictState.mode="shadowing";
      refreshDictRoundBar();
    }
  }
  dictState.idxBySource[dictState.source]=i;
  fillReset();
  if(play&&dictRound()!==1)dictState.started=true;
  refreshFillBox();
  renderDictModePanel();
  refreshDictSide();
  refreshDictGateUI();
  if(play)dictPlaySentence(false);
}
/* ----- báo cáo luyện dictation ----- */
function dictReportHtml(){
  var pool=dictPoolList(),rec=dictProgressRec(),doneN=dictDoneCount();
  var bestVals=Object.keys(rec.best).map(function(k){return rec.best[k];});
  var acc=bestVals.length?Math.round(bestVals.reduce(function(a,b){return a+b;},0)/bestVals.length):0;
  var mins=Math.floor(rec.seconds/60),secs=rec.seconds%60;
  var timeStr=mins>0?mins+" phút "+secs+" giây":secs+" giây";
  var firstStat=dictParts()
    ? "<div class='dict-stat'><b>"+dictRoundDone(2)+"/"+dictRoundTotal(2)+"</b><small>dictation lượt 2 đã đạt</small></div>"+
      "<div class='dict-stat'><b>"+dictRoundDone(3)+"/"+dictRoundTotal(3)+"</b><small>shadowing lượt 3 đã nói theo</small></div>"
    : "<div class='dict-stat'><b>"+doneN+"/"+pool.length+"</b><small>câu đã đạt của bài</small></div>"+
      "<div class='dict-stat'><b>"+acc+"%</b><small>độ chính xác TB bài này</small></div>";
  return "<h4>📊 Báo cáo luyện Dictation</h4>"+
  "<div class='dict-report-grid'>"+firstStat+
  "<div class='dict-stat'><b>"+timeStr+"</b><small>thời gian luyện bài này</small></div>"+
  "<div class='dict-stat'><b>"+rec.attempts+"</b><small>lần kiểm tra</small></div></div>"+
  "<p class='small muted' style='margin:0 0 10px'>Câu đạt ≥80% sẽ mở chữ trong transcript và tính vào tiến độ thật (điều kiện test hết Everyday Activities lên Podcast A2, rồi B1). Đạt ≥90% nối combo và nhận XP — chơi lại câu cũ không farm thêm XP."+
  (dictParts()?" Bài Everyday hoàn thành khi xong dictation lượt 2 và shadowing lượt 3.":"")+"</p>"+
  "<div id='dictHistoryWrap'>"+dictHistoryHtml()+"</div>";
}
function refreshDictReport(){
  var el=$("dictReport");if(!el)return;
  el.innerHTML=dictReportHtml();
  updateDictHistory();
}
/* ----- các chế độ luyện trong cột giữa ----- */
function dictMode(){
  if(dictState.mode==="grammar")dictState.mode="structure";
  if(["shadowing","dictation","structure"].indexOf(dictState.mode)<0)dictState.mode="dictation";
  return dictState.mode;
}
function dictGrammarPoints(en){
  var s=" "+String(en||"").toLowerCase()+" ",pts=[];
  if(/\b(am|is|are)\s+\w+ing\b/.test(s))pts.push({gid:"present-continuous",t:"Hiện tại tiếp diễn",f:"am / is / are + V-ing",d:"Diễn tả việc đang xảy ra ngay lúc nói.",ex:"She is cooking dinner now.",cue:["am","is","are"]});
  if(/\b(usually|always|often|every|never|sometimes)\b/.test(s))pts.push({gid:"present-simple",t:"Hiện tại đơn + trạng từ tần suất",f:"S + V(s/es) · usually / always / every day",d:"Thói quen lặp lại hằng ngày. Nhớ thêm -s/-es khi chủ ngữ là he/she/it.",ex:"He usually gets up at six.",cue:["usually","always","often","every","never","sometimes"]});
  if(/\b(was|were)\b/.test(s)||/\b\w+ed\b/.test(s))pts.push({gid:"past-simple",t:"Quá khứ đơn",f:"S + V-ed / V2",d:"Việc đã xảy ra và kết thúc trong quá khứ.",ex:"We watched a film last night.",cue:["was","were","yesterday","last"]});
  if(/\b(will|going to)\b/.test(s))pts.push({gid:"near-future",t:"Tương lai",f:"will + V · be going to + V",d:"will cho quyết định/dự đoán; be going to cho kế hoạch đã định trước.",ex:"I am going to study tonight.",cue:["will","going to"]});
  if(/\b(can|could|should|must|have to)\b/.test(s))pts.push({gid:"modals",t:"Động từ khuyết thiếu",f:"can / could / should / must + V nguyên mẫu",d:"Sau can/could/should/must, động từ giữ nguyên mẫu.",ex:"You should sleep early.",cue:["can","could","should","must","have to"]});
  if(/\bto\s+\w+\b/.test(s)&&!/\b(go|goes|went|come|comes)\s+to\s+(the|a|an|school|work|bed)\b/.test(s))
    pts.push({t:"Động từ nguyên mẫu có to",f:"want / need / like + to + V",d:"Nhiều động từ đi kèm to + V.",ex:"I want to learn English.",cue:["to"]});
  if(/\b(in|on|at|before|after)\s+(the|a|an|six|seven|eight|nine|ten|eleven|twelve|\d)/.test(s))
    pts.push({gid:"prepositions",t:"Giới từ chỉ thời gian/nơi chốn",f:"at + giờ · in + buổi/tháng · on + ngày",d:"Before/after có thể đi với V-ing hoặc một mệnh đề.",ex:"I get up at six in the morning.",cue:["at","in","on","before","after"]});
  if(/\b(more|better|bigger|smaller|faster|cheaper)\b/.test(s))pts.push({gid:"comparison",t:"So sánh hơn",f:"adj-er / more + adj + than",d:"Tính từ ngắn thêm -er, tính từ dài dùng more.",ex:"This bag is cheaper than that one.",cue:["than","more","better"]});
  if(!pts.length)pts.push({gid:"to-be",t:"Cấu trúc câu cơ bản",f:"Chủ ngữ + Động từ + Tân ngữ",d:"Xác định ai làm gì trước, rồi mới tới nơi chốn/thời gian ở cuối câu.",ex:"I brush my teeth every morning.",cue:[]});
  return pts.slice(0,3);
}
/* Cấu trúc/cụm cần học rút từ transcript thật của bài đang học:
   mỗi mục có dạng cấu trúc, nghĩa tiếng Việt và câu ví dụ ngay trong bài.
   Không biết mục nào thì bấm "Lưu vào từ mới" để đưa vào Kho từ. */
var DICT_STRUCT_PATTERNS=[
[/\bwakes? up\b/,"wake up","thức dậy (mở mắt, tỉnh giấc)","Cụm động từ"],
[/\bgets? up\b/,"get up","ngủ dậy, ra khỏi giường","Cụm động từ"],
[/\bgets? out of\b/,"get out of + nơi chốn","ra khỏi (giường, xe, phòng…)","Cụm động từ"],
[/\bgoes into\b|\bgo into\b/,"go into + nơi chốn","đi vào bên trong","Cụm động từ"],
[/\bgets? dressed\b/,"get dressed","mặc quần áo","Cụm động từ"],
[/\bgets? undressed\b/,"get undressed","cởi quần áo","Cụm động từ"],
[/\bbrush(?:es)? (?:his|her|my|your|their|the) teeth\b/,"brush one's teeth","đánh răng","Cụm sinh hoạt"],
[/\bbrush(?:es)? (?:his|her|my|your|their|the) hair\b/,"brush one's hair","chải tóc","Cụm sinh hoạt"],
[/\bwash(?:es)? (?:his|her|my|your|their|the) hands\b/,"wash one's hands","rửa tay","Cụm sinh hoạt"],
[/\btakes? a shower\b/,"take a shower","tắm vòi sen","Cụm sinh hoạt"],
[/\btakes? a bath\b/,"take a bath","tắm bồn","Cụm sinh hoạt"],
[/\bdries? (?:himself|herself|myself|yourself) off\b|\bdry (?:himself|herself|myself|yourself) off\b/,"dry oneself off","lau khô người","Cụm động từ"],
[/\bputs? on\b/,"put on + quần áo/phụ kiện","mặc, đeo, đội vào","Cụm động từ"],
[/\btakes? off\b/,"take off + quần áo/phụ kiện","cởi, tháo ra","Cụm động từ"],
[/\bturns? on\b/,"turn on + thiết bị","bật (đèn, vòi nước, máy…)","Cụm động từ"],
[/\bturns? off\b/,"turn off + thiết bị","tắt (đèn, vòi nước, máy…)","Cụm động từ"],
[/\bpicks? up\b/,"pick up + vật","nhặt lên, cầm lên, đón ai","Cụm động từ"],
[/\bputs? down\b/,"put down + vật","đặt xuống","Cụm động từ"],
[/\bsits? down\b/,"sit down","ngồi xuống","Cụm động từ"],
[/\bstands? up\b/,"stand up","đứng dậy","Cụm động từ"],
[/\blooks? at\b/,"look at + vật/người","nhìn vào","Cụm động từ"],
[/\blooks? for\b/,"look for + vật/người","tìm kiếm","Cụm động từ"],
[/\blistens? to\b/,"listen to + âm thanh","nghe (có chủ đích)","Cụm động từ"],
[/\btalks? to\b/,"talk to + người","nói chuyện với ai","Cụm động từ"],
[/\bwaits? for\b/,"wait for + người/vật","chờ đợi","Cụm động từ"],
[/\bgoes to bed\b|\bgo to bed\b/,"go to bed","đi ngủ","Cụm sinh hoạt"],
[/\bhas breakfast\b|\bhave breakfast\b|\beats? breakfast\b/,"have breakfast","ăn sáng","Cụm sinh hoạt"],
[/\bhas lunch\b|\bhave lunch\b/,"have lunch","ăn trưa","Cụm sinh hoạt"],
[/\bhas dinner\b|\bhave dinner\b/,"have dinner","ăn tối","Cụm sinh hoạt"],
[/\bmakes? breakfast\b/,"make breakfast","chuẩn bị bữa sáng","Cụm sinh hoạt"],
[/\bclean(?:s)? up\b/,"clean up","dọn dẹp sạch sẽ","Cụm động từ"],
[/\bthrows? away\b/,"throw away + vật","vứt đi","Cụm động từ"],
[/\bcuts? up\b|\bchops? up\b/,"cut/chop up + thực phẩm","cắt/băm thành miếng nhỏ","Cụm động từ"],
[/\bpours? .{0,20}into\b/,"pour ... into ...","rót … vào …","Cụm động từ"],
[/\bfills? .{0,20}with\b/,"fill ... with ...","đổ/cho đầy … bằng …","Cụm động từ"],
[/\b(?:take|takes|taking) care of\b/,"take care of + người/vật","chăm sóc, trông nom","Cụm động từ"],
[/\blooks? after\b/,"look after + người/vật","chăm sóc, trông nom","Cụm động từ"],
[/\bgets? ready\b/,"get ready","chuẩn bị sẵn sàng","Cụm động từ"],
[/\bchecks? for\b/,"check for + vật","kiểm tra xem có … không","Cụm động từ"],
[/\bties? .{0,20}to\b/,"tie ... to ...","buộc … vào …","Cụm động từ"],
[/\bsprays? .{0,25}on\b/,"spray ... on ...","xịt/phun … lên …","Cụm động từ"],
[/\bcovers? .{0,20}with\b/,"cover ... with ...","phủ/che … bằng …","Cụm động từ"],
[/\bleaves? (?:the|for|home)\b/,"leave + nơi chốn","rời khỏi, rời đi","Cụm động từ"],
[/\bgets? back\b|\bgoes back\b|\bcomes back\b/,"get/go/come back","trở về, quay lại","Cụm động từ"],
[/\blooks? up\b/,"look up + từ/thông tin","tra cứu (từ điển, số điện thoại…)","Cụm động từ"],
[/\bmakes? the bed\b/,"make the bed","dọn giường","Cụm sinh hoạt"],
[/\bdoes the dishes\b|\bwash(?:es)? the dishes\b/,"do/wash the dishes","rửa bát đĩa","Cụm sinh hoạt"],
[/\bdoes (?:the )?laundry\b|\bdo (?:the )?laundry\b/,"do the laundry","giặt quần áo","Cụm sinh hoạt"],
[/\btakes? out the trash\b|\btakes? out the garbage\b/,"take out the trash","đổ rác","Cụm sinh hoạt"],
[/\bgoes shopping\b|\bgo shopping\b/,"go shopping","đi mua sắm","Cụm sinh hoạt"],
[/\bgoes for a walk\b|\bgo for a walk\b/,"go for a walk","đi dạo","Cụm sinh hoạt"],
[/\bthink(?:s)? about\b/,"think about + việc","nghĩ về","Cụm động từ"],
[/\btalks? about\b/,"talk about + chủ đề","nói về","Cụm động từ"],
[/\bafter \w+ing\b/,"after + V-ing","sau khi làm gì","Cấu trúc","conjunctions"],
[/\bbefore \w+ing\b/,"before + V-ing","trước khi làm gì","Cấu trúc","conjunctions"],
[/\bfirst thing in the morning\b/,"first thing in the morning","việc đầu tiên vào buổi sáng","Cụm cố định"],
[/\bevery (?:day|morning|evening|night|week)\b/,"every day/morning/...","mỗi ngày/buổi sáng/… (thói quen)","Cấu trúc","present-simple"],
[/\bthere (?:is|are)\b/,"there is/are + danh từ","có … (giới thiệu sự tồn tại)","Cấu trúc","to-be"],
[/\ba lot of\b/,"a lot of + danh từ","nhiều","Cụm cố định"],
[/\bsome \w+\b/,"some + danh từ","một ít, một vài (câu khẳng định)","Cấu trúc","countable"],
[/\bgoing to \w+\b/,"be going to + V","sắp/sẽ làm gì (kế hoạch đã định)","Cấu trúc","near-future"],
[/\bwants? to \w+\b|\bneeds? to \w+\b|\blikes? to \w+\b/,"want/need/like + to + V","muốn/cần/thích làm gì","Cấu trúc"],
[/\bcan \w+\b|\bcould \w+\b|\bshould \w+\b|\bmust \w+\b/,"can/could/should/must + V","có thể/nên/phải làm gì (V nguyên mẫu)","Cấu trúc","modals"],
[/\bwill \w+\b/,"will + V","sẽ làm gì (tương lai)","Cấu trúc","near-future"],
[/\b(?:am|is|are) \w+ing\b/,"am/is/are + V-ing","đang làm gì (hiện tại tiếp diễn)","Cấu trúc","present-continuous"],
[/\b(?:usually|always|often|sometimes|never)\b/,"usually/always/often/...","trạng từ tần suất: thường/luôn/thường xuyên/đôi khi/không bao giờ","Cấu trúc","present-simple"],
[/\b(?:he|she|it) \w+(?:s|es)\b/,"he/she/it + V-s/es","hiện tại đơn với he/she/it phải thêm -s/-es","Cấu trúc","present-simple"]];
function dictStructureItems(){
  var pool=fillPool(),sents=[];
  if(dictParts()){
    var range=dictRoundRange(2);
    for(var i=range[0];i<range[1];i++)sents.push(pool[i].en);
  }else{
    var seen={};
    pool.forEach(function(s){
      var k=dictNormKey(s.en);
      if(!seen[k]){seen[k]=1;sents.push(s.en);}
    });
  }
  var items=[],used={};
  DICT_STRUCT_PATTERNS.forEach(function(p){
    if(used[p[1]])return;
    for(var j=0;j<sents.length;j++){
      if(p[0].test(sents[j].toLowerCase())){
        used[p[1]]=1;
        items.push({form:p[1],vi:p[2],kind:p[3],ex:sents[j],at:j,gid:p[4]||""});
        break;
      }
    }
  });
  items.sort(function(a,b){return a.at-b.at;});
  return items.slice(0,16);
}
function dictWordSaved(form){
  return allWords().some(function(x){return x.word.toLowerCase()===form.toLowerCase();});
}
function saveStructureWord(item){
  if(dictWordSaved(item.form)){
    toast("'"+item.form+"' đã có trong Kho từ rồi.");
    return;
  }
  var topic=dictState.source==="podcast"?"Podcast":"Everyday Activities";
  S.custom.unshift({id:"c"+Date.now()+Math.random(),word:item.form,ipa:"",meaning:item.vi,
    colloc:item.form,example:item.ex,topic:topic,pic:suggestPic(item.form,item.vi,topic),custom:true});
  save();
  addXP(3,"Đã nạp '"+item.form+"' vào Kho từ!",{kind:"repeat",key:"vocab-add",cap:9});
  renderDictModePanel();
}
function dictEmptyPanelHtml(){
  var st=dictBuiltinState();
  if(st==="loading")
    return "<div class='dict-empty'><h4>⏳ Đang nạp transcript…</h4>"+
    "<p>"+esc(dictTitle())+"<br>Transcript thật của đúng video này đang được nạp, xong là hiện danh sách câu ngay.</p></div>";
  if(dictState.source==="custom")
    return "<div class='dict-empty'><h4>Chưa có câu để luyện</h4>"+
    "<p>Dán văn bản tiếng Anh của bạn ở cột phải, web tự tách thành từng câu.</p>"+
    "<div class='row' style='justify-content:center'><button class='btn terra' id='dictPasteMain'>📋 Dán văn bản của tôi</button></div></div>";
  return "<div class='dict-empty'><h4>Video này chưa có transcript nạp sẵn</h4>"+
  "<p>"+esc(dictTitle())+"<br>Bạn vẫn xem và nghe video ở trên, hoặc chuyển sang video tiếp theo để luyện dictation ngay.</p>"+
  (dictIsVideoSource()?"<div class='row' style='justify-content:center'><button class='btn terra' id='dictRetryTranscript'>🔄 Thử nạp lại transcript</button><button class='btn' id='dictEmptyNextVideo'>⏭ Video tiếp theo →</button></div>":"")+"</div>";
}
function dictType(){return ["fill","arrange","sentence"].indexOf(dictState.type)>=0?dictState.type:"fill";}
function fillPreviewHtml(q){
  var tokens=fillTokens(q.en),blanks=fillBlankSet(tokens,dictState.fillLevel);
  return tokens.map(function(t,i){
    if(!blanks[i])return "<span class='fill-word'>"+esc(t.raw)+"</span>";
    return esc(t.lead)+"<span class='fill-pill' aria-hidden='true'></span>"+esc(t.trail)+"<span class='fill-word'></span>";
  }).join("");
}
function arrangeEnsure(q){
  var key=dictKey()+"|"+dictCurIdx()+"|"+dictState.fillLevel+"|"+dictHash(dictNormKey(q.en));
  if(dictState.arrangeKey===key)return;
  dictState.arrangeKey=key;
  var tokens=fillTokens(q.en).filter(function(t){return t.norm;});
  var chips=tokens.map(function(t,i){return{core:t.core,tok:i};});
  if(dictState.fillLevel==="hard"){
    var pool=dictPoolList(),seen={},extra=[];
    tokens.forEach(function(t){seen[t.norm]=1;});
    for(var k=0;k<pool.length&&extra.length<3;k++){
      var cand=fillTokens(pool[(dictCurIdx()+k+1)%pool.length].en).filter(function(t){return t.content&&!seen[t.norm];});
      if(cand.length){var c=cand[(k*2)%cand.length];seen[c.norm]=1;extra.push({core:c.core,tok:-1});}
    }
    chips=chips.concat(extra);
  }
  dictState.arrangeChips=chips;
  var order=chips.map(function(_,i){return i;});
  var seed=parseInt(dictHash(dictNormKey(q.en)).slice(1),36)||7;
  for(var i=order.length-1;i>0;i--){
    seed=(seed*1103515245+12345)%2147483648;
    var j=seed%(i+1),tmp=order[i];order[i]=order[j];order[j]=tmp;
  }
  if(order.length>1&&order.every(function(v,i){return chips[v].tok===i;}))order.reverse();
  dictState.arrangeOrder=order;
  dictState.arrangePicked=[];
  if(dictState.fillLevel==="easy"&&chips.length){
    for(var m=0;m<chips.length;m++)if(chips[m].tok===0){dictState.arrangePicked=[m];break;}
  }
}
function arrangeBodyHtml(q){
  arrangeEnsure(q);
  var picked=dictState.arrangePicked,chips=dictState.arrangeChips;
  var answer=picked.length
    ? picked.map(function(ci,pos){
        return "<button class='arr-chip picked' data-arrange-unpick='"+pos+"'"+(dictState.fillChecked?" disabled":"")+
        " aria-label='Bỏ từ "+esc(chips[ci].core)+"'>"+esc(chips[ci].core)+"</button>";
      }).join("")
    : "<span class='arr-ph'>Bấm các từ bên dưới theo đúng thứ tự bạn nghe được…</span>";
  var bank=dictState.arrangeOrder.map(function(ci){
    var used=picked.indexOf(ci)>=0;
    return "<button class='arr-chip' data-arrange-chip='"+ci+"'"+(used||dictState.fillChecked?" disabled":"")+">"+
    esc(chips[ci].core)+"</button>";
  }).join("");
  return "<div class='arrange-answer' id='dictArrangeAnswer'>"+answer+"</div>"+
  "<div class='arrange-bank'>"+bank+"</div>";
}
function sentenceBodyHtml(q){
  var words=fillTokens(q.en).filter(function(t){return t.norm;});
  var meta="";
  if(dictState.fillLevel==="easy"&&words.length)
    meta="Câu có "+words.length+" từ · bắt đầu bằng “"+words[0].core+"”";
  else if(dictState.fillLevel==="medium")
    meta="Câu có "+words.length+" từ";
  return "<textarea class='dict-sent-input' id='dictSentenceInput' rows='3' autocomplete='off' autocapitalize='off' spellcheck='false'"+
  " placeholder='Nghe câu rồi gõ lại cả câu vào đây…'"+(dictState.fillChecked?" readonly":"")+">"+esc(dictState.sentText)+"</textarea>"+
  (meta?"<div class='dict-sent-meta-line'>"+esc(meta)+"</div>":"")+
  (dictState.sentHint?"<div class='dict-vi'>💡 Từ tiếp theo: <b>"+esc(dictState.sentHint)+"</b></div>":"");
}
function dictPreviewHtml(q){
  var type=dictType(),body="",hint="";
  if(type==="fill"){
    body="<div class='pv-sent'>"+fillPreviewHtml(q)+"</div>";
    hint="Một số từ chính đã bị ẩn — điền vào mỗi ô trống.";
  }else if(type==="arrange"){
    arrangeEnsure(q);
    body="<div class='arrange-bank' style='margin-top:0'>"+dictState.arrangeOrder.map(function(ci){
      return "<span class='arr-chip' aria-hidden='true'>"+esc(dictState.arrangeChips[ci].core)+"</span>";
    }).join("")+"</div>";
    hint="Sắp xếp các từ thành câu đúng như bạn nghe được.";
  }else{
    var words=fillTokens(q.en).filter(function(t){return t.norm;});
    body="<div class='pv-sent'>"+words.map(function(){return "<span class='fill-pill' style='width:56px'></span>";}).join("")+"</div>";
    hint="Nghe rồi gõ lại cả câu — "+words.length+" từ.";
  }
  return "<div class='dict-preview'><div class='pv-lab'>Xem trước</div>"+body+
  "<div class='pv-hint'>"+hint+"</div></div>"+
  "<div class='dict-start-wrap'><button class='dict-start-btn' id='dictStartMain'>▶ Bắt đầu</button>"+
  "<div class='dict-start-cap'>Bấm Bắt đầu để nghe câu và ghi đáp án.</div></div>";
}
function dictListenPanelHtml(){
  var done=dictRoundComplete(1);
  return "<div class='dict-mode-panel'><h4>🎧 Lượt 1 · Nghe hiểu ("+dictRoundTimeLabel(1)+")</h4>"+
  "<p class='small muted' style='margin:0;line-height:1.6'>Phần đầu video đọc trọn bài một lượt. Bạn chỉ <b>nghe bắt ý chính</b> — ai làm gì, theo thứ tự nào — transcript bên phải đang che chữ. Nghe xong mới sang Lượt 2 điền từ, đừng vội nhìn chữ nhé.</p>"+
  "<div class='row' style='margin-top:14px'>"+
  "<button class='btn primary' id='dictRound1Play'>▶ Nghe lượt 1</button>"+
  "<button class='btn green' id='dictRound1Done'>"+(done?"✓ Đã nghe xong — sang Lượt 2 Dictation →":"✓ Đã nghe xong, sang Lượt 2 →")+"</button>"+
  "</div>"+
  (done?"<p class='small' style='margin:11px 0 0;font-weight:800;color:var(--sage-d)'>✓ Đã nghe xong lượt 1. Muốn nghe lại cứ bấm Nghe lượt 1.</p>":"")+
  "</div>";
}
function dictModePanelHtml(){
  dictEnsureIdxInRound();
  var q=fillCurrent(),mode=dictMode();
  if(!q)return dictEmptyPanelHtml();
  if(mode!=="structure"&&dictRound()===1)return dictListenPanelHtml();
  if(mode==="dictation"){
    var pool=dictPoolList(),idx=dictCurIdx(),type=dictType();
    function segBtn(attr,val,label,cur){
      return "<button class='"+(cur===val?"active":"")+"' data-"+attr+"='"+val+"' aria-pressed='"+(cur===val)+"'>"+label+"</button>";
    }
    var segRow="<div class='dict-seg-row'>"+
    "<div class='dict-seg' role='group' aria-label='Mức độ'>"+
    segBtn("dict-level","easy","Easy",dictState.fillLevel)+
    segBtn("dict-level","medium","Medium",dictState.fillLevel)+
    segBtn("dict-level","hard","Hard",dictState.fillLevel)+"</div>"+
    "<div class='dict-seg' role='group' aria-label='Kiểu bài'>"+
    segBtn("dict-type","fill","Fill",type)+
    segBtn("dict-type","arrange","Arrange",type)+
    segBtn("dict-type","sentence","Sentence",type)+"</div>"+
    "<button class='dict-speaker' id='dictSpeakMain' title='Nghe câu' aria-label='Nghe câu'>🔊</button></div>";
    var body;
    if(!dictState.started){
      body=dictLockNoteHtml()+dictPreviewHtml(q);
    }else{
      var exercise=type==="fill"
        ? "<div class='fill-box' id='dictFillBox'>"+fillSentenceHtml()+"</div>"
        : type==="arrange" ? arrangeBodyHtml(q) : sentenceBodyHtml(q);
      body=exercise+dictLockNoteHtml()+
      "<div class='dict-main-actions'>"+
      "<button class='dict-toggle"+(dictState.autoReplay?" on":"")+"' id='dictAutoReplayMain' aria-pressed='"+!!dictState.autoReplay+"'><span class='sw'></span>Tự phát lại</button>"+
      "<button class='btn ice' id='dictTranslateMain'>🌐 Dịch câu</button>"+
      "<button class='btn' id='dictFillHint'"+(dictState.fillChecked?" disabled":"")+">💡 Gợi ý mở từ</button>"+
      "<button class='btn dict-check-btn' id='dictFillCheck'"+(dictState.fillChecked?" disabled":"")+">"+(dictState.fillResult&&!dictState.fillChecked?"✓ Kiểm tra lại":"✓ Kiểm tra")+"</button></div>"+
      "<div id='dictViBox'>"+(dictState.showVi&&q.vi?"<div class='dict-vi'>"+esc(q.vi)+"</div>":"")+"</div>"+
      "<div id='dictFillResult'>"+fillResultHtml()+"</div>";
    }
    var segLab=dictSegmentLabel();
    return "<div class='dict-sentence-card' id='dictPanelFill'>"+segRow+
    "<div class='dict-sent-meta'><span class='tag' id='dictFillCount'>"+dictSentCountLabel()+(segLab?" · 🎬 "+segLab:"")+"</span>"+
    "<span class='small muted' style='font-weight:700'>"+esc(q.src||dictTitle())+"</span></div>"+
    body+"</div>";
  }
  if(mode==="shadowing"){
    var sRec=dictProgressRec();
    var shadowed=!!sRec.shadowDone[dictCurIdx()];
    var sBest=(sRec.shadowBest&&typeof sRec.shadowBest[dictCurIdx()]==="number")?sRec.shadowBest[dictCurIdx()]:null;
    var sAvg=shadowAvgScore();
    shadowMicSync(q);
    var canPlay=!!shadowMic.url&&shadowMic.status!=="recording"&&shadowMic.status!=="requesting"&&shadowMic.status!=="stopping";
    return "<div class='dict-mode-panel shadow-panel'><h4>🎙 Shadowing — web tự chấm điểm %"+(dictParts()?" (Lượt 3 đọc chậm)":"")+"</h4>"+
    "<p class='small muted' style='margin:0;line-height:1.6'>Nghe mẫu, bấm <b>Bật mic nói theo</b>, nói xong bấm <b>Dừng &amp; chấm điểm</b> — web tự chấm <b>điểm %</b> theo từng từ, đạt từ <b>"+SHADOW_PASS_PCT+"%</b> là câu tự tính vào tiến độ. Bạn không phải tự chấm nữa."+
    " Đã đạt "+shadowProgressLabel()+"."+(sAvg?" Điểm trung bình bài: <b>"+sAvg.avg+"%</b> ("+sAvg.n+" câu đã chấm).":"")+"</p>"+
    "<div class='shadow-sent' style='margin-top:13px'>"+esc(q.en)+"</div>"+
    (q.vi?"<p class='small muted' style='margin:8px 0 0'>"+esc(q.vi)+"</p>":"")+
    (dictSegmentLabel()?"<p class='small muted' style='margin:8px 0 0;font-weight:800'>🎬 Video phát đúng đoạn câu này: "+dictSegmentLabel()+" rồi tự dừng cuối câu.</p>":"")+
    dictLockNoteHtml()+
    "<div class='shadow-compare-actions'><button class='btn primary' id='dictShadowPlay' style='--acc:var(--lav);--acc-d:var(--lav-d)'>▶ Nghe mẫu</button>"+
    (shadowed?"<span class='prog-chip'>✓ Đã đạt câu này"+(sBest!=null?" · cao nhất "+sBest+"%":"")+"</span>"
      :(sBest!=null?"<span class='prog-chip'>Điểm cao nhất câu này: "+sBest+"% — cần "+SHADOW_PASS_PCT+"% để đạt</span>":""))+
    "<button class='btn' id='dictShadowNext'"+(dictNextLocked(1)?" disabled aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+">"+(dictNextLocked(1)?"🔒 Câu tiếp theo (khóa)":"Câu tiếp theo →")+"</button></div>"+
    (shadowRecogSupported()?""
      :"<div class='shadow-feedback blocked' role='status' style='margin-top:13px'><b>⚠️ Trình duyệt này chưa hỗ trợ chấm giọng nói tự động.</b>"+
       "<p class='small' style='margin:7px 0 0;line-height:1.65;font-weight:700'>Mở <a href='https://nguyengialinhd3.github.io/ielts-quest-pro/' target='_blank' rel='noopener'>link GitHub của web</a> bằng <b>Chrome</b> (máy tính hoặc Android), cho phép mic là web chấm điểm % cho bạn. Ở đây bạn vẫn ghi âm và nghe lại được.</p></div>")+
    shadowConsentHtml()+
    "<div class='ext-mic-body'>"+
    "<div class='shadow-mic-card "+shadowMic.status+"'>"+
    "<div class='shadow-mic-status' role='status' aria-live='polite'><span class='shadow-mic-dot' aria-hidden='true'></span><span data-shadow-status-text>"+esc(shadowMicStatusText())+"</span></div>"+
    shadowMicButtonHtml()+
    "<div class='shadow-mic-meter' data-shadow-meter aria-hidden='true'><i></i></div>"+
    "<div class='shadow-mic-hint' data-shadow-hint>"+esc(shadowMicHintText())+"</div>"+
    "</div>"+
    "<div id='dictShadowFeedback'>"+shadowMicFeedbackHtml()+"</div>"+
    "<div class='shadow-compare-actions'>"+
    "<button class='btn terra' data-shadow-own"+(canPlay?"":" disabled")+">🎧 Nghe giọng mình</button>"+
    "<button class='btn ice' data-shadow-both"+(canPlay?"":" disabled")+">🔁 Nghe mẫu → giọng mình</button></div>"+
    "<audio id='dictShadowAudio' controls style='display:"+(shadowMic.url?"block":"none")+";margin-top:12px;width:100%'"+(shadowMic.url?" src='"+esc(shadowMic.url)+"'":"")+"></audio>"+
    "</div></div>";
  }
  var pts=dictGrammarPoints(q.en),main=pts[0];
  var draftKey=dictKey()+"|"+dictCurIdx()+"|"+dictHash(dictNormKey(q.en));
  var draft=ensureDict().structureDraft[draftKey]||"";
  var items=dictStructureItems();
  dictState.structItems=items;
  return "<div class='dict-mode-panel'><h4>🧩 Cấu trúc cần học của bài này</h4>"+
  "<p class='small muted' style='margin:0;line-height:1.6'>"+esc(dictTitle())+" có <b>"+items.length+" cấu trúc/cụm</b> dưới đây, rút từ transcript thật của bài. Mục nào chưa biết, bấm <b>Lưu vào từ mới</b> để đưa vào Kho từ học dần.</p>"+
  (items.length
    ? "<div class='dict-struct-list'>"+items.map(function(it,i){
        var saved=dictWordSaved(it.form);
        return "<div class='dict-struct-card'><span class='sk'>"+esc(it.kind)+"</span>"+
        "<span class='sf'>"+esc(it.form)+"</span>"+
        "<span class='sv'>"+esc(it.vi)+"</span>"+
        "<span class='se'>“"+esc(it.ex)+"”</span>"+
        "<button class='btn small "+(saved?"":"green")+"' data-struct-save='"+i+"'"+(saved?" disabled":"")+">"+
        (saved?"✓ Đã có trong Kho từ":"+ Lưu vào từ mới")+"</button>"+
        (it.gid?"<button class='btn small ice' data-struct-grammar='"+it.gid+"'>📘 Bài ngữ pháp: "+esc(grammarLesson(it.gid).title)+"</button>":"")+
        "</div>";
      }).join("")+"</div>"
    : "<p class='small muted' style='margin:12px 0 0'>Chưa rút được cấu trúc từ bài này — học Dictation/Shadowing trước nhé.</p>")+
  "<div class='dict-grammar-card' style='margin-top:14px'><b>Câu đang học</b> · "+dictSentCountLabel()+
  (main.gid?" <button class='btn small ice' data-struct-grammar='"+main.gid+"'>📘 Học bài ngữ pháp: "+esc(grammarLesson(main.gid).title)+"</button>":"")+
  "<div class='shadow-sent' style='margin-top:10px'>"+esc(q.en)+"</div>"+
  (q.vi?"<p class='small muted' style='margin:8px 0 0'>"+esc(q.vi)+"</p>":"")+"</div>"+
  "<div class='dict-grammar-card'><b>✍️ Đặt câu nhanh</b>"+
  "<p class='small' style='margin:5px 0 9px'>Đặt 1 câu của bạn dùng cấu trúc <b>"+esc(main.t)+"</b> ("+esc(main.f)+").</p>"+
  "<input type='text' id='dictStructureInput' value='"+esc(draft)+"' placeholder='Viết câu tiếng Anh của bạn…' autocomplete='off'>"+
  "<div id='dictStructureFeedback'></div>"+
  "<div class='row' style='margin-top:11px'><button class='btn green' id='dictStructureCheck'>✓ Kiểm tra nhanh</button>"+
  "<button class='btn gemini' id='dictStructureGemini'>✨ Gemini chấm câu này</button>"+
  "<button class='btn' id='dictStructureNext'"+(dictNextLocked(1)?" disabled aria-disabled='true' title='"+esc(dictLockMessage())+"'":"")+">"+(dictNextLocked(1)?"🔒 Câu tiếp theo (khóa)":"Câu tiếp theo →")+"</button></div>"+dictLockNoteHtml()+"</div></div>";
}
function renderDictModePanel(){
  refreshDictCover();
  refreshDictFileCard();
  var el=$("dictModePanel");if(!el)return;
  shadowMicRemoveDock();
  el.innerHTML=dictModePanelHtml();
  bindDictModePanel();
  if(dictMode()==="dictation")refreshFillBox();
  refreshDictGateUI();
}
function bindDictModePanel(){
  var q=fillCurrent(),mode=dictMode();
  shadowMicRemoveDock();
  if($("dictPasteMain"))$("dictPasteMain").onclick=focusDictPaste;
  if($("dictEmptyNextVideo"))$("dictEmptyNextVideo").onclick=function(){
    dictAdvanceAfterComplete(dictState.source,"manual",true);
  };
  if($("dictRetryTranscript"))$("dictRetryTranscript").onclick=function(){
    delete dictState.builtinMissing[dictKey()];
    ensureBuiltinTranscript();
    refreshDictationContent();
  };
  if(!q)return;
  if($("dictRound1Play"))$("dictRound1Play").onclick=function(){
    if(IS_FILE_MODE){window.open(dictWatchHref(0),"_blank","noopener");return;}
    if(!dictPlayerReady()&&!dictPlayerCanQueue()){toast("Bấm ▶ trực tiếp trên video ngay trong trang nhé.");return;}
    dictSeekRoundStart(1,true);
  };
  if($("dictRound1Done"))$("dictRound1Done").onclick=function(){
    dictMarkListened1(false);
    dictSetRound(2,{seek:true});
    toast("✏️ Lượt 2 Dictation — nghe từng câu của phần 2 và điền từ còn thiếu nhé!");
  };
  if(mode!=="structure"&&dictRound()===1)return;
  if(mode==="dictation"){bindFill();return;}
  if(mode==="shadowing"){
    if($("dictShadowPlay"))$("dictShadowPlay").onclick=function(){
      shadowMic.compareToken++;
      if(shadowMic.compareTimer){clearTimeout(shadowMic.compareTimer);shadowMic.compareTimer=null;}
      dictPlaySentence(false);
    };
    shadowMicBind();
    if($("dictShadowNext"))$("dictShadowNext").onclick=function(){nextFill(1);};
    return;
  }
  var pts=dictGrammarPoints(q.en),main=pts[0];
  var draftKey=dictKey()+"|"+dictCurIdx()+"|"+dictHash(dictNormKey(q.en));
  document.querySelectorAll("[data-struct-save]").forEach(function(b){b.onclick=function(){
    var item=dictState.structItems[parseInt(b.dataset.structSave,10)];
    if(item)saveStructureWord(item);
  };});
  document.querySelectorAll("[data-struct-grammar]").forEach(function(b){b.onclick=function(){
    openGrammar(b.dataset.structGrammar);
  };});
  var input=$("dictStructureInput");
  if(input)input.addEventListener("input",function(){
    ensureDict().structureDraft[draftKey]=input.value;save();
  });
  if($("dictStructureCheck"))$("dictStructureCheck").onclick=function(){
    var text=input?input.value.trim():"",box=$("dictStructureFeedback");
    if(!box)return;
    var words=text.split(/\s+/).filter(Boolean);
    if(words.length<4){
      box.innerHTML="<div class='dict-vi'>Viết một câu trọn vẹn ít nhất 4 từ nhé — bắt đầu bằng chủ ngữ, rồi dùng cấu trúc "+esc(main.f)+".</div>";
      return;
    }
    var low=" "+text.toLowerCase().replace(/[^a-z\s']/g," ")+" ";
    var hasCue=!main.cue.length||main.cue.some(function(c){return low.indexOf(" "+c+" ")>=0;});
    box.innerHTML="<div class='dict-vi'>"+(hasCue?
      "✓ Câu đã có dấu hiệu của cấu trúc <b>"+esc(main.t)+"</b>. Bấm Gemini chấm để kiểm tra tự nhiên và lỗi sai nhé!":
      "Câu đã trọn ý bước đầu, nhưng chưa thấy dấu hiệu rõ của <b>"+esc(main.t)+"</b> ("+esc(main.f)+"). Thử thêm: "+esc(main.cue.join(" / "))+".")+"</div>";
  };
  if($("dictStructureGemini"))$("dictStructureGemini").onclick=function(){
    var text=input?input.value.trim():"";
    if(!text){toast("Đặt một câu dùng cấu trúc này trước rồi bấm Gemini chấm nhé!");return;}
    geminiGrade("Bạn là giáo viên tiếng Anh cho học viên A1–A2 đang hướng tới IELTS Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn.\n\n"+
    "Câu gốc trong video đang học: \""+q.en+"\"\nCấu trúc cần học: "+main.t+" ("+main.f+")\n"+
    "Câu tôi tự đặt: \""+text+"\"\n\nHãy chấm:\n"+
    "1. Câu của tôi có đúng cấu trúc và tự nhiên không, điểm x/100.\n"+
    "2. Từng lỗi sai kèm cách sửa và lý do ngắn.\n"+
    "3. Một bản sửa tự nhiên ở trình độ của tôi.\n"+
    "4. Một câu ví dụ nữa cùng cấu trúc để tôi đặt theo.");
  };
  if($("dictStructureNext"))$("dictStructureNext").onclick=function(){nextFill(1);};
}
/* ----- khung studio 3 cột ----- */
function dictationHtml(){
  ensureBuiltinTranscript();
  dictInitRound();
  var d=ensureDict(),pool=dictPoolList(),idx=dictCurIdx(),doneN=dictDoneCount();
  dictMode();
  var modes=[
    ["shadowing","🎙","#DDF0FB","Shadowing","Bật mic nói theo — web tự chấm điểm %"],
    ["dictation","✏️","#FFF0C2","Dictation","Điền từ · chấm ngay trong web"],
    ["structure","🧩","#FDE3EE","Cấu trúc cần học","Cấu trúc trong câu/bài đang học"]];
  function srcBtn(src,label){return "<button class='chip"+(dictState.source===src&&!dictState.fillCustom?" active":"")+"' data-dictsource='"+src+"'>"+label+"</button>";}
  function voiceBtn(v,label){return "<button class='chip"+(dictState.voice===v?" active":"")+"' data-dictvoice='"+v+"'>"+label+"</button>";}
  var left="<div class='dict-rail'><h4>Chế độ luyện</h4><div class='dict-modes'>"+
  modes.map(function(m){
    return "<button class='dict-mode"+(dictState.mode===m[0]?" active":"")+"' data-dict-mode='"+m[0]+"' aria-pressed='"+(dictState.mode===m[0])+"'>"+
    "<span class='mic' style='--mc-soft:"+m[2]+"'>"+m[1]+"</span><span><b>"+m[3]+"</b><small>"+m[4]+"</small></span></button>";
  }).join("")+"</div><div id='dictRoundBarRail'>"+dictRoundBarHtml()+"</div></div>";
  var videoHtml=dictIsVideoSource()
    ? (IS_FILE_MODE?dictFileCardHtml()
      : "<div class='embed-wrap embed-yt"+(dictCoverNeeded()?" dict-cover-on":"")+"' id='dictFrameWrap'><div class='yt-player' id='dictPlayer'></div>"+dictCoverHtml()+"</div>")
    : "<div class='dict-tts-banner'>🎧 Nguồn này luyện bằng giọng đọc từng câu<br><span class='small muted'>Bấm Nghe lại để nghe câu đang học.</span></div>";
  var center="<div class='dict-center-card'>"+
  "<p class='dict-video-title' id='dictVideoTitle'>"+esc(dictTitle())+"</p>"+videoHtml+
  "<div class='dict-ctlbar' id='dictCtlBar'><div class='dict-ctl'>"+
  "<button class='ctl-btn' id='dictPrevMain' title='Câu trước (←)' aria-label='Câu trước'>⏮<small>←</small></button>"+
  "<button class='ctl-btn' id='dictReplayMain' title='Nghe lại câu (R)' aria-label='Nghe lại câu'>↩<small>R</small></button>"+
  "<button class='ctl-btn play' id='dictPlayPauseMain' title='Phát / tạm dừng (Space)' aria-label='Phát hoặc tạm dừng'>▶⏸<small>Space</small></button>"+
  "<button class='ctl-btn next' id='dictNextMain' title='Câu tiếp theo (→)' aria-label='Câu tiếp theo'>⏭<small>→</small></button>"+
  "<span class='dict-ctl-sep' aria-hidden='true'></span>"+
  "<label class='small' style='font-weight:900' for='dictRateMain'>Tốc độ</label>"+
  "<select class='dict-rate-sel' id='dictRateMain' aria-label='Tốc độ phát'>"+
  [0.5,0.75,1,1.25,1.5].map(function(r){
    return "<option value='"+r+"'"+(dictState.rate===r?" selected":"")+">"+r+"x</option>";
  }).join("")+"</select>"+
  (dictIsVideoSource()?"<a class='btn small terra' id='dictOpenLink' href='"+dictWatchHref()+"' target='_blank' rel='noopener'>YouTube ↗</a>":"")+
  "</div></div>"+
  "<div id='dictRoundBarWrap'>"+dictRoundBarHtml()+"</div>"+
  "<div id='dictModePanel'>"+dictModePanelHtml()+"</div>"+
  "<details class='dict-notes'><summary>📝 Ghi chú của tôi</summary><div class='notes-body'>"+
  "<textarea id='dictNotes' rows='3' placeholder='Từ khó, câu nghe mãi không ra, mẹo của riêng bạn… (tự động lưu theo bài)'>"+esc(d.notes[dictKey()]||"")+"</textarea>"+
  "<p class='small muted' id='dictNotesSaved' style='margin:6px 0 0'></p></div></details>"+
  "<details class='dict-report-wrap'><summary>📊 Báo cáo luyện Dictation</summary>"+
  "<div class='dict-report' id='dictReport'>"+dictReportHtml()+"</div></details>"+
  "</div>";
  return "<div class='card room-card' id='dictRoom' style='--rc:var(--pink);margin-bottom:16px;padding-top:30px'>"+
  "<div class='spread'><div><span class='kicker'>SHADOWING • DICTATION • CẤU TRÚC CẦN HỌC</span>"+
  "<h3 style='font-size:26px;margin:6px 0 4px'>Phòng Shadowing &amp; Dictation 🎙️✍️</h3></div>"+
  "<span class='row' style='gap:9px'><span class='combo-badge' id='dictCombo'>🔥 Combo "+d.combo+(d.bestCombo>1?" · kỷ lục "+d.bestCombo:"")+"</span>"+
  "<details class='dict-gear'><summary aria-label='Cài đặt dictation' title='Cài đặt'>⚙️</summary><div class='gear-body'>"+
  "<h5>Nguồn câu</h5><div class='chips'>"+
  srcBtn("lesson","🎬 Bài đang học")+(podUnlocked(podViewingCode())
      ? srcBtn("podcast","🎧 Podcast "+podViewingCode())
      : "<button class='chip' data-dictsource='podcast-locked'>🔒 Podcast A2</button>")+
  srcBtn("ielts","🎯 IELTS")+srcBtn("custom","✍️ Văn bản của tôi")+"</div>"+
  "<h5>Giọng đọc khi không có mốc video</h5><div class='chips'>"+voiceBtn("en-US","🇺🇸 US")+voiceBtn("en-GB","🇬🇧 UK")+"</div>"+
  (dictIsVideoSource()
    ? "<h5>Lặp đoạn video</h5><div class='chips'>"+
      "<button class='chip' id='dictBack5'>⏪ Lùi 5 giây</button>"+
      "<button class='chip' data-dictloop='a'>Đặt A</button>"+
      "<button class='chip' data-dictloop='b'>Đặt B · lặp A–B</button>"+
      "<button class='chip' data-dictloop='clear'>Xoá lặp</button></div>"+
      "<p class='small muted dict-loop-lab' style='margin:7px 0 0'>"+dictLoopLabel()+"</p>"
    : "")+
  (dictState.source==="custom"
    ? "<h5>Văn bản của tôi</h5><div class='chips'>"+
      "<button class='chip' id='dictReplaceTranscript'>📋 Dán / thay văn bản</button></div>"
    : "")+
  "</div></details></span></div>"+
  extProgressHtml()+
  "<div class='dict-studio'>"+
  "<div class='dict-col dict-rail-col'>"+left+"</div>"+
  "<div class='dict-col dict-center-col'>"+center+"</div>"+
  "<div class='dict-col dict-side-col'><div class='dict-side' id='dictSide'>"+dictSideHtml()+"</div></div>"+
  "</div></div>";
}
function refreshDictation(){
  var el=$("dictRoom");if(!el)return;
  dictMode();dictSuppressUntil=Date.now()+3000;
  dictStopSegTimer();
  if(dictAutoTimer){clearTimeout(dictAutoTimer);dictAutoTimer=null;}
  if(dictPlayer){try{dictPlayer.destroy();}catch(e){}dictPlayer=null;dictReady=false;}
  el.outerHTML=dictationHtml();
  bindDictation();
}
function updateDictHistory(){
  var wrap=$("dictHistoryWrap");if(!wrap)return;
  wrap.innerHTML=dictHistoryHtml();
  var btn=$("dictClearHist");
  if(btn)btn.onclick=function(){
    confirmBox("Xoá lịch sử dictation?","Điểm và các câu đã luyện sẽ bị xoá. XP, combo và transcript đã lưu vẫn giữ nguyên.","Xoá lịch sử",function(){
      ensureDict().history=[];save();refreshDictReport();toast("Đã xoá lịch sử dictation.");
    });
  };
}
function updateDictCombo(){
  var d=ensureDict(),el=$("dictCombo");
  if(el)el.textContent="🔥 Combo "+d.combo+(d.bestCombo>1?" · kỷ lục "+d.bestCombo:"");
}
function bindDictation(){
  if(!$("dictRoom"))return;
  bindExtPanel();
  document.querySelectorAll("[data-dict-mode]").forEach(function(b){b.onclick=function(){
    if(b.dataset.dictMode!=="shadowing"&&(shadowMic.status==="recording"||shadowMic.status==="requesting"||shadowMic.status==="stopping"))shadowMicReset(shadowMic.key);
    dictState.mode=b.dataset.dictMode;
    document.querySelectorAll("[data-dict-mode]").forEach(function(x){
      x.classList.toggle("active",x===b);
      x.setAttribute("aria-pressed",x===b);
    });
    if(dictParts()&&dictState.mode==="dictation"&&dictRound()!==2){dictSetRound(2,{seek:true});return;}
    if(dictParts()&&dictState.mode==="shadowing"&&dictRound()!==3){dictSetRound(3,{seek:true});return;}
    if(!dictParts()&&!dictState.fillCustom){
      var frontier=dictFrontierIdx();
      var range=dictGateRange();
      if(frontier!=null&&range&&frontier<range[1]&&(dictState.idxBySource[dictState.source]||0)>frontier){
        dictState.idxBySource[dictState.source]=frontier;
        fillReset();
      }
    }
    if(dictState.mode==="dictation"&&!(dictParts()&&dictRound()===1))dictState.started=true;
    renderDictModePanel();
    refreshDictSide();
    refreshDictGateUI();
    if(dictState.mode==="dictation"||dictState.mode==="shadowing"){
      if(!(dictParts()&&dictRound()===1))dictPlaySentence(false);
    }
  };});
  bindDictRoundBar();
  document.querySelectorAll("[data-dictsource]").forEach(function(b){b.onclick=function(){
    if(b.dataset.dictsource==="podcast-locked"){
      toast("🔒 Podcast A2 mở khi hoàn thành Everyday Activities và đậu test chuyển cấp.");
      return;
    }
    dictLoopClear(true);
    openDictation(b.dataset.dictsource,dictMode(),{force:true});
  };});
  document.querySelectorAll("[data-dictvoice]").forEach(function(b){b.onclick=function(){
    dictState.voice=b.dataset.dictvoice;
    document.querySelectorAll("[data-dictvoice]").forEach(function(x){x.classList.toggle("active",x===b);});
  };});
  if($("dictPrevMain"))$("dictPrevMain").onclick=function(){nextFill(-1);};
  if($("dictReplayMain"))$("dictReplayMain").onclick=function(){dictPlaySentence(true);};
  if($("dictPlayPauseMain"))$("dictPlayPauseMain").onclick=dictPlayPause;
  if($("dictNextMain"))$("dictNextMain").onclick=function(){nextFill(1);};
  if($("dictRateMain"))$("dictRateMain").onchange=function(){dictSetRate(parseFloat(this.value));};
  if($("dictReplaceTranscript"))$("dictReplaceTranscript").onclick=function(){
    focusDictPaste();
  };
  if($("dictBack5"))$("dictBack5").onclick=function(){dictSeekBack();};
  document.querySelectorAll("[data-dictloop]").forEach(function(b){b.onclick=function(){
    if(b.dataset.dictloop==="clear")dictLoopClear();
    else dictLoopSet(b.dataset.dictloop);
  };});
  if($("dictNotes"))$("dictNotes").addEventListener("input",function(){
    ensureDict().notes[dictKey()]=this.value;save();
    var s=$("dictNotesSaved");
    if(s)s.textContent="✓ Đã lưu ghi chú lúc "+new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})+".";
  });
  bindDictSide();
  bindDictModePanel();
  refreshFillBox();
  updateDictHistory();
  initDictPlayer();
  if(!dictState.keyBound){
    dictState.keyBound=true;
    document.addEventListener("keydown",function(e){
      var room=$("dictRoom");if(!room)return;
      var r=room.getBoundingClientRect();
      if(r.bottom<0||r.top>window.innerHeight)return;
      var t=e.target,tag=t&&t.tagName;
      var typing=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable);
      if(e.altKey&&(e.key==="r"||e.key==="R")){
        if(dictMode()==="dictation"&&dictRound()!==1&&!typing){e.preventDefault();hintFill();}
        return;
      }
      if(typing||e.metaKey||e.ctrlKey||e.altKey)return;
      if(e.key===" "){
        if(tag==="BUTTON"||tag==="A")return;
        e.preventDefault();dictPlayPause();
      }else if(e.key==="r"||e.key==="R"){
        e.preventDefault();dictPlaySentence(true);
      }else if(e.key==="ArrowLeft"){
        e.preventDefault();nextFill(-1);
      }else if(e.key==="ArrowRight"){
        e.preventDefault();nextFill(1);
      }else if(e.key==="Enter"){
        if(tag==="BUTTON"||tag==="A"||dictMode()!=="dictation"||dictRound()===1)return;
        e.preventDefault();
        if(dictState.fillChecked)nextFill(1);else checkFill();
      }
    });
  }
}
/* ----- cập nhật câu điền chỗ trống + transcript + báo cáo ----- */
function refreshFillBox(){
  var box=$("dictFillBox");if(box)box.innerHTML=fillSentenceHtml();
  var res=$("dictFillResult");if(res)res.innerHTML=fillResultHtml();
  var q=fillCurrent(),pool=dictPoolList();
  var src=$("dictFillSrc");if(src)src.textContent=q?(q.src||dictTitle()):dictTitle();
  var cnt=$("dictFillCount");
  if(cnt)cnt.textContent=pool.length?dictSentCountLabel()+(dictSegmentLabel()?" · 🎬 "+dictSegmentLabel():""):"";
  var hintBtn=$("dictFillHint");if(hintBtn)hintBtn.disabled=dictState.fillChecked||!q;
  var checkBtn=$("dictFillCheck");if(checkBtn)checkBtn.disabled=dictState.fillChecked||!q;
  var vi=$("dictViBox");
  if(vi)vi.innerHTML=(dictState.showVi&&q&&q.vi)?"<div class='dict-vi'>"+esc(q.vi)+"</div>":"";
  var bar=$("dictCtlBar");
  if(bar){
    var prog=dictParts()
      ? Math.round((dictRoundDone(2)+dictRoundDone(3))/Math.max(1,dictRoundTotal(2)+dictRoundTotal(3))*100)
      : (pool.length?Math.round(dictDoneCount()/pool.length*100):0);
    bar.style.setProperty("--dict-prog",prog+"%");
  }
  document.querySelectorAll("[data-dict-replay]").forEach(function(b){b.onclick=function(){dictPlaySentence(true);};});
  document.querySelectorAll("[data-dict-toshadow]").forEach(function(b){b.onclick=dictToShadow;});
  document.querySelectorAll("[data-dict-goround]").forEach(function(b){b.onclick=function(){
    dictSetRound(parseInt(b.dataset.dictGoround,10),{seek:true});
  };});
  document.querySelectorAll("[data-dict-next]").forEach(function(b){b.onclick=function(){nextFill(1);};});
  document.querySelectorAll("[data-dict-next-video]").forEach(function(b){b.onclick=function(){
    dictAdvanceAfterComplete(dictState.source,"manual",true);
  };});
  bindFillInputs();
  if($("dictTranscriptList"))refreshDictSide();
  refreshDictReport();
  refreshDictGateUI();
}
function dictToShadow(){
  if(dictParts()){dictSetRound(3,{seek:true});return;}
  dictState.mode="shadowing";
  refreshDictation();
  var el=$("dictRoom");if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
}
function nextFill(dir){
  dir=dir||1;
  var wasCustom=!!dictState.fillCustom;
  var pool=fillPool();
  if(!pool.length&&!wasCustom){
    toast(dictBuiltinState()==="loading"?"Đang nạp transcript của video này…":"Video này chưa có transcript nạp sẵn.");
    return false;
  }
  var cur=dictState.idxBySource[dictState.source]||0;
  var next=wasCustom?cur:dictTargetIdx(dir);
  /* Chưa đạt câu hiện tại thì không chuyển được sang câu khác —
     nút bấm, phím mũi tên và bấm trong transcript đều bị khóa như nhau. */
  if(!wasCustom&&next!=null&&dictGateMode()&&!dictCanGoTo(next)){
    toast(dictLockMessage());
    refreshDictGateUI();
    return false;
  }
  if(dictAutoTimer){clearTimeout(dictAutoTimer);dictAutoTimer=null;}
  dictState.fillCustom=null;
  dictState.idxBySource[dictState.source]=next;
  fillReset();
  dictState.started=true;
  if(wasCustom){refreshDictation();}
  else{renderDictModePanel();refreshDictSide();}
  refreshDictGateUI();
  /* Video tua và phát đúng đoạn câu mới ở dưới, tự dừng cuối câu. */
  dictPlaySentence(false);
  return true;
}
function hintFill(){
  var q=fillCurrent();
  if(dictState.fillChecked||!q||!dictState.started)return;
  var type=dictType();
  if(type==="arrange"){
    arrangeEnsure(q);
    var picked=dictState.arrangePicked,chips=dictState.arrangeChips,pos=0;
    while(pos<picked.length&&chips[picked[pos]].tok===pos)pos++;
    var target=-1;
    for(var i=0;i<chips.length;i++)if(chips[i].tok===pos&&picked.indexOf(i)<0){target=i;break;}
    if(target<0){toast("Câu đã xếp đúng hết rồi — bấm Kiểm tra nhé!");return;}
    picked.splice(pos,0,target);
    dictState.hintCount++;
    renderDictModePanel();
    return;
  }
  if(type==="sentence"){
    var answer=dictUnits(q.en),user=dictUnits(dictState.sentText||""),k=0;
    while(k<user.length&&k<answer.length&&user[k].norm===answer[k].norm)k++;
    if(k>=answer.length){toast("Bạn đã gõ đủ câu rồi — bấm Kiểm tra nhé!");return;}
    dictState.sentHint=answer[k].display;
    dictState.hintCount++;
    renderDictModePanel();
    var inp=$("dictSentenceInput");if(inp)inp.focus();
    return;
  }
  var tokens=fillTokens(q.en),blanks=fillBlankSet(tokens,dictState.fillLevel);
  var target2=-1,focus=dictState.fillFocus;
  if(focus>=0&&blanks[focus]&&dictState.fillStatus[focus]!=="ok"&&dictState.fillStatus[focus]!=="hint")target2=focus;
  else{
    for(var j=0;j<tokens.length;j++){
      if(blanks[j]&&dictState.fillStatus[j]!=="ok"&&dictState.fillStatus[j]!=="hint"){target2=j;break;}
    }
  }
  if(target2<0){toast("Các ô đã đúng hết rồi — bấm Kiểm tra nhé!");return;}
  dictState.fillStatus[target2]="hint";
  dictState.fillValues[target2]=tokens[target2].core;
  refreshFillBox();
  var inputs=Array.prototype.slice.call(document.querySelectorAll("[data-fill-i]"));
  var after=inputs.filter(function(el){
    var i2=parseInt(el.dataset.fillI,10);
    return i2>target2&&dictState.fillStatus[i2]!=="ok"&&dictState.fillStatus[i2]!=="hint";
  })[0];
  if(after)after.focus();
}
function bindFillInputs(){
  document.querySelectorAll("[data-fill-i]").forEach(function(inp){
    if(inp.dataset.bound)return;inp.dataset.bound="1";
    var i=parseInt(inp.dataset.fillI,10);
    inp.addEventListener("focus",function(){dictState.fillFocus=i;});
    inp.addEventListener("input",function(){
      dictState.fillValues[i]=inp.value;
      if(dictState.fillStatus[i]==="hint")return;
      var ok=fillInputCorrect(i,inp.value);
      dictState.fillStatus[i]=ok?"ok":"";
      inp.classList.toggle("ok",ok);
      inp.classList.remove("bad");
      if(ok){
        var inputs=Array.prototype.slice.call(document.querySelectorAll("[data-fill-i]"));
        var next=inputs.filter(function(el){
          var j=parseInt(el.dataset.fillI,10);
          return j>i&&dictState.fillStatus[j]!=="ok"&&dictState.fillStatus[j]!=="hint";
        })[0];
        if(next)next.focus();
      }
    });
    inp.addEventListener("keydown",function(e){
      if(e.key!=="Enter")return;
      e.preventDefault();
      if(dictState.fillChecked&&$("dictRoom"))nextFill(1);else checkFill();
    });
  });
}
function dictStartExercise(){
  dictState.started=true;
  if(!dictState.startedAt)dictState.startedAt=Date.now();
  renderDictModePanel();
  dictPlaySentence(false);
}
function bindFill(){
  if(!$("dictPanelFill"))return;
  document.querySelectorAll("[data-dict-level]").forEach(function(b){b.onclick=function(){
    if(dictState.fillLevel===b.dataset.dictLevel)return;
    dictState.fillLevel=b.dataset.dictLevel;
    fillReset(true);renderDictModePanel();refreshDictSide();
  };});
  document.querySelectorAll("[data-dict-type]").forEach(function(b){b.onclick=function(){
    if(dictType()===b.dataset.dictType)return;
    dictState.type=b.dataset.dictType;
    fillReset(true);renderDictModePanel();refreshDictSide();
  };});
  if($("dictSpeakMain"))$("dictSpeakMain").onclick=function(){dictPlaySentence(true);};
  if($("dictStartMain"))$("dictStartMain").onclick=dictStartExercise;
  if($("dictFillCheck"))$("dictFillCheck").onclick=checkFill;
  if($("dictFillHint"))$("dictFillHint").onclick=hintFill;
  if($("dictAutoReplayMain"))$("dictAutoReplayMain").onclick=function(){
    dictState.autoReplay=!dictState.autoReplay;
    this.classList.toggle("on",dictState.autoReplay);
    this.setAttribute("aria-pressed",dictState.autoReplay);
    if(!dictState.autoReplay&&"speechSynthesis" in window)speechSynthesis.cancel();
    toast(dictState.autoReplay?"🔁 Tự phát lại: Bật — câu sẽ lặp để bạn nghe kỹ.":"Tự phát lại: Tắt.");
  };
  if($("dictTranslateMain"))$("dictTranslateMain").onclick=function(){
    var q=fillCurrent();if(!q)return;
    if(q.vi){
      dictState.showVi=!dictState.showVi;
      refreshFillBox();
    }else{
      geminiGrade("Bạn là giáo viên tiếng Anh cho học viên A1–A2. Trả lời bằng tiếng Việt, ngắn gọn.\n\n"+
      "Dịch câu tiếng Anh sau sang tiếng Việt tự nhiên, rồi liệt kê 2–3 cụm từ chính kèm nghĩa:\n\""+q.en+"\"");
    }
  };
  document.querySelectorAll("[data-arrange-chip]").forEach(function(b){b.onclick=function(){
    if(dictState.fillChecked)return;
    dictState.arrangePicked.push(parseInt(b.dataset.arrangeChip,10));
    renderDictModePanel();
  };});
  document.querySelectorAll("[data-arrange-unpick]").forEach(function(b){b.onclick=function(){
    if(dictState.fillChecked)return;
    dictState.arrangePicked.splice(parseInt(b.dataset.arrangeUnpick,10),1);
    renderDictModePanel();
  };});
  var sentInput=$("dictSentenceInput");
  if(sentInput){
    sentInput.addEventListener("input",function(){dictState.sentText=sentInput.value;});
    sentInput.addEventListener("keydown",function(e){
      if(e.key!=="Enter"||e.shiftKey)return;
      e.preventDefault();
      if(dictState.fillChecked&&$("dictRoom"))nextFill(1);else checkFill();
    });
  }
  bindFillInputs();
}
function dictHash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return "d"+(h>>>0).toString(36)+"_"+s.length;}
function dictNormKey(text){return dictUnits(text).map(function(u){return u.norm;}).join(" ");}
function dictMsg(pct){
  if(pct===100)return "Chính xác từng từ! 🎉";
  if(pct>=90)return "Gần như hoàn hảo!";
  if(pct>=80)return "Đạt rồi — câu này đã mở trong transcript!";
  if(pct>=70)return "Khá tốt — xem các từ tô màu nhé.";
  if(pct>=40)return "Bắt được ý chính rồi, nghe lại chậm hơn nhé.";
  return "Nghe lại ở tốc độ 0.75x rồi thử lại nhé.";
}
function dictHistoryHtml(){
  var d=ensureDict();
  if(!d.history.length)return "<p class='small muted' style='margin:8px 0 0'>Chưa có lần dictation nào — kiểm tra câu đầu tiên nhé!</p>";
  var avg=Math.round(d.history.reduce(function(a,h){return a+h.pct;},0)/d.history.length);
  var rows=d.history.slice(0,6).map(function(h){
    var cls=h.pct>=90?"good":h.pct>=70?"mid":"low";
    var when=new Date(h.t).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
    return "<div class='hist-row'><span class='hist-pct "+cls+"'>"+h.pct+"%</span>"+
    "<span class='hist-sent'>"+(h.mode==="quick"?"⚡ ":h.mode==="fill"?"✏️ ":"🎬 ")+esc(h.answer)+"</span>"+
    "<span class='small muted mono'>"+when+"</span></div>";
  }).join("");
  return "<div class='spread' style='margin:6px 0 10px'><span class='small'><b>Điểm trung bình: "+avg+"%</b> · "+d.history.length+" lần đã luyện</span>"+
  "<button class='btn small' id='dictClearHist'>Xoá lịch sử</button></div>"+
  "<div class='grid' style='gap:8px'>"+rows+"</div>";
}
/* ================= SHADOWING STUDIO (nói đuổi từng câu trong web) ================= */
function ensureShadow(){
  if(!S.shadow||typeof S.shadow!=="object")S.shadow={};
  var d=S.shadow;
  if(typeof d.total!=="number")d.total=0;
  if(!d.counts||typeof d.counts!=="object")d.counts={};
  if(!d.xpKeys||typeof d.xpKeys!=="object")d.xpKeys={};
  if(typeof d.bestCombo!=="number")d.bestCombo=0;
  if(typeof d.recogConsent!=="boolean")d.recogConsent=false;
  return d;
}
var shadowState={combo:0};
function speakCb(text,lang,rate,cb){
  if(!("speechSynthesis" in window)){toast("Trình duyệt này không hỗ trợ phát âm.");if(cb)cb();return;}
  var wasBusy=false;
  try{wasBusy=speechSynthesis.speaking||speechSynthesis.pending;}catch(e){}
  if(wasBusy){try{speechSynthesis.cancel();}catch(e){}}
  var done=false;
  function fin(){if(done)return;done=true;if(cb)cb();}
  setTimeout(function(){
    ttsSpeakNow(String(text||""),lang,rate,null,fin,false);
  },wasBusy?90:0);
  var est=Math.max(1200,String(text||"").split(/\s+/).length/(2.6*(rate||0.95))*1000)+2200;
  setTimeout(fin,est);
}
function shadowEstMs(text,rate){return Math.max(900,text.split(/\s+/).length/(2.6*(rate||0.75))*1000);}
function countShadow(sent){
  try{ieltsMarkDone("s1-shadow",true);}catch(e){}
  var d=ensureShadow(),key=dictHash(dictNormKey(sent.en));
  d.counts[key]=(d.counts[key]||0)+1;d.total++;
  shadowState.combo++;
  if(shadowState.combo>d.bestCombo)d.bestCombo=shadowState.combo;
  var xpKey=todayKey()+"|"+key;
  if(!d.xpKeys[xpKey]){
    d.xpKeys[xpKey]=1;save();bump("listen");
    addXP(2,"🎙 Đã shadow: “"+sent.en.slice(0,42)+(sent.en.length>42?"…":"")+"”",{kind:"repeat",key:"shadow",cap:20});
  }else save();
}
function splitSentences(text){
  var parts=String(text||"").replace(/\s+/g," ").match(/[^.!?]+[.!?]+["'”)]?|[^.!?]+$/g)||[];
  return parts.map(function(s){return s.trim();}).filter(function(s){return s.length>1;}).slice(0,30);
}
function shadowLoadSentence(en,vi,src){
  dictState.fillCustom={en:en,vi:vi||"",src:src||"Câu bạn chọn"};
  dictState.mode="shadowing";fillReset();
  if(currentPage!=="listen")go("listen");else refreshDictation();
  setTimeout(function(){var el=$("dictRoom");if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},90);
}
function shadowLoadSentences(sents,src){
  dictState.source="custom";dictState.fillCustom=null;dictState.mode="shadowing";
  dictState.idxBySource.custom=0;
  if(currentPage!=="listen")go("listen");
  saveDictTranscript(sents.map(function(t){return{en:t,vi:"",src:src};}),
    sents.join(" "),"paste",{key:"custom",source:"custom",title:src});
  setTimeout(function(){var el=$("dictRoom");if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},90);
}
/* ================= ROLE-PLAY HỘI THOẠI ================= */
/* ================= KHẨU PHẦN NGÀY + THANG TRÌNH ĐỘ =================
   Everyday Activities (A1–A2) → Podcast A2 → Podcast B1 → IELTS.
   Giai đoạn Everyday: mỗi ngày 2 video Everyday + dictation/shadowing
   theo video đó + 1 bài báo + 1 nhiệm vụ IELTS luân phiên.
   Hoàn thành Everyday + đậu test chuyển cấp thì khẩu phần thêm
   1 video Podcast A2 mỗi ngày; đậu tiếp chuyển B1.
   Lên trình độ chỉ bằng đủ bằng chứng học thật + đậu bài test chuyển cấp
   (tổng ≥75% và không phần nào dưới 60%), không mở test chỉ vì đủ XP.
   Tiến độ cũ vẫn giữ nguyên trong dữ liệu. */
var POD_LEVELS=[
 {code:"EV",id:"",name:"Everyday Activities (A1–A2)",total:66},
 {code:"A2",id:"PLqYGyORvIQizDwGeH6ImlP_I5PIgC6Gr8",name:"Podcast A2 — English podcast",total:67},
 {code:"B1",id:"PLqYGyORvIQiznS2WzCWZVlXW6Bb75hUfb",name:"Podcast B1 — Listening podcast",total:100},
 {code:"IELTS",id:"",name:"IELTS Listening Part 1–4 + Cambridge",total:0}];
var PODCAST_ID=POD_LEVELS[1].id;
var PODCAST_URL="https://youtube.com/playlist?list="+PODCAST_ID;
function podStageLabel(code){
  if(code==="EV")return "Everyday Activities (A1–A2)";
  if(code==="IELTS")return "IELTS";
  return "Podcast "+code;
}
function podRationCode(){
  var c=podCurrentCode();
  return c==="IELTS"?"B1":(c==="A2"||c==="B1")?c:"";
}
/* Video trong playlist đã bị riêng tư/hội viên trên YouTube (kiểm chứng
   khi nạp transcript): khẩu phần tự bỏ qua, không giao bài không xem được. */
var POD_UNAVAILABLE={A2:[0,53],B1:[1,83]};
function podMeta(code){
  for(var i=0;i<POD_LEVELS.length;i++)if(POD_LEVELS[i].code===code)return POD_LEVELS[i];
  return POD_LEVELS[0];
}
function podLevelIdx(code){
  for(var i=0;i<POD_LEVELS.length;i++)if(POD_LEVELS[i].code===code)return i;
  return 0;
}
function ensurePodLevel(){
  if(!S.podLevel||typeof S.podLevel!=="object")S.podLevel={};
  var L=S.podLevel;
  ["started","passed","tests","review","playlists"].forEach(function(k){
    if(!L[k]||typeof L[k]!=="object"||Array.isArray(L[k]))L[k]={};
  });
  /* Chuyển thang cũ sang thang mới: đang ở A1 = giai đoạn
     Everyday Activities; đã đậu test A1 cũ thì coi như đã qua Everyday. */
  if(L.current==="A1")L.current=L.passed.A1?"A2":"EV";
  if(["EV","A2","B1","IELTS"].indexOf(L.current)<0)L.current="EV";
  if(L.viewing==="A1"||L.viewing==="EV")L.viewing=L.current==="B1"||L.current==="IELTS"?"B1":"A2";
  if(["A2","B1"].indexOf(L.viewing)<0)L.viewing=L.current==="IELTS"?"B1":L.current==="EV"?"A2":L.current;
  if(!L.started[L.current]){
    var keys=Object.keys(S.daily||{}).sort();
    L.started[L.current]=L.started.A1||(L.current==="EV"&&keys.length?keys[0]:todayKey());
  }
  return L;
}
function podCurrentCode(){return ensurePodLevel().current;}
function podViewingCode(){return ensurePodLevel().viewing;}
function podNextCode(code){return POD_LEVELS[Math.min(podLevelIdx(code)+1,3)].code;}
function podUnlocked(code){return podLevelIdx(code)<=podLevelIdx(podCurrentCode());}
function podState(code){
  code=code||podViewingCode();
  if(code!=="A2"&&code!=="B1")code="A2";
  var L=ensurePodLevel();
  if(!L.playlists[code]||typeof L.playlists[code]!=="object")L.playlists[code]={};
  var d=L.playlists[code];
  var total=podMeta(code).total||1;
  if(typeof d.current!=="number"||d.current<0||d.current>=total)d.current=0;
  if((POD_UNAVAILABLE[code]||[]).indexOf(d.current)>=0){
    var skip=POD_UNAVAILABLE[code];
    while(d.current<total-1&&skip.indexOf(d.current)>=0)d.current++;
  }
  ["done","xp","steps","stepsXp","sentences"].forEach(function(k){
    if(!d[k]||typeof d[k]!=="object"||Array.isArray(d[k]))d[k]={};
  });
  if(typeof d.autoNext!=="boolean")d.autoNext=true;
  return d;
}
function ensurePodcast(){return podState(podViewingCode());}
function podTotal(code){return podMeta(code||podViewingCode()).total;}
function podName(idx,code){
  code=code||podViewingCode();
  return pad2(idx+1)+" · Podcast "+code;
}
function podDoneCount(code){
  code=code||podViewingCode();
  if(code==="EV")return playlistDone();
  var d=podState(code);
  return Object.keys(d.done).filter(function(k){return d.done[k];}).length;
}
function podDoneAll(){return podDoneCount("A2")+podDoneCount("B1");}
function podNextUndone(exclude,code){
  code=code||podRationCode()||"A2";
  if(code==="IELTS")code="B1";
  var d=podState(code),skip=POD_UNAVAILABLE[code]||[];
  for(var i=0;i<podTotal(code);i++){
    if(i!==exclude&&!d.done[i]&&skip.indexOf(i)<0)return i;
  }
  return -1;
}
function syncPodcastSentences(){
  var d=ensurePodcast();
  var builtin=dictState.builtin["podcast:"+podViewingCode()+":"+d.current];
  if(builtin&&builtin.length){
    dictState.podcastSents=builtin.slice();
    dictState.podcastText=builtin.map(function(x){return x.en;}).join(" ");
  }else{
    var arr=d.sentences[d.current];
    dictState.podcastSents=Array.isArray(arr)?arr.map(function(t){
      return{en:t,vi:"",src:"Podcast "+podViewingCode()+" · "+podName(d.current)};
    }):[];
    dictState.podcastText=Array.isArray(arr)?arr.join(" "):"";
  }
  dictState.idxBySource.podcast=0;
}
/* ----- điều kiện mở test chuyển cấp: bằng chứng học thật, không tính XP ----- */
var POD_TEST_REQ={
 EV:{fullDays:25,videos:55,dict:40,dictAvg:75,mastered:20,newsLevel:"A1",newsGood:3},
 A2:{fullDays:60,videos:35,dict:55,dictAvg:80,mastered:25,newsLevel:"A2",newsGood:3},
 B1:{fullDays:100,videos:50,dict:85,dictAvg:82,mastered:34,newsLevel:"B1",newsGood:3}};
function podFullDays(sinceKey){
  var n=0;
  Object.keys(S.daily||{}).forEach(function(k){
    if(sinceKey&&k<sinceKey)return;
    try{if(dayRation(k).complete)n++;}catch(e){}
  });
  return n;
}
function podEligibility(){
  var code=podCurrentCode();
  if(code==="IELTS")return null;
  var req=POD_TEST_REQ[code],ev=evidence(),L=ensurePodLevel();
  var full=podFullDays(null),vids=podDoneCount(code);
  /* Bài báo mức cao hơn cũng tính cho điều kiện mức thấp (hằng ngày đọc B1) */
  var reqIdx=NEWS_LEVELS.indexOf(req.newsLevel);
  var newsGood=NEWS_LEVELS.reduce(function(s,lv,i){
    return i>=reqIdx?s+((ev.newsBy[lv]||{}).good||0):s;
  },0);
  var conds=[
   {label:"Ngày đủ khẩu phần",cur:full+" ngày",goal:"≥"+req.fullDays+" ngày",done:full>=req.fullDays},
   {label:code==="EV"?"Video Everyday Activities hoàn thành":"Video Podcast "+code+" hoàn thành",
    cur:vids+"/"+podTotal(code),goal:"≥"+req.videos+" video",done:vids>=req.videos},
   {label:"Dictation (câu khác nhau · TB gần đây)",cur:ev.dictCount+" câu · TB "+ev.dictAvg+"%",
    goal:"≥"+req.dict+" câu · TB ≥"+req.dictAvg+"%",done:ev.dictCount>=req.dict&&ev.dictAvg>=req.dictAvg},
   {label:"Cụm từ đã làm chủ",cur:ev.mastered+" cụm",goal:"≥"+req.mastered+" cụm",done:ev.mastered>=req.mastered},
   {label:"Bài báo từ mức "+req.newsLevel+" trở lên đạt ≥60%",cur:newsGood+" bài",goal:"≥"+req.newsGood+" bài",done:newsGood>=req.newsGood}];
  var review=L.review[code]||null;
  var cooling=!!(review&&review.until&&todayKey()<review.until);
  return{code:code,next:podNextCode(code),req:req,conds:conds,
    met:conds.filter(function(c){return c.done;}).length,
    review:review,cooling:cooling,
    unlocked:conds.every(function(c){return c.done;})&&!cooling};
}
function fmtDateKey(key){
  if(!key)return"—";
  var p=String(key).split("-");
  return p.length===3?(p[2]+"/"+p[1]+"/"+p[0]):key;
}
function podClockInfo(){
  var L=ensurePodLevel(),code=L.current;
  var started=L.started[code]||todayKey();
  var target=addDaysKey(started,60);
  var elapsed=Math.max(0,Math.round((new Date(todayKey())-new Date(started))/86400000));
  var fullSince=podFullDays(started);
  var behind=code!=="IELTS"&&elapsed>=14&&fullSince<elapsed*0.5;
  return{code:code,started:started,target:target,elapsed:elapsed,fullSince:fullSince,behind:behind};
}
/* ----- thang trình độ + đồng hồ cấp độ ----- */
function podLadderHtml(){
  var L=ensurePodLevel(),cur=L.current,view=L.viewing;
  var rungs=POD_LEVELS.map(function(m){
    var unlocked=podUnlocked(m.code),isCur=m.code===cur;
    var meta,lock="";
    if(m.code==="IELTS"){
      meta=unlocked?"Đang là trọng tâm luyện nghe":"Khóa";
      lock=unlocked?"":"Mở khi đậu test Podcast B1 → IELTS";
    }else{
      meta=podDoneCount(m.code)+"/"+m.total+" video"+(L.passed[m.code]?" · ✓ đã qua test":"");
      if(!unlocked)lock="Mở khi đậu test "+podStageLabel(POD_LEVELS[podLevelIdx(m.code)-1].code)+" → Podcast "+m.code;
    }
    var cls="pod-rung"+(isCur?" current":"")+(m.code===view&&m.code!=="IELTS"&&m.code!=="EV"?" viewing":"")+(unlocked?"":" locked");
    return "<button type='button' class='"+cls+"' data-pod-rung='"+m.code+"'"+(unlocked?"":" disabled")+
      " aria-label='"+esc(m.name)+(unlocked?"":" (đang khóa)")+"'>"+
      "<div class='pr-code'>"+(unlocked?"":"🔒 ")+(m.code==="EV"?"Everyday":m.code)+(isCur?" ⭐":"")+"</div>"+
      "<div class='pr-name'>"+esc(m.name)+"</div>"+
      "<div class='pr-meta'>"+esc(meta)+"</div>"+
      (lock?"<div class='pr-name'>"+esc(lock)+"</div>":"")+
      (isCur?"<div class='pr-meta'>Trình độ hiện tại</div>":
        (unlocked&&m.code===view&&m.code!=="IELTS"&&m.code!=="EV"?"<div class='pr-meta'>Đang xem playlist này</div>":""))+
      "</button>";
  }).join("");
  return "<div class='pod-ladder' aria-label='Thang trình độ Everyday Activities, Podcast A2, Podcast B1, IELTS'>"+rungs+"</div>";
}
function podClockHtml(){
  var ci=podClockInfo(),L=ensurePodLevel();
  if(ci.code==="IELTS"){
    return "<div class='pod-clock'><b>🏁 Đã qua B1"+(L.passed.B1?" ngày "+fmtDateKey(L.passed.B1.date):"")+
    " — trọng tâm nghe giờ là IELTS Listening Part 1–4 + đề Cambridge bấm giờ.</b>"+
    "<div class='small muted' style='margin-top:5px'>Khẩu phần ngày giữ 1 video Podcast B1 để ôn tai; phần luyện chính chuyển sang phòng IELTS.</div>"+
    "<div class='row' style='margin-top:10px'><button class='btn small terra' id='podGoIelts'>🎯 Vào IELTS Listening →</button></div></div>";
  }
  var el=podEligibility();
  var pct=Math.round(el.met/el.conds.length*100);
  var condChips=el.conds.map(function(c){
    return "<span class='prog-chip "+(c.done?"good":"")+"'>"+(c.done?"✓ ":"○ ")+esc(c.label)+": <b>"+esc(c.cur)+"</b> / "+esc(c.goal)+"</span>";
  }).join("");
  var missing=el.conds.filter(function(c){return !c.done;});
  var reviewHtml="";
  if(el.cooling){
    reviewHtml="<div class='prog-chips' style='margin-top:10px'><span class='prog-chip warn'>📚 Đang ôn 2 tuần sau test "+podStageLabel(el.code)+" → "+podStageLabel(el.next)+
      " — test lại từ "+fmtDateKey(el.review.until)+"</span>"+
      (el.review.weak&&el.review.weak.length?"<span class='prog-chip'>Phần yếu: "+esc(el.review.weak.join(", "))+"</span>":"")+"</div>"+
      "<div class='small' style='margin-top:8px;font-weight:700'>Kế hoạch ôn: "+esc(podReviewPlan(el.review.weak||[]))+"</div>";
  }
  var paceHtml=ci.behind?
    "<div class='prog-chips' style='margin-top:10px'><span class='prog-chip warn'>⚠ Chậm nhịp "+podStageLabel(ci.code)+": "+ci.fullSince+
    " ngày đủ khẩu phần trong "+ci.elapsed+" ngày — bù bằng cách đủ khẩu phần hôm nay và ngày mai, đừng bỏ chuỗi.</span></div>":"";
  var btn=el.unlocked?
    "<button class='btn terra' id='podTestStart'>📝 Làm bài test "+podStageLabel(el.code)+" → "+podStageLabel(el.next)+" (đậu: tổng ≥75%, mỗi phần ≥60%)</button>":
    "<button class='btn' id='podTestStart' disabled>🔒 Test "+podStageLabel(el.code)+" → "+podStageLabel(el.next)+
      (el.cooling?" mở lại "+fmtDateKey(el.review.until):" mở khi đủ "+el.conds.length+" điều kiện (còn thiếu "+missing.length+")")+"</button>";
  return "<div class='pod-clock'>"+
  "<div class='spread'><b>⏳ Đồng hồ "+podStageLabel(ci.code)+"</b>"+
  "<span class='xp-badge'>Điều kiện test: "+el.met+"/"+el.conds.length+"</span></div>"+
  "<div class='small' style='margin-top:6px;font-weight:700'>Bắt đầu giai đoạn này: "+fmtDateKey(ci.started)+
  " · mục tiêu test sau khoảng 2 tháng học đều: <b>"+fmtDateKey(ci.target)+"</b>"+
  " · đã "+ci.elapsed+" ngày, "+ci.fullSince+" ngày đủ khẩu phần ở cấp này."+
  " Đủ bằng chứng sớm hơn thì test mở sớm hơn — không cần chờ đủ 2 tháng.</div>"+
  "<div class='bar green' style='margin-top:10px'><i style='width:"+pct+"%'></i></div>"+
  "<div class='pod-cond'>"+condChips+"</div>"+paceHtml+reviewHtml+
  "<div class='row' style='margin-top:12px'>"+btn+
  (missing.length&&!el.cooling?"<span class='small muted' style='font-weight:700'>Còn thiếu: "+esc(missing.map(function(c){return c.label;}).join(" · "))+"</span>":"")+
  "</div></div>";
}
function podReviewPlan(weak){
  var map={
   "Nghe hiểu":"mỗi ngày nghe video đang học 2 lượt (không sub → song ngữ) và tóm tắt ý chính 1 câu",
   "Dictation":"mỗi ngày dictation 2 câu phụ đề tới khi TB ≥80%",
   "Từ vựng":"ôn flashcard hình ảnh + trò nhìn hình đoán từ 10 phút/ngày",
   "Đọc hiểu":"đọc 1 bài báo đúng trình độ/ngày và làm câu hỏi đạt ≥60%",
   "Viết/Nói ngắn":"viết 1 đoạn ngắn/ngày, bấm Gemini chấm và sửa lỗi"};
  var parts=(weak||[]).map(function(w){return map[w];}).filter(Boolean);
  if(!parts.length)parts=["giữ đủ khẩu phần mỗi ngày và ôn đều 4 kỹ năng"];
  return "14 ngày tới: "+parts.join("; ")+"; giữ đủ khẩu phần ngày, sau đó test lại.";
}
/* ----- bài test chuyển cấp (nội dung tự soạn đúng trình độ) ----- */
var POD_TEST_BANK={
EV:{
 listen:[
  {say:"Maria gets up at six and drinks a glass of water before breakfast.",q:"When does Maria get up?",opts:["At five","At six","At seven"],a:1},
  {say:"Tom goes to work by bus because his motorbike is broken today.",q:"How does Tom go to work today?",opts:["By bus","By motorbike","On foot"],a:0},
  {say:"The shop closes at nine in the evening, so buy milk before dinner.",q:"When does the shop close?",opts:["At seven in the evening","At eight in the evening","At nine in the evening"],a:2}],
 dict:[["I usually ___ my teeth after breakfast.","brush","I usually brush my teeth after breakfast."],
       ["She is ___ rice in the kitchen now.","cooking","She is cooking rice in the kitchen now."],
       ["We ___ English videos every evening.","watch","We watch English videos every evening."]],
 read:{title:"Lan's school day",paras:["Lan is a first-year student. She lives near her university, so she walks to class every morning. She has classes from eight to eleven, then she eats lunch with her friends in the canteen.","In the afternoon, Lan studies English in the library for one hour. She listens to short podcasts and writes new words in her notebook. In the evening, she cooks dinner and calls her mother."],
  qs:[{q:"How does Lan go to class?",opts:["By bus","On foot","By motorbike"],a:1},
      {q:"Where does Lan eat lunch?",opts:["At home","In the library","In the canteen"],a:2},
      {q:"What does Lan do in the library?",opts:["She studies English","She cooks dinner","She calls her mother"],a:0}]},
 write:{prompt:"Write 4–6 sentences about your daily routine. Use: usually, morning, study, evening.",keys:["usually","morning","study","evening"],min:35}},
A2:{
 listen:[
  {say:"Because the library was crowded, Linh decided to review her notes at a quiet café near the university.",q:"Why did Linh go to a café?",opts:["The café was cheaper","The library was crowded","She wanted to meet friends"],a:1},
  {say:"The train to Nam Dinh leaves at half past seven, so we should arrive at the station twenty minutes early.",q:"When should they arrive at the station?",opts:["At 7:10","At 7:30","At 7:50"],a:0},
  {say:"Although the new phone was expensive, he bought it because the battery lasts two days.",q:"Why did he buy the phone?",opts:["It was cheap","It looks beautiful","Its battery lasts two days"],a:2}],
 dict:[["I have ___ English every day since September.","studied","I have studied English every day since September."],
       ["If it rains tomorrow, we will ___ at home.","stay","If it rains tomorrow, we will stay at home."],
       ["She speaks English more ___ than last year.","confidently","She speaks English more confidently than last year."]],
 read:{title:"A part-time job",paras:["Many students take a part-time job to earn money and gain experience. However, working too many hours can hurt their studies. A student who works twenty hours a week often has little time to review lessons before exams.","Teachers suggest working no more than ten hours a week during term time. A job related to your major is even better, because it helps you use what you learn in class."],
  qs:[{q:"What is one problem with working many hours?",opts:["Less time to review lessons","Lower salary","No experience"],a:0},
      {q:"How many hours a week do teachers suggest?",opts:["Twenty hours","No more than ten hours","Thirty hours"],a:1},
      {q:"Which job is best for a student?",opts:["The highest-paid job","A job far from home","A job related to the major"],a:2}]},
 write:{prompt:"Write 5–7 sentences about your plan for next weekend. Use: going to, because, first, then.",keys:["going to","because","first","then"],min:45}},
B1:{
 listen:[
  {say:"The university has extended the library opening hours during the exam period so that students can revise in the evening.",q:"Why are library hours longer?",opts:["More staff were hired","Students need to revise for exams","A new library opened"],a:1},
  {say:"Sales rose slightly in March, although they remained lower than in the same month last year.",q:"What happened to sales in March?",opts:["They fell sharply","They rose a little but stayed below last year","They were the highest ever"],a:1},
  {say:"Before signing the contract, applicants are advised to check the working hours and the conditions for overtime pay.",q:"What should applicants check?",opts:["The office address","Working hours and overtime pay","The manager's name"],a:1}],
 dict:[["Regular exercise improves both physical health and ___ concentration.","mental","Regular exercise improves both physical health and mental concentration."],
       ["The report suggests that online courses are most ___ when students receive quick feedback.","effective","The report suggests that online courses are most effective when students receive quick feedback."],
       ["Despite the heavy traffic, she managed to arrive at the interview on ___.","time","Despite the heavy traffic, she managed to arrive at the interview on time."]],
 read:{title:"Learning online",paras:["Online learning allows students to study at their own pace and revisit difficult lessons. Recorded lectures are especially useful for students who work part-time. Nevertheless, some learners find it hard to stay motivated without a fixed timetable and face-to-face discussion.","Research shows that students complete online courses more often when teachers give regular feedback and set weekly deadlines. In other words, technology works best when it supports, rather than replaces, good teaching."],
  qs:[{q:"What is one advantage of online learning?",opts:["Students can revisit lessons","It needs no internet","Teachers are not needed"],a:0},
      {q:"Why do some learners struggle online?",opts:["Lessons are too short","They lack motivation without a timetable","Courses are too expensive"],a:1},
      {q:"When do students finish online courses more often?",opts:["When there are no deadlines","When feedback and weekly deadlines are provided","When lectures are longer"],a:1}]},
 write:{prompt:"Write 6–8 sentences: Do you think technology helps students learn English? Use: in my opinion, because, for example, however.",keys:["in my opinion","because","for example","however"],min:60}}};
var podTestState=null;
function podTestQuestions(code){
  var bank=POD_TEST_BANK[code],L=ensurePodLevel();
  var attempts=(L.tests[code]&&L.tests[code].attempts)||0;
  var rng=gateRng(podLevelIdx(code)*31337+attempts*104729+7);
  var qs=[];
  bank.listen.forEach(function(it){
    qs.push({sec:"Nghe hiểu",type:"mc",title:"Nghe câu và chọn đáp án đúng",say:it.say,prompt:it.q,options:it.opts,answer:it.a});
  });
  bank.dict.forEach(function(it){
    qs.push({sec:"Dictation",type:"fill",title:"Nghe câu và điền từ còn thiếu",say:it[2],prompt:it[0],answer:it[1]});
  });
  var vpool=gateShuffle(allWords().filter(function(w){return (w.photoKey||w.hasImg||w.picUrl)&&wordIsConcrete(w);}),rng);
  for(var vi=0;vi<3&&vpool.length>=4;vi++){
    var target=vpool[(vi*5)%vpool.length];
    var opts=gateShuffle([target].concat(vpool.filter(function(w){return w.id!==target.id;}).slice(0,3)),rng);
    qs.push({sec:"Từ vựng",type:"mc",title:"Nhìn hình thật, chọn cụm từ đúng",word:target,
      options:opts.map(function(w){return w.word;}),answer:opts.indexOf(target)});
  }
  bank.read.qs.forEach(function(it,qi){
    qs.push({sec:"Đọc hiểu",type:"mc",title:"Đọc hiểu · "+bank.read.title,
      excerpt:qi===0?bank.read.paras.join("\n\n"):"",prompt:it.q,options:it.opts,answer:it.a});
  });
  qs.push({sec:"Viết/Nói ngắn",type:"write",title:"Viết ngắn (hoặc nói rồi gõ lại nội dung đã nói)",
    prompt:bank.write.prompt,keys:bank.write.keys,min:bank.write.min});
  return qs;
}
function podTestScore(q,ans){
  if(q.type==="mc")return ans===q.answer?10:0;
  if(q.type==="fill"){
    var user=dictUnits(ans||"").map(function(u){return u.norm;}).join(" ");
    var ok=dictUnits(q.answer).map(function(u){return u.norm;}).join(" ");
    return user&&user===ok?10:0;
  }
  if(q.type==="write"){
    var text=String(ans||"").trim();
    var n=text?text.split(/\s+/).length:0,pts=0;
    if(n>=q.min)pts+=10;
    else if(n>=Math.round(q.min*0.6))pts+=5;
    if(n>=Math.round(q.min*1.6))pts+=6;
    var low=text.toLowerCase(),hit=0;
    q.keys.forEach(function(k){if(low.indexOf(k)>=0)hit++;});
    pts+=Math.round(hit/q.keys.length*8);
    var sents=text.split(/[.!?]+/).filter(function(s){return s.trim().length>2;}).length;
    if(sents>=3)pts+=3;
    if(n>=q.min&&typeof checkErrors==="function"&&!checkErrors(text).length)pts+=3;
    return Math.min(30,pts);
  }
  return 0;
}
function podTestMax(q){return q.type==="write"?30:10;}
function startPodTest(){
  var el=podEligibility();
  if(!el){toast("Bạn đã ở trọng tâm IELTS rồi!");return;}
  if(!el.unlocked){
    toast(el.cooling?"Đang ôn 2 tuần — test lại từ "+fmtDateKey(el.review.until)+".":
      "Chưa mở test: còn thiếu "+el.conds.filter(function(c){return !c.done;}).length+" điều kiện học thật.");
    return;
  }
  podTestState={code:el.code,next:el.next,qs:podTestQuestions(el.code),answers:{},result:null};
  refreshPodTestWrap();
  setTimeout(function(){var e=$("podTestPanel");if(e)e.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},60);
}
function harvestPodTest(){
  if(!podTestState)return;
  podTestState.qs.forEach(function(q,i){
    var inp=$("podTestIn"+i);
    if(inp)podTestState.answers[i]=inp.value;
  });
}
function submitPodTest(){
  if(!podTestState||podTestState.result)return;
  harvestPodTest();
  var code=podTestState.code,next=podTestState.next;
  var perSec={},total=0,max=0;
  podTestState.qs.forEach(function(q,i){
    var pts=podTestScore(q,podTestState.answers[i]),mx=podTestMax(q);
    q.pts=pts;q.max=mx;total+=pts;max+=mx;
    if(!perSec[q.sec])perSec[q.sec]={pts:0,max:0};
    perSec[q.sec].pts+=pts;perSec[q.sec].max+=mx;
  });
  var pct=Math.round(total/max*100);
  var weak=Object.keys(perSec).filter(function(s){return perSec[s].pts/perSec[s].max<0.6;});
  var pass=pct>=75&&weak.length===0;
  var L=ensurePodLevel();
  var rec=L.tests[code]||{attempts:0,best:0};
  rec.attempts=(rec.attempts||0)+1;rec.best=Math.max(rec.best||0,pct);rec.last=pct;rec.date=todayKey();
  L.tests[code]=rec;
  if(pass){
    L.passed[code]={date:todayKey(),pct:pct};
    delete L.review[code];
    L.current=next;
    if(!L.started[next])L.started[next]=todayKey();
    L.viewing=next==="IELTS"?"B1":next;
    /* khẩu phần hôm nay tự đổi sang playlist trình độ mới */
    try{
      var plan=ensureDailyPlan();
      if(next!=="IELTS"){
        plan.podLevel=next;
        var idx=podNextUndone(-1,next);
        plan.podcast=idx>=0?idx:podState(next).current;
        plan.rationKeys=rationKeysNow();
        if(plan.done){plan.done.podcast=false;plan.done.dict=false;}
      }
    }catch(e){}
    save();syncPodcastSentences();
    podTestState.result={pct:pct,pass:true,weak:[],perSec:perSec};
    confettiBurst(true);
    addXP(30,"🏆 Đậu test "+podStageLabel(code)+" → "+podStageLabel(next)+" ("+pct+"%) — khẩu phần tự thêm 1 video Podcast "+next+" mỗi ngày!",
      {kind:"once",key:"pod-pass-"+code});
    renderListen();
    setTimeout(function(){var e=$("podcastRoom");if(e)e.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},80);
  }else{
    L.review[code]={until:addDaysKey(todayKey(),14),weak:weak.length?weak:Object.keys(perSec).filter(function(s){return perSec[s].pts/perSec[s].max<0.75;}),date:todayKey(),pct:pct};
    save();
    podTestState.result={pct:pct,pass:false,weak:L.review[code].weak,perSec:perSec,until:L.review[code].until};
    toast("Test "+podStageLabel(code)+" → "+podStageLabel(next)+": "+pct+"% — chưa đậu. Ôn 2 tuần rồi test lại nhé.");
    renderListen();
    setTimeout(function(){var e=$("podcastRoom");if(e)e.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},80);
  }
}
function podTestHtml(){
  if(!podTestState)return "";
  var st=podTestState,res=st.result;
  var head="<div class='spread'><div><span class='kicker'>📝 Bài test chuyển cấp "+podStageLabel(st.code)+" → "+podStageLabel(st.next)+"</span>"+
   "<h4 style='font-family:\"Baloo 2\",sans-serif;font-size:21px;margin:5px 0 0'>Đậu khi tổng ≥75% và không phần nào dưới 60%</h4></div>"+
   (res?"<span class='prog-chip "+(res.pass?"good":"warn")+"'>"+(res.pass?"✓ ĐẬU ":"✗ CHƯA ĐẬU ")+res.pct+"%</span>":
        "<span class='prog-chip gold'>"+st.qs.length+" câu · nghe · dictation · từ hình · đọc · viết/nói</span>")+"</div>";
  var secHtml="";
  if(res){
    secHtml="<div class='pod-sec-score'>"+Object.keys(res.perSec).map(function(s){
      var p=Math.round(res.perSec[s].pts/res.perSec[s].max*100);
      return "<span class='prog-chip "+(p>=60?"good":"warn")+"'>"+esc(s)+": "+p+"%</span>";
    }).join("")+"</div>"+
    (res.pass?
      "<div class='daily-tomorrow'>🎉 <b>Chúc mừng! Bạn đã qua "+podStageLabel(st.code)+" và chuyển lên "+podStageLabel(st.next)+".</b> "+
      (st.next==="IELTS"?"Trọng tâm nghe giờ là IELTS Listening Part 1–4 + Cambridge; khẩu phần ngày giữ 1 video B1 để ôn tai.":
        "Khẩu phần hôm nay đã tự thêm 1 video Podcast "+st.next+" ("+esc(podMeta(st.next).name)+") + dictation/shadowing theo video đó.")+"</div>":
      "<div class='daily-tomorrow'>Chưa đậu nên bạn ở lại cấp <b>"+st.code+"</b>. Phần yếu: <b>"+esc(res.weak.join(", ")||"—")+"</b>.<br>"+
      "<b>Kế hoạch ôn 2 tuần:</b> "+esc(podReviewPlan(res.weak))+"<br>Ngày test lại: <b>"+fmtDateKey(res.until)+"</b>.</div>");
  }
  var body=st.qs.map(function(q,i){
    var cls=res?(q.pts/q.max>=0.6?" right":" wrong"):"";
    var inner="<div class='gq-skill'>"+esc(q.sec)+" · Câu "+(i+1)+"</div><h4 style='margin:5px 0 0'>"+esc(q.title)+"</h4>";
    if(q.excerpt)inner+="<div class='small' style='white-space:pre-line;margin-top:9px;font-weight:600'>"+esc(q.excerpt)+"</div>";
    if(q.word)inner+=vocabScene(q.word,"md","Ảnh thật cho câu từ vựng "+(i+1));
    if(q.prompt)inner+="<p style='margin:9px 0 0;font-weight:700'>"+esc(q.prompt)+"</p>";
    if(q.say)inner+="<div class='row' style='margin-top:10px'><button class='btn small ice' data-podtest-say='"+i+"'>🔊 Nghe câu</button>"+
      "<button class='btn small' data-podtest-slow='"+i+"'>🐢 Nghe chậm</button></div>";
    if(q.type==="mc"){
      inner+="<div class='gate-opts'>"+q.options.map(function(o,j){
        var sel=st.answers[i]===j;
        var mark=res?(j===q.answer?" ✓":(sel?" ✗":"")):"";
        return "<button class='chip"+(sel?" active":"")+"' data-podtest-opt='"+i+":"+j+"'"+(res?" disabled":"")+">"+esc(o)+mark+"</button>";
      }).join("")+"</div>";
    }else if(q.type==="write"){
      inner+="<div class='row' style='margin-top:10px'><button class='btn small terra' data-podtest-rec='"+i+"'>🎙 Ghi âm câu trả lời</button>"+
       "<button class='btn small gemini' data-podtest-gem='"+i+"'>✨ Gemini chấm đoạn này</button></div>"+
       "<audio id='podTestAudio"+i+"' controls style='display:none'></audio>"+
       "<textarea id='podTestIn"+i+"' rows='4' style='margin-top:10px' placeholder='Viết bằng tiếng Anh ở đây (tối thiểu "+q.min+" từ)…'"+(res?" readonly":"")+">"+esc(st.answers[i]||"")+"</textarea>";
    }else{
      inner+="<input type='text' id='podTestIn"+i+"' value='"+esc(st.answers[i]||"")+"' style='margin-top:10px' placeholder='Điền từ còn thiếu…'"+(res?" readonly":"")+">";
    }
    if(res)inner+="<div class='small' style='margin-top:9px;font-weight:800'>Điểm câu này: "+q.pts+"/"+q.max+
      (q.type==="fill"?" · Đáp án: "+esc(q.answer):"")+"</div>";
    return "<div class='gate-q"+cls+"'>"+inner+"</div>";
  }).join("");
  var foot=res?
    "<div class='row' style='margin-top:15px'><button class='btn terra' id='podTestClose'>Đóng bài test</button>"+
    (res.pass&&st.next==="IELTS"?"<button class='btn ice' id='podTestGoIelts'>🎯 Vào IELTS Listening →</button>":"")+"</div>":
    "<div class='row' style='margin-top:15px'><button class='btn terra' id='podTestSubmit'>✓ Nộp bài test "+st.code+" → "+st.next+"</button>"+
    "<button class='btn' id='podTestCancel'>Để sau</button></div>";
  return "<div class='pod-test' id='podTestPanel'>"+head+secHtml+body+foot+"</div>";
}
function refreshPodTestWrap(){
  var wrap=$("podTestWrap");
  if(!wrap)return;
  wrap.innerHTML=podTestHtml();
  bindPodTest();
}
function bindPodTest(){
  if($("podTestStart"))$("podTestStart").onclick=startPodTest;
  if($("podGoIelts"))$("podGoIelts").onclick=function(){progGo({tab:"listening",idx:0});};
  if(!$("podTestPanel"))return;
  document.querySelectorAll("[data-podtest-opt]").forEach(function(b){
    b.onclick=function(){
      harvestPodTest();
      var parts=b.dataset.podtestOpt.split(":");
      podTestState.answers[parseInt(parts[0],10)]=parseInt(parts[1],10);
      refreshPodTestWrap();
    };
  });
  document.querySelectorAll("[data-podtest-say]").forEach(function(b){
    b.onclick=function(){speak(podTestState.qs[parseInt(b.dataset.podtestSay,10)].say,"en-US",0.92);};
  });
  document.querySelectorAll("[data-podtest-slow]").forEach(function(b){
    b.onclick=function(){speak(podTestState.qs[parseInt(b.dataset.podtestSlow,10)].say,"en-US",0.62);};
  });
  document.querySelectorAll("[data-podtest-rec]").forEach(function(b){
    b.onclick=function(){
      var i=parseInt(b.dataset.podtestRec,10);
      toggleRecord(this,$("podTestAudio"+i),function(){});
    };
  });
  document.querySelectorAll("[data-podtest-gem]").forEach(function(b){
    b.onclick=function(){
      var i=parseInt(b.dataset.podtestGem,10),q=podTestState.qs[i];
      var inp=$("podTestIn"+i),text=inp?inp.value.trim():"";
      if(!text){toast("Viết đoạn trả lời trước rồi bấm Gemini chấm nhé!");return;}
      geminiGrade("Bạn là giáo viên tiếng Anh chấm bài viết ngắn trình độ "+podTestState.code+
        " cho học viên đang hướng tới IELTS Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn.\n\nĐề: "+q.prompt+
        "\nBài của tôi: "+text+"\n\nHãy chấm: 1) Điểm x/100 theo đúng trình độ "+podTestState.code+
        "; 2) Từng lỗi sai → cách sửa → giải thích ngắn; 3) Bản sửa tự nhiên; 4) 2–3 cụm từ đáng học.");
    };
  });
  if($("podTestSubmit"))$("podTestSubmit").onclick=submitPodTest;
  if($("podTestCancel"))$("podTestCancel").onclick=function(){podTestState=null;refreshPodTestWrap();};
  if($("podTestClose"))$("podTestClose").onclick=function(){podTestState=null;renderListen();};
  if($("podTestGoIelts"))$("podTestGoIelts").onclick=function(){podTestState=null;progGo({tab:"listening",idx:0});};
}
function podSwitchView(code){
  if(!podUnlocked(code)){
    toast("🔒 "+podStageLabel(code)+" đang khóa — đậu test "+podStageLabel(POD_LEVELS[podLevelIdx(code)-1].code)+" → "+podStageLabel(code)+" để mở.");
    return;
  }
  if(code==="EV"){openDictation("lesson",dictMode(),{scroll:true});return;}
  if(code==="IELTS"){progGo({tab:"listening",idx:0});return;}
  var L=ensurePodLevel();
  L.viewing=code;save();syncPodcastSentences();
  renderListen();
  setTimeout(function(){var e=$("podcastRoom");if(e)e.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},60);
  toast("🎧 Đang xem playlist Podcast "+code+" — "+podMeta(code).name);
}
/* ----- Nhiệm vụ IELTS: ngày luân phiên + tuần theo kỳ ----- */
function dateOrdinal(key){
  var p=String(key||todayKey()).split("-");
  return Math.floor(Date.UTC(+p[0],+p[1]-1,+p[2])/86400000);
}
function ieltsEffectiveLevel(){
  var sem=semesterInfo().sem,stage=currentStage();
  var stageLevel=stage<=2?1:stage===3?2:stage<=5?3:stage===6?4:stage===7?5:6;
  return Math.max(sem,stageLevel);
}
function ieltsWritingTarget(task,level){
  var targets={1:[80,80],2:[100,120],3:[120,180],4:[150,220],5:[150,250],6:[150,250]};
  return targets[level||ieltsEffectiveLevel()][task===1?0:1];
}
function ieltsPickCandidate(list,seed){
  if(!list.length)return null;
  var done=ensureIelts().done;
  var fresh=list.filter(function(x){return !done[x.itemId];});
  var pool=fresh.length?fresh:list;
  return pool[Math.abs(seed)%pool.length];
}
function ieltsTaskForSkill(skill,seed){
  var level=ieltsEffectiveLevel(),sem=semesterInfo().sem;
  if(skill==="listening"){
    var parts={1:[1],2:[1,2],3:[2,3],4:[3,4],5:[3,4],6:[3,4]}[level];
    var list=[];
    IELTS_LISTENING.forEach(function(ex,i){
      if(parts.indexOf(ex.part)>=0)list.push({idx:i,itemId:"l-"+i,ex:ex});
    });
    var c=ieltsPickCandidate(list,seed);
    return{skill:skill,itemId:c.itemId,idx:c.idx,part:c.ex.part,level:level,semester:sem,
      title:"IELTS Listening Part "+c.ex.part+" · "+c.ex.title,
      sub:"Kỳ "+sem+" · nghe bài và trả lời đủ "+c.ex.qs.length+" câu rồi bấm Kiểm tra",
      criterion:"Trả lời đủ "+c.ex.qs.length+" câu + Kiểm tra",
      act:{tab:"listening",idx:c.idx}};
  }
  if(skill==="speaking"){
    var sparts={1:[1],2:[1,2],3:[2,3],4:[2,3],5:[3,2],6:[3,2]}[level];
    var part=sparts[Math.abs(seed)%sparts.length];
    var topics=IELTS_SPEAKING.map(function(t,i){
      return{topic:i,itemId:"s"+part+"-sp"+part+"-"+i,t:t};
    });
    var sc=ieltsPickCandidate(topics,seed);
    return{skill:skill,itemId:sc.itemId,topic:sc.topic,part:part,level:level,semester:sem,
      title:"IELTS Speaking Part "+part+" · "+sc.t.name,
      sub:"Kỳ "+sem+" · "+(part===2?"chuẩn bị 1 phút, nói/ghi âm trọn 2 phút":"ghi âm câu trả lời cho các câu hỏi Part "+part),
      criterion:part===2?"Nói/ghi âm trọn 2 phút":"Ghi âm câu trả lời",
      act:{tab:"speaking",topic:sc.topic,part:part}};
  }
  if(skill==="writing"){
    var task=Math.abs(seed)%2===0?2:1;
    var wlist=(task===1?IELTS_WRITING.task1:IELTS_WRITING.task2).map(function(x,i){
      return{idx:i,itemId:(task===1?"w1-":"w2-")+i,x:x};
    });
    var wc=ieltsPickCandidate(wlist,seed);
    var target=ieltsWritingTarget(task,level);
    return{skill:skill,itemId:wc.itemId,idx:wc.idx,task:task,targetWords:target,level:level,semester:sem,
      title:"IELTS Writing Task "+task+" · "+ieltsShortTitle(wc.x.title),
      sub:"Kỳ "+sem+" · viết ít nhất "+target+" từ rồi bấm Lưu bài viết",
      criterion:"Viết ≥"+target+" từ + Lưu bài",
      act:{tab:"writing",task:task,idx:wc.idx}};
  }
  if(!swUnlocked()){
    var rlist=IELTS_READING.map(function(ex,i){return{idx:i,itemId:"r-"+i,ex:ex};});
    var rc=ieltsPickCandidate(rlist,seed);
    return{skill:"reading",itemId:rc.itemId,idx:rc.idx,level:level,semester:sem,
      title:"IELTS Reading · "+rc.ex.title,
      sub:"Giai đoạn nền A2 · đọc đoạn văn và trả lời đủ "+rc.ex.qs.length+" câu rồi bấm Kiểm tra (bài báo tính riêng ở mục Reading)",
      criterion:"Trả lời đủ "+rc.ex.qs.length+" câu + Kiểm tra",
      act:{tab:"reading",idx:rc.idx}};
  }
  var na=suggestedNewsArticle();
  return{skill:"reading",itemId:"news:"+na.id,newsId:na.id,level:level,semester:sem,
    title:"IELTS Reading · "+na.level+" · "+na.title,
    sub:"Bài báo hôm nay tính là nhiệm vụ Reading · đọc xong và làm câu hỏi",
    criterion:"Đọc xong bài báo + làm câu hỏi",
    act:{tab:"reading",newsLevel:na.level}};
}
function ieltsDailyDescriptorForDate(key){
  var ord=dateOrdinal(key);
  /* Giai đoạn Everyday/A2: nhiệm vụ IELTS luân phiên chỉ Listening/Reading.
     Speaking/Writing mở sau khi nghe hết A2 và đậu test lên B1. */
  var skill=swUnlocked()
    ? ["listening","speaking","writing"][Math.abs(ord)%3]
    : ["listening","reading"][Math.abs(ord)%2];
  return ieltsTaskForSkill(skill,ord);
}
function ieltsAllAnswered(qs,answers){
  return qs.every(function(q,i){
    var v=answers?answers[i]:undefined;
    return q.type==="fill"?!!String(v||"").trim():typeof v==="number";
  });
}
function recordIeltsCompletion(skill,itemId,label){
  if(!skill||!itemId)return false;
  var p=ensureDiscipline(),t=todayKey();
  var exists=p.ieltsLog.some(function(x){return x.date===t&&x.itemId===itemId;});
  if(!exists){
    p.ieltsLog.push({date:t,skill:skill,itemId:itemId,label:label||itemId});
    if(p.ieltsLog.length>600)p.ieltsLog=p.ieltsLog.slice(-600);
    save();
  }
  try{
    var plan=ensureDailyPlan();
    if(plan.ielts&&plan.ielts.itemId===itemId)dailyAwardIf("ielts");
    else refreshDailyUI();
  }catch(e){}
  return !exists;
}
function ieltsWeeklyTargets(sem){
  if(!swUnlocked())return{listening:3,reading:4,grammar:ensureDiscipline().commitDays,speaking:0,writing:0};
  return{
    1:{listening:2,speaking:2,writing:1,reading:4},
    2:{listening:2,speaking:2,writing:2,reading:4},
    3:{listening:3,speaking:2,writing:2,reading:4},
    4:{listening:3,speaking:3,writing:2,reading:5},
    5:{listening:4,speaking:3,writing:3,reading:5},
    6:{listening:4,speaking:3,writing:3,reading:5}
  }[sem||semesterInfo().sem];
}
function ieltsWeeklyProgress(){
  var wb=weekBounds(),sem=semesterInfo().sem,goals=ieltsWeeklyTargets(sem);
  var seen={},counts={listening:0,speaking:0,writing:0,reading:0,grammar:0};
  function add(skill,date,itemKey){
    if(!counts.hasOwnProperty(skill)||!date||date<wb.mon||date>wb.sun)return;
    var k=skill+"|"+date+"|"+itemKey;
    if(seen[k])return;
    seen[k]=1;counts[skill]++;
  }
  (ensureDiscipline().ieltsLog||[]).forEach(function(x){
    var key=x.skill==="writing"?String(x.label||x.itemId).toLowerCase():x.itemId;
    add(x.skill,x.date,key);
  });
  var prog=ensureProgress();
  Object.keys(prog.ieltsScores||{}).forEach(function(k){
    var rec=prog.ieltsScores[k]||{};
    if(k.indexOf("l-")===0)add("listening",rec.date,k);
    if(k.indexOf("r-")===0)add("reading",rec.date,k);
  });
  (prog.speakLog||[]).forEach(function(x){
    var m=String(x.part||"").match(/^p([123])$/);
    if(m&&/^\d+$/.test(String(x.topic)))add("speaking",x.d,"s"+m[1]+"-sp"+m[1]+"-"+x.topic);
  });
  (S.writings||[]).forEach(function(w){
    if((w.words||0)>=80&&String(w.topic||"").indexOf("IELTS Writing")===0){
      add("writing",w.date,String(w.topic).toLowerCase());
    }
  });
  var rd=ensureIelts().news.readDates||{};
  Object.keys(rd).forEach(function(id){add("reading",rd[id],"news:"+id);});
  ensureGrammar().log.forEach(function(x){add("grammar",x.date,x.id);});
  var out={mon:wb.mon,sun:wb.sun,semester:sem,totalDone:0,totalGoal:0};
  ["listening","speaking","writing","reading","grammar"].forEach(function(sk){
    var goal=goals[sk]||0;
    out[sk]={done:Math.min(counts[sk],goal),raw:counts[sk],goal:goal};
    out.totalDone+=out[sk].done;out.totalGoal+=goal;
  });
  return out;
}
function ieltsWeeklyNext(skill){
  if(skill==="grammar")return{skill:"grammar",act:{page:"grammar"}};
  if(skill==="reading")return ieltsTaskForSkill("reading",dateOrdinal(todayKey()));
  var offset={listening:0,speaking:1,writing:2}[skill]||0;
  return ieltsTaskForSkill(skill,dateOrdinal(todayKey())+offset);
}
function weeklyIeltsInnerHtml(){
  var w=ieltsWeeklyProgress();
  var meta=swUnlocked()?[
    ["listening","🎧 Listening"],["speaking","🎤 Speaking"],
    ["writing","✍️ Writing"],["reading","📖 Reading · bài báo"]
  ]:[
    ["listening","🎧 Listening"],["reading","📖 Reading"],
    ["grammar","📘 Ngữ pháp nền"],["locked","🔒 Speaking · Writing"]
  ];
  return "<div class='spread'><div><span class='kicker'>Nhiệm vụ IELTS tuần này · Kỳ "+w.semester+"</span>"+
  "<div class='small muted' style='font-weight:700;margin-top:4px'>"+w.mon.split("-").reverse().join("/")+" – "+w.sun.split("-").reverse().join("/")+" · chỉ tính bài làm thật</div></div>"+
  "<span class='xp-badge'>"+w.totalDone+"/"+w.totalGoal+" bài</span></div>"+
  "<div class='weekly-ielts-grid'>"+meta.map(function(m){
    var sk=m[0];
    if(sk==="locked")return "<div class='weekly-skill locked'><div class='spread'><b>"+m[1]+"</b>"+
      "<span class='lock-tag'>Khóa tới hết A2</span></div>"+
      "<p class='small muted' style='font-weight:700;margin:7px 0 9px;line-height:1.5'>"+swLockCondition()+"</p>"+
      "<button class='btn small' data-weekly-ielts='locked'>Xem điều kiện mở →</button></div>";
    var v=w[sk],pct=v.goal?Math.round(v.done/v.goal*100):0;
    return "<div class='weekly-skill"+(v.done>=v.goal?" done":"")+"' data-weekly-skill='"+sk+"'>"+
    "<div class='spread'><b>"+m[1]+"</b><span class='xp-badge'>"+v.done+"/"+v.goal+"</span></div>"+
    "<div class='bar green'><i style='width:"+pct+"%'></i></div>"+
    "<button class='btn small "+(v.done>=v.goal?"":"terra")+"' data-weekly-ielts='"+sk+"'>"+(v.done>=v.goal?"✓ Đủ · ôn thêm":"Đi học →")+"</button></div>";
  }).join("")+"</div>";
}
function weeklyIeltsHtml(){
  return "<div class='weekly-ielts'>"+weeklyIeltsInnerHtml()+"</div>";
}
function openWeeklyIelts(skill){
  if(skill==="locked"){ieltsState.tab="speaking";go("ielts");scrollToId("ieltsExercise");return;}
  if(skill==="grammar"){openGrammar(grammarTodayLesson().id);return;}
  var task=ieltsWeeklyNext(skill);
  if(skill==="reading"&&task.newsId){openNewsFromHome(task.newsId);return;}
  progGo(task.act);
}
function bindWeeklyIelts(){
  document.querySelectorAll("[data-weekly-ielts]").forEach(function(b){
    b.onclick=function(){openWeeklyIelts(b.dataset.weeklyIelts);};
  });
}
/* ----- khẩu phần ngày ----- */
var DAILY_XP={videos:10,podcast:10,dict:10,news:5,grammar:10,ielts:10};
function nextDailyLessons(excludeIds){
  var out=[];
  for(var i=0;i<LESSON_SEQ.length&&out.length<2;i++){
    var L=LESSON_SEQ[i];
    if(L.kind==="book")continue;
    if(excludeIds&&excludeIds.indexOf(L.id)>=0)continue;
    if(!isLessonDone(L))out.push(L);
  }
  if(out.length<2){
    for(var j=0;j<LESSON_SEQ.length&&out.length<2;j++){
      var M=LESSON_SEQ[j];
      if(M.kind!=="book"&&out.indexOf(M)<0&&!(excludeIds&&excludeIds.indexOf(M.id)>=0))out.push(M);
    }
  }
  return out;
}
function ensureDailyPlan(){
  if(!S.daily||typeof S.daily!=="object")S.daily={};
  var t=todayKey(),plan=S.daily[t];
  var podCode=podRationCode();
  if(!plan||!Array.isArray(plan.lessons)||plan.lessons.length<2){
    var lessons=nextDailyLessons(null);
    plan={lessons:lessons.map(function(L){return L.id;}),done:{},xp:{}};
    S.daily[t]=plan;
  }
  /* Khẩu phần theo giai đoạn hiện tại: Everyday chưa có Podcast bắt buộc;
     từ Podcast A2/B1 (và IELTS giữ B1) thêm 1 video Podcast mỗi ngày. */
  if(plan.podLevel!==podCode){
    plan.podLevel=podCode;
    if(podCode){
      var pod=podNextUndone(-1,podCode);
      plan.podcast=pod>=0?pod:podState(podCode).current;
    }else{
      delete plan.podcast;
      if(plan.done)delete plan.done.podcast;
    }
    save();
  }
  plan.rationKeys=rationKeysNow();
  plan.lessons=plan.lessons.filter(function(id){return LESSON_BY_ID[id]&&LESSON_BY_ID[id].kind!=="book";});
  if(plan.lessons.length<2){
    plan.lessons=nextDailyLessons(plan.lessons).map(function(L){return L.id;});
    save();
  }
  if(!plan.done||typeof plan.done!=="object")plan.done={};
  if(!plan.xp||typeof plan.xp!=="object")plan.xp={};
  if(!plan.ielts||!plan.ielts.itemId||!plan.ielts.title||!plan.ielts.act||
     (!swUnlocked()&&(plan.ielts.skill==="speaking"||plan.ielts.skill==="writing"))){
    plan.ielts=ieltsDailyDescriptorForDate(t);save();
  }
  return plan;
}
function dailyEffective(plan){
  plan=plan||ensureDailyPlan();
  var d=plan.podLevel?podState(plan.podLevel):null;
  var lessons=plan.lessons.map(function(id){return LESSON_BY_ID[id];}).filter(Boolean);
  var ieltsDone=!!plan.done.ielts||!!(plan.ielts&&(ensureDiscipline().ieltsLog||[]).some(function(x){
    return x.date===todayKey()&&x.itemId===plan.ielts.itemId;
  }));
  return{
    videos:!!plan.done.videos||(lessons.length>0&&lessons.every(function(L){return isLessonDone(L);})),
    podcast:!!plan.podLevel&&(!!plan.done.podcast||!!(d&&d.done[plan.podcast])),
    dict:!!plan.done.dict||extCompletedOn(todayKey()),
    news:!!plan.done.news||newsReadToday(),
    grammar:!!plan.done.grammar||grammarPassedToday(),
    ielts:ieltsDone
  };
}
function dailyDoneCount(){
  var e=dailyEffective();
  return rationKeysNow().filter(function(k){return e[k];}).length;
}
function dailyXpTotal(){
  return rationKeysNow().reduce(function(a,k){return a+(DAILY_XP[k]||0);},0);
}
function dailyAwardIf(key){
  var plan=ensureDailyPlan();
  if(plan.done[key]){refreshDailyUI();return;}
  plan.done[key]=true;save();
  if(!plan.xp[key]){
    plan.xp[key]=true;save();bump("listen");
    addXP(DAILY_XP[key]||5,"✓ Xong khẩu phần: "+dailyLabel(key)+"!");
  }
  refreshDailyUI();
}
function dailyLabel(key){
  var plan=ensureDailyPlan();
  return{videos:"2 video Everyday Activities",
    podcast:"1 video Podcast "+(plan.podLevel||"A2"),
    dict:"Dictation + Shadowing theo "+(plan.podLevel?"Podcast "+plan.podLevel:"video Everyday Activities"),
    news:"1 bài báo · Reading",
    grammar:"1 bài ngữ pháp · "+grammarTodayLesson().title,
    ielts:(plan.ielts||{}).title||"1 nhiệm vụ IELTS"}[key]||key;
}
function dailyItems(){
  var plan=ensureDailyPlan();
  var lessons=plan.lessons.map(function(id){return LESSON_BY_ID[id];}).filter(Boolean);
  var nums=["①","②","③","④","⑤","⑥"],items=[];
  items.push({key:"videos",title:"2 video Everyday Activities",
     sub:lessons.map(function(L){return lessonName(L);}).join("  +  ")});
  if(plan.podLevel)items.push({key:"podcast",title:"1 video Podcast "+plan.podLevel,
     sub:"Video "+podName(plan.podcast,plan.podLevel)+" · nghe không sub → phụ đề song ngữ"});
  items.push({key:"dict",title:"Dictation + Shadowing theo "+(plan.podLevel?"Podcast "+plan.podLevel:"video Everyday Activities"),
     sub:"Làm ngay trong web: dictation chấm tại chỗ, shadowing bật mic ghi âm trong trang"});
  items.push({key:"news",title:"Đọc 1 bài báo · Reading",
     sub:(function(){var na=suggestedNewsArticle();return na.level+" · "+na.title+" · "+suggestedNewsReason();})()});
  var gl=grammarTodayLesson();
  items.push({key:"grammar",title:"1 bài ngữ pháp nền · "+gl.title,
     sub:"Bài "+(GRAMMAR_LESSONS.indexOf(gl)+1)+"/"+GRAMMAR_LESSONS.length+" · "+gl.lv+" · công thức + ví dụ + bài tập chấm ngay, đạt từ "+GRAMMAR_PASS+"/"+gl.qs.length+" câu"});
  var d=plan.ielts;
  items.push({key:"ielts",title:"Nhiệm vụ IELTS · "+d.title.replace(/^IELTS /,""),sub:d.sub});
  items.forEach(function(it,i){it.title=nums[i]+" "+it.title;});
  return items;
}
function dailyTomorrowHtml(){
  var plan=ensureDailyPlan(),keys=rationKeysNow();
  if(dailyDoneCount()<keys.length)return"";
  var lessons=nextDailyLessons(plan.lessons);
  var tomorrowIelts=ieltsDailyDescriptorForDate(addDaysKey(todayKey(),1));
  var podPart="";
  if(plan.podLevel){
    var pod=podNextUndone(plan.podcast,plan.podLevel);
    podPart=" + Podcast "+plan.podLevel+" "+(pod>=0?esc(podName(pod,plan.podLevel)):"(đã hết playlist — ôn lại video yêu thích)");
  }
  return "🎉 Xong khẩu phần hôm nay! <b>Ngày mai:</b> "+
    lessons.map(function(L){return esc(lessonName(L));}).join(" + ")+podPart+
    " + dictation/shadowing + 1 bài báo/Reading + 1 bài ngữ pháp ("+esc(grammarNextLesson().title)+") + "+esc(tomorrowIelts.title)+".";
}
function dailyPlanHtml(){
  var e=dailyEffective(),done=dailyDoneCount();
  var items=dailyItems().map(function(it){
    var on=e[it.key];
    return "<div class='daily-item"+(it.key==="ielts"?" ielts":"")+(on?" done":"")+"' data-daily-item='"+it.key+"'>"+
    "<button class='box' data-daily-toggle='"+it.key+"' aria-pressed='"+on+"' aria-label='"+(it.key==="ielts"?"Hoàn thành bằng bài thật: ":"Đánh dấu hoàn thành: ")+esc(it.title)+"'>"+(on?"✓":"")+"</button>"+
    "<div class='dbody'><div class='dt'>"+esc(it.title)+"</div>"+
    "<div class='ds'>"+esc(it.sub)+"</div>"+
    "<div class='row'><button class='btn small ice' data-daily-go='"+it.key+"'>Đi học →</button>"+
    "<span class='xp-badge'>+"+DAILY_XP[it.key]+" XP</span></div></div></div>";
  }).join("");
  var tomorrow=dailyTomorrowHtml();
  return "<div class='card room-card daily-card' style='--rc:var(--teal);margin-top:18px;margin-bottom:16px;padding-top:30px'>"+
  "<div class='spread'><div><span class='kicker'>Khẩu phần hôm nay · "+todayKey().split("-").reverse().join("/")+"</span>"+
  "<h3 style='font-size:24px;margin:6px 0 4px'>"+(ensureDailyPlan().podLevel
    ? "2 video Everyday Activities + 1 Podcast "+ensureDailyPlan().podLevel+" + dictation/shadowing + 1 bài báo/Reading + 1 bài ngữ pháp + 1 nhiệm vụ IELTS"
    : "2 video Everyday Activities + dictation/shadowing + 1 bài báo/Reading + 1 bài ngữ pháp + 1 nhiệm vụ IELTS")+"</h3></div>"+
  "<span class='xp-badge daily-count'>"+done+"/"+rationKeysNow().length+" mục · +"+dailyXpTotal()+" XP</span></div>"+
  "<div class='bar green' style='margin-top:12px'><i class='daily-bar-fill' style='width:"+(done/rationKeysNow().length*100)+"%'></i></div>"+
  "<div class='daily-items'>"+items+"</div>"+weeklyIeltsHtml()+
  "<div class='daily-tomorrow'"+(tomorrow?"":" style='display:none'")+">"+tomorrow+"</div></div>";
}
function refreshDailyUI(){
  var e=dailyEffective(),done=dailyDoneCount(),tomorrow=dailyTomorrowHtml();
  document.querySelectorAll("[data-daily-item]").forEach(function(el){
    var key=el.dataset.dailyItem,on=!!e[key];
    el.classList.toggle("done",on);
    var box=el.querySelector("[data-daily-toggle]");
    if(box){box.textContent=on?"✓":"";box.setAttribute("aria-pressed",on);}
  });
  document.querySelectorAll(".daily-count").forEach(function(el){
    el.textContent=done+"/"+rationKeysNow().length+" mục · +"+dailyXpTotal()+" XP";
  });
  document.querySelectorAll(".daily-bar-fill").forEach(function(el){
    el.style.width=(done/rationKeysNow().length*100)+"%";
  });
  document.querySelectorAll(".weekly-ielts").forEach(function(el){
    el.innerHTML=weeklyIeltsInnerHtml();
  });
  bindWeeklyIelts();
  document.querySelectorAll(".daily-tomorrow").forEach(function(el){
    el.innerHTML=tomorrow;
    el.style.display=tomorrow?"":"none";
  });
}
function toggleDaily(key){
  var plan=ensureDailyPlan(),e=dailyEffective(plan);
  if(key==="ielts"){
    if(e.ielts){toast("✓ Nhiệm vụ IELTS hôm nay đã hoàn thành bằng bài thật rồi.");return;}
    toast("🎯 Mục IELTS chỉ tick khi làm thật: "+plan.ielts.criterion+".");
    goDaily("ielts");
    return;
  }
  if(key==="grammar"){
    if(e.grammar){toast("✓ Bài ngữ pháp hôm nay đã hoàn thành bằng bài tập thật rồi.");return;}
    toast("📘 Mục ngữ pháp chỉ tick khi làm bài tập đạt từ "+GRAMMAR_PASS+" câu đúng.");
    goDaily("grammar");
    return;
  }
  if(plan.done[key]){
    plan.done[key]=false;save();refreshDailyUI();
    toast("Đã bỏ đánh dấu: "+dailyLabel(key));
    return;
  }
  if(e[key]){toast("✓ Mục này đã hoàn thành theo tiến độ học rồi.");return;}
  dailyAwardIf(key);
}
function scrollToId(id){
  var el=$(id);
  if(el)setTimeout(function(){
    el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
  },60);
}
function goDaily(key){
  if(key==="news"){var na=suggestedNewsArticle();openNewsFromHome(na.id);return;}
  var plan=ensureDailyPlan();
  if(key==="grammar"){openGrammar(grammarTodayLesson().id);return;}
  if(key==="ielts"){progGo(plan.ielts.act);return;}
  if(currentPage!=="listen")go("listen");
  if(key==="videos"){
    var lessons=plan.lessons.map(function(id){return LESSON_BY_ID[id];}).filter(Boolean);
    var target=lessons.filter(function(L){return !isLessonDone(L);})[0]||lessons[0];
    if(target&&currentLesson().id!==target.id)selectLesson(target.id,{});
    openDictation("lesson","dictation",{scroll:true});
    return;
  }
  if(key==="dict"&&!plan.podLevel){
    openDictation("lesson","dictation",{scroll:true});
    return;
  }
  if(podViewingCode()!==plan.podLevel){ensurePodLevel().viewing=plan.podLevel;save();renderListen();}
  if(ensurePodcast().current!==plan.podcast)setPodcastCurrent(plan.podcast,{toast:false});
  openDictation("podcast","dictation",{scroll:true});
}
function bindDailyPlan(){
  document.querySelectorAll("[data-daily-toggle]").forEach(function(b){
    b.onclick=function(){toggleDaily(b.dataset.dailyToggle);};
  });
  document.querySelectorAll("[data-daily-go]").forEach(function(b){
    b.onclick=function(){goDaily(b.dataset.dailyGo);};
  });
  bindWeeklyIelts();
}
/* ----- Podcast theo trình độ: chọn video, phát ở Phòng Shadowing & Dictation ----- */
function podcastHtml(){
  var view=podViewingCode(),meta=podMeta(view);
  var locked=!podUnlocked(view);
  if(locked){
    return "<div class='card room-card' id='podcastRoom' style='--rc:var(--pink);margin-bottom:16px;padding-top:30px'>"+
    "<div class='spread'><div><span class='kicker'>Thang trình độ · Everyday Activities (A1–A2) → Podcast A2 → B1 → IELTS</span>"+
    "<h3 style='font-size:26px;margin:6px 0 4px'>Podcast A2 đang khóa 🔒</h3></div>"+
    "<span class='xp-badge'>Everyday "+playlistDone()+"/66 video</span></div>"+
    podLadderHtml()+podClockHtml()+"<div id='podTestWrap'>"+podTestHtml()+"</div>"+
    "<p class='small muted' style='margin:12px 0 0;font-weight:650'>Hiện tại khẩu phần ngày chưa có Podcast: học 2 video Everyday Activities + dictation/shadowing theo video đó + 1 bài báo + 1 nhiệm vụ IELTS. Hoàn thành Everyday Activities và đậu bài test chuyển cấp thì khẩu phần tự thêm 1 video Podcast A2 mỗi ngày.</p>"+
    "</div>";
  }
  var d=ensurePodcast(),idx=d.current,done=podDoneCount(view),total=podTotal(view);
  var pct=Math.round(done/total*100),isDone=!!d.done[idx];
  var options="";
  for(var oi=0;oi<total;oi++){
    options+="<option value='"+oi+"'"+(oi===idx?" selected":"")+">"+esc(podName(oi,view))+(d.done[oi]?" ✓":"")+"</option>";
  }
  return "<div class='card room-card' id='podcastRoom' style='--rc:var(--pink);margin-bottom:16px;padding-top:30px'>"+
  "<div class='spread'><div><span class='kicker'>Podcast "+view+" · 1 video/ngày · thang Everyday Activities → Podcast A2 → B1 → IELTS</span>"+
  "<h3 style='font-size:26px;margin:6px 0 4px'>"+esc(meta.name)+" 🎧</h3></div>"+
  "<span class='xp-badge' id='podBadge'>"+done+"/"+total+" video · "+pct+"%</span></div>"+
  podLadderHtml()+podClockHtml()+"<div id='podTestWrap'>"+podTestHtml()+"</div>"+
  "<div class='bar' style='margin:12px 0'><i id='podBar' style='width:"+pct+"%'></i></div>"+
  "<div class='spread' style='align-items:flex-start;margin-bottom:12px'>"+
  "<div style='flex:1 1 260px;min-width:0'><h4 id='podTitle' style='font-family:\"Baloo 2\",sans-serif;font-size:21px;margin:0 0 7px'>Video "+esc(podName(idx))+"</h4>"+
  "<span class='sync-meta' id='podMeta'>Đang học · video "+(idx+1)+"/"+total+(isDone?" · ✓ đã hoàn thành":"")+"</span></div>"+
  "<select class='pod-select' id='podSelect' aria-label='Chọn video Podcast "+view+"'>"+options+"</select></div>"+
  "<div class='row'>"+
  "<button class='btn terra' id='podStudyBtn'>▶ Học video này trong Phòng Shadowing & Dictation</button>"+
  "<button class='btn small' id='podPrev'"+(idx<=0?" disabled":"")+">← Video trước</button>"+
  "<button class='btn small' id='podNext'"+(idx>=total-1?" disabled":"")+">Video tiếp theo →</button>"+
  "<button class='btn small "+(isDone?"on":"green")+"' id='podDoneBtn' aria-pressed='"+isDone+"'>"+(isDone?"✓ Đã hoàn thành":"✓ Đánh dấu hoàn thành")+"</button>"+
  "<button class='btn small"+(d.autoNext?" on":"")+"' id='podAutoBtn' aria-pressed='"+d.autoNext+"'>⏭ Tự chuyển: "+(d.autoNext?"Bật":"Tắt")+"</button>"+
  "<a class='btn small' id='podOpen' href='"+podOpenHref(idx)+"' target='_blank' rel='noopener'>▶ Mở trên YouTube ↗</a></div></div>";
}
function podOpenHref(idx){
  return "https://www.youtube.com/watch?list="+podMeta(podViewingCode()).id+"&index="+(idx+1);
}
function refreshPodcastUI(){
  var d=ensurePodcast(),idx=d.current,done=podDoneCount(),total=podTotal();
  var pct=Math.round(done/total*100),isDone=!!d.done[idx];
  if($("podBadge"))$("podBadge").textContent=done+"/"+total+" video · "+pct+"%";
  if($("podBar"))$("podBar").style.width=pct+"%";
  if($("podTitle"))$("podTitle").textContent="Video "+podName(idx);
  if($("podMeta"))$("podMeta").textContent="Đang học · video "+(idx+1)+"/"+total+(isDone?" · ✓ đã hoàn thành":"");
  if($("podSelect"))$("podSelect").value=String(idx);
  if($("podPrev"))$("podPrev").disabled=idx<=0;
  if($("podNext"))$("podNext").disabled=idx>=total-1;
  var db=$("podDoneBtn");
  if(db){db.textContent=isDone?"✓ Đã hoàn thành":"✓ Đánh dấu hoàn thành";
    db.className="btn small "+(isDone?"on":"green");db.setAttribute("aria-pressed",isDone);}
  var ab=$("podAutoBtn");
  if(ab){ab.textContent="⏭ Tự chuyển: "+(d.autoNext?"Bật":"Tắt");
    ab.className="btn small"+(d.autoNext?" on":"");ab.setAttribute("aria-pressed",d.autoNext);}
  if($("podOpen"))$("podOpen").href=podOpenHref(idx);
}
function setPodDone(idx,on){
  var d=ensurePodcast();
  d.done[idx]=!!on;save();
  var awarded=false;
  if(on&&!d.xp[idx]){d.xp[idx]=true;save();awarded=true;}
  refreshPodcastUI();
  if(on&&S.daily&&S.daily[todayKey()]&&ensureDailyPlan().podcast===idx&&ensureDailyPlan().podLevel===podViewingCode())dailyAwardIf("podcast");
  else refreshDailyUI();
  return awarded;
}
function setPodcastCurrent(idx,opts){
  opts=opts||{};
  var d=ensurePodcast();
  idx=Math.max(0,Math.min(podTotal()-1,idx));
  d.current=idx;save();
  dictLoopClear(true);
  syncPodcastSentences();
  refreshPodcastUI();
  if(opts.play)dictPendingPlay=true;
  if(!opts.keepDictSource)openDictation("podcast",dictMode(),{force:true,play:!!opts.play});
  if(opts.toast!==false)toast("🎧 Podcast "+podViewingCode()+" · Video "+podName(idx));
}
function bindPodcast(){
  if(!$("podcastRoom"))return;
  syncPodcastSentences();
  document.querySelectorAll("[data-pod-rung]").forEach(function(b){
    b.onclick=function(){podSwitchView(b.dataset.podRung);};
  });
  bindPodTest();
  if($("podSelect"))$("podSelect").onchange=function(){
    setPodcastCurrent(parseInt(this.value,10),{});
  };
  if($("podPrev"))$("podPrev").onclick=function(){
    setPodcastCurrent(ensurePodcast().current-1,{});
  };
  if($("podNext"))$("podNext").onclick=function(){
    setPodcastCurrent(ensurePodcast().current+1,{});
  };
  if($("podDoneBtn"))$("podDoneBtn").onclick=function(){
    var idx=ensurePodcast().current,on=!ensurePodcast().done[idx];
    if(on){dictAdvanceAfterComplete("podcast","mark");return;}
    setPodDone(idx,false);
    toast("Đã bỏ đánh dấu hoàn thành: "+podName(idx));
  };
  if($("podAutoBtn"))$("podAutoBtn").onclick=function(){
    var d=ensurePodcast();d.autoNext=!d.autoNext;save();refreshPodcastUI();
    toast("⏭ Tự chuyển video Podcast: "+(d.autoNext?"Bật":"Tắt"));
  };
  if($("podStudyBtn"))$("podStudyBtn").onclick=function(){
    openDictation("podcast","dictation",{play:true,scroll:true});
  };
}

function listenRoomHtml(){
  var cur=currentLesson();
  return syncBarHtml(cur)+dictationHtml()+podcastHtml();
}
function refreshSyncUI(opts){
  var L=currentLesson(),idx=LESSON_SEQ.indexOf(L),done=isLessonDone(L);
  if($("syncTitle"))$("syncTitle").textContent=lessonName(L);
  var meta=$("syncMeta");
  if(meta)meta.textContent=lessonMeta(L);
  if($("lessonSelect"))$("lessonSelect").value=L.id;
  if($("lessonPrev"))$("lessonPrev").disabled=idx<=0;
  if($("lessonNext"))$("lessonNext").disabled=idx>=LESSON_SEQ.length-1;
  var db=$("lessonDoneBtn");
  if(db){db.textContent=done?"✓ Đã hoàn thành":"✓ Đánh dấu hoàn thành";db.className="btn "+(done?"on":"green");db.setAttribute("aria-pressed",done);}
  var ab=$("autoNextBtn"),auto=ensureListen().autoNext;
  if(ab){ab.textContent="⏭ Tự chuyển bài: "+(auto?"Bật":"Tắt");ab.className="btn"+(auto?" on":"");ab.setAttribute("aria-pressed",auto);}
  document.querySelectorAll(".pl-item[data-lesson]").forEach(function(b){
    var item=LESSON_BY_ID[b.dataset.lesson];if(!item)return;
    var isCur=item.id===L.id,on=isLessonDone(item);
    b.classList.toggle("current",isCur);
    b.classList.toggle("done",on);
    b.setAttribute("aria-pressed",isCur);
    var box=b.querySelector(".box");if(box)box.textContent=on?"✓":"";
  });
  var grp=document.querySelector("[data-pl-group='"+L.group+"']");
  if(grp)grp.open=true;
}
function setCurrentLesson(L){
  var lr=ensureListen();
  lr.currentLesson=L.id;save();
  refreshSyncUI({});
  onLessonChanged();
}
function selectLesson(id,opts){
  opts=opts||{};
  var L=LESSON_BY_ID[id];if(!L||L.kind==="book")return;
  var lr=ensureListen();
  lr.currentLesson=id;save();
  refreshSyncUI({});
  onLessonChanged();
  toast("📍 "+lessonName(L)+" • "+lessonMetaShort(L));
  if(opts.scroll){
    var el=$("dictRoom");
    if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
  }
}
function setLessonDone(L,on){
  var lr=ensureListen();
  if(L.kind==="book"){lr.bookDone[L.unit]=on;}
  else{lr.playlist[L.plKey]=on;}
  save();
  if(L.plKey){
    var gd=PLAYLIST_GROUPS[L.group][2].filter(function(_,ii){return lr.playlist[L.group+"-"+ii];}).length;
    var gc=document.querySelector("[data-group-count='"+L.group+"']");
    if(gc)gc.textContent=gd+"/"+PLAYLIST_GROUPS[L.group][2].length+" bài";
    var d=playlistDone(),tot=playlistTotal(),pct=Math.round(d/tot*100);
    if($("plBadge"))$("plBadge").textContent=d+"/"+tot+" · "+pct+"%";
    if($("plBar"))$("plBar").style.width=pct+"%";
  }
  refreshSyncUI({});
  if(on&&S.daily&&S.daily[todayKey()]){
    var plan=ensureDailyPlan();
    var ls=plan.lessons.map(function(id){return LESSON_BY_ID[id];}).filter(Boolean);
    if(ls.length&&ls.every(function(x){return isLessonDone(x);}))dailyAwardIf("videos");
    else refreshDailyUI();
  }
  var xpKey=L.kind==="book"?"book"+L.unit:L.plKey,awarded=false;
  if(on&&!lr.xpPlaylist[xpKey]){lr.xpPlaylist[xpKey]=true;save();awarded=true;}
  return awarded;
}
function toggleLessonDone(){
  var L=currentLesson(),on=!isLessonDone(L);
  if(on){dictAdvanceAfterComplete("lesson","mark");return;}
  setLessonDone(L,false);
  toast("Đã bỏ đánh dấu hoàn thành: "+lessonName(L));
}
function bindListenRoom(){
  var lr=ensureListen();
  if($("lessonSelect"))$("lessonSelect").onchange=function(){selectLesson(this.value,{});};
  if($("lessonPrev"))$("lessonPrev").onclick=function(){
    var i=LESSON_SEQ.indexOf(currentLesson());
    if(i>0)selectLesson(LESSON_SEQ[i-1].id,{});
  };
  if($("lessonNext"))$("lessonNext").onclick=function(){
    var i=LESSON_SEQ.indexOf(currentLesson());
    if(i<LESSON_SEQ.length-1)selectLesson(LESSON_SEQ[i+1].id,{});
  };
  if($("lessonDoneBtn"))$("lessonDoneBtn").onclick=toggleLessonDone;
  if($("autoNextBtn"))$("autoNextBtn").onclick=function(){
    lr.autoNext=!lr.autoNext;save();refreshSyncUI({});
    toast("⏭ Tự chuyển bài: "+(lr.autoNext?"Bật":"Tắt"));
  };
  bindPodcast();
  bindDictation();
}

/* ================= YOUTUBE API: một trình phát duy nhất ở Phòng Shadowing & Dictation ================= */
var ytApiState="idle";
function initYtPlayer(){
  if(window.YT&&window.YT.Player){
    ytApiState="ready";
    if($("dictPlayer"))createDictPlayer();
    return;
  }
  if(ytApiState==="failed"){if($("dictPlayer"))dictShowFallback();return;}
  if(ytApiState!=="loading"){
    ytApiState="loading";
    var prev=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=function(){
      ytApiState="ready";dictFallback=false;
      if(prev)try{prev();}catch(e){}
      if($("dictPlayer"))createDictPlayer();
    };
    var script=document.createElement("script");
    script.src="https://www.youtube.com/iframe_api";
    script.onerror=function(){ytApiState="failed";if($("dictPlayer"))dictShowFallback();};
    document.head.appendChild(script);
  }
  setTimeout(function(){
    if(ytApiState!=="ready"&&!dictReady&&$("dictPlayer"))dictShowFallback();
  },8000);
}

/* ================= TRÌNH XEM PDF CAMBRIDGE =================
   Sách Everyday Activities chỉ mở bằng nút Google Drive ở thanh bài đang học;
   không còn khung sách/PDF của sách đó trong web. Trình xem dưới đây chỉ phục
   vụ kệ sách Cambridge do người dùng tải lên. */
function createPdfViewer(prefix,opts){
  var v={prefix:prefix,opts:opts,doc:null,page:1,numPages:0,zoom:1,spread:false,
    busy:false,queued:false,tasks:[],gen:0,status:"",textCache:null,searching:false,noteTimer:null,
    cropMode:!!opts.crop,cropZoom:1,pageSize:null,wordCache:{},cropCache:{}};
  function el(suffix){return $(prefix+suffix);}
  v.html=function(){
    return "<div class='pdf-viewer' id='"+prefix+"ViewerWrap'>"+
    "<div class='book-scroll' id='"+prefix+"Scroll'><div class='pdf-pages' id='"+prefix+"Pages'>"+
    "<canvas id='"+prefix+"Canvas1' style='display:none' aria-label='Trang sách PDF'></canvas>"+
    "<canvas id='"+prefix+"Canvas2' style='display:none' aria-label='Trang sách PDF tiếp theo'></canvas>"+
    (opts.crop?"<div class='pdf-word-overlay' id='"+prefix+"WordOverlay'></div>":"")+"</div>"+
    "<div class='book-status' id='"+prefix+"Status'>"+esc(v.status||"📖 Đang tải sách…")+"</div></div>"+
    "<div id='"+prefix+"Controls'"+(v.doc?"":" style='display:none'")+">"+
    (opts.minimal?
      "<div class='book-bar'><span class='book-page-label' id='"+prefix+"PageLabel'>"+esc(v.labelText())+"</span>"+
      "<button class='btn small ice' id='"+prefix+"CropBtn'>📖 Xem toàn trang</button>"+
      "<button class='btn small' id='"+prefix+"CropZoomBtn'>🔍 Phóng vùng từ vựng</button></div>"
    :
    "<div class='book-bar'><button class='btn small' id='"+prefix+"Prev'>← Trang trước</button>"+
    "<span class='book-page-label' id='"+prefix+"PageLabel'>"+esc(v.labelText())+"</span>"+
    "<button class='btn small' id='"+prefix+"Next'>Trang sau →</button>"+
    "<input type='text' inputmode='numeric' class='cam-page-in' id='"+prefix+"PageInput' value='"+v.page+"' aria-label='Số trang PDF'>"+
    "<button class='btn small ice' id='"+prefix+"GoPage'>Tới trang</button>"+
    "<span class='book-zoom'><button class='btn small' id='"+prefix+"ZoomOut' aria-label='Thu nhỏ trang sách'>−</button>"+
    "<button class='btn small' id='"+prefix+"ZoomFit'>Vừa khung</button>"+
    "<button class='btn small' id='"+prefix+"ZoomIn' aria-label='Phóng to trang sách'>+</button></span></div>"+
    "<div class='book-bar'><button class='btn small' id='"+prefix+"MarkBtn'>🔖 Đánh dấu trang</button>"+
    "<button class='btn small' id='"+prefix+"SpreadBtn'>📖📖 Xem 2 trang</button>"+
    "<button class='btn small' id='"+prefix+"FullBtn'>⛶ Toàn màn hình</button>"+
    "<span class='pdf-search'><input type='text' id='"+prefix+"SearchInput' placeholder='🔎 Tìm chữ trong sách…' aria-label='Tìm chữ trong sách'>"+
    "<button class='btn small ice' id='"+prefix+"SearchBtn'>Tìm</button></span></div>"+
    "<div class='pdf-marks' id='"+prefix+"Marks'></div>"+
    "<div id='"+prefix+"SearchResults'></div>"+
    "<label class='f' for='"+prefix+"Note'>📝 Ghi chú trang này</label>"+
    "<textarea id='"+prefix+"Note' rows='2' placeholder='Ghi chú riêng cho trang đang xem — tự động lưu…'></textarea>"+
    "<p class='small muted' id='"+prefix+"NoteSaved' style='margin:5px 0 0'></p>")+"</div></div>";
  };
  v.labelText=function(){
    if(opts.label)return opts.label(v.page,v.numPages,v.spreadEffective());
    return "Trang "+v.page+(v.numPages?" / "+v.numPages:"");
  };
  v.spreadEffective=function(){
    var scroll=el("Scroll");
    return v.spread&&scroll&&scroll.clientWidth>=680;
  };
  v.cropActive=function(){
    return !!(opts.crop&&v.cropMode&&(!opts.cropApplies||opts.cropApplies(v.page)));
  };
  v.effectiveCrop=function(){
    var det=v.cropCache[v.page];
    return det||opts.crop;
  };
  v.detectCrop=function(pageNo){
    if(!opts.cropAuto||v.cropCache[pageNo])return;
    var c1=el("Canvas1");
    if(!c1||!c1.width)return;
    try{
      var tw=220,th=Math.max(1,Math.round(tw*c1.height/c1.width));
      var tmp=document.createElement("canvas");tmp.width=tw;tmp.height=th;
      var ctx=tmp.getContext("2d",{willReadFrequently:true});
      ctx.drawImage(c1,0,0,tw,th);
      var data=ctx.getImageData(0,0,tw,th).data;
      var top=-1;
      for(var y=Math.floor(th*0.4);y<th&&top<0;y++){
        var cnt=0;
        for(var x=0;x<tw;x++){
          var i=(y*tw+x)*4,r=data[i],g=data[i+1],b=data[i+2];
          if(r>220&&g>110&&g<200&&b<90)cnt++;
        }
        if(cnt>tw*0.05)top=y;
      }
      if(top>0){
        var y0=Math.max(0.35,top/th-0.012);
        v.cropCache[pageNo]={x:opts.crop.x,y:y0,w:opts.crop.w,h:Math.min(0.5,0.968-y0)};
      }
    }catch(e){/* không đọc được pixel thì dùng vùng cắt mặc định */}
  };
  v.applyCrop=function(){
    var scroll=el("Scroll"),pages=el("Pages"),c1=el("Canvas1");
    if(!scroll||!pages||!c1)return;
    if(v.cropActive()&&c1.style.display!=="none"){
      var cw=Math.max(260,scroll.clientWidth-4);
      var cssW=parseFloat(c1.style.width)||cw,cssH=parseFloat(c1.style.height)||cssW*1.4;
      var crop=v.effectiveCrop();
      var baseW=cw/crop.w,baseH=baseW*(cssH/cssW);
      scroll.classList.add("crop");
      scroll.classList.toggle("zoomed",v.cropZoom>1);
      scroll.style.height=Math.round(crop.h*baseH)+"px";
      pages.style.width=cssW+"px";pages.style.height=cssH+"px";
      pages.style.transform="translate("+(-crop.x*cssW)+"px,"+(-crop.y*cssH)+"px)";
    }else{
      scroll.classList.remove("crop","zoomed");
      scroll.style.height="";
      pages.style.width="";pages.style.height="";
      pages.style.transform="";
    }
    var btn=el("CropBtn");
    if(btn)btn.textContent=v.cropMode?"📖 Xem toàn trang":"✂️ Chỉ xem phần chính";
    var zb=el("CropZoomBtn");
    if(zb){zb.style.display=v.cropActive()?"":"none";
      zb.textContent=v.cropZoom>1?"🔍 Thu vùng từ vựng":"🔍 Phóng vùng từ vựng";}
  };
  v.buildWordOverlay=function(pageNo,gen){
    var overlay=el("WordOverlay");
    if(!overlay||!opts.onWord)return;
    overlay.innerHTML="";
    if(!v.cropActive()||!v.doc)return;
    function render(items){
      if(gen!==v.gen||pageNo!==v.page||!overlay.isConnected)return;
      overlay.innerHTML=items.map(function(it){
        return "<button data-word='"+esc(it.word)+"' title='Lưu “"+esc(it.word)+"” vào Kho từ' style='left:"+
        (it.x*100)+"%;top:"+(it.y*100)+"%;width:"+(it.w*100)+"%;height:"+(it.h*100)+"%'>"+esc(it.word)+"</button>";
      }).join("");
    }
    if(v.wordCache[pageNo]){render(v.wordCache[pageNo]);return;}
    v.doc.getPage(pageNo).then(function(page){
      var vp=page.getViewport({scale:1});
      return page.getTextContent().then(function(tc){
        var out=[];
        tc.items.forEach(function(it){
          var text=String(it.str||"").trim();
          if(!text||!/[A-Za-z]/.test(text))return;
          var tr=it.transform||[1,0,0,1,0,0];
          var x=tr[4]/vp.width,w=(it.width||0)/vp.width;
          var h=Math.max((it.height||Math.abs(tr[3])||10)/vp.height,0.012);
          var y=1-tr[5]/vp.height-h;
          var crop=v.effectiveCrop();
          if(y<crop.y-0.01||y>crop.y+crop.h)return;
          if(x<crop.x-0.01||x>crop.x+crop.w)return;
          var words=text.split(/\s+/);
          if(words.length<=3){
            out.push({word:text.replace(/^[^A-Za-z']+|[^A-Za-z'’\[\]]+$/g,""),x:x,y:y,w:Math.max(w,0.02),h:h*1.25});
          }else{
            var cx=x,total=text.length;
            words.forEach(function(word){
              var ww=w*(word.length+1)/total;
              var clean=word.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g,"");
              if(clean.length>1)out.push({word:clean,x:cx,y:y,w:Math.max(ww,0.015),h:h*1.25});
              cx+=ww;
            });
          }
        });
        v.wordCache[pageNo]=out.filter(function(it){return it.word;});
        render(v.wordCache[pageNo]);
      });
    }).catch(function(){/* PDF scan không có lớp chữ: bỏ qua, vẫn xem hình được */});
  };
  v.setStatus=function(html){
    v.status=html;
    var st=el("Status");
    if(st){st.style.display="";st.innerHTML=html;}
  };
  v.hideStatus=function(){
    v.status="";
    var st=el("Status");if(st)st.style.display="none";
  };
  v.setDoc=function(doc,page){
    var old=v.doc;
    v.gen++;
    v.doc=doc||null;
    v.numPages=doc?(doc.numPages||0):0;
    v.textCache=null;
    v.page=Math.min(Math.max(page||1,1),v.numPages||1);
    if(old&&old!==doc){try{old.destroy();}catch(e){}}
    v.updateBar();v.refreshMarks();v.refreshNote();
    v.queueRender();
  };
  v.clearDoc=function(){
    v.gen++;
    if(v.doc){try{v.doc.destroy();}catch(e){}}
    v.doc=null;v.numPages=0;v.textCache=null;
    v.updateBar();
  };
  v.setPage=function(p,fire){
    if(v.numPages)p=Math.min(Math.max(p,1),v.numPages);
    else p=Math.max(p,1);
    var changed=p!==v.page;
    v.page=p;
    v.updateBar();v.refreshMarks();v.refreshNote();
    v.queueRender();
    if(changed&&fire!==false&&opts.onPage)opts.onPage(p);
  };
  v.flip=function(d){
    var step=v.spreadEffective()?2:1;
    v.setPage(v.page+d*step);
  };
  v.setZoom=function(z){
    v.zoom=Math.min(2.5,Math.max(0.6,Math.round(z*100)/100));
    v.queueRender();
  };
  v.updateBar=function(){
    var controls=el("Controls");
    if(controls)controls.style.display=v.doc?"":"none";
    var label=el("PageLabel");
    if(label)label.textContent=v.labelText();
    var inp=el("PageInput");
    if(inp&&document.activeElement!==inp)inp.value=v.page;
    if(el("Prev"))el("Prev").disabled=v.page<=1;
    if(el("Next"))el("Next").disabled=v.numPages>0&&v.page>=v.numPages;
    var sb=el("SpreadBtn");
    if(sb){sb.textContent=v.spread?"📖 Xem 1 trang":"📖📖 Xem 2 trang";sb.classList.toggle("on",v.spread);}
    var mb=el("MarkBtn");
    if(mb){
      var marks=opts.getMarks?opts.getMarks():{};
      var on=!!marks[v.page];
      mb.textContent=on?"🔖 Đã đánh dấu trang "+v.page:"🔖 Đánh dấu trang";
      mb.classList.toggle("on",on);
    }
  };
  v.refreshMarks=function(){
    var box=el("Marks");if(!box)return;
    var marks=opts.getMarks?opts.getMarks():{};
    var pages=Object.keys(marks).filter(function(k){return marks[k];})
      .map(function(k){return parseInt(k,10);}).sort(function(a,b){return a-b;});
    box.innerHTML=pages.length?"<span class='small muted' style='font-weight:800'>🔖 Trang đã đánh dấu:</span> "+
      pages.map(function(p){
        return "<button class='cam-chip"+(p===v.page?" done":"")+"' data-"+prefix+"-markpage='"+p+"'>Trang "+p+"</button>";
      }).join(" "):"";
    box.querySelectorAll("[data-"+prefix+"-markpage]").forEach(function(b){
      b.onclick=function(){v.setPage(parseInt(b.dataset[prefix+"Markpage"],10));};
    });
    v.updateBar();
  };
  v.refreshNote=function(){
    var ta=el("Note");if(!ta)return;
    var val=opts.getNote?opts.getNote(v.page):"";
    if(document.activeElement!==ta||ta.value!==val)ta.value=val||"";
    var saved=el("NoteSaved");if(saved)saved.textContent="";
  };
  v.queueRender=function(){
    if(!v.doc||!el("Canvas1"))return;
    if(v.busy){
      v.queued=true;
      v.tasks.forEach(function(t){try{t.cancel();}catch(e){}});
      return;
    }
    v.doRender();
  };
  v.renderOne=function(pageNo,canvas,cssW,gen){
    return v.doc.getPage(pageNo).then(function(page){
      if(gen!==v.gen||!canvas.isConnected)return null;
      var base=page.getViewport({scale:1});
      var dpr=Math.min(window.devicePixelRatio||1,2);
      var scale=Math.min(cssW/base.width*dpr,2800/base.width);
      var vp=page.getViewport({scale:scale});
      canvas.width=Math.floor(vp.width);canvas.height=Math.floor(vp.height);
      canvas.style.width=cssW+"px";
      canvas.style.height=(cssW*vp.height/vp.width)+"px";
      canvas.style.display="block";
      var task=page.render({canvasContext:canvas.getContext("2d"),viewport:vp});
      v.tasks.push(task);
      return task.promise;
    });
  };
  v.doRender=function(){
    var c1=el("Canvas1"),c2=el("Canvas2"),scroll=el("Scroll");
    if(!v.doc||!c1||!scroll)return;
    v.busy=true;v.tasks=[];
    var gen=v.gen,pageNo=v.page,spread=v.spreadEffective();
    var cw=Math.max(260,scroll.clientWidth-4);
    var cssW=v.cropActive()?(cw/opts.crop.w)*v.cropZoom
      :(spread?Math.max(240,(cw-12)/2)*v.zoom:cw*v.zoom);
    var jobs=[v.renderOne(pageNo,c1,cssW,gen)];
    if(spread&&pageNo+1<=v.numPages)jobs.push(v.renderOne(pageNo+1,c2,cssW,gen));
    else if(c2)c2.style.display="none";
    Promise.all(jobs).then(function(){
      if(gen!==v.gen)return;
      v.busy=false;v.tasks=[];
      v.hideStatus();
      v.detectCrop(pageNo);v.applyCrop();v.buildWordOverlay(pageNo,gen);
      if(v.queued){v.queued=false;v.doRender();}
      else if(pageNo!==v.page)v.doRender();
    },function(err){
      if(gen!==v.gen)return;
      v.busy=false;v.tasks=[];
      if(err&&err.name==="RenderingCancelledException"){
        if(v.queued){v.queued=false;v.doRender();}
        else if(pageNo!==v.page)v.doRender();
      }else{
        v.setStatus("Chưa hiện được trang này — thử lật trang khác nhé.");
      }
    });
  };
  v.search=function(query){
    var q=String(query||"").trim().toLowerCase();
    var box=el("SearchResults");
    if(!q){toast("Nhập chữ cần tìm trong sách nhé!");return;}
    if(!v.doc){toast("Tải sách lên trước rồi tìm nhé!");return;}
    if(v.searching)return;
    v.searching=true;
    if(box)box.innerHTML="<p class='small muted' style='margin:10px 0 0'>🔎 Đang tìm “"+esc(query)+"”…</p>";
    var results=[],anyText=false,gen=v.gen;
    function pageText(n){
      if(v.textCache&&v.textCache[n]!=null)return Promise.resolve(v.textCache[n]);
      return v.doc.getPage(n).then(function(page){return page.getTextContent();})
        .then(function(tc){
          var text=tc.items.map(function(it){return it.str;}).join(" ");
          if(!v.textCache)v.textCache={};
          v.textCache[n]=text;
          return text;
        }).catch(function(){return "";});
    }
    var chain=Promise.resolve();
    for(var n=1;n<=v.numPages;n++){
      (function(pageNo){
        chain=chain.then(function(){
          if(gen!==v.gen||results.length>=30)return null;
          return pageText(pageNo).then(function(text){
            if(text.trim())anyText=true;
            var idx=text.toLowerCase().indexOf(q);
            if(idx>=0){
              var start=Math.max(0,idx-45);
              results.push({page:pageNo,snippet:(start>0?"…":"")+text.slice(start,idx+q.length+45)+"…"});
            }
          });
        });
      })(n);
    }
    chain.then(function(){
      v.searching=false;
      if(gen!==v.gen||!box)return;
      if(!anyText){
        box.innerHTML="<p class='small muted' style='margin:10px 0 0'>PDF này không có lớp chữ nên chưa tìm được — bạn lật trang hoặc dùng bookmark nhé.</p>";
        return;
      }
      if(!results.length){
        box.innerHTML="<p class='small muted' style='margin:10px 0 0'>Không thấy “"+esc(query)+"” trong sách.</p>";
        return;
      }
      box.innerHTML="<div class='grid' style='gap:8px;margin-top:10px'>"+results.map(function(r){
        return "<button class='hist-row' data-"+prefix+"-searchpage='"+r.page+"' style='text-align:left;width:100%'>"+
        "<span class='hist-pct good'>Trang "+r.page+"</span><span class='hist-sent'>"+esc(r.snippet)+"</span></button>";
      }).join("")+"</div>";
      box.querySelectorAll("[data-"+prefix+"-searchpage]").forEach(function(b){
        b.onclick=function(){v.setPage(parseInt(b.dataset[prefix+"Searchpage"],10));};
      });
    });
  };
  v.bind=function(){
    if(el("CropBtn"))el("CropBtn").onclick=function(){
      v.cropMode=!v.cropMode;
      if(!v.cropMode)v.cropZoom=1;
      v.queueRender();
      setTimeout(function(){v.applyCrop();},60);
    };
    if(el("CropZoomBtn"))el("CropZoomBtn").onclick=function(){
      v.cropZoom=v.cropZoom>1?1:1.7;
      v.queueRender();
    };
    if(el("WordOverlay"))el("WordOverlay").onclick=function(e){
      var b=e.target.closest?e.target.closest("[data-word]"):null;
      if(b&&opts.onWord)opts.onWord(b.dataset.word);
    };
    if(el("Prev"))el("Prev").onclick=function(){v.flip(-1);};
    if(el("Next"))el("Next").onclick=function(){v.flip(1);};
    if(el("GoPage"))el("GoPage").onclick=function(){
      var p=parseInt((el("PageInput")||{}).value,10);
      if(p>0)v.setPage(p);else toast("Nhập số trang nhé!");
    };
    if(el("PageInput"))el("PageInput").addEventListener("keydown",function(e){
      if(e.key==="Enter"){e.preventDefault();if(el("GoPage"))el("GoPage").click();}
    });
    if(el("ZoomIn"))el("ZoomIn").onclick=function(){v.setZoom(v.zoom+0.25);};
    if(el("ZoomOut"))el("ZoomOut").onclick=function(){v.setZoom(v.zoom-0.25);};
    if(el("ZoomFit"))el("ZoomFit").onclick=function(){v.setZoom(1);};
    if(el("SpreadBtn"))el("SpreadBtn").onclick=function(){
      if(!v.spread&&window.innerWidth<760){
        toast("Xem 2 trang cần màn hình rộng hơn — xoay ngang hoặc dùng máy tính nhé!");
        return;
      }
      v.spread=!v.spread;
      var wrap=el("ViewerWrap"),card=wrap?wrap.closest(".card"):null;
      if(card)card.classList.toggle("pdf-spread-wide",v.spread);
      v.updateBar();
      setTimeout(function(){v.queueRender();},80);
    };
    if(el("FullBtn"))el("FullBtn").onclick=function(){
      var wrap=el("ViewerWrap");
      if(!wrap)return;
      if(document.fullscreenElement){document.exitFullscreen().catch(function(){});return;}
      if(wrap.requestFullscreen){
        wrap.requestFullscreen().then(function(){setTimeout(function(){v.queueRender();},250);})
          .catch(function(){toast("Trình duyệt chưa cho toàn màn hình ở đây.");});
      }else toast("Trình duyệt chưa hỗ trợ toàn màn hình.");
    };
    if(el("MarkBtn"))el("MarkBtn").onclick=function(){
      if(opts.toggleMark)opts.toggleMark(v.page);
      v.refreshMarks();
    };
    if(el("SearchBtn"))el("SearchBtn").onclick=function(){
      v.search((el("SearchInput")||{}).value||"");
    };
    if(el("SearchInput"))el("SearchInput").addEventListener("keydown",function(e){
      if(e.key==="Enter"){e.preventDefault();v.search(this.value);}
    });
    if(el("Note"))el("Note").addEventListener("input",function(){
      var val=this.value,page=v.page;
      clearTimeout(v.noteTimer);
      v.noteTimer=setTimeout(function(){
        if(opts.setNote)opts.setNote(page,val);
        var saved=el("NoteSaved");
        if(saved)saved.textContent="✓ Đã lưu ghi chú trang "+page+".";
      },350);
    });
    v.updateBar();v.refreshMarks();v.refreshNote();
    if(v.doc)v.queueRender();
  };
  var resizeTimer=null;
  window.addEventListener("resize",function(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(function(){
      if(v.doc&&el("Canvas1")&&el("Canvas1").style.display!=="none")v.queueRender();
    },250);
  });
  document.addEventListener("fullscreenchange",function(){
    if(v.doc)setTimeout(function(){v.queueRender();},200);
  });
  return v;
}


function bookAssetBases(){
  var bases=[],seen={};
  function add(u){if(u&&!seen[u]){seen[u]=1;bases.push(u);}}
  [document.baseURI].forEach(function(raw){
    try{
      var u=new URL(raw);u.search="";u.hash="";
      var p=u.pathname;
      if(p.charAt(p.length-1)==="/"){add(u.href);return;}
      var dir=p.slice(0,p.lastIndexOf("/")+1);
      /* Đoạn cuối không có dấu chấm: có thể là thư mục token của link chia sẻ
         (thiếu dấu / cuối) hoặc là tên file — thử cả hai cách hiểu. */
      if(p.split("/").pop().indexOf(".")===-1){var u2=new URL(u.href);u2.pathname=p+"/";add(u2.href);}
      u.pathname=dir;add(u.href);
    }catch(e){}
  });
  return bases;
}
function ensurePdfJs(cb){
  if(window.pdfjsLib&&pdfjsLib.getDocument){cb(true);return;}
  if(bookLibCbs){bookLibCbs.push(cb);return;}
  bookLibCbs=[cb];
  var done=false;
  function finish(ok){if(done)return;done=true;var cbs=bookLibCbs;bookLibCbs=null;cbs.forEach(function(f){f(ok);});}
  /* Thư viện đọc PDF nằm trong assets/ (đường dẫn tương đối): pdf.min.js nạp
     bằng thẻ script; worker bị chia hai file part1/part2 (mỗi file dưới
     800KB) nên tải cả hai rồi ghép thành Blob làm workerSrc. Không tải được
     từ assets thì mới dùng CDN dự phòng. */
  var sources=bookAssetBases().map(function(b){
    return {lib:b+"assets/pdf.min.js",
            workerParts:[b+"assets/pdf.worker.part1.js",b+"assets/pdf.worker.part2.js"]};
  });
  sources.push({lib:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
                worker:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"});
  (function trySource(i){
    if(i>=sources.length){finish(false);return;}
    var settled=false,src=sources[i];
    var s=document.createElement("script");
    function ready(){
      if(settled)return;settled=true;
      if(!window.pdfjsLib||!pdfjsLib.getDocument){trySource(i+1);return;}
      if(src.workerParts){
        Promise.all(src.workerParts.map(function(u){
          return fetch(u).then(function(r){
            if(!r.ok)throw new Error("http "+r.status);
            return r.arrayBuffer();
          });
        })).then(function(parts){
          try{pdfjsLib.GlobalWorkerOptions.workerSrc=
            URL.createObjectURL(new Blob(parts,{type:"text/javascript"}));}catch(e){}
          finish(true);
        }).catch(function(){trySource(i+1);});
      }else{
        try{pdfjsLib.GlobalWorkerOptions.workerSrc=src.worker;}catch(e){}
        finish(true);
      }
    }
    s.src=src.lib;
    s.onload=ready;
    s.onerror=function(){if(settled)return;settled=true;trySource(i+1);};
    document.head.appendChild(s);
    setTimeout(function(){
      if(!settled&&window.pdfjsLib&&pdfjsLib.getDocument)ready();
      else if(!settled){settled=true;trySource(i+1);}
    },12000);
  })(0);
}
function ensurePdfJsP(){return new Promise(function(resolve){ensurePdfJs(resolve);});}
/* ----- IndexedDB: sách Cambridge người dùng tải lên (chỉ trên máy của họ) ----- */
var BOOK_IDB_NAME="ielts-quest-book",BOOK_IDB_STORE="files",BOOK_IDB_KEY="everyday-activities-3rd";
function bookWithTimeout(p,ms,fallback){
  return new Promise(function(resolve){
    var done=false;
    var t=setTimeout(function(){if(!done){done=true;resolve(fallback);}},ms);
    Promise.resolve(p).then(function(v){if(!done){done=true;clearTimeout(t);resolve(v);}},
      function(){if(!done){done=true;clearTimeout(t);resolve(fallback);}});
  });
}
function bookIdbOpen(){
  return new Promise(function(resolve,reject){
    var idb=null;
    try{idb=window.indexedDB;}catch(e){reject(e);return;}
    if(!idb){reject(new Error("no indexedDB"));return;}
    var req;
    try{req=idb.open(BOOK_IDB_NAME,1);}catch(e){reject(e);return;}
    req.onupgradeneeded=function(){try{req.result.createObjectStore(BOOK_IDB_STORE);}catch(e){}};
    req.onsuccess=function(){resolve(req.result);};
    req.onerror=function(){reject(req.error||new Error("idb open"));};
    req.onblocked=function(){reject(new Error("idb blocked"));};
  });
}
function bookIdbTx(mode,fn){
  return bookIdbOpen().then(function(db){
    return new Promise(function(resolve,reject){
      var tx,req=null,done=false;
      function fin(ok,val){if(done)return;done=true;try{db.close();}catch(e){}if(ok)resolve(val);else reject(val);}
      try{tx=db.transaction(BOOK_IDB_STORE,mode);req=fn(tx.objectStore(BOOK_IDB_STORE));}
      catch(e){fin(false,e);return;}
      if(req){
        req.onsuccess=function(){if(mode==="readonly")fin(true,req.result);};
        req.onerror=function(){fin(false,req.error||new Error("idb request"));};
      }
      tx.oncomplete=function(){fin(true,req?req.result:undefined);};
      tx.onerror=function(){fin(false,tx.error||new Error("idb tx"));};
      tx.onabort=function(){fin(false,tx.error||new Error("idb abort"));};
    });
  });
}
function bookIdbGet(){
  return bookWithTimeout(bookIdbTx("readonly",function(st){return st.get(BOOK_IDB_KEY);}),6000,null)
    .then(function(rec){return (rec&&(rec.blob||rec.buffer))?rec:null;});
}
function bookIdbPut(record,buf){
  var attempt=bookIdbTx("readwrite",function(st){return st.put(record,BOOK_IDB_KEY);})
    .then(function(){return true;},function(){
      /* Trình duyệt cũ không lưu được Blob trong IndexedDB: lưu ArrayBuffer. */
      var rec2={name:record.name,size:record.size,pages:record.pages,savedAt:record.savedAt,buffer:buf};
      return bookIdbTx("readwrite",function(st){return st.put(rec2,BOOK_IDB_KEY);})
        .then(function(){return true;},function(){return false;});
    });
  return bookWithTimeout(attempt,20000,false);
}
function bookIdbDelete(){
  return bookWithTimeout(bookIdbTx("readwrite",function(st){return st.delete(BOOK_IDB_KEY);}),6000,null);
}
function blobToBuffer(blob){
  if(blob.arrayBuffer)return blob.arrayBuffer();
  return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){resolve(r.result);};
    r.onerror=function(){reject(r.error||new Error("read file"));};
    r.readAsArrayBuffer(blob);
  });
}
function bookRecordBytes(rec){
  if(rec.buffer)return Promise.resolve(rec.buffer);
  return blobToBuffer(rec.blob);
}
function isPdfBytes(buf){
  if(!buf||buf.byteLength<8)return false;
  var b=new Uint8Array(buf,0,5);
  return b[0]===0x25&&b[1]===0x50&&b[2]===0x44&&b[3]===0x46&&b[4]===0x2d; /* %PDF- */
}
/* ================= LISTENING & SHADOWING ================= */
var lessonIdx=0,listenRate=1,showTranscript=false;
/* ================= NGỮ PHÁP NỀN A1 → A2 =================
   Học theo thứ tự cố định, mỗi bài ngắn: công thức → ví dụ đời sống →
   bài tập điền / chọn / sắp xếp chấm ngay. Đạt từ 4/6 câu là qua bài;
   XP bài chỉ nhận 1 lần, khẩu phần ngày tính 1 bài đạt mỗi ngày. */
var GRAMMAR_LESSONS=[
{id:"to-be",lv:"A1",title:"Động từ to be (am / is / are)",
 formula:["I am · He/She/It is · You/We/They are","Phủ định: am/is/are + not · Câu hỏi: Am/Is/Are + chủ ngữ …?"],
 use:"Giới thiệu bản thân, nghề nghiệp, tính chất và nơi chốn. Đây là động từ đầu tiên phải chắc trước mọi thì khác.",
 ex:[["I am a first-year student.","Tôi là sinh viên năm nhất."],["She is tired today.","Hôm nay cô ấy mệt."],["They are at the library.","Họ đang ở thư viện."]],
 watch:"Không nói “I is” hay “He are”. I đi với am, he/she/it đi với is, còn lại đi với are.",
 struct:["be + danh từ/tính từ","là / thì / ở (giới thiệu, tính chất, nơi chốn)"],
 qs:[
  {t:"fill",q:"I ___ a student at Banking Academy.",a:["am"],why:"Chủ ngữ I luôn đi với am."},
  {t:"mc",q:"Chọn câu đúng:",opts:["She are my friend.","She is my friend.","She am my friend."],a:1,why:"She đi với is."},
  {t:"fill",q:"They ___ not at home now.",a:["are"],why:"They đi với are; phủ định là are not."},
  {t:"arrange",words:["is","your","What","name","?"],a:"What is your name ?",why:"Câu hỏi: What + is + your name?"},
  {t:"mc",q:"___ you hungry?",opts:["Is","Am","Are"],a:2,why:"You đi với are, kể cả trong câu hỏi."},
  {t:"arrange",words:["at","He","school","is"],a:"He is at school",why:"He + is + at school (ở trường)."}]},
{id:"present-simple",lv:"A1",title:"Hiện tại đơn",
 formula:["S + V (he/she/it + V-s/es)","Phủ định: do/does not + V · Câu hỏi: Do/Does + S + V …?"],
 use:"Thói quen và việc lặp lại hằng ngày — đúng nội dung các video Everyday Activities bạn đang nghe.",
 ex:[["I get up at six every day.","Tôi dậy lúc sáu giờ mỗi ngày."],["She brushes her teeth after breakfast.","Cô ấy đánh răng sau bữa sáng."],["He does not drink coffee.","Anh ấy không uống cà phê."]],
 watch:"He/she/it phải thêm -s/-es: she gets, he watches. Sau does/does not, động từ trở về nguyên mẫu: Does he get up early?",
 struct:["S + V(s/es) + every day","thói quen hằng ngày (hiện tại đơn)"],
 qs:[
  {t:"fill",q:"She ___ (get) up at six every morning.",a:["gets"],why:"She + V-s: gets."},
  {t:"mc",q:"Chọn câu đúng:",opts:["He brush his teeth.","He brushes his teeth.","He brushs his teeth."],a:1,why:"brush kết thúc bằng -sh nên thêm -es: brushes."},
  {t:"fill",q:"I ___ (not like) tea.",a:["do not like","don't like"],why:"I dùng do not + V nguyên mẫu."},
  {t:"arrange",words:["to","She","by","goes","bus","school"],a:"She goes to school by bus",why:"She goes to school by bus."},
  {t:"mc",q:"___ he play football on Sundays?",opts:["Do","Does","Is"],a:1,why:"He dùng Does; sau Does động từ nguyên mẫu play."},
  {t:"fill",q:"They ___ (watch) TV in the evening.",a:["watch"],why:"They + V nguyên mẫu, không thêm -s."}]},
{id:"present-continuous",lv:"A2",title:"Hiện tại tiếp diễn",
 formula:["S + am/is/are + V-ing","Phủ định: am/is/are + not + V-ing · Câu hỏi: Am/Is/Are + S + V-ing …?"],
 use:"Việc đang xảy ra ngay lúc nói, hoặc kế hoạch chắc chắn trong tương lai gần.",
 ex:[["I am studying English now.","Tôi đang học tiếng Anh bây giờ."],["Look! It is raining.","Nhìn kìa! Trời đang mưa."],["She is cooking dinner at the moment.","Cô ấy đang nấu bữa tối lúc này."]],
 watch:"Đừng quên am/is/are: “She cooking” là sai, phải là “She is cooking”.",
 struct:["am/is/are + V-ing","đang làm gì (hiện tại tiếp diễn)"],
 qs:[
  {t:"fill",q:"I ___ (study) English now.",a:["am studying"],why:"I am + V-ing: am studying."},
  {t:"mc",q:"Chọn câu đúng:",opts:["She is cook dinner.","She cooking dinner.","She is cooking dinner."],a:2,why:"Phải có is trước V-ing."},
  {t:"fill",q:"They ___ (play) football at the moment.",a:["are playing"],why:"They are + playing."},
  {t:"arrange",words:["reading","He","a","is","book"],a:"He is reading a book",why:"He is reading a book."},
  {t:"mc",q:"What ___ you doing?",opts:["is","are","do"],a:1,why:"You đi với are."},
  {t:"fill",q:"It ___ (not rain) now.",a:["is not raining","isn't raining"],why:"It is not + raining."}]},
{id:"past-simple",lv:"A2",title:"Quá khứ đơn",
 formula:["S + V-ed / V2 (went, saw, ate…)","Phủ định: did not + V · Câu hỏi: Did + S + V …?"],
 use:"Việc đã xảy ra và kết thúc trong quá khứ: yesterday, last night, last week.",
 ex:[["I watched a film last night.","Tối qua tôi xem một bộ phim."],["She went to school by bus yesterday.","Hôm qua cô ấy đi học bằng xe buýt."],["We did not have class last Friday.","Thứ Sáu tuần trước chúng tôi không có tiết học."]],
 watch:"Sau did/did not, động từ về nguyên mẫu: “Did you went?” là sai, đúng là “Did you go?”.",
 struct:["S + V-ed/V2 + yesterday/last…","việc đã kết thúc trong quá khứ"],
 qs:[
  {t:"fill",q:"I ___ (watch) TV last night.",a:["watched"],why:"watch → watched (thêm -ed)."},
  {t:"mc",q:"She ___ to the market yesterday.",opts:["go","goes","went"],a:2,why:"go ở quá khứ là went."},
  {t:"fill",q:"We ___ (not have) class yesterday.",a:["did not have","didn't have"],why:"did not + V nguyên mẫu: have."},
  {t:"arrange",words:["did","What","you","yesterday","do","?"],a:"What did you do yesterday ?",why:"What did you do yesterday?"},
  {t:"mc",q:"Chọn câu đúng:",opts:["Did you went home?","Did you go home?","Do you went home?"],a:1,why:"Sau Did, động từ nguyên mẫu go."},
  {t:"fill",q:"He ___ (eat) breakfast at seven this morning.",a:["ate"],why:"eat ở quá khứ là ate."}]},
{id:"near-future",lv:"A2",title:"Tương lai gần (be going to / will)",
 formula:["S + am/is/are + going to + V (kế hoạch đã định)","S + will + V (quyết định lúc nói, dự đoán, lời hứa)"],
 use:"Nói về kế hoạch sắp tới và những việc sẽ làm — rất hay gặp khi kể dự định học tập.",
 ex:[["I am going to study English tonight.","Tối nay tôi sẽ học tiếng Anh (đã định sẵn)."],["She is going to visit her family this weekend.","Cuối tuần này cô ấy sẽ về thăm gia đình."],["I will help you with your homework.","Tôi sẽ giúp bạn làm bài tập."]],
 watch:"Sau going to và will, động từ luôn nguyên mẫu: going to study, will help — không thêm -s hay -ing.",
 struct:["be going to + V","sắp/sẽ làm gì (kế hoạch đã định)"],
 qs:[
  {t:"fill",q:"I ___ (study) English tonight. (kế hoạch đã định)",a:["am going to study"],why:"I am going to + study."},
  {t:"mc",q:"Chọn câu đúng:",opts:["She is going to visits her family.","She is going to visit her family.","She going to visit her family."],a:1,why:"is going to + V nguyên mẫu visit."},
  {t:"fill",q:"They ___ (play) football tomorrow.",a:["are going to play","will play"],why:"are going to play hoặc will play đều đúng."},
  {t:"arrange",words:["to","going","am","I","early","sleep"],a:"I am going to sleep early",why:"I am going to sleep early."},
  {t:"mc",q:"“The phone is ringing.” — “I ___ answer it.”",opts:["will","am","is going"],a:0,why:"Quyết định ngay lúc nói dùng will."},
  {t:"fill",q:"He ___ (not come) to class tomorrow.",a:["is not going to come","isn't going to come","will not come","won't come"],why:"Phủ định: is not going to come / will not come."}]},
{id:"modals",lv:"A2",title:"Động từ khuyết thiếu can / must / should",
 formula:["S + can/must/should + V nguyên mẫu","can = có thể, biết làm · must = phải · should = nên"],
 use:"Nói khả năng, nghĩa vụ và lời khuyên trong đời sống hằng ngày.",
 ex:[["I can speak a little English.","Tôi có thể nói một chút tiếng Anh."],["You must wear a helmet on a motorbike.","Bạn phải đội mũ bảo hiểm khi đi xe máy."],["You should sleep early.","Bạn nên đi ngủ sớm."]],
 watch:"Sau can/must/should không có to và không thêm -s: “She can swims” và “can to swim” đều sai.",
 struct:["can/must/should + V","có thể / phải / nên làm gì"],
 qs:[
  {t:"fill",q:"She can ___ (swim) very well.",a:["swim"],why:"Sau can, động từ nguyên mẫu swim."},
  {t:"mc",q:"Chọn câu đúng:",opts:["You should to study every day.","You should study every day.","You should studies every day."],a:1,why:"should + V nguyên mẫu, không có to."},
  {t:"fill",q:"Students must ___ (wear) a uniform.",a:["wear"],why:"must + wear nguyên mẫu."},
  {t:"arrange",words:["speak","can","English","I"],a:"I can speak English",why:"I can speak English."},
  {t:"mc",q:"You look tired. You ___ rest.",opts:["can","should","must to"],a:1,why:"Lời khuyên dùng should."},
  {t:"fill",q:"He ___ (not) drive a car. (không biết lái)",a:["cannot","can not","can't"],why:"Phủ định của can là cannot / can't."}]},
{id:"prepositions",lv:"A1",title:"Giới từ thời gian & nơi chốn",
 formula:["at + giờ, at home/school · on + ngày, thứ · in + buổi, tháng, năm","in = trong · on = trên bề mặt · at = tại một điểm · next to = bên cạnh"],
 use:"Nói giờ giấc, ngày tháng và vị trí đồ vật — xuất hiện trong hầu hết câu sinh hoạt.",
 ex:[["I get up at six in the morning.","Tôi dậy lúc sáu giờ sáng."],["We have English on Monday.","Chúng tôi có tiết tiếng Anh vào thứ Hai."],["The book is on the table.","Cuốn sách ở trên bàn."]],
 watch:"at night nhưng in the morning/afternoon/evening. on Monday, in June, at 7 o'clock.",
 struct:["at + giờ · on + ngày · in + buổi/tháng","giới từ chỉ thời gian"],
 qs:[
  {t:"fill",q:"I get up ___ six o'clock.",a:["at"],why:"Giờ cụ thể dùng at."},
  {t:"mc",q:"We have a test ___ Friday.",opts:["in","on","at"],a:1,why:"Thứ trong tuần dùng on."},
  {t:"fill",q:"She studies English ___ the evening.",a:["in"],why:"in the evening (buổi tối)."},
  {t:"arrange",words:["on","The","is","table","book","the"],a:"The book is on the table",why:"The book is on the table."},
  {t:"mc",q:"My birthday is ___ December.",opts:["in","on","at"],a:0,why:"Tháng dùng in."},
  {t:"fill",q:"The cat is ___ the box. (ở trong hộp)",a:["in"],why:"Ở trong dùng in."}]},
{id:"articles",lv:"A1",title:"Mạo từ a / an / the",
 formula:["a + danh từ bắt đầu bằng phụ âm · an + nguyên âm (a, e, i, o, u)","the = vật đã biết, duy nhất hoặc đã nhắc trước đó"],
 use:"Giới thiệu một vật lần đầu dùng a/an; nhắc lại vật đó hoặc vật ai cũng biết thì dùng the.",
 ex:[["I have a book and an umbrella.","Tôi có một cuốn sách và một cái ô."],["She is an English teacher.","Cô ấy là giáo viên tiếng Anh."],["The sun rises in the east.","Mặt trời mọc ở phía đông."]],
 watch:"an hour (h câm) nhưng a university (đọc là “yu”). Nhìn âm đầu tiên, không nhìn chữ cái.",
 struct:["a/an + danh từ đếm được số ít","một (giới thiệu lần đầu)"],
 qs:[
  {t:"fill",q:"She is ___ teacher.",a:["a"],why:"teacher bắt đầu bằng phụ âm t nên dùng a."},
  {t:"mc",q:"I eat ___ apple every day.",opts:["a","an","the"],a:1,why:"apple bắt đầu bằng nguyên âm a nên dùng an."},
  {t:"fill",q:"___ sun is hot today.",a:["the"],why:"Mặt trời là duy nhất nên dùng the."},
  {t:"arrange",words:["an","have","I","umbrella"],a:"I have an umbrella",why:"I have an umbrella."},
  {t:"mc",q:"He is ___ honest man.",opts:["a","an","the"],a:1,why:"honest đọc bắt đầu bằng âm nguyên âm nên dùng an."},
  {t:"fill",q:"I saw a film last night. ___ film was very good.",a:["the"],why:"Nhắc lại bộ phim đã nói nên dùng the."}]},
{id:"countable",lv:"A2",title:"Danh từ đếm được & không đếm được",
 formula:["Đếm được: a book, two books · Không đếm được: water, rice, money, homework","some (khẳng định) · any (phủ định, câu hỏi) · much + không đếm được · many + đếm được"],
 use:"Nói số lượng đồ ăn, đồ vật và tiền bạc cho đúng — lỗi rất thường gặp của người Việt.",
 ex:[["There is some water in the bottle.","Có một ít nước trong chai."],["How many students are there in your class?","Lớp bạn có bao nhiêu học sinh?"],["I do not have much money.","Tôi không có nhiều tiền."]],
 watch:"Không nói “a water”, “two moneys”, “homeworks”. Muốn đếm phải mượn đơn vị: a bottle of water.",
 struct:["some/any + danh từ","một ít / một vài (some: khẳng định, any: phủ định & câu hỏi)"],
 qs:[
  {t:"fill",q:"There is ___ water in the glass. (một ít)",a:["some"],why:"Câu khẳng định dùng some."},
  {t:"mc",q:"How ___ money do you have?",opts:["many","much","any"],a:1,why:"money không đếm được nên dùng much."},
  {t:"fill",q:"I do not have ___ brothers.",a:["any"],why:"Câu phủ định dùng any."},
  {t:"arrange",words:["many","How","students","are","there","?"],a:"How many students are there ?",why:"How many + danh từ đếm được số nhiều."},
  {t:"mc",q:"Chọn câu đúng:",opts:["I have a homework.","I have some homework.","I have homeworks."],a:1,why:"homework không đếm được: some homework."},
  {t:"fill",q:"Are there ___ apples in the fridge?",a:["any"],why:"Câu hỏi dùng any."}]},
{id:"comparison",lv:"A2",title:"So sánh hơn & so sánh nhất",
 formula:["Tính từ ngắn: adj-er than · the adj-est (bigger, the biggest)","Tính từ dài: more + adj than · the most + adj · good → better → the best"],
 use:"So sánh người, vật, giá cả và mức độ — nền cho cả Speaking và Writing sau này.",
 ex:[["This bag is cheaper than that one.","Cái túi này rẻ hơn cái kia."],["English is more interesting than maths for me.","Với tôi, tiếng Anh thú vị hơn toán."],["She is the tallest student in my class.","Cô ấy là học sinh cao nhất lớp tôi."]],
 watch:"Không nói “more cheaper”. Tính từ ngắn chỉ thêm -er, tính từ dài mới dùng more.",
 struct:["adj-er / more + adj + than","hơn … (so sánh hơn)"],
 qs:[
  {t:"fill",q:"This book is ___ (cheap) than that one.",a:["cheaper"],why:"cheap ngắn: cheaper than."},
  {t:"mc",q:"Chọn câu đúng:",opts:["He is more taller than me.","He is taller than me.","He is tall than me."],a:1,why:"tall → taller, không dùng more."},
  {t:"fill",q:"She is the ___ (good) student in the class.",a:["best"],why:"good → better → the best."},
  {t:"arrange",words:["than","bigger","is","My","house","yours"],a:"My house is bigger than yours",why:"My house is bigger than yours."},
  {t:"mc",q:"This exercise is ___ than the last one.",opts:["more difficult","difficulter","most difficult"],a:0,why:"difficult dài nên dùng more difficult."},
  {t:"fill",q:"Winter is the ___ (cold) season of the year.",a:["coldest"],why:"So sánh nhất: the coldest."}]},
{id:"wh-questions",lv:"A1",title:"Câu hỏi Wh- (What / Where / When…)",
 formula:["Wh- + do/does/did + S + V …? · Wh- + am/is/are + S …?","what = gì · where = ở đâu · when = khi nào · who = ai · why = vì sao · how = như thế nào"],
 use:"Hỏi thông tin hằng ngày: tên, nơi ở, giờ giấc, lý do. Đây là xương sống của Speaking Part 1 sau này.",
 ex:[["Where do you live?","Bạn sống ở đâu?"],["What time do you get up?","Bạn dậy lúc mấy giờ?"],["Why do you learn English?","Vì sao bạn học tiếng Anh?"]],
 watch:"Sau does/did động từ nguyên mẫu: “Where does she lives?” sai, đúng là “Where does she live?”.",
 struct:["Wh- + do/does + S + V …?","câu hỏi lấy thông tin"],
 qs:[
  {t:"fill",q:"___ do you live? (ở đâu)",a:["where"],why:"Hỏi nơi chốn dùng Where."},
  {t:"mc",q:"Chọn câu đúng:",opts:["What time does she gets up?","What time does she get up?","What time she gets up?"],a:1,why:"Sau does, động từ nguyên mẫu get."},
  {t:"fill",q:"___ is your name?",a:["what"],why:"Hỏi tên dùng What."},
  {t:"arrange",words:["do","Why","English","you","learn","?"],a:"Why do you learn English ?",why:"Why do you learn English?"},
  {t:"mc",q:"___ is that man? — He is my teacher.",opts:["What","Who","Where"],a:1,why:"Hỏi người dùng Who."},
  {t:"fill",q:"How ___ are you? (bao nhiêu tuổi)",a:["old"],why:"Hỏi tuổi: How old are you?"}]},
{id:"conjunctions",lv:"A2",title:"Liên từ cơ bản (and / but / or / because / so)",
 formula:["and = và · but = nhưng · or = hoặc · because = bởi vì · so = vì vậy"],
 use:"Nối hai ý thành câu dài hơn, tự nhiên hơn — bước đầu để viết và nói câu phức.",
 ex:[["I like tea and coffee.","Tôi thích trà và cà phê."],["She is tired, but she keeps studying.","Cô ấy mệt nhưng vẫn tiếp tục học."],["I study English because I want a good job.","Tôi học tiếng Anh vì tôi muốn một công việc tốt."]],
 watch:"Không dùng because và so trong cùng một câu: chọn một trong hai.",
 struct:["because + mệnh đề","bởi vì … (nêu lý do)"],
 qs:[
  {t:"fill",q:"I was tired, ___ I went to bed early. (vì vậy)",a:["so"],why:"Kết quả dùng so."},
  {t:"mc",q:"She likes music ___ she does not like dancing.",opts:["and","but","so"],a:1,why:"Hai ý trái ngược dùng but."},
  {t:"fill",q:"I learn English ___ I want to travel.",a:["because"],why:"Nêu lý do dùng because."},
  {t:"arrange",words:["tea","like","I","coffee","and"],a:"I like tea and coffee",why:"I like tea and coffee."},
  {t:"mc",q:"Do you want tea ___ coffee?",opts:["but","or","because"],a:1,why:"Lựa chọn dùng or."},
  {t:"fill",q:"It rained, ___ we stayed at home.",a:["so"],why:"Mưa nên ở nhà: kết quả dùng so."}]},
{id:"present-perfect",lv:"A2",title:"Hiện tại hoàn thành nhập môn",
 formula:["S + have/has + V3 (gone, seen, eaten, finished…)","ever = đã từng · never = chưa bao giờ · just = vừa mới · already = đã … rồi"],
 use:"Trải nghiệm tính đến hiện tại và việc vừa hoàn thành. Chỉ học nhập môn ở A2, đào sâu khi lên B1.",
 ex:[["I have never been to Da Lat.","Tôi chưa bao giờ đến Đà Lạt."],["She has just finished her homework.","Cô ấy vừa làm xong bài tập."],["Have you ever eaten sushi?","Bạn đã bao giờ ăn sushi chưa?"]],
 watch:"He/she/it dùng has, còn lại dùng have. Sau have/has là V3, không phải V2: have gone (không phải have went).",
 struct:["have/has + V3","đã từng / vừa mới làm gì (hiện tại hoàn thành)"],
 qs:[
  {t:"fill",q:"I have never ___ (be) to Hue.",a:["been"],why:"be → V3 là been."},
  {t:"mc",q:"She ___ just finished her homework.",opts:["have","has","is"],a:1,why:"She dùng has."},
  {t:"fill",q:"Have you ever ___ (eat) sushi?",a:["eaten"],why:"eat → V3 là eaten."},
  {t:"arrange",words:["finished","have","I","homework","my"],a:"I have finished my homework",why:"I have finished my homework."},
  {t:"mc",q:"Chọn câu đúng:",opts:["He has went home.","He has gone home.","He have gone home."],a:1,why:"has + V3 gone."},
  {t:"fill",q:"They ___ (not see) this film yet.",a:["have not seen","haven't seen"],why:"They have not + seen (V3)."}]}
];
var GRAMMAR_PASS=4;
function ensureGrammar(){
  if(!S.grammar||typeof S.grammar!=="object")S.grammar={};
  if(!S.grammar.done||typeof S.grammar.done!=="object")S.grammar.done={};
  if(!Array.isArray(S.grammar.log))S.grammar.log=[];
  return S.grammar;
}
function grammarLesson(id){
  for(var i=0;i<GRAMMAR_LESSONS.length;i++)if(GRAMMAR_LESSONS[i].id===id)return GRAMMAR_LESSONS[i];
  return GRAMMAR_LESSONS[0];
}
function grammarRec(id){return ensureGrammar().done[id]||null;}
function grammarDoneCount(){
  var d=ensureGrammar().done;
  return GRAMMAR_LESSONS.filter(function(L){return d[L.id]&&(d[L.id].best||0)>=GRAMMAR_PASS;}).length;
}
function grammarNextLesson(){
  var d=ensureGrammar().done;
  for(var i=0;i<GRAMMAR_LESSONS.length;i++){
    var L=GRAMMAR_LESSONS[i];
    if(!d[L.id]||(d[L.id].best||0)<GRAMMAR_PASS)return L;
  }
  return GRAMMAR_LESSONS[Math.abs(dateOrdinal(todayKey()))%GRAMMAR_LESSONS.length];
}
function grammarPassedToday(){
  var t=todayKey();
  return ensureGrammar().log.some(function(x){return x.date===t;});
}
function grammarTodayLesson(){
  var t=todayKey(),log=ensureGrammar().log;
  for(var i=log.length-1;i>=0;i--)if(log[i].date===t)return grammarLesson(log[i].id);
  return grammarNextLesson();
}
var gramState={id:"",answers:{},arrange:{},checked:false,results:[]};
function openGrammar(id){
  if(id&&grammarLesson(id).id!==gramState.id){gramState={id:id,answers:{},arrange:{},checked:false,results:[]};}
  if(currentPage!=="grammar")go("grammar");
  else{renderGrammar();scrollToId("gramDetail");}
}
function gramNorm(s){return String(s||"").toLowerCase().replace(/[.,!?;:'"]/g,"").replace(/\s+/g," ").trim();}
function gramQAnswered(L,i){
  var q=L.qs[i];
  if(q.t==="arrange")return (gramState.arrange[i]||[]).length===q.words.length;
  var v=gramState.answers[i];
  return q.t==="mc"?typeof v==="number":!!String(v||"").trim();
}
function gramQCorrect(L,i){
  var q=L.qs[i];
  if(q.t==="mc")return gramState.answers[i]===q.a;
  if(q.t==="arrange"){
    var built=(gramState.arrange[i]||[]).map(function(wi){return q.words[wi];}).join(" ");
    return gramNorm(built)===gramNorm(q.a);
  }
  var v=gramNorm(gramState.answers[i]);
  return q.a.some(function(x){return gramNorm(x)===v;});
}
function gramAnswerText(q){
  if(q.t==="mc")return q.opts[q.a];
  if(q.t==="arrange")return q.a;
  return q.a[0];
}
function renderGrammar(){
  if(!gramState.id)gramState.id=grammarNextLesson().id;
  var cur=grammarLesson(gramState.id),doneN=grammarDoneCount();
  var cards=GRAMMAR_LESSONS.map(function(L,i){
    var rec=grammarRec(L.id),done=rec&&(rec.best||0)>=GRAMMAR_PASS;
    return "<button type='button' class='gram-card"+(L.id===cur.id?" active":"")+(done?" done":"")+"' data-gram-open='"+L.id+"'>"+
    "<span class='gram-num'>"+(done?"✓":(i+1))+"</span><span style='min-width:0'><b>"+esc(L.title)+"</b>"+
    "<small>"+L.lv+" · "+(done?"Đã qua · tốt nhất "+rec.best+"/"+L.qs.length+" câu":rec?"Đang học · tốt nhất "+rec.best+"/"+L.qs.length+" câu":"Chưa học")+"</small></span></button>";
  }).join("");
  var rec=grammarRec(cur.id),saved=dictWordSaved(cur.struct[0]);
  var detail="<div class='card' id='gramDetail' style='--acc:#2E9E6B'>"+
  "<div class='spread'><div><span class='kicker'>Bài "+(GRAMMAR_LESSONS.indexOf(cur)+1)+"/"+GRAMMAR_LESSONS.length+" · "+cur.lv+"</span>"+
  "<h3 style='font-size:27px;margin:8px 0 4px'>"+esc(cur.title)+"</h3>"+
  "<p class='small muted' style='margin:0;font-weight:650;line-height:1.6'>"+esc(cur.use)+"</p></div>"+
  (rec?"<span class='xp-badge'>Tốt nhất "+rec.best+"/"+cur.qs.length+" · "+rec.attempts+" lần làm</span>":"")+"</div>"+
  "<div class='gram-formula'>"+cur.formula.map(function(f){return "<div>"+esc(f)+"</div>";}).join("")+"</div>"+
  "<b style='font-family:\"Baloo 2\",sans-serif'>Ví dụ đời sống</b>"+
  "<div class='gram-ex'>"+cur.ex.map(function(e,i){
    return "<div class='ex'><b>"+esc(e[0])+"</b><span>"+esc(e[1])+"</span>"+
    "<div style='margin-top:7px'><button class='btn small ice' data-gram-say='"+i+"'>🔊 Nghe &amp; nói theo</button></div></div>";
  }).join("")+"</div>"+
  "<p class='small' style='font-weight:750;line-height:1.6;margin:0'>⚠️ Lỗi hay gặp: "+esc(cur.watch)+"</p>"+
  "<div class='row' style='margin-top:13px'><button class='btn small green' id='gramSaveStruct'"+(saved?" disabled":"")+">"+
  (saved?"✓ Cấu trúc đã có trong Kho từ":"+ Lưu cấu trúc vào Kho từ")+"</button>"+
  "<span class='small muted' style='font-weight:700'>"+esc(cur.struct[0])+" — "+esc(cur.struct[1])+"</span></div>"+
  "<hr class='rule'><div class='spread'><b style='font-family:\"Baloo 2\",sans-serif;font-size:19px'>✏️ Bài tập · "+cur.qs.length+" câu</b>"+
  "<span class='small muted' style='font-weight:750'>Đạt từ "+GRAMMAR_PASS+"/"+cur.qs.length+" câu là qua bài</span></div>"+
  cur.qs.map(function(q,i){return gramQuestionHtml(cur,q,i);}).join("")+
  "<div class='row' style='margin-top:16px'>"+
  (gramState.checked
    ? "<button class='btn terra' id='gramRetry'>↻ Làm lại bài này</button>"+
      (GRAMMAR_LESSONS.indexOf(cur)<GRAMMAR_LESSONS.length-1?"<button class='btn green' id='gramNext'>Bài tiếp theo →</button>":"")
    : "<button class='btn green' id='gramCheck'>✓ Kiểm tra &amp; chấm ngay</button>")+
  "<span id='gramResult'></span></div></div>";
  $("page-grammar").innerHTML=
  "<div class='page-head'><span class='kicker'>Ngữ pháp nền A1 → A2</span><h2>Chắc nền trước, IELTS sau</h2>"+
  "<p>Học theo đúng thứ tự 13 bài dưới đây, mỗi ngày 1 bài ngắn trong khẩu phần. Chưa chắc nền thì chưa vội Speaking/Writing IELTS — hai kỹ năng đó mở khi bạn nghe hết mức A2.</p></div>"+
  "<div class='spread' style='margin-bottom:12px'><span class='xp-badge'>Đã qua "+doneN+"/"+GRAMMAR_LESSONS.length+" bài</span>"+
  "<span class='small muted' style='font-weight:750'>"+(grammarPassedToday()?"✓ Hôm nay đã xong 1 bài ngữ pháp trong khẩu phần":"Khẩu phần hôm nay: 1 bài ngữ pháp ngắn")+"</span></div>"+
  "<div class='bar green' style='margin-bottom:16px'><i style='width:"+Math.round(doneN/GRAMMAR_LESSONS.length*100)+"%'></i></div>"+
  "<div class='gram-grid'>"+cards+"</div>"+detail;
  bindGrammar(cur);
  if(gramState.checked)showGramResult(false);
}
function gramQuestionHtml(L,q,i){
  var res=gramState.checked?gramState.results[i]:null;
  var cls="gram-q"+(res===true?" right":res===false?" wrong":"");
  var head="<p><b>Câu "+(i+1)+".</b> "+(q.t==="arrange"?"Sắp xếp các từ thành câu đúng:":esc(q.q))+"</p>";
  var body="";
  if(q.t==="fill"){
    body="<input type='text' data-gram-fill='"+i+"' value='"+esc(gramState.answers[i]||"")+
    "' placeholder='Điền vào chỗ trống…' autocomplete='off'"+(gramState.checked?" readonly":"")+">";
  }else if(q.t==="mc"){
    body="<div class='chips'>"+q.opts.map(function(o,j){
      var sel=gramState.answers[i]===j;
      var mark=gramState.checked?(j===q.a?" ✓":sel?" ✗":""):"";
      return "<button type='button' class='chip"+(sel?" active":"")+"' data-gram-opt='"+i+":"+j+"'"+
      (gramState.checked?" disabled":"")+">"+esc(o)+mark+"</button>";
    }).join("")+"</div>";
  }else{
    var built=gramState.arrange[i]||[];
    body="<div class='gram-built' aria-label='Câu bạn đang xếp'>"+
    (built.length?built.map(function(wi,pos){
      return "<button type='button' class='gram-word in-built' data-gram-unpick='"+i+":"+pos+"'"+(gramState.checked?" disabled":"")+">"+esc(q.words[wi])+"</button>";
    }).join(""):"<span class='small muted' style='font-weight:700'>Bấm các từ bên dưới theo thứ tự…</span>")+"</div>"+
    "<div class='gram-bank'>"+q.words.map(function(w,wi){
      var used=built.indexOf(wi)>=0;
      return "<button type='button' class='gram-word"+(used?" used":"")+"' data-gram-pick='"+i+":"+wi+"'"+
      ((used||gramState.checked)?" disabled":"")+">"+esc(w)+"</button>";
    }).join("")+"</div>";
  }
  var why=gramState.checked
    ? "<div class='gram-why'>"+(res?"✓ Đúng! ":"✗ Chưa đúng. Đáp án: <b>"+esc(gramAnswerText(q))+"</b>. ")+esc(q.why)+"</div>"
    : "";
  return "<div class='"+cls+"'>"+head+body+why+"</div>";
}
function showGramResult(award){
  var L=grammarLesson(gramState.id);
  var correct=gramState.results.filter(Boolean).length;
  var el=$("gramResult");
  if(el)el.innerHTML="<span class='dict-pct "+(correct>=GRAMMAR_PASS?"good":"low")+"' style='font-size:22px'>"+
    correct+"/"+L.qs.length+(correct>=GRAMMAR_PASS?" · ✓ Qua bài!":" · Chưa đạt, xem giải thích rồi làm lại nhé")+"</span>";
  if(!award)return;
  var g=ensureGrammar(),rec=g.done[L.id]||{best:0,attempts:0};
  rec.attempts=(rec.attempts||0)+1;
  rec.best=Math.max(rec.best||0,correct);
  rec.last=todayKey();
  g.done[L.id]=rec;
  if(correct>=GRAMMAR_PASS){
    if(!g.log.some(function(x){return x.date===todayKey()&&x.id===L.id;})){
      g.log.push({date:todayKey(),id:L.id});
      if(g.log.length>400)g.log=g.log.slice(-400);
    }
    save();
    addXP(15,"📘 Ngữ pháp: qua bài “"+L.title+"” "+correct+"/"+L.qs.length+"!",{kind:"once",key:"grammar|"+L.id});
    try{dailyAwardIf("grammar");}catch(e){}
    if(correct===L.qs.length)confettiBurst(false);
  }else{
    save();
    toast("📘 Được "+correct+"/"+L.qs.length+" câu — xem giải thích từng câu rồi bấm Làm lại nhé.");
  }
  refreshDailyUI();
}
function bindGrammar(L){
  document.querySelectorAll("[data-gram-open]").forEach(function(b){b.onclick=function(){
    gramState={id:b.dataset.gramOpen,answers:{},arrange:{},checked:false,results:[]};
    renderGrammar();scrollToId("gramDetail");
  };});
  document.querySelectorAll("[data-gram-say]").forEach(function(b){b.onclick=function(){
    speak(L.ex[parseInt(b.dataset.gramSay,10)][0],"en-US",0.9);
  };});
  if($("gramSaveStruct"))$("gramSaveStruct").onclick=function(){
    saveStructureWord({form:L.struct[0],vi:L.struct[1],ex:L.ex[0][0]});
    renderGrammar();
  };
  document.querySelectorAll("[data-gram-fill]").forEach(function(inp){
    inp.addEventListener("input",function(){gramState.answers[parseInt(inp.dataset.gramFill,10)]=inp.value;});
  });
  document.querySelectorAll("[data-gram-opt]").forEach(function(b){b.onclick=function(){
    var p=b.dataset.gramOpt.split(":");
    gramState.answers[parseInt(p[0],10)]=parseInt(p[1],10);
    renderGrammarKeepScroll();
  };});
  document.querySelectorAll("[data-gram-pick]").forEach(function(b){b.onclick=function(){
    var p=b.dataset.gramPick.split(":"),qi=parseInt(p[0],10);
    if(!gramState.arrange[qi])gramState.arrange[qi]=[];
    gramState.arrange[qi].push(parseInt(p[1],10));
    renderGrammarKeepScroll();
  };});
  document.querySelectorAll("[data-gram-unpick]").forEach(function(b){b.onclick=function(){
    var p=b.dataset.gramUnpick.split(":"),qi=parseInt(p[0],10);
    (gramState.arrange[qi]||[]).splice(parseInt(p[1],10),1);
    renderGrammarKeepScroll();
  };});
  if($("gramCheck"))$("gramCheck").onclick=function(){
    var missing=L.qs.filter(function(q,i){return !gramQAnswered(L,i);}).length;
    if(missing){toast("Còn "+missing+" câu chưa làm — làm đủ rồi chấm một lượt nhé.");return;}
    gramState.results=L.qs.map(function(q,i){return gramQCorrect(L,i);});
    gramState.checked=true;
    renderGrammarKeepScroll();
    showGramResult(true);
    renderGrammarKeepScroll();
  };
  if($("gramRetry"))$("gramRetry").onclick=function(){
    gramState.answers={};gramState.arrange={};gramState.checked=false;gramState.results=[];
    renderGrammar();scrollToId("gramDetail");
  };
  if($("gramNext"))$("gramNext").onclick=function(){
    var idx=GRAMMAR_LESSONS.indexOf(L);
    openGrammar(GRAMMAR_LESSONS[Math.min(idx+1,GRAMMAR_LESSONS.length-1)].id);
  };
}
function renderGrammarKeepScroll(){
  var y=window.scrollY;
  renderGrammar();
  window.scrollTo(0,y);
}
/* ----- Khóa Speaking/Writing IELTS tới khi nghe hết mức A2 -----
   Mở khi: hoàn thành Everyday Activities + Podcast A2 và đậu test
   chuyển cấp A2 → B1 (trình độ hiện tại từ B1 trở lên).
   Shadowing không bị khóa: đó là luyện phát âm theo mẫu. */
function swUnlocked(){
  var L=ensurePodLevel();
  return !!(L.passed&&L.passed.A2)||podLevelIdx(L.current)>=2;
}
function swLockLabel(){return "🔒 Khóa tới khi nghe hết A2";}
function swLockCondition(){
  return "Mở khi hoàn thành Everyday Activities + Podcast A2 và đậu test chuyển cấp lên B1.";
}
function swLockHtml(skillName){
  var L=ensurePodLevel();
  return "<div class='sw-lock'><span class='lock-tag'>"+swLockLabel()+"</span>"+
  "<h3>"+esc(skillName)+" IELTS đang khóa</h3>"+
  "<p class='small' style='font-weight:700;line-height:1.65;margin:0'>"+swLockCondition()+
  " Trước mắt cứ chắc nền: nghe Everyday Activities → Podcast A2, học ngữ pháp A1–A2, dictation và shadowing nói theo mẫu mỗi ngày.</p>"+
  "<div class='prog-chips' style='margin-top:12px'>"+
  "<span class='prog-chip'>Everyday Activities "+playlistDone()+"/66 video</span>"+
  "<span class='prog-chip'>Podcast A2 "+podDoneCount("A2")+"/67 video</span>"+
  "<span class='prog-chip'>Test A2 → B1: "+(L.passed&&L.passed.A2?"✓ đã đậu":"chưa đậu")+"</span></div>"+
  "<div class='row' style='margin-top:14px'><button class='btn terra' onclick=\"go('listen')\">🎧 Học nghe tiếp →</button>"+
  "<button class='btn green' onclick=\"openGrammar()\">📘 Học ngữ pháp nền →</button></div></div>";
}
function renderListen(){
  $("page-listen").innerHTML=
  "<div class='page-head'><span class='kicker'>[04] Phòng luyện nghe</span><h2>Nghe — bắt chước — nói theo</h2><p>Khẩu phần ngày: "+(podRationCode()?"2 video Everyday Activities + 1 Podcast "+podRationCode():"2 video Everyday Activities")+" · dictation/shadowing · 1 bài báo/Reading · 1 bài ngữ pháp · 1 nhiệm vụ IELTS"+(swUnlocked()?".":" (Listening/Reading — Speaking/Writing khóa tới hết A2).")+"</p></div>"+
  listenRoomHtml();
  bindListenRoom();
}
/* ================= LUYỆN IELTS (nội dung tự soạn theo format IELTS) ================= */
function ensureIelts(){
  if(!S.ielts||typeof S.ielts!=="object")S.ielts={};
  if(!S.ielts.xpKeys||typeof S.ielts.xpKeys!=="object")S.ielts.xpKeys={};
  if(!S.ielts.done||typeof S.ielts.done!=="object")S.ielts.done={};
  if(!Array.isArray(S.ielts.camBooks))S.ielts.camBooks=[];
  if(!S.ielts.news||typeof S.ielts.news!=="object")S.ielts.news={};
  ["done","best","readDates"].forEach(function(k){
    if(!S.ielts.news[k]||typeof S.ielts.news[k]!=="object")S.ielts.news[k]={};
  });
  if(!Array.isArray(S.ielts.news.scoreLog))S.ielts.news.scoreLog=[];
  S.ielts.camBooks=S.ielts.camBooks.filter(function(b){return b&&b.id;});
  S.ielts.camBooks.forEach(function(b){
    if(!b.tests||typeof b.tests!=="object")b.tests={};
    if(!b.marks||typeof b.marks!=="object")b.marks={};
    if(!b.notes||typeof b.notes!=="object")b.notes={};
    if(typeof b.page!=="number"||b.page<1)b.page=1;
  });
  return S.ielts;
}
var IELTS_LISTENING=[
{part:1,title:"Booking a Community Hall",accent:"en-GB",script:[
"Receptionist: Good morning, Riverside Community Hall. How can I help you?",
"Caller: Hello, I would like to book the hall for my daughter's birthday party.",
"Receptionist: Certainly. Which date were you thinking of?",
"Caller: Saturday the fourteenth of June, from two o'clock until five.",
"Receptionist: Let me check. Yes, that afternoon is free. How many guests will there be?",
"Caller: About forty people, mostly children and their parents.",
"Receptionist: The hire fee is sixty pounds, and we need a deposit of twenty pounds.",
"Caller: That is fine. Can we use the kitchen to prepare food?",
"Receptionist: Yes, the kitchen is included, but please bring your own plates and cups."],
qs:[
{q:"The party will be on Saturday ___ June.",type:"fill",a:["14th","fourteenth","14"],why:"Caller nói: Saturday the fourteenth of June."},
{q:"The party starts at ___ o'clock.",type:"fill",a:["two","2"],why:"From two o'clock until five."},
{q:"How many guests are expected?",type:"mc",opts:["About twenty","About forty","About sixty"],a:1,why:"About forty people."},
{q:"What must the caller bring?",type:"mc",opts:["Plates and cups","Tables and chairs","A music system"],a:0,why:"Please bring your own plates and cups."}]},
{part:1,title:"Joining a Sports Centre",accent:"en-AU",script:[
"Staff: Welcome to Northside Sports Centre. Are you interested in a membership?",
"Visitor: Yes, I would like to use the swimming pool and the gym.",
"Staff: Our monthly membership costs forty-five dollars for adults.",
"Visitor: Is there a discount for students?",
"Staff: Students pay thirty dollars a month if they show a student card.",
"Visitor: Great, I am a student. What time does the pool open?",
"Staff: The pool opens at six in the morning and closes at nine in the evening.",
"Visitor: And can I join a yoga class as well?",
"Staff: Yoga classes are on Tuesday and Thursday evenings, and they are free for members."],
qs:[
{q:"A student membership costs ___ dollars a month.",type:"fill",a:["thirty","30"],why:"Students pay thirty dollars a month."},
{q:"The pool closes at ___ in the evening.",type:"fill",a:["nine","9"],why:"Closes at nine in the evening."},
{q:"What must students show to get the discount?",type:"mc",opts:["A passport","A student card","A library card"],a:1,why:"If they show a student card."},
{q:"Yoga classes for members are…",type:"mc",opts:["Free","Ten dollars","Only at weekends"],a:0,why:"They are free for members."}]},
{part:2,title:"Library Tour Announcement",accent:"en-GB",script:[
"Welcome to the City Central Library. I will quickly explain where everything is.",
"On the ground floor, you will find the children's section and the cafe.",
"The cafe is open from nine in the morning until four in the afternoon.",
"Study rooms are on the second floor, and you can book them online.",
"Each study room can be booked for a maximum of three hours a day.",
"Computers are available on the first floor, next to the information desk.",
"Please remember that food is not allowed in the reading areas.",
"If you need help, our staff wear blue badges and are happy to assist you."],
qs:[
{q:"The children's section is on the ___ floor.",type:"fill",a:["ground"],why:"On the ground floor, you will find the children's section."},
{q:"A study room can be booked for at most ___ hours a day.",type:"fill",a:["three","3"],why:"A maximum of three hours a day."},
{q:"Where are the computers?",type:"mc",opts:["In the cafe","On the first floor","On the second floor"],a:1,why:"Computers are available on the first floor."},
{q:"What is not allowed in the reading areas?",type:"mc",opts:["Food","Laptops","Mobile phones"],a:0,why:"Food is not allowed in the reading areas."}]},
{part:2,title:"Museum Visitor Information",accent:"en-US",script:[
"Good afternoon, and welcome to the Science Museum.",
"Today, the planetarium show starts at eleven thirty and again at two fifteen.",
"Tickets for the show cost five dollars for adults and three dollars for children.",
"The dinosaur exhibition on the third floor will close at the end of this month.",
"Guided tours leave from the main entrance every hour.",
"Please note that photography is allowed, but flash is not permitted.",
"The gift shop is next to the exit, and it sells books, toys and postcards.",
"We hope you enjoy your visit, and thank you for coming."],
qs:[
{q:"The first planetarium show starts at ___.",type:"fill",a:["eleven thirty","11:30","11.30"],why:"Starts at eleven thirty."},
{q:"A child's ticket for the show costs ___ dollars.",type:"fill",a:["three","3"],why:"Three dollars for children."},
{q:"The dinosaur exhibition is on which floor?",type:"mc",opts:["The first floor","The second floor","The third floor"],a:2,why:"On the third floor."},
{q:"Visitors may take photos, but they must not use…",type:"mc",opts:["A phone","Flash","A tripod"],a:1,why:"Flash is not permitted."}]},
{part:3,title:"Planning a Group Project",accent:"en-GB",script:[
"Emma: We need to decide how to divide the work for our history project.",
"Jack: I can research the causes of the war, because I enjoy reading old documents.",
"Emma: Good idea. I will prepare the slides, as I am quite good at design.",
"Jack: Then who will write the introduction and the conclusion?",
"Emma: Maybe Linh can do that. She writes clearly and quickly.",
"Jack: Agreed. We should meet again on Thursday to check our progress.",
"Emma: Thursday afternoon is fine, but I have a class until three o'clock.",
"Jack: Let us meet at half past three in the library, then.",
"Emma: Perfect. I will book a study room for us tonight."],
qs:[
{q:"Jack will research the ___ of the war.",type:"fill",a:["causes"],why:"Research the causes of the war."},
{q:"They will meet again on ___.",type:"fill",a:["Thursday"],why:"Meet again on Thursday."},
{q:"Why will Emma prepare the slides?",type:"mc",opts:["She writes quickly","She is good at design","She likes old documents"],a:1,why:"I am quite good at design."},
{q:"What time will they meet?",type:"mc",opts:["Three o'clock","Half past three","Four o'clock"],a:1,why:"Meet at half past three."}]},
{part:3,title:"Choosing a Research Topic",accent:"en-AU",script:[
"Tutor: Have you chosen a topic for your research paper yet?",
"Student: I am thinking about the effects of social media on teenagers.",
"Tutor: That is a popular topic, so you will need a clear and narrow focus.",
"Student: Perhaps I could look at sleep habits instead of school grades.",
"Tutor: Sleep is a good angle, because recent studies show strong results.",
"Student: How many sources do I need to include?",
"Tutor: At least eight academic sources, and most of them should be recent.",
"Student: Should I interview some students as well?",
"Tutor: Interviews would strengthen your paper, but remember to ask for permission first."],
qs:[
{q:"The student may focus on the ___ habits of teenagers.",type:"fill",a:["sleep"],why:"Look at sleep habits."},
{q:"The paper needs at least ___ academic sources.",type:"fill",a:["eight","8"],why:"At least eight academic sources."},
{q:"Why does the tutor suggest a narrow focus?",type:"mc",opts:["The topic is very popular","The paper is short","Sources are hard to find"],a:0,why:"That is a popular topic."},
{q:"Before interviewing students, the student must…",type:"mc",opts:["Pay them","Ask for permission","Record every word"],a:1,why:"Remember to ask for permission first."}]},
{part:4,title:"The History of Maps",accent:"en-GB",script:[
"Today, we will look at how maps have changed over thousands of years.",
"The earliest known maps were drawn on clay tablets in ancient Babylon.",
"These simple drawings showed rivers, roads and the walls of cities.",
"Later, sailors created detailed charts of coastlines to guide their ships.",
"In the fifteenth century, printing made maps cheaper and more widely available.",
"However, early printed maps often contained serious errors.",
"For example, some maps showed islands that did not actually exist.",
"Modern satellite technology has now made mapping extremely accurate.",
"Even so, every map still involves choices about what to include or leave out."],
qs:[
{q:"The earliest maps were drawn on ___ tablets.",type:"fill",a:["clay"],why:"Drawn on clay tablets."},
{q:"Printing made maps cheaper in the ___ century.",type:"fill",a:["fifteenth","15th"],why:"In the fifteenth century."},
{q:"Sailors' charts mainly showed…",type:"mc",opts:["City walls","Coastlines","Mountain ranges"],a:1,why:"Detailed charts of coastlines."},
{q:"Some early printed maps showed…",type:"mc",opts:["Islands that did not exist","Satellite images","Underground rivers"],a:0,why:"Islands that did not actually exist."}]},
{part:4,title:"How Plants Communicate",accent:"en-US",script:[
"Plants may seem silent, but they communicate in surprising ways.",
"When insects attack a leaf, the plant releases chemicals into the air.",
"Nearby plants can detect these chemicals and prepare their own defences.",
"Plants also communicate through their roots, using networks of fungi.",
"Through these networks, trees can share water and nutrients with weaker neighbours.",
"Some flowers even change the colour of their petals to attract bees.",
"Scientists believe this communication helps whole forests survive difficult conditions.",
"Understanding these signals may help farmers protect crops without using chemicals."],
qs:[
{q:"Attacked plants release ___ into the air.",type:"fill",a:["chemicals"],why:"Releases chemicals into the air."},
{q:"Trees share water and ___ with weaker neighbours.",type:"fill",a:["nutrients"],why:"Share water and nutrients."},
{q:"Plants communicate underground through…",type:"mc",opts:["Networks of fungi","Animal messengers","Falling leaves"],a:0,why:"Using networks of fungi."},
{q:"This research may help farmers…",type:"mc",opts:["Grow taller trees","Protect crops without chemicals","Attract more insects"],a:1,why:"Protect crops without using chemicals."}]}];
var IELTS_SPEAKING=[
{name:"Home & Hometown",vocab:[["cosy","ấm cúng"],["within walking distance","đi bộ tới được"],["a peaceful atmosphere","không khí yên bình"],["local facilities","tiện ích địa phương"]],
p1:["Do you live in a house or an apartment?","What do you like most about your home?","Has your hometown changed much in recent years?"],
p2:{cue:"Describe a place in your hometown that you enjoy visiting.",points:["where it is","how often you go there","what you do there","why you enjoy it"],
sample:["One place I really enjoy visiting is a small park near my home.","It is within walking distance, so I go there almost every weekend.","In the morning, the air is fresh and the atmosphere is very peaceful.","I usually walk around the lake, listen to music and relax.","This place helps me escape from the noise of the city and recharge my batteries."]},
p3:["How have cities changed in your country in recent years?","What are the advantages of living in a small town?","Should governments spend more money on public parks? Why?"]},
{name:"Work & Study",vocab:[["major in","chuyên ngành"],["meet a deadline","kịp hạn chót"],["career prospects","triển vọng nghề nghiệp"],["work-life balance","cân bằng công việc và cuộc sống"]],
p1:["Do you work or are you a student?","What do you enjoy most about your work or studies?","Would you like to change your job or major in the future?"],
p2:{cue:"Describe a skill you would like to learn.",points:["what the skill is","why you want to learn it","how you would learn it","how it would help you"],
sample:["A skill I would really like to learn is public speaking.","At the moment, I feel nervous when I talk in front of a large group.","I plan to practise step by step by joining a speaking club.","Watching experienced speakers will also help me improve.","In the long run, this skill will boost my career prospects and my confidence."]},
p3:["What skills are most important for young people today?","Is it better to work for a large company or a small one?","How has technology changed the way people work?"]},
{name:"Hobbies & Free Time",vocab:[["be keen on","rất thích"],["recharge my batteries","nạp lại năng lượng"],["in my spare time","vào thời gian rảnh"],["a sense of achievement","cảm giác thành tựu"]],
p1:["What do you usually do in your free time?","Do you prefer indoor or outdoor activities?","Have your hobbies changed since you were a child?"],
p2:{cue:"Describe a hobby you enjoy.",points:["what it is","when you started it","how often you do it","why you enjoy it"],
sample:["One hobby I am really keen on is learning English through songs and videos.","I started this hobby about two years ago, when I decided to improve my listening.","In my spare time, I listen to short clips and repeat the sentences aloud.","It is relaxing, but it also gives me a sense of achievement.","Whenever I understand a new phrase, I feel motivated to keep going."]},
p3:["Why do people need hobbies in modern life?","Do children today have enough free time?","How have leisure activities changed because of technology?"]},
{name:"Technology",vocab:[["keep in touch","giữ liên lạc"],["screen time","thời gian dùng màn hình"],["access to the internet","truy cập internet"],["artificial intelligence","trí tuệ nhân tạo"]],
p1:["How often do you use the internet?","What apps do you use most often?","Do you prefer reading news online or in newspapers?"],
p2:{cue:"Describe a piece of technology you use every day.",points:["what it is","when you got it","what you use it for","how it helps you"],
sample:["The piece of technology I use every day is my smartphone.","I bought it about two years ago, and I use it for almost everything.","It helps me keep in touch with my family and study English online.","I also use it to listen to podcasts while I travel by bus.","Although screen time can be a problem, this device makes my life much more convenient."]},
p3:["How has the internet changed education?","Do you think artificial intelligence will replace teachers?","What are the disadvantages of social media for young people?"]},
{name:"Environment",vocab:[["reduce emissions","giảm khí thải"],["renewable energy","năng lượng tái tạo"],["raise awareness","nâng cao nhận thức"],["natural resources","tài nguyên thiên nhiên"]],
p1:["Is the environment in your city clean?","Do you recycle anything at home?","How do you usually travel around your city?"],
p2:{cue:"Describe something you do to protect the environment.",points:["what you do","when you started","how often you do it","why it is important"],
sample:["One thing I do to protect the environment is using public transport.","I started taking the bus to school instead of asking my parents to drive me.","This helps reduce emissions and also saves money.","At home, I also separate plastic bottles so they can be recycled.","Small daily actions can raise awareness and protect natural resources for the future."]},
p3:["What are the biggest environmental problems in cities?","Should governments invest more in renewable energy?","Who is more responsible for protecting the environment, individuals or governments?"]},
{name:"Education",vocab:[["acquire knowledge","tiếp thu kiến thức"],["distance learning","học từ xa"],["critical thinking","tư duy phản biện"],["tuition fees","học phí"]],
p1:["What subject did you enjoy most at school?","Do you prefer studying alone or with friends?","Are you learning anything new at the moment?"],
p2:{cue:"Describe a teacher who influenced you.",points:["who the teacher is","what subject they taught","what they were like","how they influenced you"],
sample:["A teacher who influenced me a lot was my English teacher at secondary school.","She was patient, encouraging and always full of energy.","Instead of only teaching grammar, she helped us develop critical thinking skills.","She often told us that mistakes are a normal part of learning.","Thanks to her, I became more confident and started to enjoy English."]},
p3:["How has education changed in recent years?","Should university education be free for all students?","What are the advantages and disadvantages of distance learning?"]}];
var IELTS_WRITING={
task1:[
{title:"Line graph: Internet users",prompt:"The line graph shows the percentage of people using the internet in three countries between 2000 and 2020. In 2000, Country A stood at 20%, Country B at 35% and Country C at 10%. By 2010, the figures had risen to 55%, 60% and 40% respectively. In 2020, Country A reached 85%, Country B 80% and Country C 75%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
outline:["Paraphrase đề + overview: cả ba nước đều tăng mạnh, A vượt B vào cuối kỳ","Thân bài 1: số liệu năm 2000 và 2010","Thân bài 2: số liệu 2020 + so sánh thứ hạng thay đổi"],
vocab:[["rise steadily","tăng đều"],["overtake","vượt qua"],["respectively","tương ứng"],["account for","chiếm"]]},
{title:"Bar chart: Transport choices",prompt:"The bar chart compares how students travelled to university in 2010 and 2020. In 2010, 45% travelled by bus, 30% by motorbike, 15% on foot and 10% by bicycle. In 2020, bus use fell to 35%, motorbike use rose to 40%, walking stayed at 15% and cycling remained at 10%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
outline:["Overview: xe buýt giảm, xe máy tăng và trở thành phổ biến nhất","Thân bài 1: so sánh 2010","Thân bài 2: thay đổi đến 2020, hai phương tiện giữ nguyên"],
vocab:[["fall to","giảm xuống"],["remain stable","giữ ổn định"],["the most popular means of transport","phương tiện phổ biến nhất"],["in contrast","ngược lại"]]},
{title:"Process: Recycling paper",prompt:"The diagram shows how waste paper is recycled. First, used paper is collected from homes and offices and taken to a recycling centre. Next, it is sorted, cleaned and mixed with water to form a pulp. The pulp is then pressed into large sheets and dried. Finally, the recycled paper is cut, packaged and sent to shops. Summarise the information by selecting and reporting the main features.",
outline:["Overview: quy trình gồm các giai đoạn nối tiếp, bắt đầu thu gom và kết thúc đóng gói","Thân bài 1: thu gom, phân loại, làm bột giấy","Thân bài 2: ép, sấy, cắt và đóng gói (dùng bị động)"],
vocab:[["be collected","được thu gom"],["be sorted","được phân loại"],["pulp","bột giấy"],["be packaged","được đóng gói"]]}],
task2:[
{title:"Opinion: Free university education",prompt:"Some people think university education should be free for all students. To what extent do you agree or disagree?",
outline:["Mở bài: paraphrase + quan điểm rõ ràng","Thân bài 1: lý do ủng hộ (cơ hội công bằng, lợi ích xã hội)","Thân bài 2: mặt trái (chi phí chính phủ, chất lượng) + phản biện","Kết bài: nhắc lại quan điểm"],
vocab:[["tuition fees","học phí"],["equal opportunities","cơ hội công bằng"],["financial burden","gánh nặng tài chính"],["in the long run","về lâu dài"]]},
{title:"Discussion: Online vs classroom learning",prompt:"Online learning is becoming more popular than classroom learning. Discuss both views and give your opinion.",
outline:["Mở bài: giới thiệu hai quan điểm + ý kiến của bạn","Thân bài 1: ưu điểm học online (linh hoạt, tiết kiệm)","Thân bài 2: ưu điểm lớp học trực tiếp (tương tác, kỷ luật)","Kết bài: kết hợp cả hai là tốt nhất"],
vocab:[["distance learning","học từ xa"],["face-to-face interaction","tương tác trực tiếp"],["flexibility","sự linh hoạt"],["self-discipline","tính tự kỷ luật"]]},
{title:"Problem & solution: City air pollution",prompt:"Many cities suffer from air pollution. What are the causes of this problem and what solutions can you suggest?",
outline:["Mở bài: paraphrase vấn đề","Thân bài 1: nguyên nhân (xe cộ, nhà máy, xây dựng)","Thân bài 2: giải pháp tương ứng từng nguyên nhân","Kết bài: tóm tắt"],
vocab:[["air pollution","ô nhiễm không khí"],["traffic congestion","tắc nghẽn giao thông"],["public transport","phương tiện công cộng"],["reduce emissions","giảm khí thải"]]},
{title:"Opinion: Social media effects",prompt:"Social media has more negative effects than positive effects on young people. To what extent do you agree or disagree?",
outline:["Mở bài: paraphrase + quan điểm","Thân bài 1: mặt tích cực (kết nối, học tập)","Thân bài 2: mặt tiêu cực (nghiện màn hình, so sánh bản thân)","Kết bài: cân bằng, dùng có kiểm soát"],
vocab:[["keep in touch","giữ liên lạc"],["screen time","thời gian dùng màn hình"],["mental health","sức khỏe tinh thần"],["addictive","gây nghiện"]]}]};
var IELTS_READING=[
{title:"Why Cities Need Trees",passage:[
"Trees do much more for a city than simply make it look attractive. On hot days, the shade of a large tree can make the air beneath it several degrees cooler, which reduces the need for air conditioning in nearby buildings. Trees also absorb rainwater through their roots, so streets are less likely to flood during heavy rain.",
"In addition, leaves trap dust and other small particles from the air. Studies in several large cities have found that streets with many trees have cleaner air than streets without them. Green spaces also encourage people to walk, exercise and meet their neighbours, which is good for both physical and mental health.",
"However, planting trees is not enough on its own. Young trees need regular watering during their first years, and cities must choose species that can survive local weather conditions. When these needs are met, urban trees become one of the cheapest and most effective ways to improve city life."],
qs:[
{q:"Tree shade can reduce the need for air conditioning.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: shade makes air cooler, reduces need for air conditioning."},
{q:"Trees increase the risk of flooding in cities.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: roots absorb rainwater, streets less likely to flood."},
{q:"Streets with many trees tend to have ___ air.",type:"fill",a:["cleaner"],why:"Đoạn 2: streets with many trees have cleaner air."},
{q:"What do young trees need during their first years?",type:"mc",opts:["Regular watering","Extra fertiliser","Protection from animals"],a:0,why:"Đoạn 3: young trees need regular watering."},
{q:"The writer believes urban trees are an expensive way to improve cities.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 3: one of the cheapest and most effective ways."}]},
{title:"Sleep and Memory",passage:[
"Many students stay up late before an important exam, hoping that extra hours of study will improve their results. Research, however, suggests that sleep plays a central role in forming memories. While we sleep, the brain reorganises information learned during the day and stores it for later use.",
"In one experiment, two groups of students learned a list of new words in the evening. One group slept normally, while the other stayed awake most of the night. The next morning, the group that had slept remembered far more words than the group that had not.",
"Scientists also note that short naps can help. A nap of twenty to thirty minutes in the afternoon may improve concentration without making it harder to sleep at night. For students, the message is clear: regular sleep is not a waste of study time, but part of effective learning."],
qs:[
{q:"Sleep helps the brain store information learned during the day.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: brain reorganises and stores information while we sleep."},
{q:"In the experiment, the group that stayed awake remembered more words.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: nhóm ngủ nhớ nhiều từ hơn hẳn."},
{q:"A short afternoon nap of twenty to thirty minutes may improve ___.",type:"fill",a:["concentration"],why:"Đoạn 3: may improve concentration."},
{q:"According to the passage, students should…",type:"mc",opts:["Study all night before exams","Treat regular sleep as part of learning","Avoid naps completely"],a:1,why:"Đoạn 3: regular sleep is part of effective learning."},
{q:"The passage says teenagers need more sleep than adults.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không nhắc tới nhu cầu ngủ của thanh thiếu niên so với người lớn."}]},
{title:"The Rise of Cycling in Cities",passage:[
"In many cities around the world, bicycles are becoming a common sight again. Rising fuel prices and growing traffic congestion have pushed commuters to look for cheaper and faster ways to travel short distances. For journeys of less than five kilometres, a bicycle is often quicker than a car.",
"City governments have responded by building protected cycle lanes and public bike-sharing schemes. In some cities, residents can rent a bicycle for a small fee and return it at any station. These schemes are especially popular with students and tourists.",
"Nevertheless, safety remains a concern. Where cycle lanes are separated from traffic, accident rates fall sharply. Experts argue that if cities invest in safe infrastructure, cycling could replace a large share of short car journeys, cutting both emissions and noise."],
qs:[
{q:"For short journeys, cycling can be faster than driving.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: under five kilometres, a bicycle is often quicker than a car."},
{q:"Bike-sharing schemes are mainly used by office workers.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: especially popular with students and tourists."},
{q:"Protected cycle lanes help reduce accident ___.",type:"fill",a:["rates","rate"],why:"Đoạn 3: accident rates fall sharply."},
{q:"What has encouraged people to cycle more?",type:"mc",opts:["Cheaper bicycles","Fuel prices and congestion","Better weather"],a:1,why:"Đoạn 1: rising fuel prices and growing traffic congestion."},
{q:"Experts believe cycling could replace many short car journeys.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 3: could replace a large share of short car journeys."}]}];
/* ================= ĐỌC BÁO TIẾNG ANH (bài tự soạn; hằng ngày mặc định B1 250–400 từ, A1/A2 là mức dễ tùy chọn → Band 6.5+) ================= */
var NEWS_LEVELS=["A1","A2","B1","B2","Band 6.5+"];
var NEWS_ARTICLES=[
{id:"a1-morning",level:"A1",topic:"Đời sống",title:"My Morning at University",scene:["🌅","🎒","📚"],
paras:[
"I get up at six in the morning. I wash my face, brush my teeth and eat bread with milk. Then I put my books in my bag.",
"I walk to university with my friend. Our class starts at seven thirty. I like my morning because it is quiet and fresh."],
summary:"Buổi sáng của một sinh viên: dậy lúc 6 giờ, ăn sáng đơn giản rồi đi bộ tới trường cùng bạn.",
vocab:[["get up","/ɡet ʌp/","thức dậy","I get up at six."],["brush my teeth","/brʌʃ maɪ tiːθ/","đánh răng","I brush my teeth every morning."],["bag","/bæɡ/","cái cặp/túi","I put my books in my bag."],["quiet","/ˈkwaɪət/","yên tĩnh","My morning is quiet and fresh."]],
qs:[
{q:"What time does the writer get up?",type:"mc",opts:["At five","At six","At seven"],a:1,why:"Đoạn 1: I get up at six in the morning."},
{q:"The writer eats bread with milk.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: eat bread with milk."},
{q:"I put my ___ in my bag.",type:"fill",a:["books","book"],why:"Đoạn 1: I put my books in my bag."},
{q:"How does the writer go to university?",type:"mc",opts:["By bus","On foot with a friend","By motorbike"],a:1,why:"Đoạn 2: I walk to university with my friend."}]},
{id:"a1-cat",level:"A1",topic:"Đời sống",title:"Milo the Cat",scene:["🐱","🏠","☀️"],
paras:[
"Milo is a small white cat. He lives with Linh in a small house. Every day, Milo sleeps near the window in the sun.",
"In the evening, Linh gives Milo fish and water. Milo plays with a red ball, then he sleeps on her books. Linh loves Milo very much."],
summary:"Milo là chú mèo trắng nhỏ sống cùng Linh, thích ngủ nắng bên cửa sổ và chơi bóng đỏ buổi tối.",
vocab:[["small","/smɔːl/","nhỏ","Milo is a small white cat."],["near","/nɪə/","gần","He sleeps near the window."],["window","/ˈwɪndəʊ/","cửa sổ","The cat is near the window."],["play","/pleɪ/","chơi","Milo plays with a red ball."]],
qs:[
{q:"What colour is Milo?",type:"mc",opts:["Black","White","Brown"],a:1,why:"Đoạn 1: Milo is a small white cat."},
{q:"Milo sleeps near the window.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: Milo sleeps near the window in the sun."},
{q:"In the evening, Linh gives Milo fish and ___.",type:"fill",a:["water"],why:"Đoạn 2: gives Milo fish and water."},
{q:"What does Milo play with?",type:"mc",opts:["A red ball","A book","A fish"],a:0,why:"Đoạn 2: Milo plays with a red ball."}]},
{id:"a1-rain",level:"A1",topic:"Thời tiết",title:"Rain on the Way Home",scene:["🌧️","☂️","🏠"],
paras:[
"Today it rains in the afternoon. Nam has no umbrella, so he waits at school with his friends. The street is wet and the buses are slow.",
"After twenty minutes, the rain stops. Nam walks home and drinks hot tea. He is tired, but he is happy to be home."],
summary:"Nam chờ mưa tạnh ở trường vì không có ô, sau đó đi bộ về nhà uống trà nóng.",
vocab:[["rain","/reɪn/","mưa","It rains in the afternoon."],["umbrella","/ʌmˈbrelə/","cái ô/dù","Nam has no umbrella."],["wait","/weɪt/","chờ đợi","He waits at school."],["wet","/wet/","ướt","The street is wet."]],
qs:[
{q:"When does it rain?",type:"mc",opts:["In the morning","In the afternoon","At night"],a:1,why:"Đoạn 1: Today it rains in the afternoon."},
{q:"Nam has an umbrella.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: Nam has no umbrella."},
{q:"After twenty minutes, the rain ___.",type:"fill",a:["stops","stop"],why:"Đoạn 2: the rain stops."},
{q:"What does Nam drink at home?",type:"mc",opts:["Cold milk","Hot tea","Coffee"],a:1,why:"Đoạn 2: drinks hot tea."}]},
{id:"a1-breakfast",level:"A1",topic:"Ăn uống",title:"Breakfast with My Friend",scene:["🍳","☕","👭"],
paras:[
"On Sunday, Mai and her friend Hoa eat breakfast at a small shop. Mai eats bread and eggs. Hoa drinks coffee and eats fruit.",
"The food is cheap and good. They talk about school and their families. After breakfast, they go to the market together."],
summary:"Mai và Hoa ăn sáng ở quán nhỏ ngày Chủ nhật, trò chuyện rồi cùng đi chợ.",
vocab:[["breakfast","/ˈbrekfəst/","bữa sáng","They eat breakfast at a small shop."],["cheap","/tʃiːp/","rẻ","The food is cheap and good."],["together","/təˈɡeðə/","cùng nhau","They go to the market together."],["friend","/frend/","bạn","Hoa is Mai's friend."]],
qs:[
{q:"Where do Mai and Hoa eat breakfast?",type:"mc",opts:["At home","At a small shop","At school"],a:1,why:"Đoạn 1: eat breakfast at a small shop."},
{q:"Hoa drinks coffee.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: Hoa drinks coffee and eats fruit."},
{q:"The food is cheap and ___.",type:"fill",a:["good"],why:"Đoạn 2: The food is cheap and good."},
{q:"Where do they go after breakfast?",type:"mc",opts:["To the market","To the library","To the park"],a:0,why:"Đoạn 2: they go to the market together."}]},
{id:"a2-market",level:"A2",topic:"Đời sống",title:"A Small Market in the Morning",scene:["🧺","🥬","🌅"],
paras:[
"Every morning, a small market opens near Lan's house. Farmers bring fresh vegetables, eggs and fruit from their gardens. Lan walks there with her mother before school. She likes the colours and smells of the market.",
"At her favourite stall, Lan buys tomatoes and herbs. The seller is friendly and often gives her a small orange. Lan says the market is better than a supermarket because the food is fresh and the people know each other."],
summary:"Một khu chợ nhỏ buổi sáng bán rau quả tươi; nhân vật thích chợ vì đồ tươi và mọi người thân thiện.",
vocab:[["fresh","/freʃ/","tươi","The vegetables are fresh this morning."],["stall","/stɔːl/","quầy hàng","Her favourite stall sells tomatoes."],["seller","/ˈselə/","người bán hàng","The seller is very friendly."],["herbs","/hɜːbz/","rau thơm","She buys tomatoes and herbs."]],
qs:[
{q:"When does the market open?",type:"mc",opts:["In the morning","At noon","At night"],a:0,why:"Đoạn 1: Every morning, a small market opens."},
{q:"Lan goes to the market alone.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: Lan walks there with her mother."},
{q:"Farmers bring fresh vegetables, eggs and ___ from their gardens.",type:"fill",a:["fruit"],why:"Đoạn 1: vegetables, eggs and fruit."},
{q:"What is the main idea of the article?",type:"mc",opts:["A girl enjoys her local morning market","Supermarkets are always cheaper","Farmers work very hard"],a:0,why:"Bài kể về khu chợ buổi sáng mà Lan yêu thích."},
{q:"Why does Lan like the market?",type:"mc",opts:["It is very big","The food is fresh and people know each other","It opens at night"],a:1,why:"Đoạn 2: the food is fresh and the people know each other."}]},
{id:"a2-trees",level:"A2",topic:"Môi trường",title:"Students Plant Trees at School",scene:["🌱","🎒","☀️"],
paras:[
"Last Friday, students at a primary school planted twenty young trees in their school garden. Each class chose a tree and gave it a name. The students dug holes, put the trees in the ground and watered them carefully.",
"Their teacher said the trees will give shade on hot days and clean the air. In a few years, birds may build nests in the branches. The students promised to look after the trees every week."],
summary:"Học sinh trồng 20 cây ở trường để có bóng mát, không khí sạch và hứa chăm sóc cây mỗi tuần.",
vocab:[["plant","/plɑːnt/","trồng (cây)","Students plant trees in the garden."],["shade","/ʃeɪd/","bóng mát","Trees give shade on hot days."],["branch","/brɑːntʃ/","cành cây","Birds build nests in the branches."],["look after","/lʊk ˈɑːftə/","chăm sóc","They look after the trees every week."]],
qs:[
{q:"How many trees did the students plant?",type:"mc",opts:["Ten","Twenty","Fifty"],a:1,why:"Đoạn 1: planted twenty young trees."},
{q:"Each class gave its tree a name.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: Each class chose a tree and gave it a name."},
{q:"The trees will give ___ on hot days.",type:"fill",a:["shade"],why:"Đoạn 2: give shade on hot days."},
{q:"What is the main idea?",type:"mc",opts:["Students plant and care for trees at school","Birds live in school gardens","Teachers like hot days"],a:0,why:"Bài nói về việc học sinh trồng và chăm sóc cây."},
{q:"What may birds do in a few years?",type:"mc",opts:["Eat the trees","Build nests in the branches","Leave the school"],a:1,why:"Đoạn 2: birds may build nests in the branches."}]},
{id:"a2-library",level:"A2",topic:"Văn hóa",title:"A Library on Wheels",scene:["🚌","📚","🌾"],
paras:[
"In some villages, there is no library building. Instead, a bright yellow bus arrives every two weeks. Inside the bus, there are shelves full of story books, comics and picture books for children.",
"Children can borrow two books and return them on the next visit. The driver, Mr Tam, also reads a story aloud before the bus leaves. For many children, the library bus is the best day of the month."],
summary:"Một chiếc xe buýt thư viện mang sách tới các làng không có thư viện, trẻ em được mượn sách và nghe đọc truyện.",
vocab:[["village","/ˈvɪlɪdʒ/","ngôi làng","There is no library in the village."],["shelf","/ʃelf/","kệ sách","The shelves are full of books."],["borrow","/ˈbɒrəʊ/","mượn","Children can borrow two books."],["aloud","/əˈlaʊd/","thành tiếng","He reads a story aloud."]],
qs:[
{q:"How often does the bus arrive?",type:"mc",opts:["Every day","Every two weeks","Every year"],a:1,why:"Đoạn 1: arrives every two weeks."},
{q:"Children can borrow five books at a time.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: borrow two books."},
{q:"The bus is bright ___.",type:"fill",a:["yellow"],why:"Đoạn 1: a bright yellow bus."},
{q:"What is the main idea?",type:"mc",opts:["A bus brings books to villages","Buses are faster than cars","Children love comics"],a:0,why:"Bài giới thiệu xe buýt thư viện tới các làng."},
{q:"What does Mr Tam do before the bus leaves?",type:"mc",opts:["Sells books","Reads a story aloud","Drives to the city"],a:1,why:"Đoạn 2: reads a story aloud before the bus leaves."}]},
{id:"a2-walking",level:"A2",topic:"Sức khỏe",title:"Walking to Work",scene:["🚶","🌳","💼"],
paras:[
"Mai used to ride her motorbike to work every day. The trip took only ten minutes, but she often felt tired and stressed. Last month, she decided to walk instead. The walk takes thirty minutes through a small park.",
"Now Mai feels stronger and sleeps better at night. She listens to English podcasts while she walks, so she learns something new every day. Walking is slow, she says, but it gives her time to think."],
summary:"Mai chuyển từ đi xe máy sang đi bộ đi làm, thấy khỏe hơn, ngủ ngon hơn và nghe podcast tiếng Anh trên đường.",
vocab:[["stressed","/strest/","căng thẳng","She often felt tired and stressed."],["instead","/ɪnˈsted/","thay vào đó","She decided to walk instead."],["podcast","/ˈpɒdkɑːst/","chương trình âm thanh","She listens to English podcasts."],["stronger","/ˈstrɒŋɡə/","khỏe hơn","Now Mai feels stronger."]],
qs:[
{q:"How long does Mai's walk take?",type:"mc",opts:["Ten minutes","Thirty minutes","One hour"],a:1,why:"Đoạn 1: The walk takes thirty minutes."},
{q:"Mai walks through a small park.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 1: through a small park."},
{q:"Mai listens to English ___ while she walks.",type:"fill",a:["podcasts","podcast"],why:"Đoạn 2: listens to English podcasts."},
{q:"What is the main idea?",type:"mc",opts:["Walking to work improves Mai's health and learning","Motorbikes are dangerous","Parks are beautiful"],a:0,why:"Bài nói lợi ích đi bộ: khỏe hơn và học được thêm."},
{q:"How does Mai feel now?",type:"mc",opts:["More tired","Stronger and sleeps better","Angry"],a:1,why:"Đoạn 2: feels stronger and sleeps better."}]},
{id:"b1-rooftop",level:"B1",topic:"Môi trường",title:"Rooftop Gardens Feed a Neighbourhood",scene:["🏢","🥬","🐝"],
paras:[
"On top of an old apartment building in the city centre, where there was once only grey concrete and broken tiles, there is now a green garden full of life. Residents grow tomatoes, beans, herbs and even small fruit trees in large wooden boxes. Rainwater is collected in big tanks at the corner of the roof, so the plants can still be watered during the dry weeks of summer.",
"The garden began three years ago with just five families who wanted fresher food. Today, more than forty households take part, and there is a waiting list for new boxes. Volunteers share tools, seeds and advice, while older residents teach younger ones how to look after each crop. Every Sunday evening, neighbours cook a meal together using vegetables they picked that morning.",
"The benefits are not only about food. In summer, the plants lower the temperature of the top floor, so families spend less money on air conditioning. The soil also absorbs heavy rain, which means less flooding in the street below. Doctors in the area say that residents who garden regularly feel less stressed, and children who help in the garden are more willing to eat vegetables.",
"City officials are now watching the project with interest. They believe rooftop gardens could become common if building owners receive support and clear rules about safety. As one resident explains, the garden has changed more than the roof: it has turned strangers into a community. If the idea spreads to thousands of empty roofs, the city could become greener, cooler and friendlier at the same time."],
summary:"Cư dân biến mái nhà cũ thành vườn rau chung cho hơn 40 hộ: có thực phẩm tươi, giảm nhiệt và ngập, gắn kết hàng xóm thành cộng đồng.",
vocab:[["concrete","/ˈkɒŋkriːt/","bê tông","The roof was once only grey concrete."],["resident","/ˈrezɪdənt/","cư dân","Residents grow tomatoes on the roof."],["rainwater","/ˈreɪnwɔːtə/","nước mưa","Rainwater is collected in big tanks."],["household","/ˈhaʊshəʊld/","hộ gia đình","More than forty households take part."],["volunteer","/ˌvɒlənˈtɪə/","tình nguyện viên","Volunteers share tools and seeds."],["crop","/krɒp/","cây trồng, vụ mùa","They look after each crop carefully."],["temperature","/ˈtemprətʃə/","nhiệt độ","Plants lower the temperature of the top floor."],["community","/kəˈmjuːnəti/","cộng đồng","The garden turned strangers into a community."]],
qs:[
{q:"What was on the roof before the garden?",type:"mc",opts:["A swimming pool","Concrete and broken tiles","A car park"],a:1,why:"Đoạn 1: only grey concrete and broken tiles."},
{q:"More than forty households now take part in the garden.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: more than forty households take part."},
{q:"Rainwater is collected in big ___ at the corner of the roof.",type:"fill",a:["tanks"],why:"Đoạn 1: collected in big tanks."},
{q:"The garden sells vegetables to local restaurants.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không nhắc tới việc bán rau cho nhà hàng."},
{q:"The word “absorbs” in paragraph 3 is closest in meaning to…",type:"mc",opts:["takes in and holds","pushes away","freezes quickly"],a:0,why:"Đoạn 3: soil absorbs heavy rain = đất hút và giữ nước mưa."},
{q:"What is the main idea of the article?",type:"mc",opts:["A rooftop garden benefits residents and the whole city","Old buildings should be destroyed","Sunday meals are becoming popular"],a:0,why:"Bài nêu lợi ích về thực phẩm, nhiệt độ, ngập và cộng đồng."},
{q:"Why do families on the top floor spend less on air conditioning?",type:"mc",opts:["Electricity is free in the building","The plants lower the temperature","They are rarely at home"],a:1,why:"Đoạn 3: plants lower the temperature of the top floor."}]},
{id:"b1-farmers",level:"B1",topic:"Công nghệ",title:"How a Small App Helps Farmers",scene:["📱","🌾","🌦️"],
paras:[
"For farmers, the weather can decide whether a season brings profit or serious loss. Rain that arrives too late, or a storm at the wrong moment, can destroy months of hard work. A small phone app, designed by a team of young engineers, now tries to reduce this risk. Every morning it sends a simple forecast, together with practical advice on when to plant, water or harvest each crop.",
"The app does more than report the weather. If a farmer notices yellow spots on a leaf, she can take a photograph and send it to an agricultural expert, who usually replies within a day. In the past, families might wait for weeks before anyone visited their village, and by then the disease had often spread to the whole field. The app works on cheap phones and does not need a strong internet connection.",
"Users say the biggest change is confidence. Instead of guessing, they can plan ahead, buy only the fertiliser they really need and avoid wasting money. One farmer explained that he used to spray his fields whenever he felt worried; now he checks the advice first and sprays less often. His costs have fallen, while his harvest has stayed the same.",
"The team behind the app hopes to add market prices next, so that farmers can choose the best day to sell their produce instead of accepting the first offer. They also plan voice messages for older farmers who find reading difficult. Technology cannot control the weather, the engineers admit, but it can give farmers better information, and better information means better decisions."],
summary:"Một ứng dụng điện thoại gửi dự báo thời tiết, tư vấn trồng trọt và giúp nông dân chụp lá bệnh hỏi chuyên gia, từ đó tự tin lên kế hoạch và giảm chi phí.",
vocab:[["profit","/ˈprɒfɪt/","lợi nhuận","A season can bring profit or loss."],["forecast","/ˈfɔːkɑːst/","dự báo (thời tiết)","The app sends a simple forecast."],["advice","/ədˈvaɪs/","lời khuyên, tư vấn","Practical advice on when to plant."],["harvest","/ˈhɑːvɪst/","thu hoạch; vụ thu hoạch","Advice on when to harvest each crop."],["agricultural","/ˌæɡrɪˈkʌltʃərəl/","thuộc nông nghiệp","An agricultural expert replies within a day."],["expert","/ˈekspɜːt/","chuyên gia","She sends the photo to an expert."],["fertiliser","/ˈfɜːtəlaɪzə/","phân bón","Buy only the fertiliser they need."],["confidence","/ˈkɒnfɪdəns/","sự tự tin","The biggest change is confidence."]],
qs:[
{q:"What does the app send every morning?",type:"mc",opts:["Market prices","A weather forecast with practical advice","Free fertiliser"],a:1,why:"Đoạn 1: a simple forecast with practical advice."},
{q:"Farmers need an expensive phone to use the app.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: the app works on cheap phones."},
{q:"A farmer can photograph a sick ___ and send it to an expert.",type:"fill",a:["leaf"],why:"Đoạn 2: yellow spots on a leaf, take a photograph."},
{q:"The app is free for all farmers.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không nói ứng dụng miễn phí hay thu phí."},
{q:"The word “produce” in paragraph 4 is closest in meaning to…",type:"mc",opts:["farm products that are grown to sell","factory machines","weather reports"],a:0,why:"Đoạn 4: sell their produce = bán nông sản họ trồng."},
{q:"What is the main idea of the article?",type:"mc",opts:["An app helps farmers plan and solve problems with better information","Weather is impossible to predict","Young engineers want to become farmers"],a:0,why:"Bài nói ứng dụng giúp nông dân có thông tin tốt hơn để quyết định."},
{q:"Why does one farmer spray his fields less often now?",type:"mc",opts:["He has sold his fields","He checks the advice before deciding","Spraying is now illegal"],a:1,why:"Đoạn 3: now he checks the advice first and sprays less often."}]},
{id:"b1-music",level:"B1",topic:"Học tập",title:"Why Music Helps Us Remember",scene:["🎵","🧠","🎓"],
paras:[
"Most people can still sing the words of a song they learned many years ago, even if they have forgotten what they studied last week. Scientists believe music gives the brain extra hooks to hold information. Rhythm, melody and emotion work together, so a line of words becomes a pattern that the mind finds easy to store and difficult to lose. This is why advertising companies have used short tunes for decades.",
"Teachers have started to use this effect in the classroom. Short songs can carry vocabulary, grammar structures and even lists of historical dates. Students repeat the lines many times without feeling bored, and this repetition slowly moves new words into long-term memory. In some classes, students write their own verse about a difficult topic, which forces them to think carefully about meaning, not just sound.",
"Music also helps students concentrate. A quiet, familiar tune before a lesson can calm a noisy class and prepare everyone to focus. However, researchers warn that songs with complicated lyrics can become a distraction during reading or writing tasks, because the brain tries to follow two streams of language at once. The best choice, they say, is simple music at the right moment, rather than loud music all day.",
"Of course, music is not magic. Learners still need to understand what they are singing and to practise using new words in their own sentences. A song can open the door, but real progress comes from using the language again and again in speaking and writing. Still, when a lesson has a tune, it is far more likely to stay in the mind long after the class has ended."],
summary:"Âm nhạc giúp ghi nhớ nhờ nhịp điệu, giai điệu và cảm xúc; giáo viên dùng bài hát ngắn dạy từ vựng, nhưng người học vẫn phải hiểu và luyện dùng từ.",
vocab:[["rhythm","/ˈrɪðəm/","nhịp điệu","Rhythm and melody work together."],["melody","/ˈmelədi/","giai điệu","Music gives the brain extra hooks."],["emotion","/ɪˈməʊʃn/","cảm xúc","Emotion helps words stay in the mind."],["pattern","/ˈpætən/","mẫu, khuôn lặp lại","Words become a pattern the mind can store."],["repetition","/ˌrepəˈtɪʃn/","sự lặp lại","Repetition moves words into long-term memory."],["verse","/vɜːs/","đoạn hát, lời hát","Students write their own verse."],["concentrate","/ˈkɒnsəntreɪt/","tập trung","Music also helps students concentrate."],["memory","/ˈmeməri/","trí nhớ","New words move into long-term memory."]],
qs:[
{q:"Why does music help memory, according to scientists?",type:"mc",opts:["It makes people sleepy","Rhythm, melody and emotion give the brain hooks","Songs are always very short"],a:1,why:"Đoạn 1: rhythm, melody and emotion work together."},
{q:"Teachers use short songs to teach vocabulary and grammar.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: short songs can carry vocabulary and grammar structures."},
{q:"Repetition slowly moves new words into long-term ___.",type:"fill",a:["memory"],why:"Đoạn 2: into long-term memory."},
{q:"Music improves students' maths scores.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không nhắc tới điểm toán."},
{q:"The word “hooks” in paragraph 1 is closest in meaning to…",type:"mc",opts:["things that help something stay in place","sharp metal objects for fishing","difficult exam questions"],a:0,why:"Đoạn 1: extra hooks to hold information = điểm bám giúp giữ thông tin."},
{q:"What is the main idea of the article?",type:"mc",opts:["Music can make learning easier to remember, but effort is still needed","Students should only learn by singing","Grammar is too boring to teach"],a:0,why:"Bài giải thích âm nhạc hỗ trợ ghi nhớ và nhấn mạnh vẫn cần luyện tập."},
{q:"What kind of music do researchers recommend for studying?",type:"mc",opts:["Loud music all day","Songs with complicated lyrics","Simple music at the right moment"],a:2,why:"Đoạn 3: simple music at the right moment."}]},
{id:"b1-stars",level:"B1",topic:"Văn hóa",title:"The Night Sky Festival",scene:["🌌","🔭","🏕️"],
paras:[
"Once a year, families travel to a quiet valley far from city lights for the Night Sky Festival. There are no bright signs, no loud music, and phones must stay in pockets. Instead, visitors lie on blankets on the grass and watch thousands of stars appear one by one as the sky slowly grows dark. For many city children, it is the first time they have seen the Milky Way with their own eyes.",
"During the evening, astronomers bring telescopes and explain how to find planets, while storytellers share old tales about the moon and the seasons. Children learn to find each constellation and draw their own maps of the sky. Workshops teach families how to take photographs of the moon using ordinary cameras, and a small exhibition shows pictures taken by local students during the year.",
"Organisers say the festival is not only about astronomy. Too much artificial light at night can confuse birds and insects, and it can also disturb human sleep. In big cities, the sky never becomes truly dark, so people slowly lose their connection with the natural world. By switching off lights for one weekend, the festival reminds everyone that darkness, too, is something worth protecting.",
"Not everyone agrees that the event should grow bigger. Some local farmers worry that thousands of visitors may damage the fields and leave rubbish behind. The organisers have promised to limit ticket numbers and to clean the valley carefully after the festival. If they keep that promise, the Night Sky Festival could continue for many years, giving each new generation a chance to look up in wonder."],
summary:"Lễ hội bầu trời đêm đưa gia đình về thung lũng tối để ngắm sao, học chòm sao và nhắc mọi người bảo vệ bóng tối tự nhiên khỏi ô nhiễm ánh sáng.",
vocab:[["valley","/ˈvæli/","thung lũng","Families travel to a quiet valley."],["blanket","/ˈblæŋkɪt/","chăn, mền","Visitors lie on blankets on the grass."],["astronomer","/əˈstrɒnəmə/","nhà thiên văn học","Astronomers bring telescopes."],["telescope","/ˈtelɪskəʊp/","kính thiên văn","They explain how to find planets."],["constellation","/ˌkɒnstəˈleɪʃn/","chòm sao","Children learn to find each constellation."],["artificial","/ˌɑːtɪˈfɪʃl/","nhân tạo","Artificial light can confuse birds."],["insect","/ˈɪnsekt/","côn trùng","It can confuse birds and insects."],["darkness","/ˈdɑːknəs/","bóng tối","Darkness is worth protecting."]],
qs:[
{q:"Where is the festival held?",type:"mc",opts:["In a city centre","In a quiet valley far from city lights","On a beach"],a:1,why:"Đoạn 1: a quiet valley far from city lights."},
{q:"Visitors are encouraged to use bright phones during the festival.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: phones must stay in pockets."},
{q:"Children learn to find each ___ and draw maps of the sky.",type:"fill",a:["constellation"],why:"Đoạn 2: find each constellation."},
{q:"Tickets for the festival are very expensive.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài chỉ nói giới hạn số vé, không nói giá vé."},
{q:"The word “disturb” in paragraph 3 is closest in meaning to…",type:"mc",opts:["interrupt or make worse","improve greatly","measure exactly"],a:0,why:"Đoạn 3: disturb human sleep = làm gián đoạn giấc ngủ."},
{q:"What is the main idea of the article?",type:"mc",opts:["A festival celebrates dark skies and protects nature","Telescopes are too expensive for families","Children prefer phones to stars"],a:0,why:"Bài ca ngợi bầu trời tối và việc bảo vệ thiên nhiên."},
{q:"Why are some local farmers worried about the festival growing?",type:"mc",opts:["Visitors may damage fields and leave rubbish","The stars will disappear","Ticket prices will fall"],a:0,why:"Đoạn 4: visitors may damage the fields and leave rubbish behind."}]},
{id:"b1-dorm",level:"B1",topic:"Đời sống",title:"Living Away from Home for the First Time",scene:["🎒","🏠","🍳"],
paras:[
"For many students, starting university means living away from home for the first time. The freedom is exciting: nobody tells you when to sleep, what to eat or how to spend your evening. However, being independent also brings new responsibility. Suddenly, you must cook your own meals, clean your room, do your laundry and arrive at class on time, all without your parents' help.",
"Money is often the first surprise. Rent, food, bus tickets and books can use up a student's budget much faster than expected. Many students learn to plan their expenses each week, cook simple meals together with friends and avoid buying things they do not really need. A part-time job can help with costs, although it must not take too much time away from studying.",
"Living with a roommate teaches different lessons. Two people may have completely different habits: one loves a tidy room, while the other leaves clothes everywhere. Small problems, such as noise late at night or dirty dishes in the sink, can grow into serious arguments if nobody talks about them. Successful roommates usually agree on a few clear rules at the beginning and respect each other's space.",
"Almost every student feels homesick at some point, especially during the first month. Missing family food and familiar streets is completely normal, and it does not mean you have made a wrong choice. Keeping a healthy routine, joining a club and calling home regularly can make the change easier. By the end of the first year, most students discover that living away from home has made them more confident, organised and ready for adult life."],
summary:"Sống xa nhà lần đầu khi vào đại học: tự do đi kèm trách nhiệm, phải quản lý ngân sách, sống chung với bạn cùng phòng và vượt qua nỗi nhớ nhà.",
vocab:[["independent","/ˌɪndɪˈpendənt/","độc lập, tự lập","Being independent brings new responsibility."],["responsibility","/rɪˌspɒnsəˈbɪləti/","trách nhiệm","Independence also brings responsibility."],["laundry","/ˈlɔːndri/","việc giặt giũ, đồ giặt","You must do your laundry yourself."],["budget","/ˈbʌdʒɪt/","ngân sách, khoản tiền chi tiêu","Costs can use up a student's budget."],["expense","/ɪkˈspens/","chi phí, khoản chi","Plan their expenses each week."],["roommate","/ˈruːmmeɪt/","bạn cùng phòng","Living with a roommate teaches lessons."],["homesick","/ˈhəʊmsɪk/","nhớ nhà","Almost every student feels homesick."],["routine","/ruːˈtiːn/","thói quen, lịch sinh hoạt","Keeping a healthy routine helps."]],
qs:[
{q:"What is often the first surprise for students living away from home?",type:"mc",opts:["The weather","Money and daily costs","Difficult exams"],a:1,why:"Đoạn 2: Money is often the first surprise."},
{q:"A part-time job must not take too much time away from studying.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: it must not take too much time away from studying."},
{q:"Many students learn to plan their ___ each week.",type:"fill",a:["expenses"],why:"Đoạn 2: plan their expenses each week."},
{q:"Most students live in university dormitories.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không nói đa số sinh viên ở ký túc xá hay thuê ngoài."},
{q:"The word “tidy” in paragraph 3 is closest in meaning to…",type:"mc",opts:["neat and organised","very noisy","expensive"],a:0,why:"Đoạn 3: loves a tidy room = thích phòng gọn gàng, ngăn nắp."},
{q:"What is the main idea of the article?",type:"mc",opts:["Living away from home is challenging but helps students grow up","Students should never leave their parents","Roommates always become best friends"],a:0,why:"Bài nêu khó khăn ban đầu và sự trưởng thành sau năm đầu."},
{q:"Why do successful roommates agree on rules at the beginning?",type:"mc",opts:["To avoid small problems becoming serious arguments","To save money on rent","To study together every night"],a:0,why:"Đoạn 3: small problems can grow into arguments if nobody talks."}]},
{id:"b1-study",level:"B1",topic:"Học tập",title:"Study Smarter: The Power of Reviewing",scene:["📚","🧠","⏰"],
paras:[
"Many students study in exactly the same way: they read their notes again and again the night before an exam. It feels comfortable, but research suggests it is not very effective. Our brains remember information better when we review it several times over a longer period, with breaks in between. This method is called spaced repetition, and it is one of the most powerful study habits known to science.",
"The idea is simple. After a lesson, review your notes the next day, then again after three days, and once more after a week. Each time, try to recall the main points before you look at the page. Testing yourself in this way feels harder than simply reading, but the effort tells your brain that the information is important and worth keeping for the future.",
"A clear schedule makes the system easier to follow. Short study sessions of twenty-five minutes, separated by five-minute breaks, help you focus without becoming exhausted. During each session, put your phone in another room, because even a small distraction can break your concentration and waste precious time. Writing your plan on paper also makes it harder to forget.",
"Students who use this method often notice progress within a few weeks. They feel calmer before exams because they have already met the material many times, in small pieces. The secret is not studying longer, but studying smarter: little and often, with honest self-testing. As one teacher puts it, memory is like a muscle — it grows stronger every time you use it."],
summary:"Ôn tập giãn cách (review nhiều lần cách quãng) và tự kiểm tra giúp nhớ lâu hơn đọc lại dồn dập đêm trước kỳ thi.",
vocab:[["review","/rɪˈvjuː/","ôn lại, xem lại","Review your notes the next day."],["habit","/ˈhæbɪt/","thói quen","One of the most powerful study habits."],["recall","/rɪˈkɔːl/","nhớ lại, gợi nhớ","Try to recall the main points."],["schedule","/ˈʃedjuːl/","lịch trình, kế hoạch","A clear schedule makes it easier."],["session","/ˈseʃn/","buổi, phiên (học)","Short study sessions of twenty-five minutes."],["focus","/ˈfəʊkəs/","tập trung","Breaks help you focus."],["distraction","/dɪˈstrækʃn/","sự xao nhãng, thứ gây mất tập trung","A small distraction can break concentration."],["progress","/ˈprəʊɡres/","sự tiến bộ","Students notice progress within weeks."]],
qs:[
{q:"According to the article, when should you first review your notes?",type:"mc",opts:["The night before the exam","The next day after the lesson","One month later"],a:1,why:"Đoạn 2: review your notes the next day."},
{q:"Reading notes again and again the night before an exam is the most effective method.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: research suggests it is not very effective."},
{q:"Each time, try to ___ the main points before you look at the page.",type:"fill",a:["recall"],why:"Đoạn 2: try to recall the main points."},
{q:"Spaced repetition only works for learning languages.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài nói về học nói chung, không giới hạn ở ngoại ngữ."},
{q:"The word “exhausted” in paragraph 3 is closest in meaning to…",type:"mc",opts:["very tired","very excited","completely confused"],a:0,why:"Đoạn 3: focus without becoming exhausted = không bị kiệt sức."},
{q:"What is the main idea of the article?",type:"mc",opts:["Reviewing little and often helps memory more than cramming","Students should study all night","Phones help students concentrate"],a:0,why:"Bài giới thiệu ôn giãn cách thay cho học dồn dập."},
{q:"Why does testing yourself work better than simply reading?",type:"mc",opts:["It is faster","The effort signals to the brain that information is important","Teachers give higher marks for it"],a:1,why:"Đoạn 2: the effort tells your brain the information is important."}]},
{id:"b1-phone",level:"B1",topic:"Công nghệ",title:"The Phone That Never Sleeps",scene:["📱","🔔","🌙"],
paras:[
"The average person now checks their phone more than eighty times a day. We use it to wake up, read the news, pay for coffee and talk to friends. The phone has become a tool for almost everything, which is certainly convenient, but it also means the device is rarely out of our hands. Many people admit they feel anxious when the battery is low or when they leave home without it.",
"App designers know exactly how to keep our attention. Every notification, like and message gives the brain a small reward, so we keep coming back to scroll through new content. Videos start automatically, and there is always one more post waiting to be seen. As a result, a quick check that should take two minutes can easily become half an hour without us noticing.",
"Health experts worry about the effects of this behaviour, especially on sleep. Bright screens late at night can make it harder to fall asleep, and checking messages in bed keeps the mind active when it should be resting. Some teenagers say they feel addicted to social media and find it difficult to concentrate on homework, even when they honestly want to study.",
"The answer is probably not to throw the phone away, but to set clear limits. Families are creating phone-free meals, students use apps that block social media during study time, and many people now charge their phones outside the bedroom. Technology should serve our goals, experts say, instead of quietly stealing our time, our sleep and our attention."],
summary:"Điện thoại tiện lợi nhưng thiết kế gây nghiện: thông báo và cuộn vô hạn ăn mất thời gian, hại giấc ngủ; giải pháp là đặt giới hạn rõ ràng.",
vocab:[["average","/ˈævərɪdʒ/","trung bình","The average person checks their phone often."],["battery","/ˈbætri/","pin","They feel anxious when the battery is low."],["notification","/ˌnəʊtɪfɪˈkeɪʃn/","thông báo","Every notification gives a small reward."],["message","/ˈmesɪdʒ/","tin nhắn","Checking messages in bed keeps the mind active."],["scroll","/skrəʊl/","cuộn, lướt (màn hình)","We scroll through new content."],["behaviour","/bɪˈheɪvjə/","hành vi, thói quen ứng xử","Experts worry about this behaviour."],["addicted","/əˈdɪktɪd/","nghiện, bị lệ thuộc","They feel addicted to social media."],["limit","/ˈlɪmɪt/","giới hạn","Set clear limits for phone use."]],
qs:[
{q:"How often does the average person check their phone?",type:"mc",opts:["About ten times a day","More than eighty times a day","Once an hour at night"],a:1,why:"Đoạn 1: more than eighty times a day."},
{q:"App designers try to keep our attention on purpose.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: designers know exactly how to keep our attention."},
{q:"Every ___, like and message gives the brain a small reward.",type:"fill",a:["notification"],why:"Đoạn 2: Every notification, like and message."},
{q:"Older people check their phones more often than teenagers.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không so sánh người già với thanh thiếu niên."},
{q:"The word “anxious” in paragraph 1 is closest in meaning to…",type:"mc",opts:["worried and nervous","calm and relaxed","proud and confident"],a:0,why:"Đoạn 1: feel anxious when the battery is low = lo lắng, bồn chồn."},
{q:"What is the main idea of the article?",type:"mc",opts:["Phones are useful but designed to steal attention, so users need limits","Everyone should throw away their phone","Social media improves homework"],a:0,why:"Bài nêu mặt tiện lợi, cơ chế gây nghiện và giải pháp đặt giới hạn."},
{q:"Which solution does the article suggest?",type:"mc",opts:["Buying a more expensive phone","Phone-free meals and charging phones outside the bedroom","Checking messages in bed"],a:1,why:"Đoạn 4: phone-free meals, charge phones outside the bedroom."}]},
{id:"b1-exercise",level:"B1",topic:"Sức khỏe",title:"Small Exercise, Big Change",scene:["🚶","💪","❤️"],
paras:[
"When people hear the word exercise, they often imagine running long distances or lifting heavy weights in a gym. In fact, health experts say that regular, moderate activity is enough to change both your body and your mind. Walking quickly for thirty minutes a day, cycling to work or even dancing in your living room can bring surprising benefits that many people never expect.",
"The body responds more quickly than most people think. Muscles become stronger, the heart works more efficiently, and many people notice they have more energy during the day instead of feeling sleepy after lunch. Exercise also helps control weight and reduces the risk of serious disease, such as diabetes and heart problems. Even people who start later in life can improve their health within a few months.",
"The effects on mood are just as important. Physical activity releases chemicals in the brain that make us feel calmer and happier, which is why a short walk can help after a stressful day at work or school. Students often find that they sleep better and concentrate more easily when they move regularly. Doctors now recommend exercise not only for the body, but also for mental health.",
"The hardest part is usually starting, not continuing. Experts suggest choosing an activity you actually enjoy, beginning with small goals and exercising with a friend who can encourage you on lazy days. You do not need expensive equipment, special clothes or a perfect body. Small exercise, repeated every day, can quietly produce a big change in your life."],
summary:"Vận động vừa phải đều đặn 30 phút mỗi ngày giúp cơ thể khỏe, nhiều năng lượng, tâm trạng tốt và ngủ ngon; khó nhất là bắt đầu.",
vocab:[["exercise","/ˈeksəsaɪz/","tập thể dục, vận động","Small exercise can produce a big change."],["regular","/ˈreɡjələ/","đều đặn, thường xuyên","Regular, moderate activity is enough."],["muscle","/ˈmʌsl/","cơ bắp","Muscles become stronger."],["energy","/ˈenədʒi/","năng lượng","People have more energy during the day."],["disease","/dɪˈziːz/","bệnh tật","It reduces the risk of serious disease."],["improve","/ɪmˈpruːv/","cải thiện","They can improve their health."],["mood","/muːd/","tâm trạng","The effects on mood are important."],["recommend","/ˌrekəˈmend/","khuyên, khuyến nghị","Doctors recommend exercise for mental health."]],
qs:[
{q:"How much walking does the article mention as an example?",type:"mc",opts:["Ten minutes a week","Thirty minutes a day","Two hours every morning"],a:1,why:"Đoạn 1: walking quickly for thirty minutes a day."},
{q:"You need a gym and heavy weights to get health benefits.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: regular, moderate activity is enough."},
{q:"Many people notice they have more ___ during the day.",type:"fill",a:["energy"],why:"Đoạn 2: more energy during the day."},
{q:"Exercise is more important than a healthy diet.",type:"mc",opts:["True","False","Not Given"],a:2,why:"Bài không so sánh vận động với chế độ ăn."},
{q:"The word “moderate” in paragraph 1 is closest in meaning to…",type:"mc",opts:["not too much, not extreme","very expensive","extremely fast"],a:0,why:"Đoạn 1: regular, moderate activity = vận động vừa phải."},
{q:"What is the main idea of the article?",type:"mc",opts:["Small daily exercise brings big benefits for body and mind","Only athletes can be healthy","Dancing is better than walking"],a:0,why:"Bài nhấn mạnh vận động nhỏ mỗi ngày tạo thay đổi lớn."},
{q:"What do experts suggest to make starting easier?",type:"mc",opts:["Buy expensive equipment first","Choose an activity you enjoy and start with small goals","Exercise alone at midnight"],a:1,why:"Đoạn 4: choosing an activity you enjoy, beginning with small goals."}]},
{id:"b2-ocean",level:"B2",topic:"Môi trường",title:"Ocean Plastic and the Race to Clean It",scene:["🌊","♻️","🐢"],
paras:[
"Every year, millions of tonnes of plastic enter the world's oceans. Much of it breaks down into tiny fragments, known as microplastics, which are almost impossible to remove. These particles have been found in fish, drinking water and even in the air of remote mountain regions.",
"Engineers are now testing floating barriers that use ocean currents to gather larger pieces of plastic before they fragment. Early results are promising, although storms have damaged equipment and raised questions about harm to sea life. Critics argue that cleaning the ocean, while necessary, treats the symptom rather than the cause.",
"The deeper solution lies on land. Better waste collection, deposit schemes for bottles and restrictions on single-use packaging could sharply reduce the flow of plastic into rivers. Without such changes, experts warn, cleanup projects will always be chasing a problem that grows faster than they can solve it. Local groups also organise beach clean-ups, although volunteers can only remove a small fraction of what arrives with each tide."],
summary:"Nhựa đại dương vỡ thành vi nhựa khó thu hồi; rào chắn nổi có triển vọng nhưng giải pháp gốc rễ nằm ở quản lý rác trên đất liền.",
vocab:[["fragment","/ˈfræɡmənt/","mảnh vỡ nhỏ","Plastic breaks into tiny fragments."],["barrier","/ˈbæriə/","rào chắn","Floating barriers gather plastic."],["symptom","/ˈsɪmptəm/","triệu chứng, phần ngọn","It treats the symptom, not the cause."],["restriction","/rɪˈstrɪkʃn/","hạn chế, quy định cấm","Restrictions on single-use packaging."]],
qs:[
{q:"Why are microplastics difficult to deal with?",type:"mc",opts:["They are too heavy","They are tiny and almost impossible to remove","They sink immediately"],a:1,why:"Đoạn 1: tiny fragments, almost impossible to remove."},
{q:"Floating barriers have worked perfectly in all weather.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: storms have damaged equipment."},
{q:"Critics say cleanup treats the symptom rather than the ___.",type:"fill",a:["cause"],why:"Đoạn 2: symptom rather than the cause."},
{q:"What is the main idea?",type:"mc",opts:["Ocean cleanup must be combined with reducing plastic on land","Plastic is harmless to fish","Engineers should stop testing barriers"],a:0,why:"Bài nhấn mạnh giải pháp trên đất liền bên cạnh dọn biển."},
{q:"Which measure could reduce plastic entering rivers?",type:"mc",opts:["More single-use packaging","Deposit schemes for bottles","Bigger fishing boats"],a:1,why:"Đoạn 3: deposit schemes for bottles."}]},
{id:"b2-ai",level:"B2",topic:"Công nghệ",title:"Artificial Intelligence in the Classroom",scene:["🤖","🎓","💡"],
paras:[
"Artificial intelligence tools can now mark homework, generate practice questions and give each student feedback within seconds. Supporters claim this frees teachers from routine tasks, allowing them to spend more time on discussion, creativity and students who need extra help.",
"Yet there are risks. If students rely on AI to write essays, they may never develop the ability to organise their own ideas. There are also concerns about accuracy: AI systems sometimes present false information with great confidence, and younger learners may not notice the errors.",
"Many schools are therefore setting clear rules. AI may be used for brainstorming and checking drafts, but final work must be the student's own, and sources must be verified. Used in this limited way, teachers say, the technology becomes a tutor rather than a shortcut. Parents, meanwhile, are asking schools to explain exactly which tools are used and how student data is stored."],
summary:"AI giúp chấm bài và phản hồi nhanh nhưng có rủi ro lệ thuộc và sai thông tin; trường học đặt quy tắc để AI là gia sư, không phải lối tắt.",
vocab:[["feedback","/ˈfiːdbæk/","phản hồi, nhận xét","Students receive feedback within seconds."],["routine","/ruːˈtiːn/","thường lệ, lặp lại","Teachers are freed from routine tasks."],["accuracy","/ˈækjərəsi/","độ chính xác","There are concerns about accuracy."],["verify","/ˈverɪfaɪ/","kiểm chứng","Sources must be verified."]],
qs:[
{q:"How can AI help teachers, according to supporters?",type:"mc",opts:["Replace them completely","Free them from routine tasks","Write their reports"],a:1,why:"Đoạn 1: frees teachers from routine tasks."},
{q:"AI systems never present false information.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: sometimes present false information."},
{q:"Used in a limited way, AI becomes a tutor rather than a ___.",type:"fill",a:["shortcut"],why:"Đoạn 3: a tutor rather than a shortcut."},
{q:"What is the main idea?",type:"mc",opts:["AI in class needs clear rules to bring benefits safely","Students should never use computers","Homework should be abolished"],a:0,why:"Bài cân bằng lợi ích, rủi ro và quy tắc sử dụng."},
{q:"What may students use AI for under school rules?",type:"mc",opts:["Writing final essays","Brainstorming and checking drafts","Avoiding sources"],a:1,why:"Đoạn 3: brainstorming and checking drafts."}]},
{id:"b2-heat",level:"B2",topic:"Khoa học",title:"Urban Heat: Why Cities Feel Hotter",scene:["🏙️","🌡️","🌳"],
paras:[
"On a summer night, a city centre can be several degrees warmer than the countryside around it. Scientists call this the urban heat island effect. Concrete and asphalt absorb heat during the day and release it slowly after sunset, while tall buildings block cooling winds.",
"The consequences are more than discomfort. Hot nights make it harder to sleep, increase demand for air conditioning and can be dangerous for elderly people. Poorer neighbourhoods, which often have fewer trees and parks, tend to suffer the most.",
"Cities are responding with lighter-coloured roofs, shaded streets and networks of green corridors. Studies suggest that planting trees along roads can lower nearby temperatures noticeably within a decade. As heatwaves become more frequent, such measures are shifting from decoration to essential infrastructure. Some cities now publish heat maps so residents can find shaded routes and public cooling centres during extreme weather."],
summary:"Hiệu ứng đảo nhiệt đô thị khiến thành phố nóng hơn vùng quê; cây xanh, mái sáng màu và hành lang xanh giúp hạ nhiệt.",
vocab:[["absorb","/əbˈzɔːb/","hấp thụ","Concrete absorbs heat during the day."],["consequence","/ˈkɒnsɪkwəns/","hậu quả","The consequences are more than discomfort."],["elderly","/ˈeldəli/","người cao tuổi","Heat can be dangerous for elderly people."],["infrastructure","/ˈɪnfrəstrʌktʃə/","cơ sở hạ tầng","Green measures become essential infrastructure."]],
qs:[
{q:"What causes the urban heat island effect?",type:"mc",opts:["Too many parks","Concrete absorbs heat and buildings block winds","Cold sea air"],a:1,why:"Đoạn 1: concrete absorbs heat, buildings block winds."},
{q:"Poorer neighbourhoods often suffer most from urban heat.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: poorer neighbourhoods suffer the most."},
{q:"Hot nights increase demand for air ___.",type:"fill",a:["conditioning"],why:"Đoạn 2: demand for air conditioning."},
{q:"What is the main idea?",type:"mc",opts:["Cities are hotter than the countryside and must adapt","Summer nights are pleasant","Air conditioning is cheap"],a:0,why:"Bài giải thích đảo nhiệt và cách thích ứng."},
{q:"Which measure can lower street temperatures?",type:"mc",opts:["Darker roofs","Planting trees along roads","Taller buildings"],a:1,why:"Đoạn 3: planting trees along roads lowers temperatures."}]},
{id:"b2-fourday",level:"B2",topic:"Đời sống",title:"Four-Day Week: Less Work, More Life?",scene:["📅","🌴","💼"],
paras:[
"In several countries, companies have experimented with a four-day working week, keeping salaries unchanged. Employees report lower stress, better sleep and more time for family. Surprisingly, in many trials, productivity stayed the same or even improved, as meetings became shorter and distractions fewer.",
"Not every job can adapt so easily. Hospitals, shops and transport services must operate seven days a week, so staff rotas become complicated. Some managers also worry that compressing five days of work into four simply makes each day more intense.",
"Supporters reply that the question is not whether people work less, but whether they work smarter. As automation takes over repetitive tasks, they argue, sharing the benefits as free time may be as valuable as higher pay. The experiment, it seems, is only beginning. Early evidence also suggests fewer sick days, although researchers caution that enthusiastic volunteers may not represent the whole workforce."],
summary:"Tuần làm việc 4 ngày giúp giảm căng thẳng mà năng suất không giảm trong nhiều thử nghiệm, nhưng khó áp dụng cho dịch vụ 7 ngày.",
vocab:[["salary","/ˈsæləri/","lương","Salaries remain unchanged."],["productivity","/ˌprɒdʌkˈtɪvəti/","năng suất","Productivity stayed the same."],["rota","/ˈrəʊtə/","lịch phân ca","Staff rotas become complicated."],["automation","/ˌɔːtəˈmeɪʃn/","tự động hóa","Automation takes over repetitive tasks."]],
qs:[
{q:"In the trials, what happened to productivity?",type:"mc",opts:["It fell sharply","It stayed the same or improved","It was not measured"],a:1,why:"Đoạn 1: productivity stayed the same or improved."},
{q:"Salaries were reduced in the four-day week trials.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 1: keeping salaries unchanged."},
{q:"Employees report lower stress and better ___.",type:"fill",a:["sleep"],why:"Đoạn 1: lower stress, better sleep."},
{q:"What is the main idea?",type:"mc",opts:["A four-day week shows promise but suits some jobs better than others","Everyone should stop working","Meetings are useless"],a:0,why:"Bài nêu hứa hẹn và giới hạn của tuần 4 ngày."},
{q:"Which sector finds the change difficult?",type:"mc",opts:["Hospitals and transport","Software design","Writing"],a:0,why:"Đoạn 2: hospitals, shops and transport operate seven days."}]},
{id:"b65-attention",level:"Band 6.5+",topic:"Công nghệ",title:"The Economics of Attention",scene:["👀","📱","🧠"],
paras:[
"Every time a person opens a social media app, a silent auction takes place. Advertisers compete for a few seconds of attention, and algorithms decide which posts, videos and advertisements are most likely to keep the user scrolling. In this economy, attention is the currency, and platforms are designed to collect as much of it as possible.",
"Defenders of the system argue that personalised content saves time and connects people with communities they would otherwise never find. Small businesses, they point out, can reach customers at a fraction of the cost of traditional advertising. For many users, the services are free precisely because attention can be sold.",
"Critics respond that the incentives are distorted. Content that provokes anger or anxiety tends to hold attention longer than calm, accurate information, so it is promoted more widely. Over time, this may shape public debate, reward outrage and make sustained concentration harder, particularly for teenagers whose habits are still forming.",
"Regulators in several countries are beginning to respond with transparency rules and limits on targeted advertising to children. Whether such measures can rebalance the market remains uncertain. What is clear is that attention is no longer merely a personal resource; it has become an economic one, and societies are only starting to decide how it should be governed. Until then, individuals must protect their own attention in an environment designed to capture it."],
summary:"Nền kinh tế chú ý: nền tảng bán sự chú ý của người dùng cho quảng cáo, tạo động lực lệch lạc; nhà quản lý bắt đầu can thiệp.",
vocab:[["auction","/ˈɔːkʃn/","cuộc đấu giá","A silent auction takes place."],["incentive","/ɪnˈsentɪv/","động lực, cơ chế khuyến khích","The incentives are distorted."],["provoke","/prəˈvəʊk/","kích động, gây ra","Content that provokes anger holds attention."],["sustained","/səˈsteɪnd/","kéo dài, bền bỉ","Sustained concentration becomes harder."]],
qs:[
{q:"In the attention economy, what is described as the currency?",type:"mc",opts:["Money","Attention","Data storage"],a:1,why:"Đoạn 1: attention is the currency."},
{q:"Defenders say small businesses benefit from cheaper advertising.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: reach customers at a fraction of the cost."},
{q:"Content that provokes anger or ___ tends to hold attention longer.",type:"fill",a:["anxiety"],why:"Đoạn 3: anger or anxiety."},
{q:"What is the main idea?",type:"mc",opts:["Platforms profit from attention, creating benefits and social risks that regulators are starting to address","Social media should be free for everyone","Teenagers dislike scrolling"],a:0,why:"Bài phân tích lợi ích, rủi ro và quản lý nền kinh tế chú ý."},
{q:"What are regulators beginning to introduce?",type:"mc",opts:["Bans on all advertising","Transparency rules and limits on ads to children","Free phones"],a:1,why:"Đoạn 4: transparency rules and limits on targeted advertising to children."}]},
{id:"b65-rewilding",level:"Band 6.5+",topic:"Môi trường",title:"Rewilding: Letting Nature Take the Lead",scene:["🦌","🌲","🌊"],
paras:[
"Rewilding is a conservation approach that seeks to restore ecosystems by reducing human control. Instead of managing every species, projects reintroduce key animals, reconnect fragmented habitats and then allow natural processes to unfold with minimal interference.",
"One famous example involved returning wolves to a national park where they had been absent for decades. The wolves changed the behaviour of deer, which stopped overgrazing riverbanks. Trees recovered, beavers returned, and even the course of rivers shifted as banks became more stable. A single predator had triggered a cascade of ecological change.",
"Supporters see rewilding as a cost-effective response to biodiversity loss and climate change, since recovering forests and wetlands store carbon. Opponents, however, raise practical concerns: farmers fear losses to predators, and communities may resist changes to landscapes they have managed for generations.",
"The debate is therefore not only ecological but social. Successful projects tend to involve local people from the beginning, compensate farmers for verified losses and set clear limits. Rewilding, its advocates conclude, is less about returning to an untouched past than about negotiating a future in which nature has room to function. That negotiation, rather than any single species, may be the real work of rewilding."],
summary:"Tái hoang dã khôi phục hệ sinh thái bằng cách giảm kiểm soát của con người, nhưng cần thỏa thuận xã hội với cộng đồng địa phương.",
vocab:[["restore","/rɪˈstɔː/","khôi phục","Restore ecosystems by reducing control."],["fragmented","/fræɡˈmentɪd/","bị chia cắt","Reconnect fragmented habitats."],["cascade","/kæˈskeɪd/","chuỗi tác động lan tỏa","A cascade of ecological change."],["compensate","/ˈkɒmpenseɪt/","bồi thường","Compensate farmers for verified losses."]],
qs:[
{q:"What does rewilding aim to do?",type:"mc",opts:["Manage every species closely","Restore ecosystems by reducing human control","Remove all predators"],a:1,why:"Đoạn 1: restore ecosystems by reducing human control."},
{q:"Returning wolves changed the behaviour of deer.",type:"mc",opts:["True","False","Not Given"],a:0,why:"Đoạn 2: wolves changed the behaviour of deer."},
{q:"Recovering forests and wetlands store ___.",type:"fill",a:["carbon"],why:"Đoạn 3: store carbon."},
{q:"What is the main idea?",type:"mc",opts:["Rewilding can restore nature but requires social agreement","Wolves should live in cities","Farmers oppose all conservation"],a:0,why:"Bài nêu hiệu quả sinh thái và tranh luận xã hội."},
{q:"Successful projects tend to…",type:"mc",opts:["Exclude local people","Involve local people and compensate farmers","Ignore clear limits"],a:1,why:"Đoạn 4: involve local people, compensate farmers."}]},
{id:"b65-language",level:"Band 6.5+",topic:"Văn hóa",title:"Language Loss and Cultural Memory",scene:["🗣️","📜","🌍"],
paras:[
"Linguists estimate that a language disappears somewhere in the world every few weeks. When the last speakers of a language die, far more than vocabulary is lost. Stories, place names, jokes and detailed knowledge of local plants and weather often exist only in that language.",
"Global languages such as English bring clear advantages: access to education, trade and scientific knowledge. Parents who encourage children to speak a dominant language are usually acting in their children's interest. Yet the shift can happen within a single generation, leaving grandparents unable to speak fully with their grandchildren.",
"Technology is now being used to record endangered languages before they vanish. Communities create digital archives of songs and oral histories, and some schools teach in two languages so that children gain both local identity and wider opportunities.",
"Preserving a language, researchers stress, does not mean isolating a community from change. It means giving speakers a genuine choice about which parts of their heritage to carry forward. A world with many languages, they argue, is a world with many ways of remembering. Each language saved is therefore also a library of human experience kept open."],
summary:"Ngôn ngữ biến mất kéo theo mất ký ức văn hóa; công nghệ lưu trữ và giáo dục song ngữ giúp bảo tồn mà không cô lập cộng đồng.",
vocab:[["disappear","/ˌdɪsəˈpɪə/","biến mất","A language disappears every few weeks."],["dominant","/ˈdɒmɪnənt/","chiếm ưu thế, thống trị","Children speak a dominant language."],["endangered","/ɪnˈdeɪndʒəd/","có nguy cơ biến mất","Record endangered languages."],["heritage","/ˈherɪtɪdʒ/","di sản","Parts of their heritage to carry forward."]],
qs:[
{q:"What is lost when a language disappears?",type:"mc",opts:["Only vocabulary","Stories, place names and local knowledge","Nothing important"],a:1,why:"Đoạn 1: stories, place names, jokes and local knowledge."},
{q:"Parents who favour a dominant language usually want to harm their children.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: acting in their children's interest."},
{q:"Communities create digital ___ of songs and oral histories.",type:"fill",a:["archives"],why:"Đoạn 3: digital archives of songs."},
{q:"What is the main idea?",type:"mc",opts:["Saving languages preserves cultural memory while allowing change","English should replace all languages","Grandparents should learn technology"],a:0,why:"Bài nhấn mạnh bảo tồn ngôn ngữ và quyền lựa chọn."},
{q:"Bilingual schools aim to give children…",type:"mc",opts:["Only local identity","Local identity and wider opportunities","No homework"],a:1,why:"Đoạn 3: both local identity and wider opportunities."}]},
{id:"b65-healthcare",level:"Band 6.5+",topic:"Sức khỏe",title:"Preventive Healthcare and Ageing Populations",scene:["🩺","👵","🥗"],
paras:[
"As populations age, healthcare systems face a difficult equation: more people living longer with chronic conditions, but budgets that cannot grow indefinitely. In response, many countries are shifting attention from treating illness to preventing it, through vaccination, screening and support for healthier daily habits.",
"The economic argument is strong. Treating advanced heart disease or diabetes is far more expensive than helping people control blood pressure, stop smoking or exercise regularly. Prevention also preserves independence, allowing older people to remain in their own homes rather than in hospital wards.",
"Yet prevention is not simply a matter of telling individuals to try harder. Neighbourhoods without safe pavements, affordable fresh food or clean air make healthy choices difficult. Effective programmes therefore combine medical advice with changes to the environment in which people live.",
"Critics warn that screening can also produce anxiety and unnecessary treatment when tests detect conditions that would never have caused harm. The challenge is to target prevention where evidence is strongest. Done well, it offers ageing societies something valuable: not merely longer lives, but healthier ones. Achieving that goal will require patience, funding and trust between communities and health services."],
summary:"Dân số già hóa thúc đẩy y tế dự phòng; hiệu quả nhất khi kết hợp tư vấn y tế với môi trường sống lành mạnh và sàng lọc có chọn lọc.",
vocab:[["chronic","/ˈkrɒnɪk/","mãn tính","Living longer with chronic conditions."],["screening","/ˈskriːnɪŋ/","sàng lọc bệnh","Vaccination, screening and healthier habits."],["independence","/ˌɪndɪˈpendəns/","sự độc lập, tự chủ","Prevention preserves independence."],["evidence","/ˈevɪdəns/","bằng chứng","Target prevention where evidence is strongest."]],
qs:[
{q:"Why are countries focusing more on prevention?",type:"mc",opts:["Hospitals are empty","Ageing populations and limited budgets","Illness has disappeared"],a:1,why:"Đoạn 1: more chronic conditions, budgets cannot grow indefinitely."},
{q:"Treating advanced disease is cheaper than prevention.",type:"mc",opts:["True","False","Not Given"],a:1,why:"Đoạn 2: far more expensive than prevention."},
{q:"Prevention allows older people to remain in their own ___ rather than hospital wards.",type:"fill",a:["homes"],why:"Đoạn 2: remain in their own homes."},
{q:"What is the main idea?",type:"mc",opts:["Preventive healthcare can help ageing societies if targeted well","Older people should avoid doctors","Screening is always harmful"],a:0,why:"Bài cân bằng lợi ích dự phòng và cảnh báo sàng lọc."},
{q:"Effective programmes combine medical advice with…",type:"mc",opts:["Higher prices","Changes to people's living environment","Less exercise"],a:1,why:"Đoạn 3: changes to the environment in which people live."}]}];

var ieltsState={tab:"listening",listenIdx:0,listenChecked:false,listenAnswers:{},listenPlaying:false,listenToken:0,
  speakTopic:0,speakPart:1,showSample:false,writeTask:1,writeIdx:0,writeText:"",readIdx:0,readChecked:false,readAnswers:{},
  timer:null,timerLeft:0,recUrl:"",
  newsLevel:"Tất cả",newsId:"",newsAnswers:{},newsChecked:false,newsVocab:-1,newsShowSummary:false,
  newsFinished:false,newsElapsed:0,newsRunning:false,newsInt:null,newsTtsToken:0,newsTtsPlaying:false};
function ieltsAward(key,msg){
  var d=ensureIelts();
  bump("ielts");
  if(!d.xpKeys[key]){d.xpKeys[key]=1;save();addXP(15,msg,{kind:"once",key:"ielts|"+key});}
  else toast(msg+" (bài này đã nhận XP rồi, luyện lại tính điểm thật +0 XP)");
}
function ieltsQuestionHtml(q,i,answers,checked,prefix){
  var val=answers[i];
  var head="<p style='margin:0 0 9px'><b>Câu "+(i+1)+".</b> "+esc(q.q)+"</p>";
  var body="";
  if(q.type==="fill"){
    var ok=checked&&ieltsFillOk(q,val);
    body="<input type='text' data-"+prefix+"-fill='"+i+"' value='"+esc(val||"")+"' placeholder='Điền từ…' autocomplete='off' style='max-width:320px'"+
      (checked?" class='"+(ok?"cloze-in ok":"cloze-in bad")+"' readonly":"")+">";
  }else{
    body="<div class='chips'>"+q.opts.map(function(o,j){
      var cls="chip"+(val===j?" active":"");
      var mark=checked?(j===q.a?" ✓":(val===j?" ✗":"")):"";
      return "<button class='"+cls+"' data-"+prefix+"-opt='"+i+":"+j+"'>"+esc(o)+mark+"</button>";
    }).join("")+"</div>";
  }
  var why=checked?"<p class='small' style='margin:9px 0 0'><b>Đáp án:</b> "+esc(q.type==="fill"?q.a[0]:q.opts[q.a])+" · <span class='muted'>"+esc(q.why)+"</span></p>":"";
  return "<div class='formula' style='margin-bottom:11px'>"+head+body+why+"</div>";
}
function ieltsFillOk(q,val){
  if(!val)return false;
  var user=dictUnits(val).map(function(u){return u.norm;}).join(" ");
  return q.a.some(function(a){return dictUnits(a).map(function(u){return u.norm;}).join(" ")===user;});
}
function ieltsScore(qs,answers){
  var correct=0;
  qs.forEach(function(q,i){
    if(q.type==="fill"){if(ieltsFillOk(q,answers[i]))correct++;}
    else if(answers[i]===q.a)correct++;
  });
  return{correct:correct,total:qs.length,pct:Math.round(correct/qs.length*100)};
}
function ieltsSaveErrors(kind,title,qs,answers){
  var wrong=[];
  qs.forEach(function(q,i){
    var ok=q.type==="fill"?ieltsFillOk(q,answers[i]):answers[i]===q.a;
    if(!ok)wrong.push("Câu "+(i+1)+": đáp án đúng “"+(q.type==="fill"?q.a[0]:q.opts[q.a])+"”");
  });
  if(!wrong.length){toast("Bài này không có lỗi nào để lưu 🎉");return;}
  var detail="IELTS "+kind+" — "+title+": "+wrong.join(" · ");
  if(S.errors.some(function(e){return e.detail===detail&&e.date===todayKey();})){toast("Lỗi này đã có trong Sổ lỗi hôm nay rồi.");return;}
  S.errors.unshift({id:Date.now()+Math.random(),type:kind==="Reading"?"Lỗi đọc hiểu":"Lỗi nghe",detail:detail,
    fix:"Làm lại bài này sau 2–3 ngày và nghe/đọc lại chỗ chứa đáp án.",date:todayKey()});
  save();toast("📌 Đã lưu lỗi vào Sổ lỗi.");
}
function ieltsListeningHtml(){
  var ex=IELTS_LISTENING[ieltsState.listenIdx];
  var parts=[1,2,3,4].map(function(p){
    return "<span class='small muted' style='font-weight:800'>Part "+p+":</span>"+
    IELTS_LISTENING.map(function(e,i){return e.part===p?
      "<button class='chip"+(i===ieltsState.listenIdx?" active":"")+"' data-ielts-listen='"+i+"'>"+esc(e.title)+"</button>":"";}).join("");
  }).join("");
  var sents=[];
  ex.script.forEach(function(line){
    splitSentences(line.replace(/^[^:]{1,20}:\s*/,"")).forEach(function(s){sents.push(s);});
  });
  return "<div class='card room-card' style='--rc:var(--sky);padding-top:30px'>"+
  "<span class='kicker'>IELTS Listening · Part "+ex.part+"</span>"+
  "<h3 style='font-size:26px;margin:6px 0 12px'>"+esc(ex.title)+"</h3>"+
  "<div class='chips' style='margin-bottom:14px'>"+parts+"</div>"+
  "<div class='row'><button class='btn primary' id='ieltsListenPlay'>"+(ieltsState.listenPlaying?"⏹ Dừng":"▶ Nghe bài")+"</button>"+
  "<span class='tag'>Giọng "+(ex.accent==="en-GB"?"Anh-Anh":ex.accent==="en-AU"?"Anh-Úc":"Anh-Mỹ")+"</span>"+
  "<span class='small muted'>Nghe 1 lần như thi thật, rồi trả lời.</span></div>"+
  "<div style='margin-top:16px'>"+ex.qs.map(function(q,i){
    return ieltsQuestionHtml(q,i,ieltsState.listenAnswers,ieltsState.listenChecked,"ieltsl");
  }).join("")+"</div>"+
  "<div class='row'><button class='btn terra' id='ieltsListenCheck'>✓ Kiểm tra</button>"+
  (ieltsState.listenChecked?"<button class='btn' id='ieltsListenErrors'>📌 Lưu lỗi vào Sổ lỗi</button>":"")+"</div>"+
  (ieltsState.listenChecked?"<div id='ieltsListenResult'></div>"+
  "<hr class='rule'><span class='kicker'>Transcript</span><div class='grid' style='gap:8px;margin-top:12px'>"+
  ex.script.map(function(line){return "<p style='margin:0'>"+esc(line)+"</p>";}).join("")+"</div>"+
  "<p class='small muted' style='margin:14px 0 8px'><b>Luyện tiếp từng câu:</b></p><div class='grid' style='gap:8px'>"+
  sents.map(function(s,i){
    return "<div class='hist-row'><span class='hist-sent'>"+esc(s)+"</span>"+
    "<button class='btn small' data-ielts-sent-dict='"+i+"'>✏️ Dictation</button>"+
    "<button class='btn small' data-ielts-sent-shadow='"+i+"'>🎙 Shadowing</button></div>";
  }).join("")+"</div>":"")+
  "</div>";
}
function ieltsSpeakingHtml(){
  var t=IELTS_SPEAKING[ieltsState.speakTopic];
  var part=ieltsState.speakPart;
  var body="";
  if(part===1){
    body=t.p1.map(function(q){return "<div class='formula' style='margin-bottom:10px'><b>"+esc(q)+"</b>"+
      "<div class='row' style='margin-top:9px'><button class='btn small' data-speak-q='"+esc(q)+"'>🔊 Nghe câu hỏi</button></div></div>";}).join("");
  }else if(part===2){
    body="<div class='formula'><span class='f'>CUE CARD</span><p class='serif' style='font-size:20px;font-weight:700;margin:4px 0'>"+esc(t.p2.cue)+"</p>"+
    "<p class='small muted' style='margin:6px 0'>You should say: "+t.p2.points.map(esc).join(" · ")+"</p></div>"+
    "<div class='big-timer' id='ieltsClock' style='margin-top:16px'>"+(ieltsState.timerLeft>0?Math.floor(ieltsState.timerLeft/60)+":"+String(ieltsState.timerLeft%60).padStart(2,"0"):"--:--")+"</div>"+
    "<div class='row' style='justify-content:center;margin-top:10px'><button class='btn ice' id='ieltsPrep'>⏱ Chuẩn bị 1 phút</button>"+
    "<button class='btn terra' id='ieltsTalk'>🎤 Nói 2 phút</button><button class='btn' id='ieltsTimerStop'>⏹ Dừng</button></div>"+
    "<div class='row' style='margin-top:14px'><button class='btn' id='ieltsShowSample'>"+(ieltsState.showSample?"🙈 Ẩn bài mẫu":"👀 Bài mẫu Band 6.5–7.0")+"</button>"+
    "<button class='btn ice' id='ieltsShadowSample'>🎙 Shadow cả đoạn mẫu</button></div>"+
    (ieltsState.showSample?"<div class='ans'>"+t.p2.sample.map(function(s,i){
      return "<p style='margin:0 0 8px'>"+esc(s)+" <button class='btn small' data-sample-sent='"+i+"'>🎙</button></p>";
    }).join("")+"</div>":"");
  }else{
    body=t.p3.map(function(q){return "<div class='formula' style='margin-bottom:10px'><b>"+esc(q)+"</b>"+
      "<div class='row' style='margin-top:9px'><button class='btn small' data-speak-q='"+esc(q)+"'>🔊 Nghe câu hỏi</button></div></div>";}).join("");
  }
  return "<div class='card room-card' style='--rc:var(--sage);padding-top:30px'>"+
  "<span class='kicker'>IELTS Speaking · Part "+part+"</span>"+
  "<h3 style='font-size:26px;margin:6px 0 12px'>"+esc(t.name)+"</h3>"+
  "<div class='chips' style='margin-bottom:10px'>"+IELTS_SPEAKING.map(function(x,i){
    return "<button class='chip"+(i===ieltsState.speakTopic?" active":"")+"' data-ielts-topic='"+i+"'>"+esc(x.name)+"</button>";
  }).join("")+"</div>"+
  "<div class='chips' style='margin-bottom:16px'>"+[1,2,3].map(function(p){
    return "<button class='chip"+(p===part?" active":"")+"' data-ielts-spart='"+p+"'>Part "+p+"</button>";
  }).join("")+"</div>"+body+
  "<hr class='rule'><span class='kicker'>Từ vựng chủ đề · bấm để lưu</span>"+
  "<div class='chips' style='margin-top:12px'>"+t.vocab.map(function(v,i){
    return "<button class='chip' data-ielts-vocab='"+i+"'>"+chipThumb(v[0],v[1])+esc(v[0])+" · "+esc(v[1])+"</button>";
  }).join("")+"</div>"+
  "<div class='row' style='margin-top:16px'><button class='btn terra' id='ieltsRec'>🎙 Ghi âm câu trả lời</button></div>"+
  "<audio id='ieltsAudio' controls style='display:"+(ieltsState.recUrl?"block":"none")+"'"+(ieltsState.recUrl?" src='"+ieltsState.recUrl+"'":"")+"></audio>"+
  "</div>";
}
function ieltsWritingHtml(){
  var list=ieltsState.writeTask===1?IELTS_WRITING.task1:IELTS_WRITING.task2;
  if(ieltsState.writeIdx>=list.length)ieltsState.writeIdx=0;
  var item=list[ieltsState.writeIdx];
  var words=ieltsState.writeText.trim()?ieltsState.writeText.trim().split(/\s+/).length:0;
  var target=ieltsState.writeTask===1?150:250;
  var dailyTask=ensureDailyPlan().ielts;
  var dailyTarget=(dailyTask&&dailyTask.skill==="writing"&&dailyTask.task===ieltsState.writeTask&&dailyTask.idx===ieltsState.writeIdx)?dailyTask.targetWords:ieltsWritingTarget(ieltsState.writeTask);
  var isDailyWriting=!!(dailyTask&&dailyTask.skill==="writing"&&dailyTask.task===ieltsState.writeTask&&dailyTask.idx===ieltsState.writeIdx);
  return "<div class='card room-card' style='--rc:var(--pink);padding-top:30px'>"+
  "<span class='kicker'>IELTS Writing · Task "+ieltsState.writeTask+"</span>"+
  "<h3 style='font-size:26px;margin:6px 0 12px'>"+esc(item.title)+"</h3>"+
  "<div class='chips' style='margin-bottom:10px'>"+
  "<button class='chip"+(ieltsState.writeTask===1?" active":"")+"' data-ielts-wtask='1'>Task 1</button>"+
  "<button class='chip"+(ieltsState.writeTask===2?" active":"")+"' data-ielts-wtask='2'>Task 2</button></div>"+
  "<div class='chips' style='margin-bottom:16px'>"+list.map(function(x,i){
    return "<button class='chip"+(i===ieltsState.writeIdx?" active":"")+"' data-ielts-write='"+i+"'>"+esc(x.title)+"</button>";
  }).join("")+"</div>"+
  "<div class='formula'><span class='f'>ĐỀ BÀI</span><p style='font-size:17px;font-weight:600;margin:4px 0'>"+esc(item.prompt)+"</p></div>"+
  "<label class='f'>Dàn ý ngắn</label><ul style='margin:0;padding-left:20px'>"+
  item.outline.map(function(o){return "<li>"+esc(o)+"</li>";}).join("")+"</ul>"+
  "<label class='f'>Từ vựng chủ đề · bấm để lưu</label><div class='chips'>"+
  item.vocab.map(function(v,i){return "<button class='chip' data-ielts-wvocab='"+i+"'>"+chipThumb(v[0],v[1])+esc(v[0])+" · "+esc(v[1])+"</button>";}).join("")+"</div>"+
  "<label class='f' for='ieltsEssay'>Bài viết của bạn ("+(isDailyWriting?"nhiệm vụ hôm nay: viết ít nhất "+dailyTarget+" từ · ":"mục tiêu nhiệm vụ IELTS: ít nhất "+dailyTarget+" từ · ")+"chuẩn thi "+target+" từ)</label>"+
  "<textarea id='ieltsEssay' rows='10' placeholder='Viết bài tại đây…'>"+esc(ieltsState.writeText)+"</textarea>"+
  "<div class='spread' style='margin-top:10px'><span class='mono small' id='ieltsWordCount'>"+words+" từ / "+dailyTarget+" nhiệm vụ · chuẩn thi "+target+"</span></div>"+
  "<div class='row' style='margin-top:12px'><button class='btn gemini' id='ieltsGemini'>✨ Gemini chấm</button>"+
  "<button class='btn primary' id='ieltsSaveWriting'>💾 Lưu bài viết</button></div></div>";
}

/* ----- Đọc báo tiếng Anh: thư viện + phòng đọc ----- */
function newsWords(a){return a.paras.join(" ").split(/\s+/).filter(Boolean).length;}
function newsEstMin(a){
  var wpm=a.level==="A1"?55:a.level==="A2"?70:a.level==="B1"?90:a.level==="B2"?110:130;
  return Math.max(1,Math.round(newsWords(a)/wpm));
}
function newsById(id){return NEWS_ARTICLES.filter(function(a){return a.id===id;})[0]||null;}
function newsDoneCount(level){
  var d=ensureIelts().news;
  return NEWS_ARTICLES.filter(function(a){return a.level===level&&d.done[a.id];}).length;
}
function newsRecentDetailed(){
  var d=ensureIelts().news;
  if(d.scoreLog&&d.scoreLog.length){
    return d.scoreLog.slice(-3).reverse().map(function(x){
      return{pct:x.pct,level:x.level||(newsById(x.id)||{}).level||"B1"};
    });
  }
  return Object.keys(d.readDates||{})
    .filter(function(id){return typeof d.best[id]==="number";})
    .sort(function(x,y){return d.readDates[y]<d.readDates[x]?-1:1;})
    .slice(0,3).map(function(id){
      return{pct:d.best[id],level:(newsById(id)||{}).level||"B1"};
    });
}
function newsRecentScores(){
  return newsRecentDetailed().map(function(x){return x.pct;});
}
function suggestedNewsLevel(){
  /* Đã thi THPT nên bài báo hằng ngày mặc định B1 (250–400 từ, có từ khó B1).
     A1/A2 chỉ là mức dễ tùy chọn, không giao hằng ngày: điểm thấp liên tục
     (2 bài gần nhất dưới 50%) mới hạ xuống A2, điểm cao ổn định tăng B2. */
  var b1=NEWS_LEVELS.indexOf("B1"),a2=NEWS_LEVELS.indexOf("A2");
  var recent=newsRecentDetailed();
  if(!recent.length)return{level:"B1",reason:"mức B1 vừa tầm, bài dài 250–400 từ"};
  var lastIdx=NEWS_LEVELS.indexOf(recent[0].level);
  if(lastIdx<0)lastIdx=b1;
  var avg=recent.reduce(function(s,x){return s+x.pct;},0)/recent.length;
  var lowStreak=recent.length>=2&&recent[0].pct<50&&recent[1].pct<50;
  var highStreak=recent.length>=2&&avg>=80&&recent.every(function(x){return x.pct>=75;});
  if(lowStreak){
    var down=Math.max(a2,lastIdx-1);
    return{level:NEWS_LEVELS[down],
      reason:"2 bài gần nhất điểm thấp ("+recent[1].pct+"%, "+recent[0].pct+"%) nên hạ xuống "+NEWS_LEVELS[down]+" vài hôm cho vừa sức"};
  }
  if(highStreak){
    var up=lastIdx<b1?b1:Math.min(NEWS_LEVELS.length-1,lastIdx+1);
    return{level:NEWS_LEVELS[up],
      reason:"điểm đọc gần đây cao ổn định (TB "+Math.round(avg)+"%) nên tăng lên "+NEWS_LEVELS[up]};
  }
  var stay=Math.max(b1,lastIdx);
  return{level:NEWS_LEVELS[stay],
    reason:"mức "+NEWS_LEVELS[stay]+" vừa sức với điểm đọc gần đây (TB "+Math.round(avg)+"%)"};
}
function suggestedNewsArticle(){
  var d=ensureIelts().news;
  var start=NEWS_LEVELS.indexOf(suggestedNewsLevel().level);
  for(var i=start;i<NEWS_LEVELS.length;i++){
    var list=NEWS_ARTICLES.filter(function(a){return a.level===NEWS_LEVELS[i]&&!d.done[a.id];})
      .sort(function(x,y){return newsWords(x)-newsWords(y);});
    if(list.length)return list[0]; /* bài ngắn nhất chưa đọc ở mức vừa sức */
  }
  for(var j=start-1;j>=0;j--){
    var lower=NEWS_ARTICLES.filter(function(a){return a.level===NEWS_LEVELS[j]&&!d.done[a.id];})
      .sort(function(x,y){return newsWords(x)-newsWords(y);});
    if(lower.length)return lower[0];
  }
  /* đã đọc hết: ôn lại bài điểm thấp nhất */
  return NEWS_ARTICLES.slice().sort(function(x,y){
    return (typeof d.best[x.id]==="number"?d.best[x.id]:100)-(typeof d.best[y.id]==="number"?d.best[y.id]:100);
  })[0];
}
function suggestedNewsReason(){
  var sl=suggestedNewsLevel();
  return "Mức "+sl.level+" vừa sức ("+sl.reason+") · hiểu khoảng 70% là vừa";
}
function newsReadToday(){
  var d=ensureIelts().news,t=todayKey();
  return Object.keys(d.readDates).some(function(id){return d.readDates[id]===t;});
}
function openNewsArticle(id){
  ieltsState.tab="reading";
  ieltsState.newsId=id;
  ieltsState.newsAnswers={};ieltsState.newsChecked=false;ieltsState.newsVocab=-1;
  ieltsState.newsShowSummary=false;ieltsState.newsFinished=!!ensureIelts().news.done[id];
  newsTimerStop();ieltsState.newsElapsed=0;
  ieltsState.newsTtsToken++;ieltsState.newsTtsPlaying=false;
  if("speechSynthesis" in window)speechSynthesis.cancel();
}
function openNewsFromHome(id){
  openNewsArticle(id);
  go("ielts");
  setTimeout(function(){
    var el=$("newsReader");
    if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
  },90);
}
function newsTimerStop(){
  if(ieltsState.newsInt)clearInterval(ieltsState.newsInt);
  ieltsState.newsInt=null;ieltsState.newsRunning=false;
}
function newsClockText(sec){
  return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");
}
function newsWpm(a){
  if(ieltsState.newsElapsed<5)return 0;
  return Math.round(newsWords(a)/(ieltsState.newsElapsed/60));
}
function newsParaHtml(a,para){
  var phrases=a.vocab.map(function(v,i){return{w:v[0],i:i};})
    .sort(function(x,y){return y.w.length-x.w.length;});
  var out=esc(para);
  phrases.forEach(function(ph){
    var re=new RegExp("\\b("+ph.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?:s|es|d|ed|ing)?)\\b","gi");
    out=out.replace(re,function(m){
      return "<button type='button' class='news-word' data-news-word='"+ph.i+"' title='Xem nghĩa'>"+m+"</button>";
    });
  });
  return "<p>"+out+"</p>";
}
function newsLibraryHtml(){
  var d=ensureIelts().news;
  var levels=["Tất cả"].concat(NEWS_LEVELS);
  var list=NEWS_ARTICLES.filter(function(a){
    return ieltsState.newsLevel==="Tất cả"||a.level===ieltsState.newsLevel;
  });
  var prog=NEWS_LEVELS.map(function(lv){
    var total=NEWS_ARTICLES.filter(function(a){return a.level===lv;}).length;
    var done=newsDoneCount(lv),pct=Math.round(done/total*100);
    return "<div class='np'><b>"+esc(lv)+"</b> <span class='small muted'>"+done+"/"+total+" bài đã đọc</span>"+
    "<span class='bar green' style='display:block;margin-top:8px'><i style='width:"+pct+"%'></i></span></div>";
  }).join("");
  var cards=list.map(function(a){
    var done=!!d.done[a.id],best=d.best[a.id];
    return "<button class='news-card"+(ieltsState.newsId===a.id?" open":"")+"' data-news-open='"+a.id+"'>"+
    vocabScene({id:"news-"+a.id,word:a.title,meaning:"",topic:"IELTS",photoKey:NEWS_PHOTOS[a.id]||"",hasImg:false},"md","Ảnh minh họa bài đọc: "+a.title)+
    "<span class='news-meta'><span>"+esc(a.level)+"</span><span>"+esc(a.topic)+"</span>"+
    "<span>"+newsWords(a)+" từ · ~"+newsEstMin(a)+" phút</span>"+
    (done?"<span class='done-tag'>✓ Đã đọc"+(typeof best==="number"?" · "+best+"%":"")+"</span>":"")+"</span>"+
    "<h4>"+esc(a.title)+"</h4>"+
    "<span class='small muted' style='font-weight:700'>"+(done?"Đọc lại / làm lại câu hỏi →":"Mở bài đọc →")+"</span></button>";
  }).join("");
  return "<div class='card room-card' id='newsLibrary' style='--rc:var(--teal);padding-top:30px;margin-bottom:16px'>"+
  "<span class='kicker'>📰 Đọc báo tiếng Anh</span>"+
  "<h3 style='font-size:27px;margin:7px 0 6px'>Thư viện bài đọc · hằng ngày B1 → Band 6.5+</h3>"+
  "<p class='small muted' style='margin:0;font-weight:600'>"+NEWS_ARTICLES.length+" bài tự soạn theo trình độ. <b>Nhiệm vụ báo hằng ngày mặc định là bài B1 dài 250–400 từ</b>, nhiều đoạn, có từ/cụm khó B1 tô nổi bật để bấm tra nghĩa, IPA và lưu vào Kho từ. Điểm thấp liên tục mới hạ xuống A2, điểm cao ổn định sẽ tăng B2; A1/A2 là mức dễ tùy chọn khi muốn đọc nhẹ. <b>Hiểu khoảng 70% là vừa sức</b>, tóm tắt tiếng Việt mở sau khi đọc xong.</p>"+
  "<div class='news-prog'>"+prog+"</div>"+
  "<div class='chips' style='margin-top:15px'>"+levels.map(function(lv){
    return "<button class='chip"+(ieltsState.newsLevel===lv?" active":"")+"' data-news-level='"+esc(lv)+"'>"+esc(lv)+"</button>";
  }).join("")+"</div>"+
  "<div class='news-grid'>"+cards+"</div>"+
  "<hr class='rule'><span class='kicker'>Đọc thêm miễn phí bên ngoài</span>"+
  "<div class='ext-links'>"+
  "<a class='btn small ice' href='https://www.bbc.co.uk/learningenglish' target='_blank' rel='noopener'>BBC Learning English ↗</a>"+
  "<a class='btn small ice' href='https://learningenglish.voanews.com' target='_blank' rel='noopener'>VOA Learning English ↗</a>"+
  "<a class='btn small ice' href='https://breakingnewsenglish.com' target='_blank' rel='noopener'>Breaking News English ↗</a>"+
  "</div></div>";
}
function newsReaderHtml(){
  var a=newsById(ieltsState.newsId);
  if(!a)return "";
  var d=ensureIelts().news,done=!!d.done[a.id];
  var vocabPanel="";
  if(ieltsState.newsVocab>=0&&a.vocab[ieltsState.newsVocab]){
    var v=a.vocab[ieltsState.newsVocab];
    vocabPanel="<div class='news-vocab-panel'><div class='spread'><div style='display:flex;gap:12px;align-items:center;min-width:0'>"+
    vocabScene({id:"nv",word:v[0],meaning:v[2],topic:"IELTS",photoKey:suggestPhoto(v[0],v[2]),hasImg:false},"xs")+
    "<div><b class='serif' style='font-size:22px'>"+esc(v[0])+"</b> <span class='mono small muted'>"+esc(v[1])+"</span><br>"+
    "<span style='font-weight:800'>"+esc(v[2])+"</span><br><span class='small muted'>"+esc(v[3])+"</span></div></div>"+
    "<span class='row'><button class='btn small ice' id='newsVocabSay'>🔊 Phát âm</button>"+
    "<button class='btn small green' id='newsVocabSave'>+ Lưu vào Kho từ kèm hình</button></span></div></div>";
  }
  var summaryHtml=ieltsState.newsFinished
    ?"<div class='row' style='margin-top:13px'><button class='btn small' id='newsSummaryBtn'>"+(ieltsState.newsShowSummary?"🙈 Ẩn tóm tắt tiếng Việt":"👀 Xem tóm tắt tiếng Việt")+"</button></div>"+
      (ieltsState.newsShowSummary?"<div class='ans'><span class='kicker'>Tóm tắt tiếng Việt</span><p style='margin:8px 0 0;font-weight:600'>"+esc(a.summary)+"</p></div>":"")
    :"<p class='small muted' style='margin:13px 0 0;font-weight:700'>🔒 Tóm tắt tiếng Việt sẽ mở sau khi bạn bấm “Tôi đã đọc xong”.</p>";
  return "<div class='card room-card' id='newsReader' style='--rc:var(--mustard);padding-top:30px;margin-bottom:16px'>"+
  "<div class='spread'><span class='kicker'>📰 "+esc(a.level)+" · "+esc(a.topic)+"</span>"+
  (done?"<span class='tag' style='background:var(--sage-soft)'>✓ Đã đọc"+(typeof d.best[a.id]==="number"?" · điểm cao nhất "+d.best[a.id]+"%":"")+"</span>":"")+"</div>"+
  "<h3 style='font-size:clamp(25px,4.6vw,34px);margin:9px 0 12px'>"+esc(a.title)+"</h3>"+
  vocabScene({id:"news-"+a.id,word:a.title,meaning:"",topic:"IELTS",photoKey:NEWS_PHOTOS[a.id]||"",hasImg:false},"md","Ảnh minh họa bài đọc: "+a.title)+
  "<p class='small' style='margin:10px 0 0;font-weight:700'>💡 Hiểu khoảng 70% là vừa sức — bấm từ nổi bật để tra nghĩa, nghe TTS khi cần, tóm tắt tiếng Việt mở sau khi bạn đọc xong.</p>"+
  "<div class='news-meta' style='margin-top:12px'><span>"+newsWords(a)+" từ</span><span>Đọc ước tính ~"+newsEstMin(a)+" phút</span><span>"+a.qs.length+" câu hỏi</span></div>"+
  "<div class='news-timer'><span class='news-clock' id='newsClock'>"+newsClockText(ieltsState.newsElapsed)+"</span>"+
  "<span class='small' style='font-weight:800'>Tốc độ: <span id='newsWpm'>"+(newsWpm(a)?newsWpm(a)+" từ/phút":"— từ/phút")+"</span></span>"+
  "<button class='btn small terra' id='newsTimerBtn'>"+(ieltsState.newsRunning?"⏸ Tạm dừng":ieltsState.newsElapsed?"▶ Đọc tiếp":"▶ Bắt đầu đọc tính giờ")+"</button>"+
  "<button class='btn small' id='newsTimerReset'>↺ Đặt lại</button>"+
  "<button class='btn small green' id='newsFinish'>✓ Tôi đã đọc xong</button></div>"+
  "<div class='row'><button class='btn small ice' id='newsTtsUS'>🔊 Nghe bài · US</button>"+
  "<button class='btn small ice' id='newsTtsUK'>🔊 Nghe bài · UK</button>"+
  (ieltsState.newsTtsPlaying?"<button class='btn small terra' id='newsTtsStop'>⏹ Dừng nghe</button>":"")+
  "<button class='btn small' id='newsShadow'>🎙️ Shadowing từng câu</button></div>"+
  "<label class='f'>Từ/cụm khó nổi bật · bấm để tra nghĩa, IPA, lưu vào Kho từ</label>"+
  "<div class='chips'>"+a.vocab.map(function(v,i){
    return "<button class='chip"+(ieltsState.newsVocab===i?" active":"")+"' data-news-vocab='"+i+"'>"+chipThumb(v[0],v[2])+esc(v[0])+"</button>";
  }).join("")+"</div>"+vocabPanel+
  "<hr class='rule'><div class='news-reader-text'>"+a.paras.map(function(p){return newsParaHtml(a,p);}).join("")+"</div>"+
  summaryHtml+
  "<hr class='rule'><span class='kicker'>Câu hỏi hiểu bài</span>"+
  "<h4 class='serif' style='font-size:22px;margin:8px 0 13px'>Trắc nghiệm · True/False/Not Given · Điền từ · Ý chính · Từ vựng trong ngữ cảnh</h4>"+
  a.qs.map(function(q,i){return ieltsQuestionHtml(q,i,ieltsState.newsAnswers,ieltsState.newsChecked,"news");}).join("")+
  "<div class='row'><button class='btn terra' id='newsCheck'>✓ Chấm điểm</button>"+
  (ieltsState.newsChecked?"<button class='btn' id='newsErrors'>📌 Lưu lỗi vào Sổ lỗi</button><span id='newsResult'></span>":"")+
  "<button class='btn' id='newsMarkRead'>"+(done?"✓ Đã đánh dấu đã đọc":"Đánh dấu đã đọc")+"</button></div></div>";
}
function newsMarkRead(a,awardMsg){
  var d=ensureIelts().news;
  var first=!d.done[a.id];
  d.done[a.id]=1;d.readDates[a.id]=todayKey();save();
  try{recordIeltsCompletion("reading","news:"+a.id,"IELTS Reading · "+a.level+" · "+a.title);}catch(e){}
  var totalLv=NEWS_ARTICLES.filter(function(x){return x.level===a.level;}).length;
  var bundles={"B1":[["s1-news-a2",4],["s2-news-b1",totalLv]],
    "B2":[["s3-news-b2",totalLv]],"Band 6.5+":[["s3-news-b65",totalLv]]}[a.level]||[];
  bundles.forEach(function(b){
    if(newsDoneCount(a.level)>=Math.min(b[1],totalLv))ieltsMarkDone(b[0],true);
  });
  return first;
}
function showNewsResult(award){
  var a=newsById(ieltsState.newsId);if(!a)return;
  var sc=ieltsScore(a.qs,ieltsState.newsAnswers);
  var d=ensureIelts().news;
  if(typeof d.best[a.id]!=="number"||sc.pct>d.best[a.id])d.best[a.id]=sc.pct;
  if(!Array.isArray(d.scoreLog))d.scoreLog=[];
  var lastLog=d.scoreLog[d.scoreLog.length-1];
  if(!lastLog||lastLog.id!==a.id||lastLog.date!==todayKey()||lastLog.pct!==sc.pct){
    d.scoreLog.push({id:a.id,level:a.level,pct:sc.pct,date:todayKey()});
    if(d.scoreLog.length>60)d.scoreLog=d.scoreLog.slice(-60);
  }
  save();
  var el=$("newsResult");
  if(el)el.innerHTML="<span class='dict-pct "+(sc.pct>=75?"good":sc.pct>=50?"mid":"low")+"' style='font-size:24px'>"+sc.correct+"/"+sc.total+" · "+sc.pct+"%</span>";
  if(award){
    if(sc.pct>=50)ieltsAward("news|"+a.id,"📰 Đọc báo "+a.level+": "+sc.correct+"/"+sc.total+" câu đúng!");
    else{bump("ielts");toast("Đã chấm bài đọc: "+sc.correct+"/"+sc.total+". Đọc lại đoạn chứa đáp án rồi thử lại nhé!");}
  }
}
function ieltsReadingHtml(){
  var ex=IELTS_READING[ieltsState.readIdx];
  return newsLibraryHtml()+newsReaderHtml()+
  "<div class='card room-card' style='--rc:var(--teal);padding-top:30px'>"+
  "<span class='kicker'>IELTS Reading · Đoạn luyện thi</span>"+
  "<h3 style='font-size:26px;margin:6px 0 12px'>"+esc(ex.title)+"</h3>"+
  "<div class='chips' style='margin-bottom:16px'>"+IELTS_READING.map(function(x,i){
    return "<button class='chip"+(i===ieltsState.readIdx?" active":"")+"' data-ielts-read='"+i+"'>"+esc(x.title)+"</button>";
  }).join("")+"</div>"+
  ex.passage.map(function(p){return "<p class='serif' style='font-size:17px;line-height:1.8;margin:0 0 14px'>"+esc(p)+"</p>";}).join("")+
  "<hr class='rule'>"+
  ex.qs.map(function(q,i){return ieltsQuestionHtml(q,i,ieltsState.readAnswers,ieltsState.readChecked,"ieltsr");}).join("")+
  "<div class='row'><button class='btn terra' id='ieltsReadCheck'>✓ Kiểm tra</button>"+
  (ieltsState.readChecked?"<button class='btn' id='ieltsReadErrors'>📌 Lưu lỗi vào Sổ lỗi</button><span id='ieltsReadResult'></span>":"")+"</div></div>";
}
/* ----- Lộ trình IELTS: 3 giai đoạn × 4 kỹ năng, từ cơ bản đi lên ----- */
var IELTS_SKILLS=[
{id:"listening",name:"🎧 Listening",color:"#3E9BD6"},
{id:"reading",name:"📖 Reading",color:"#1FA8A0"},
{id:"writing",name:"✍️ Writing",color:"#F27AA5"},
{id:"speaking",name:"🎤 Speaking",color:"#4CAF6D"}];
var IELTS_STAGES=[
{n:1,name:"Nền tảng",lv:"A2–B1",color:"#4CAF6D",desc:"Từ vựng/collocation · nghe câu ngắn · Speaking Part 1 · đoạn viết ngắn"},
{n:2,name:"Tăng tốc",lv:"B1–B2",color:"#F5A301",desc:"Listening Part 1–2 · Reading đoạn ngắn · Writing Task 2 dàn ý · Speaking Part 2"},
{n:3,name:"Về đích",lv:"Band 6.5+",color:"#E07A4A",desc:"Listening Part 3–4 · Đọc báo B2 → Band 6.5+ · Reading đủ dạng · Writing Task 1+2 trọn bài · Speaking Part 3 · luyện đề theo thời gian"}];
function ieltsShortTitle(t){return String(t).replace(/^[^:]+:\s*/,"");}
function ieltsRoadmapItems(){
  var items=[];
  function add(id,stage,skill,title,act){items.push({id:id,stage:stage,skill:skill,title:title,act:act});}
  /* Giai đoạn 1 · Nền tảng A2–B1 */
  add("s1-dict",1,"listening","Dictation câu ngắn",{page:"listen",anchor:"dictRoom"});
  add("s1-shadow",1,"listening","Shadowing từng câu",{page:"listen",anchor:"dictRoom"});
  add("s1-vocab",1,"reading","Từ vựng & collocation",{page:"flash"});
  add("s1-news-a2",1,"reading","📰 Đọc báo B1 · 4 bài đầu",{tab:"reading",newsLevel:"B1"});
  add("s1-write",1,"writing","Đoạn viết ngắn",{tab:"writing",task:2,idx:0});
  IELTS_SPEAKING.forEach(function(t,i){add("s1-sp1-"+i,1,"speaking","Part 1 · "+t.name,{tab:"speaking",topic:i,part:1});});
  /* Giai đoạn 2 · Tăng tốc B1–B2 */
  IELTS_LISTENING.forEach(function(ex,i){if(ex.part<=2)add("l-"+i,2,"listening","Part "+ex.part+" · "+ex.title,{tab:"listening",idx:i});});
  IELTS_READING.forEach(function(ex,i){add("r-"+i,2,"reading",ex.title,{tab:"reading",idx:i});});
  add("s2-news-b1",2,"reading","📰 Đọc báo B1 · đủ 8 bài",{tab:"reading",newsLevel:"B1"});
  IELTS_WRITING.task2.forEach(function(x,i){add("w2o-"+i,2,"writing","Dàn ý Task 2 · "+ieltsShortTitle(x.title),{tab:"writing",task:2,idx:i});});
  IELTS_SPEAKING.forEach(function(t,i){add("s2-sp2-"+i,2,"speaking","Part 2 · "+t.name,{tab:"speaking",topic:i,part:2});});
  /* Giai đoạn 3 · Về đích Band 6.5+ */
  IELTS_LISTENING.forEach(function(ex,i){if(ex.part>=3)add("l-"+i,3,"listening","Part "+ex.part+" · "+ex.title,{tab:"listening",idx:i});});
  add("cam-timed",3,"listening","Luyện đề Cambridge theo thời gian",{anchor:"camShelf"});
  add("r-timed",3,"reading","Reading bấm giờ · đủ dạng câu hỏi",{tab:"reading",idx:0});
  add("s3-news-b2",3,"reading","📰 Đọc báo B2 · 4 bài",{tab:"reading",newsLevel:"B2"});
  add("s3-news-b65",3,"reading","📰 Đọc báo Band 6.5+ · 4 bài",{tab:"reading",newsLevel:"Band 6.5+"});
  IELTS_WRITING.task1.forEach(function(x,i){add("w1-"+i,3,"writing","Task 1 · "+ieltsShortTitle(x.title),{tab:"writing",task:1,idx:i});});
  IELTS_WRITING.task2.forEach(function(x,i){add("w2-"+i,3,"writing","Viết trọn bài Task 2 · "+ieltsShortTitle(x.title),{tab:"writing",task:2,idx:i});});
  IELTS_SPEAKING.forEach(function(t,i){add("s3-sp3-"+i,3,"speaking","Part 3 · "+t.name,{tab:"speaking",topic:i,part:3});});
  return items;
}
function ieltsItemDone(id){return !!ensureIelts().done[id];}
function ieltsMarkDone(id,on){
  var d=ensureIelts();
  if(on)d.done[id]=1;else delete d.done[id];
  save();
}
function ieltsSkillName(id){
  var f=IELTS_SKILLS.filter(function(x){return x.id===id;})[0];
  return f?f.name:id;
}
function ieltsNextItem(){
  var items=ieltsRoadmapItems(),pos={};
  items.forEach(function(it){
    var k=it.stage+"|"+it.skill;
    it._pos=pos[k]||0;pos[k]=(pos[k]||0)+1;
    it._skillIdx=IELTS_SKILLS.map(function(x){return x.id;}).indexOf(it.skill);
  });
  var open=items.filter(function(it){
    if(!swUnlocked()&&(it.skill==="speaking"||it.skill==="writing"))return false;
    return !ieltsItemDone(it.id);
  });
  if(!open.length)return null;
  open.sort(function(a,b){
    return a.stage-b.stage||a._pos-b._pos||a._skillIdx-b._skillIdx;
  });
  return open[0];
}
function ieltsRoadmapHtml(){
  var items=ieltsRoadmapItems(),next=ieltsNextItem();
  var daily=ensureDailyPlan().ielts,dailyDone=dailyEffective().ielts;
  var today=
    "<div class='card room-card' style='--rc:var(--mustard);margin-bottom:16px;padding-top:30px'><div class='today-card'>"+
    "<div class='tinfo'><span class='kicker'>🎯 Nhiệm vụ IELTS hôm nay · Kỳ "+semesterInfo().sem+(swUnlocked()?" · luân phiên Listening/Speaking/Writing":" · giai đoạn nền A2: luân phiên Listening/Reading")+"</span>"+
    "<h3 style='font-size:24px;margin:8px 0 4px'>"+esc(daily.title)+"</h3>"+
    "<p class='small muted' style='margin:0'>"+esc(daily.sub)+" · "+(dailyDone?"✓ Đã hoàn thành bằng bài thật":"chỉ tick khi hoàn thành thật")+"</p></div>"+
    "<button class='btn terra' data-daily-ielts-go='1'>"+(dailyDone?"Ôn lại →":"Đi học →")+"</button></div>"+
    weeklyIeltsHtml()+"</div>";
  var prog="<div class='skill-prog'>"+IELTS_SKILLS.map(function(sk){
    var list=items.filter(function(it){return it.skill===sk.id;});
    var done=list.filter(function(it){return ieltsItemDone(it.id);}).length;
    var pct=list.length?Math.round(done/list.length*100):0;
    var locked=!swUnlocked()&&(sk.id==="speaking"||sk.id==="writing");
    return "<button class='sp"+(locked?" locked":"")+"' style='--spc:"+sk.color+"' data-ielts-tab='"+sk.id+"' title='"+(locked?esc(swLockCondition()):"Mở bài luyện "+esc(sk.name))+"'>"+
    "<b>"+sk.name+(locked?" 🔒":"")+"</b><div class='small muted' style='margin:3px 0 9px'>"+(locked?swLockLabel()+" · "+done+"/"+list.length+" bài":done+"/"+list.length+" bài · "+pct+"%")+"</div>"+
    "<span class='bar' style='display:block'><i style='width:"+pct+"%;background:repeating-linear-gradient(-45deg,"+sk.color+" 0 12px,color-mix(in srgb,"+sk.color+" 60%,#fff) 12px 24px);background-size:34px 100%'></i></span></button>";
  }).join("")+"</div>";
  var stages=IELTS_STAGES.map(function(st){
    var blocks=IELTS_SKILLS.map(function(sk){
      var list=items.filter(function(it){return it.stage===st.n&&it.skill===sk.id;});
      var done=list.filter(function(it){return ieltsItemDone(it.id);}).length;
      var locked=!swUnlocked()&&(sk.id==="speaking"||sk.id==="writing");
      return "<div class='skill-block'><h4>"+sk.name+(locked?" <span class='lock-tag'>"+swLockLabel()+"</span>":"")+"<span class='cnt'>"+done+"/"+list.length+"</span></h4>"+
      (locked?"<p class='small muted' style='font-weight:700;margin:0 0 9px'>"+swLockCondition()+"</p>":"")+
      "<div class='rm-items'>"+list.map(function(it){
        var isDone=ieltsItemDone(it.id),isNext=next&&next.id===it.id;
        return "<span class='rm-item"+(isDone?" done":"")+(isNext?" next":"")+(locked?" locked":"")+"'>"+
        "<button class='tick' data-rm-toggle='"+it.id+"'"+(locked?" disabled":"")+" aria-label='"+(locked?"Đang khóa: ":(isDone?"Bỏ đánh dấu hoàn thành: ":"Đánh dấu hoàn thành: "))+esc(it.title)+"' aria-pressed='"+isDone+"'>"+(locked?"🔒":isDone?"✓":"")+"</button>"+
        "<button class='rm-open' data-rm-open='"+it.id+"'>"+esc(it.title)+(isNext?" ⭐":"")+"</button></span>";
      }).join("")+"</div></div>";
    }).join("");
    var stList=items.filter(function(it){return it.stage===st.n;});
    var stDone=stList.filter(function(it){return ieltsItemDone(it.id);}).length;
    return "<div class='stage' style='--stc:"+st.color+"'><div class='stage-head'>"+
    "<span class='stage-num'>"+st.n+"</span><div style='flex:1;min-width:220px'>"+
    "<h3 style='font-size:25px'>Giai đoạn "+st.n+" · "+esc(st.name)+" <span class='tag'>"+esc(st.lv)+"</span></h3>"+
    "<p class='small muted' style='margin:4px 0 0'>"+esc(st.desc)+"</p></div>"+
    "<span class='xp-badge'>"+stDone+"/"+stList.length+" bài</span></div>"+
    "<div class='stage-grid'>"+blocks+"</div></div>";
  }).join("");
  return today+prog+stages;
}
function openRoadmapItem(id){
  var item=ieltsRoadmapItems().filter(function(it){return it.id===id;})[0];
  if(!item)return;
  if(!swUnlocked()&&(item.skill==="speaking"||item.skill==="writing")){
    ieltsState.tab=item.skill;renderIelts();scrollToId("ieltsExercise");
    toast("🔒 "+ieltsSkillName(item.skill)+" "+swLockLabel().replace("🔒 ","")+".");
    return;
  }
  var act=item.act||{};
  if(act.page){
    go(act.page);
    if(act.anchor)setTimeout(function(){
      var el=$(act.anchor);
      if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
    },120);
    return;
  }
  if(act.anchor&&!act.tab){
    var el2=$(act.anchor);
    if(el2)el2.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
    return;
  }
  if(act.tab==="listening"){
    if(ieltsState.listenIdx!==act.idx){ieltsState.listenChecked=false;ieltsState.listenAnswers={};}
    ieltsState.listenIdx=act.idx;
  }else if(act.tab==="reading"){
    if(act.newsLevel){
      ieltsState.newsLevel=act.newsLevel;
      var firstNews=NEWS_ARTICLES.filter(function(a){
        return a.level===act.newsLevel&&!ensureIelts().news.done[a.id];
      })[0]||NEWS_ARTICLES.filter(function(a){return a.level===act.newsLevel;})[0];
      if(firstNews)openNewsArticle(firstNews.id);
    }else{
      if(ieltsState.readIdx!==act.idx){ieltsState.readChecked=false;ieltsState.readAnswers={};}
      ieltsState.readIdx=act.idx;
    }
  }else if(act.tab==="writing"){
    ieltsState.writeTask=act.task;ieltsState.writeIdx=act.idx;
  }else if(act.tab==="speaking"){
    ieltsState.speakTopic=act.topic;ieltsState.speakPart=act.part;ieltsState.showSample=false;
  }
  if(act.tab)ieltsState.tab=act.tab;
  renderIelts();
  setTimeout(function(){
    var el=(act.newsLevel&&$("newsReader"))||$("ieltsExercise");
    if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
  },60);
}
function renderIeltsKeepScroll(anchorId){
  var y=window.scrollY;
  renderIelts();
  if(anchorId){
    var el=$(anchorId);
    if(el){el.scrollIntoView({behavior:"auto",block:"start"});return;}
  }
  window.scrollTo(0,y);
}
/* ----- Kệ sách Cambridge: PDF người dùng tải lên, lưu IndexedDB trên máy ----- */
var camState={openId:"",gen:0,replaceId:""};
var camViewer=createPdfViewer("cam",{
  label:function(page,numPages,spread){
    var end=spread&&page+1<=numPages?page+1:page;
    return "Trang "+(end>page?page+"–"+end:page)+(numPages?" / "+numPages:"");
  },
  onPage:function(page){
    var b=camBookById(camState.openId);
    if(b){b.page=page;save();}
  },
  getMarks:function(){var b=camBookById(camState.openId);return b?(b.marks||{}):{};},
  toggleMark:function(page){
    var b=camBookById(camState.openId);if(!b)return;
    if(!b.marks)b.marks={};
    if(b.marks[page])delete b.marks[page];else b.marks[page]=1;
    save();
  },
  getNote:function(page){var b=camBookById(camState.openId);return b&&b.notes?(b.notes[page]||""):"";},
  setNote:function(page,text){
    var b=camBookById(camState.openId);if(!b)return;
    if(!b.notes)b.notes={};
    if(text.trim())b.notes[page]=text;else delete b.notes[page];
    save();
  }
});
function camIdbKey(id){return "cambridge:"+id;}
function camIdbGet(id){
  return bookWithTimeout(bookIdbTx("readonly",function(st){return st.get(camIdbKey(id));}),8000,null)
    .then(function(rec){return (rec&&(rec.blob||rec.buffer))?rec:null;});
}
function camIdbPut(id,record,buf){
  var attempt=bookIdbTx("readwrite",function(st){return st.put(record,camIdbKey(id));})
    .then(function(){return true;},function(){
      var rec2={name:record.name,size:record.size,pages:record.pages,savedAt:record.savedAt,buffer:buf};
      return bookIdbTx("readwrite",function(st){return st.put(rec2,camIdbKey(id));})
        .then(function(){return true;},function(){return false;});
    });
  return bookWithTimeout(attempt,30000,false);
}
function camIdbDelete(id){
  return bookWithTimeout(bookIdbTx("readwrite",function(st){return st.delete(camIdbKey(id));}),8000,null);
}
function camBookById(id){
  return ensureIelts().camBooks.filter(function(b){return b.id===id;})[0]||null;
}
function camTestsDone(book){
  return Object.keys(book.tests||{}).filter(function(k){return book.tests[k];}).length;
}
function camShelfHtml(){
  var books=ensureIelts().camBooks;
  var grid=books.length?"<div class='cam-grid'>"+books.map(function(b){
    var rows=[1,2,3,4].map(function(t){
      var chips=[["listening","🎧 L"],["reading","📖 R"],["writing","✍️ W"],["speaking","🎤 S"]].map(function(sk){
        var key=t+"|"+sk[0],on=!!b.tests[key];
        return "<button class='cam-chip"+(on?" done":"")+"' data-cam-test='"+b.id+"|"+key+"' aria-pressed='"+on+"' title='Test "+t+" · "+sk[0]+"'>"+(on?"✓ ":"")+sk[1]+"</button>";
      }).join("");
      return "<div class='cam-test-row'><span class='tl'>Test "+t+"</span>"+chips+"</div>";
    }).join("");
    return "<div class='cam-book"+(camState.openId===b.id?" open":"")+"'>"+
    "<div class='cam-name'>📕 "+esc(b.name||"Sách Cambridge")+"</div>"+
    "<p class='small muted' style='margin:5px 0 0'>"+(b.pages?b.pages+" trang · ":"")+"đang đọc trang "+b.page+
    " · <span data-cam-count='"+b.id+"'>Test đã làm "+camTestsDone(b)+"/16</span></p>"+
    "<div class='row' style='margin-top:11px'><button class='btn small terra' data-cam-open='"+b.id+"'>"+(camState.openId===b.id?"📖 Đang mở":"📖 Mở sách")+"</button>"+
    "<button class='btn small' data-cam-replace='"+b.id+"'>↻ Thay file</button>"+
    "<button class='btn small' data-cam-delete='"+b.id+"' style='color:var(--red)'>🗑 Xóa</button></div>"+
    "<div class='cam-tests'>"+rows+"</div></div>";
  }).join("")+"</div>"
  :"<div class='empty' style='margin-top:14px'>Chưa có sách Cambridge nào trên kệ.<br>"+
   "<button class='btn terra' data-cam-upload='1' style='margin-top:13px'>📕 Tải sách Cambridge PDF lên</button></div>";
  var viewer="";
  if(camState.openId&&camBookById(camState.openId)){
    var ob=camBookById(camState.openId);
    viewer="<div id='camViewer' style='margin-top:16px'><b style='font-family:\"Baloo 2\",sans-serif;font-size:19px'>📖 "+esc(ob.name||"Sách Cambridge")+"</b>"+
    "<div style='margin-top:10px'>"+camViewer.html()+"</div></div>";
  }
  return "<div class='card room-card' id='camShelf' style='--rc:var(--terra);margin-bottom:16px;padding-top:30px'>"+
  "<div class='spread'><div><span class='kicker'>Sách Cambridge · IELTS</span>"+
  "<h3 style='font-size:26px;margin:6px 0 4px'>Kệ sách Cambridge 📚</h3>"+
  "<p class='small muted' style='margin:0'>Tải file PDF sách Cam của bạn lên một lần — sách lưu trên máy này, mở đúng trang đang đọc.</p></div>"+
  "<button class='btn terra' data-cam-upload='1'>📕 Tải sách PDF lên</button></div>"+
  "<input type='file' id='camFileInput' accept='application/pdf,.pdf' multiple hidden>"+
  "<input type='file' id='camReplaceInput' accept='application/pdf,.pdf' hidden>"+
  grid+viewer+"</div>";
}
function camOpenBook(id){
  var book=camBookById(id);
  if(!book)return;
  var gen=++camState.gen;
  camState.openId=id;
  camViewer.clearDoc();
  camViewer.page=book.page||1;
  camViewer.numPages=book.pages||0;
  camViewer.status="📖 Đang mở sách…";
  renderIeltsKeepScroll("camShelf");
  camIdbGet(id).then(function(rec){
    if(gen!==camState.gen)return null;
    if(!rec)throw new Error("missing");
    return bookRecordBytes(rec);
  }).then(function(buf){
    if(gen!==camState.gen||!buf)return null;
    if(!isPdfBytes(buf))throw new Error("notpdf");
    return ensurePdfJsP().then(function(ok){
      if(!ok)throw new Error("pdfjs");
      return pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),
        disableRange:true,disableStream:true,disableAutoFetch:true,isEvalSupported:false}).promise;
    });
  }).then(function(doc){
    if(!doc)return;
    if(gen!==camState.gen){try{doc.destroy();}catch(e){}return;}
    if(book.pages!==doc.numPages){book.pages=doc.numPages;save();}
    camViewer.setDoc(doc,book.page||1);
    book.page=camViewer.page;save();
  }).catch(function(err){
    if(gen!==camState.gen)return;
    camViewer.setStatus(err&&err.message==="missing"?
      "Chưa thấy file sách trên máy này — bấm “Thay file” ở thẻ sách để chọn lại PDF nhé.":
      "Chưa mở được file sách này — thử bấm “Thay file” và chọn lại PDF nhé.");
  });
}
function camReadPdfInfo(file){
  return blobToBuffer(file).then(function(buf){
    if(!isPdfBytes(buf)){var e=new Error("not pdf");e.code="notpdf";throw e;}
    return ensurePdfJsP().then(function(ok){
      if(!ok)throw new Error("pdf.js unavailable");
      return pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),
        disableRange:true,disableStream:true,disableAutoFetch:true,isEvalSupported:false}).promise;
    }).then(function(doc){
      var pages=doc.numPages||0;
      try{doc.destroy();}catch(e){}
      return{buf:buf,pages:pages};
    });
  });
}
function camAddFiles(files){
  var list=Array.prototype.slice.call(files||[]);
  if(!list.length)return;
  toast("📕 Đang đưa "+list.length+" sách lên kệ…");
  var chain=Promise.resolve(),added=0,failed=0;
  list.forEach(function(file){
    chain=chain.then(function(){
      return camReadPdfInfo(file).then(function(info){
        var id="cam"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
        var record={name:file.name||"Sách Cambridge",size:file.size||info.buf.byteLength,
          pages:info.pages,savedAt:Date.now(),blob:file};
        return camIdbPut(id,record,info.buf).then(function(saved){
          if(!saved)throw new Error("idb");
          ensureIelts().camBooks.push({id:id,name:record.name,pages:info.pages,
            size:record.size,page:1,tests:{},marks:{},notes:{},addedAt:Date.now()});
          save();added++;
          return id;
        });
      }).catch(function(){failed++;return null;});
    });
  });
  chain.then(function(){
    renderIeltsKeepScroll("camShelf");
    if(added)toast("📚 Đã lên kệ "+added+" sách Cambridge"+(failed?" · "+failed+" file chưa đọc được":"")+"!");
    else toast("Chưa đọc được file nào — chọn đúng file PDF sách Cambridge nhé.");
    var books=ensureIelts().camBooks;
    if(added&&books.length)camOpenBook(books[books.length-1].id);
  });
}
function camReplaceFile(id,file){
  var book=camBookById(id);
  if(!book||!file)return;
  toast("📕 Đang thay file sách…");
  camReadPdfInfo(file).then(function(info){
    var record={name:file.name||book.name,size:file.size||info.buf.byteLength,
      pages:info.pages,savedAt:Date.now(),blob:file};
    return camIdbPut(id,record,info.buf).then(function(saved){
      if(!saved)throw new Error("idb");
      book.name=record.name;book.pages=info.pages;book.size=record.size;
      if(book.page>info.pages)book.page=info.pages||1;
      save();
      toast("📚 Đã thay file — "+info.pages+" trang, giữ nguyên Test đã đánh dấu.");
      camOpenBook(id);
    });
  }).catch(function(err){
    toast(err&&err.code==="notpdf"?"File này không phải PDF — chọn file sách Cambridge dạng PDF nhé.":
      "Chưa thay được file sách — thử lại nhé.");
  });
}
function bindCamShelf(){
  document.querySelectorAll("[data-cam-upload]").forEach(function(b){b.onclick=function(){
    var inp=$("camFileInput");if(inp)inp.click();
  };});
  if($("camFileInput"))$("camFileInput").onchange=function(){
    var files=Array.prototype.slice.call(this.files||[]);
    this.value="";
    camAddFiles(files);
  };
  if($("camReplaceInput"))$("camReplaceInput").onchange=function(){
    var f=this.files&&this.files[0];this.value="";
    if(f&&camState.replaceId)camReplaceFile(camState.replaceId,f);
  };
  document.querySelectorAll("[data-cam-open]").forEach(function(b){b.onclick=function(){
    camOpenBook(b.dataset.camOpen);
  };});
  document.querySelectorAll("[data-cam-replace]").forEach(function(b){b.onclick=function(){
    camState.replaceId=b.dataset.camReplace;
    var inp=$("camReplaceInput");if(inp)inp.click();
  };});
  document.querySelectorAll("[data-cam-delete]").forEach(function(b){b.onclick=function(){
    var id=b.dataset.camDelete,book=camBookById(id);
    if(!book)return;
    confirmBox("Xóa sách khỏi kệ?","“"+(book.name||"Sách Cambridge")+"” và dấu Test đã làm sẽ bị xóa khỏi máy này.","Xóa sách",function(){
      camIdbDelete(id).then(function(){
        var d=ensureIelts();
        d.camBooks=d.camBooks.filter(function(x){return x.id!==id;});
        save();
        if(camState.openId===id){
          camState.gen++;camState.openId="";
          camViewer.clearDoc();
        }
        renderIeltsKeepScroll("camShelf");
        toast("Đã xóa sách khỏi kệ.");
      });
    });
  };});
  document.querySelectorAll("[data-cam-test]").forEach(function(b){b.onclick=function(){
    var parts=b.dataset.camTest.split("|"),book=camBookById(parts[0]);
    if(!book)return;
    var key=parts[1]+"|"+parts[2],on=!book.tests[key];
    if(on)book.tests[key]=1;else delete book.tests[key];
    save();
    b.classList.toggle("done",on);
    b.setAttribute("aria-pressed",on);
    b.textContent=(on?"✓ ":"")+b.textContent.replace(/^✓\s*/,"");
    var cnt=document.querySelector("[data-cam-count='"+book.id+"']");
    if(cnt)cnt.textContent="Test đã làm "+camTestsDone(book)+"/16";
    if(on){
      recordIeltsCompletion(parts[2],"cam:"+book.id+":"+key,"Cambridge Test "+parts[1]+" · "+parts[2]);
      var d=ensureIelts(),xpKey="cam|"+book.id+"|"+key;
      bump("ielts");
      if(!d.xpKeys[xpKey]){d.xpKeys[xpKey]=1;save();addXP(5,"📚 Đã làm Test "+parts[1]+" · "+parts[2]+" sách Cambridge!");}
      else toast("✓ Đã đánh dấu Test "+parts[1]+" · "+parts[2]);
    }
  };});
  if($("camViewerWrap"))camViewer.bind();
}
function renderIelts(){
  var locked=!swUnlocked();
  var tabs=[["listening","🎧 Listening"],["reading","📖 Reading"],
    ["writing","✍️ Writing"+(locked?" 🔒":"")],["speaking","🎤 Speaking"+(locked?" 🔒":"")]];
  var body=ieltsState.tab==="listening"?ieltsListeningHtml():
    ieltsState.tab==="speaking"?(locked?swLockHtml("Speaking"):ieltsSpeakingHtml()):
    ieltsState.tab==="writing"?(locked?swLockHtml("Writing"):ieltsWritingHtml()):ieltsReadingHtml();
  $("page-ielts").innerHTML=
  "<div class='page-head'><span class='kicker'>[04B] Luyện IELTS</span><h2>Lộ trình 4 kỹ năng, từ cơ bản đi lên</h2>"+
  "<p>Nền tảng A2–B1 → Tăng tốc B1–B2 → Về đích Band 6.5+. Bấm bài để học, bấm vòng tròn để đánh dấu hoàn thành."+(locked?" <b>Speaking/Writing khóa tới khi nghe hết A2</b> — giai đoạn này tập trung Listening, Reading và ngữ pháp nền.":"")+"</p></div>"+
  ieltsRoadmapHtml()+
  camShelfHtml()+
  "<div id='ieltsExercise'><div class='row' style='margin-bottom:14px'>"+
  "<span class='kicker'>Bài luyện trong web</span>"+
  "<a class='btn small' href='https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening' target='_blank' rel='noopener'>British Council · Listening practice ↗</a>"+
  "<a class='btn small' href='https://takeielts.britishcouncil.org/prepare/listening' target='_blank' rel='noopener'>British Council · Chuẩn bị Listening ↗</a></div>"+
  "<div class='chips' style='margin-bottom:16px'>"+tabs.map(function(t){
    var tLocked=locked&&(t[0]==="speaking"||t[0]==="writing");
    return "<button class='chip"+(ieltsState.tab===t[0]?" active":"")+(tLocked?" locked":"")+"' data-ielts-tab='"+t[0]+"'"+(tLocked?" title='"+esc(swLockCondition())+"'":"")+">"+t[1]+"</button>";
  }).join("")+"</div>"+body+"</div>";
  bindIelts();
  bindCamShelf();
  if(ieltsState.tab==="listening"&&ieltsState.listenChecked)showIeltsListenResult(false);
  if(ieltsState.tab==="reading"&&ieltsState.readChecked)showIeltsReadResult(false);
  if(ieltsState.tab==="reading"&&ieltsState.newsChecked)showNewsResult(false);
}
function showIeltsListenResult(award){
  var ex=IELTS_LISTENING[ieltsState.listenIdx];
  var sc=ieltsScore(ex.qs,ieltsState.listenAnswers);
  var complete=ieltsAllAnswered(ex.qs,ieltsState.listenAnswers);
  if(award&&complete)recordIeltsScore("l-"+ieltsState.listenIdx,sc.pct);
  var el=$("ieltsListenResult");
  if(el)el.innerHTML="<div class='dict-result'><span class='dict-pct "+(sc.pct>=75?"good":sc.pct>=50?"mid":"low")+"'>"+sc.correct+"/"+sc.total+"</span> "+
  "<b>"+sc.pct+"%</b> <span class='muted small'>Part "+ex.part+" · "+esc(ex.title)+"</span></div>";
  if(award&&!complete)toast("🎧 Trả lời đủ "+sc.total+" câu rồi kiểm tra lại để tính nhiệm vụ IELTS nhé.");
  else if(award&&sc.pct>=50)ieltsAward("listen|"+ieltsState.listenIdx,"🎧 IELTS Listening Part "+ex.part+": "+sc.correct+"/"+sc.total+" câu đúng!");
  else if(award)bump("ielts");
}
function showIeltsReadResult(award){
  var ex=IELTS_READING[ieltsState.readIdx];
  var sc=ieltsScore(ex.qs,ieltsState.readAnswers);
  var complete=ieltsAllAnswered(ex.qs,ieltsState.readAnswers);
  if(award&&complete)recordIeltsScore("r-"+ieltsState.readIdx,sc.pct);
  var el=$("ieltsReadResult");
  if(el)el.innerHTML="<span class='dict-pct "+(sc.pct>=75?"good":sc.pct>=50?"mid":"low")+"' style='font-size:24px'>"+sc.correct+"/"+sc.total+" · "+sc.pct+"%</span>";
  if(award&&!complete)toast("📖 Trả lời đủ "+sc.total+" câu rồi kiểm tra lại để tính nhiệm vụ Reading nhé.");
  else if(award&&sc.pct>=50)ieltsAward("read|"+ieltsState.readIdx,"📖 IELTS Reading: "+sc.correct+"/"+sc.total+" câu đúng!");
  else if(award)bump("ielts");
}
function saveIeltsVocab(word,meaning,example,ipa,pic){
  if(allWords().some(function(x){return x.word.toLowerCase()===word.toLowerCase();})){
    toast("'"+word+"' đã có trong Kho từ rồi.");return;
  }
  S.custom.unshift({id:"c"+Date.now()+Math.random(),word:word,ipa:ipa||"",meaning:meaning,colloc:word,
    example:example||"",topic:"IELTS",pic:pic||suggestPic(word,meaning,"IELTS"),custom:true});
  save();addXP(3,"Đã nạp '"+word+"' vào Kho từ!",{kind:"repeat",key:"vocab-add",cap:9});
}
function bindIelts(){
  bindWeeklyIelts();
  document.querySelectorAll("[data-daily-ielts-go]").forEach(function(b){b.onclick=function(){goDaily("ielts");};});
  document.querySelectorAll("[data-rm-open]").forEach(function(b){b.onclick=function(){
    openRoadmapItem(b.dataset.rmOpen);
  };});
  document.querySelectorAll("[data-rm-toggle]").forEach(function(b){b.onclick=function(){
    var id=b.dataset.rmToggle,on=!ieltsItemDone(id);
    ieltsMarkDone(id,on);
    if(on)toast("✓ Đã đánh dấu hoàn thành!");
    renderIeltsKeepScroll(null);
  };});
  document.querySelectorAll("[data-cam-scroll]").forEach(function(b){b.onclick=function(){
    var el=$("camShelf");
    if(el)el.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
  };});
  document.querySelectorAll("[data-ielts-tab]").forEach(function(b){b.onclick=function(){
    var fromCard=b.classList.contains("sp");
    ieltsState.tab=b.dataset.ieltsTab;
    if(fromCard)renderIeltsKeepScroll("ieltsExercise");
    else renderIeltsKeepScroll("ieltsExercise");
  };});
  /* listening */
  document.querySelectorAll("[data-ielts-listen]").forEach(function(b){b.onclick=function(){
    ieltsState.listenToken++;ieltsState.listenPlaying=false;
    if("speechSynthesis" in window)speechSynthesis.cancel();
    ieltsState.listenIdx=parseInt(b.dataset.ieltsListen,10);
    ieltsState.listenChecked=false;ieltsState.listenAnswers={};renderIelts();
  };});
  if($("ieltsListenPlay"))$("ieltsListenPlay").onclick=function(){
    if(ieltsState.listenPlaying){
      ieltsState.listenToken++;ieltsState.listenPlaying=false;
      if("speechSynthesis" in window)speechSynthesis.cancel();
      renderIelts();return;
    }
    var ex=IELTS_LISTENING[ieltsState.listenIdx];
    var token=++ieltsState.listenToken;
    ieltsState.listenPlaying=true;renderIelts();
    var lines=ex.script.slice();
    (function next(){
      if(token!==ieltsState.listenToken)return;
      if(!lines.length){
        ieltsState.listenPlaying=false;
        var b=$("ieltsListenPlay");if(b)b.textContent="▶ Nghe bài";
        toast("🎧 Nghe xong — trả lời các câu bên dưới nhé!");
        return;
      }
      var line=lines.shift().replace(/^[^:]{1,20}:\s*/,"");
      speakCb(line,ex.accent,0.95,function(){setTimeout(next,350);});
    })();
  };
  document.querySelectorAll("[data-ieltsl-fill]").forEach(function(inp){
    inp.addEventListener("input",function(){ieltsState.listenAnswers[parseInt(inp.dataset.ieltslFill,10)]=inp.value;});
  });
  document.querySelectorAll("[data-ieltsl-opt]").forEach(function(b){b.onclick=function(){
    if(ieltsState.listenChecked)return;
    var parts=b.dataset.ieltslOpt.split(":");
    ieltsState.listenAnswers[parseInt(parts[0],10)]=parseInt(parts[1],10);
    renderIelts();
  };});
  if($("ieltsListenCheck"))$("ieltsListenCheck").onclick=function(){
    var ex=IELTS_LISTENING[ieltsState.listenIdx];
    if(ieltsAllAnswered(ex.qs,ieltsState.listenAnswers)){
      ieltsMarkDone("l-"+ieltsState.listenIdx,true);
      recordIeltsCompletion("listening","l-"+ieltsState.listenIdx,"IELTS Listening Part "+ex.part+" · "+ex.title);
    }
    ieltsState.listenChecked=true;renderIeltsKeepScroll("ieltsExercise");showIeltsListenResult(true);
  };
  if($("ieltsListenErrors"))$("ieltsListenErrors").onclick=function(){
    var ex=IELTS_LISTENING[ieltsState.listenIdx];
    ieltsSaveErrors("Listening Part "+ex.part,ex.title,ex.qs,ieltsState.listenAnswers);
  };
  document.querySelectorAll("[data-ielts-sent-dict],[data-ielts-sent-shadow]").forEach(function(b){b.onclick=function(){
    var ex=IELTS_LISTENING[ieltsState.listenIdx],sents=[];
    ex.script.forEach(function(line){splitSentences(line.replace(/^[^:]{1,20}:\s*/,"")).forEach(function(s){sents.push(s);});});
    var idx=parseInt(b.dataset.ieltsSentDict||b.dataset.ieltsSentShadow,10);
    var sent=sents[idx];if(!sent)return;
    if(b.dataset.ieltsSentDict!==undefined){
      dictState.fillCustom={en:sent,vi:"",src:"IELTS Listening Part "+ex.part};dictState.mode="dictation";
      fillReset();
      go("listen");
      setTimeout(function(){
        refreshDictation();
        var p=$("dictRoom");if(p)p.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});
      },80);
    }else{
      shadowLoadSentence(sent,"","IELTS Listening Part "+ex.part);
    }
  };});
  /* speaking */
  document.querySelectorAll("[data-ielts-topic]").forEach(function(b){b.onclick=function(){
    ieltsState.speakTopic=parseInt(b.dataset.ieltsTopic,10);ieltsState.showSample=false;renderIelts();
  };});
  document.querySelectorAll("[data-ielts-spart]").forEach(function(b){b.onclick=function(){
    ieltsState.speakPart=parseInt(b.dataset.ieltsSpart,10);renderIelts();
  };});
  document.querySelectorAll("[data-speak-q]").forEach(function(b){b.onclick=function(){speak(b.dataset.speakQ,"en-GB",0.92);};});
  document.querySelectorAll("[data-ielts-vocab]").forEach(function(b){b.onclick=function(){
    var v=IELTS_SPEAKING[ieltsState.speakTopic].vocab[parseInt(b.dataset.ieltsVocab,10)];
    saveIeltsVocab(v[0],v[1],"");
  };});
  function startIeltsTimer(sec,label,onDone){
    clearInterval(ieltsState.timer);
    ieltsState.timerLeft=sec;
    var clock=$("ieltsClock");
    function tick(){
      if(clock)clock.textContent=Math.floor(ieltsState.timerLeft/60)+":"+String(ieltsState.timerLeft%60).padStart(2,"0");
      if(ieltsState.timerLeft<=0){
        clearInterval(ieltsState.timer);
        toast(label);
        bump("ielts");
        if(onDone)onDone();
        return;
      }
      ieltsState.timerLeft--;
    }
    tick();
    ieltsState.timer=setInterval(tick,1000);
  }
  if($("ieltsPrep"))$("ieltsPrep").onclick=function(){startIeltsTimer(60,"⏱ Hết 1 phút chuẩn bị — bắt đầu nói nhé!");};
  if($("ieltsTalk"))$("ieltsTalk").onclick=function(){
    var topic=ieltsState.speakTopic;
    startIeltsTimer(120,"🎤 Hết 2 phút nói — làm tốt lắm!",function(){
      ieltsMarkDone("s2-sp2-"+topic,true);
      recordSpeak("p2",topic);
      recordIeltsCompletion("speaking","s2-sp2-"+topic,"IELTS Speaking Part 2 · "+IELTS_SPEAKING[topic].name);
      addXP(10,"🎤 Nói trọn 2 phút Part 2 · "+IELTS_SPEAKING[topic].name+"!",
        {kind:"once",key:"ielts-speak-s2-sp2-"+topic});
    });
  };
  if($("ieltsTimerStop"))$("ieltsTimerStop").onclick=function(){
    clearInterval(ieltsState.timer);ieltsState.timerLeft=0;
    var clock=$("ieltsClock");if(clock)clock.textContent="--:--";
  };
  if($("ieltsShowSample"))$("ieltsShowSample").onclick=function(){
    ieltsState.showSample=!ieltsState.showSample;renderIelts();
  };
  document.querySelectorAll("[data-sample-sent]").forEach(function(b){b.onclick=function(){
    var s=IELTS_SPEAKING[ieltsState.speakTopic].p2.sample[parseInt(b.dataset.sampleSent,10)];
    shadowLoadSentence(s,"","IELTS Speaking Part 2 · Bài mẫu");
  };});
  if($("ieltsShadowSample"))$("ieltsShadowSample").onclick=function(){
    var t=IELTS_SPEAKING[ieltsState.speakTopic];
    shadowLoadSentences(t.p2.sample.slice(),"IELTS Speaking · "+t.name);
  };
  if($("ieltsRec"))$("ieltsRec").onclick=function(){
    toggleRecord(this,$("ieltsAudio"),function(){
      ieltsState.recUrl=$("ieltsAudio").src;
      var prefix=ieltsState.speakPart===1?"s1-sp1-":ieltsState.speakPart===2?"s2-sp2-":"s3-sp3-";
      ieltsMarkDone(prefix+ieltsState.speakTopic,true);
      recordSpeak("p"+ieltsState.speakPart,ieltsState.speakTopic);
      recordIeltsCompletion("speaking",prefix+ieltsState.speakTopic,
        "IELTS Speaking Part "+ieltsState.speakPart+" · "+IELTS_SPEAKING[ieltsState.speakTopic].name);
      addXP(10,"🎤 Đã ghi âm Speaking Part "+ieltsState.speakPart+" · "+IELTS_SPEAKING[ieltsState.speakTopic].name+"!",
        {kind:"once",key:"ielts-speak-"+prefix+ieltsState.speakTopic});
    });
  };
  /* writing */
  document.querySelectorAll("[data-ielts-wtask]").forEach(function(b){b.onclick=function(){
    ieltsState.writeTask=parseInt(b.dataset.ieltsWtask,10);ieltsState.writeIdx=0;renderIelts();
  };});
  document.querySelectorAll("[data-ielts-write]").forEach(function(b){b.onclick=function(){
    ieltsState.writeIdx=parseInt(b.dataset.ieltsWrite,10);renderIelts();
  };});
  document.querySelectorAll("[data-ielts-wvocab]").forEach(function(b){b.onclick=function(){
    var list=ieltsState.writeTask===1?IELTS_WRITING.task1:IELTS_WRITING.task2;
    var v=list[ieltsState.writeIdx].vocab[parseInt(b.dataset.ieltsWvocab,10)];
    saveIeltsVocab(v[0],v[1],"");
  };});
  if($("ieltsEssay"))$("ieltsEssay").addEventListener("input",function(){
    ieltsState.writeText=this.value;
    var words=this.value.trim()?this.value.trim().split(/\s+/).length:0;
    var target=ieltsState.writeTask===1?150:250;
    var dt=ensureDailyPlan().ielts;
    var dailyTarget=(dt&&dt.skill==="writing"&&dt.task===ieltsState.writeTask&&dt.idx===ieltsState.writeIdx)?dt.targetWords:ieltsWritingTarget(ieltsState.writeTask);
    if($("ieltsWordCount"))$("ieltsWordCount").textContent=words+" từ / "+dailyTarget+" nhiệm vụ · chuẩn thi "+target;
  });
  if($("ieltsGemini"))$("ieltsGemini").onclick=function(){
    var list=ieltsState.writeTask===1?IELTS_WRITING.task1:IELTS_WRITING.task2;
    var item=list[ieltsState.writeIdx];
    var text=ieltsState.writeText.trim();
    if(!text){toast("Viết bài trước rồi bấm Gemini chấm nhé!");return;}
    var words=text.split(/\s+/).length;
    geminiGrade("Bạn là giám khảo IELTS Writing. Hãy chấm bài Task "+ieltsState.writeTask+
      " dưới đây cho học viên đang hướng tới Band 6.5+. Trả lời bằng tiếng Việt, ngắn gọn.\n\nĐề bài: "+item.prompt+
      "\n\nBài viết của tôi ("+words+" từ):\n"+text+
      "\n\nHãy chấm theo cấu trúc:\n1. Band ước lượng tổng và từng tiêu chí (Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy), mỗi tiêu chí một câu lý do."+
      "\n2. Lỗi cụ thể: trích chỗ sai → cách sửa → giải thích ngắn."+
      "\n3. Đoạn viết lại nâng cấp Band 7.0+ giữ ý của tôi."+
      "\n4. Đúng 3 việc cần luyện tiếp.");
  };
  if($("ieltsSaveWriting"))$("ieltsSaveWriting").onclick=function(){
    var text=ieltsState.writeText.trim();
    if(!text){toast("Viết bài trước rồi lưu nhé!");return;}
    var list=ieltsState.writeTask===1?IELTS_WRITING.task1:IELTS_WRITING.task2;
    var wordCount=text.split(/\s+/).length;
    var itemId=(ieltsState.writeTask===1?"w1-":"w2-")+ieltsState.writeIdx;
    var dailyTask=ensureDailyPlan().ielts;
    var targetWords=(dailyTask&&dailyTask.itemId===itemId)?dailyTask.targetWords:ieltsWritingTarget(ieltsState.writeTask);
    S.writings.unshift({topic:"IELTS Writing Task "+ieltsState.writeTask+" · "+list[ieltsState.writeIdx].title,
      text:text,words:wordCount,date:todayKey()});
    save();bump("write");bump("ielts");
    if(wordCount>=targetWords){
      if(ieltsState.writeTask===1)ieltsMarkDone(itemId,true);
      else{ieltsMarkDone(itemId,true);ieltsMarkDone("w2o-"+ieltsState.writeIdx,true);}
      recordIeltsCompletion("writing",itemId,
        "IELTS Writing Task "+ieltsState.writeTask+" · "+list[ieltsState.writeIdx].title);
      addXP(15,"💾 Đã lưu bài IELTS Writing Task "+ieltsState.writeTask+" ("+wordCount+" từ)!",{kind:"once",key:"ielts-writing-"+ieltsState.writeTask+"-"+ieltsState.writeIdx});
    }else{
      toast("💾 Đã lưu bản nháp "+wordCount+" từ — viết thêm "+(targetWords-wordCount)+" từ nữa để tính nhiệm vụ IELTS.");
    }
    renderIeltsKeepScroll("ieltsExercise");
  };
  /* reading */
  document.querySelectorAll("[data-ielts-read]").forEach(function(b){b.onclick=function(){
    ieltsState.readIdx=parseInt(b.dataset.ieltsRead,10);
    ieltsState.readChecked=false;ieltsState.readAnswers={};renderIelts();
  };});
  document.querySelectorAll("[data-ieltsr-fill]").forEach(function(inp){
    inp.addEventListener("input",function(){ieltsState.readAnswers[parseInt(inp.dataset.ieltsrFill,10)]=inp.value;});
  });
  document.querySelectorAll("[data-ieltsr-opt]").forEach(function(b){b.onclick=function(){
    if(ieltsState.readChecked)return;
    var parts=b.dataset.ieltsrOpt.split(":");
    ieltsState.readAnswers[parseInt(parts[0],10)]=parseInt(parts[1],10);
    renderIelts();
  };});
  if($("ieltsReadCheck"))$("ieltsReadCheck").onclick=function(){
    var ex=IELTS_READING[ieltsState.readIdx];
    if(ieltsAllAnswered(ex.qs,ieltsState.readAnswers)){
      ieltsMarkDone("r-"+ieltsState.readIdx,true);
      recordIeltsCompletion("reading","r-"+ieltsState.readIdx,"IELTS Reading · "+ex.title);
    }
    ieltsState.readChecked=true;renderIeltsKeepScroll("ieltsExercise");showIeltsReadResult(true);
  };
  if($("ieltsReadErrors"))$("ieltsReadErrors").onclick=function(){
    var ex=IELTS_READING[ieltsState.readIdx];
    ieltsSaveErrors("Reading",ex.title,ex.qs,ieltsState.readAnswers);
  };
  /* đọc báo tiếng Anh */
  document.querySelectorAll("[data-news-level]").forEach(function(b){b.onclick=function(){
    ieltsState.newsLevel=b.dataset.newsLevel;renderIeltsKeepScroll("newsLibrary");
  };});
  document.querySelectorAll("[data-news-open]").forEach(function(b){b.onclick=function(){
    openNewsArticle(b.dataset.newsOpen);renderIeltsKeepScroll("newsReader");
  };});
  var na=newsById(ieltsState.newsId);
  if(na){
    document.querySelectorAll("[data-news-vocab],[data-news-word]").forEach(function(b){b.onclick=function(){
      ieltsState.newsVocab=parseInt(b.dataset.newsVocab!==undefined?b.dataset.newsVocab:b.dataset.newsWord,10);
      var y=window.scrollY;renderIelts();window.scrollTo(0,y);
    };});
    if($("newsVocabSay"))$("newsVocabSay").onclick=function(){
      speak(na.vocab[ieltsState.newsVocab][0],"en-US");
    };
    if($("newsVocabSave"))$("newsVocabSave").onclick=function(){
      var v=na.vocab[ieltsState.newsVocab];
      saveIeltsVocab(v[0],v[2],v[3],v[1],suggestPic(v[0],v[2],"IELTS"));
    };
    if($("newsTimerBtn"))$("newsTimerBtn").onclick=function(){
      if(ieltsState.newsRunning){
        newsTimerStop();renderIeltsKeepScroll("newsReader");return;
      }
      ieltsState.newsRunning=true;
      ieltsState.newsInt=setInterval(function(){
        ieltsState.newsElapsed++;
        var c=$("newsClock"),w=$("newsWpm");
        if(c)c.textContent=newsClockText(ieltsState.newsElapsed);
        if(w)w.textContent=newsWpm(na)?newsWpm(na)+" từ/phút":"— từ/phút";
        if(!c)newsTimerStop();
      },1000);
      renderIeltsKeepScroll("newsReader");
    };
    if($("newsTimerReset"))$("newsTimerReset").onclick=function(){
      newsTimerStop();ieltsState.newsElapsed=0;renderIeltsKeepScroll("newsReader");
    };
    if($("newsFinish"))$("newsFinish").onclick=function(){
      var wasRunning=ieltsState.newsRunning;
      newsTimerStop();ieltsState.newsFinished=true;
      var first=newsMarkRead(na);
      if(first)addXP(5,"📰 Đã đọc xong bài báo "+na.level+" · "+na.title+"!",{kind:"once",key:"news-read-"+na.id});
      else toast("✓ Đã đọc xong"+(ieltsState.newsElapsed?" trong "+newsClockText(ieltsState.newsElapsed)+" ("+newsWpm(na)+" từ/phút)":"")+". Tóm tắt tiếng Việt đã mở.");
      renderIeltsKeepScroll("newsReader");
    };
    if($("newsSummaryBtn"))$("newsSummaryBtn").onclick=function(){
      ieltsState.newsShowSummary=!ieltsState.newsShowSummary;
      var y=window.scrollY;renderIelts();window.scrollTo(0,y);
    };
    function newsTts(lang){
      ieltsState.newsTtsToken++;var token=ieltsState.newsTtsToken;
      ieltsState.newsTtsPlaying=true;renderIeltsKeepScroll("newsReader");
      var sents=[];
      na.paras.forEach(function(p){splitSentences(p).forEach(function(x){sents.push(x);});});
      (function next(){
        if(token!==ieltsState.newsTtsToken)return;
        if(!sents.length){
          ieltsState.newsTtsPlaying=false;
          var b=$("newsTtsStop");if(b)b.remove();
          toast("🔊 Đã nghe xong bài báo.");
          return;
        }
        speakCb(sents.shift(),lang,0.95,function(){setTimeout(next,250);});
      })();
    }
    if($("newsTtsUS"))$("newsTtsUS").onclick=function(){newsTts("en-US");};
    if($("newsTtsUK"))$("newsTtsUK").onclick=function(){newsTts("en-GB");};
    if($("newsTtsStop"))$("newsTtsStop").onclick=function(){
      ieltsState.newsTtsToken++;ieltsState.newsTtsPlaying=false;
      if("speechSynthesis" in window)speechSynthesis.cancel();
      renderIeltsKeepScroll("newsReader");
    };
    if($("newsShadow"))$("newsShadow").onclick=function(){
      var sents=[];
      na.paras.forEach(function(p){splitSentences(p).forEach(function(x){sents.push(x);});});
      shadowLoadSentences(sents.slice(0,30),"Đọc báo "+na.level+" · "+na.title);
    };
    document.querySelectorAll("[data-news-fill]").forEach(function(inp){
      inp.addEventListener("input",function(){
        ieltsState.newsAnswers[parseInt(inp.dataset.newsFill,10)]=inp.value;
      });
    });
    document.querySelectorAll("[data-news-opt]").forEach(function(b){b.onclick=function(){
      if(ieltsState.newsChecked)return;
      var parts=b.dataset.newsOpt.split(":");
      ieltsState.newsAnswers[parseInt(parts[0],10)]=parseInt(parts[1],10);
      var y=window.scrollY;renderIelts();window.scrollTo(0,y);
    };});
    if($("newsCheck"))$("newsCheck").onclick=function(){
      newsTimerStop();ieltsState.newsFinished=true;
      newsMarkRead(na);
      ieltsState.newsChecked=true;
      renderIeltsKeepScroll("newsReader");
      showNewsResult(true);
    };
    if($("newsErrors"))$("newsErrors").onclick=function(){
      ieltsSaveErrors("Reading","Đọc báo "+na.level+" · "+na.title,na.qs,ieltsState.newsAnswers);
    };
    if($("newsMarkRead"))$("newsMarkRead").onclick=function(){
      var first=newsMarkRead(na);
      ieltsState.newsFinished=true;
      if(first)addXP(5,"📰 Đã đọc xong bài báo "+na.level+" · "+na.title+"!",{kind:"once",key:"news-read-"+na.id});
      else toast("Bài này đã được đánh dấu đã đọc rồi.");
      renderIeltsKeepScroll("newsReader");
    };
  }
}
/* ================= WRITING & SPEAKING ================= */

var writeTopic="Education",promptIdx=0,speakPart="p1",speakIdx=0,speakTimer=null,speakLeft=0;
function fmtTime(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
/* ================= MINI-GAME ================= */
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
/* ----- Trò chơi từ vựng hình ảnh -----
   Bốn trò cùng một danh sách: Nhìn hình đoán từ (lật thẻ) · Nghe từ chọn
   hình · Nối từ–hình · Gõ từ này. Từ lấy từ Kho từ + flashcard collocation,
   ưu tiên chưa thuộc. Điểm/combo trong phiên; XP theo kind "game" (giảm
   dần khi chơi lại, trần ngày, mở sau khẩu phần). Thuộc từ tính thật:
   đúng không gợi ý thì lên tầng, sai giữ/hạ tầng và ghi sổ lỗi. */
var vg={score:0,combo:0,bestCombo:0,correct:0,total:0,
  listen:null,match:null,type:null,scramble:null,colloc:null,context:null,lastId:""};
function vgResetRound(){vg.listen=null;vg.match=null;vg.type=null;vg.scramble=null;vg.colloc=null;vg.context=null;}
function vgPool(){
  /* Game hình: chỉ từ/cụm cụ thể có ảnh thật khớp rõ nghĩa. */
  return flashList().filter(function(w){
    var letters=w.word.replace(/[^a-zA-Z]/g,"");
    return letters.length>=3&&letters.length<=26&&w.meaning&&wordIsConcrete(w);
  });
}
function vgTypePool(){
  return flashList().filter(function(w){
    var letters=w.word.replace(/[^a-zA-Z]/g,"");
    return letters.length>=3&&letters.length<=26&&w.meaning;
  });
}
function vgPick(pool,excludeIds){
  if(!pool.length)return null;
  var fresh=pool.filter(function(w){return wordLevel(w.id)<2&&(!excludeIds||excludeIds.indexOf(w.id)<0);});
  var src=fresh.length?fresh:pool.filter(function(w){return !excludeIds||excludeIds.indexOf(w.id)<0;});
  if(!src.length)src=pool;
  var w=src[Math.floor(Math.random()*src.length)];
  if(src.length>1&&w.id===vg.lastId)w=src[(src.indexOf(w)+1)%src.length];
  vg.lastId=w.id;
  return w;
}
function vgScoreHtml(){
  var xpNote=(typeof rationCompleteToday==="function"&&!rationCompleteToday())
    ? "XP game mở sau khi đủ khẩu phần hôm nay · điểm & tiến độ thuộc từ vẫn tính ngay"
    : "XP game hôm nay "+gameXpToday()+"/"+GAME_XP_CAP+" · chơi lại giảm dần, không farm được";
  return "<div class='spread' style='margin-bottom:14px;gap:10px'><span class='score-strip'>"+
  "<span>⭐ Điểm <b>"+vg.score+"</b></span><span>🔥 Combo <b>"+vg.combo+"</b></span>"+
  "<span>✓ Đúng <b>"+vg.correct+"/"+vg.total+"</b></span></span>"+
  "<span class='small muted' style='font-weight:750'>"+xpNote+"</span></div>";
}
function vgAward(points,key){
  vg.score+=points;
  addXP(Math.max(1,Math.round(points/5)),null,{kind:"game",key:key});
}
function vgMarkWord(w,quality){
  /* quality: 2 đúng ngay không gợi ý · 1 đúng có gợi ý/lần sau · 0 sai hẳn */
  var lv=wordLevel(w.id),next=lv;
  if(quality===2)next=Math.min(2,lv+1);
  else if(quality===1)next=Math.max(lv,1);
  else next=0;
  S.levels[w.id]=next;
  bump("flash");recordFlashReview(w.id,next);
  if(quality===0){
    S.errors.unshift({id:Date.now(),type:"Chưa thuộc cụm từ",detail:w.word+" — "+w.meaning,fix:w.colloc||"",date:todayKey()});
    save();
  }
  return next;
}
function renderVocabGame(head){
  var pool=flashMode==="type"?vgTypePool():vgPool();
  if(pool.length<4){
    $(vgPageId()).innerHTML=head+"<div class='empty'>Chủ đề này chưa đủ từ cụ thể có ảnh khớp nghĩa để chơi hình.<br>"+
    "<button class='btn primary' style='margin-top:12px' onclick=\"flashTopic='Tất cả';vgResetRound();renderGame()\">Chơi tất cả chủ đề →</button></div>";
    bindFlashChips();bindVgModeBar();return;
  }
  if(flashMode==="listen")renderVgListen(head,pool);
  else if(flashMode==="match")renderVgMatch(head,pool);
  else renderVgType(head,pool);
  bindFlashChips();bindVgModeBar();
  loadVocabImages();
}
/* ----- Nghe từ chọn hình ----- */
function vgNewListen(pool){
  var w=vgPick(pool);
  var others=shuffle(pool.filter(function(x){return x.id!==w.id;})).slice(0,3);
  vg.listen={w:w,opts:shuffle([w].concat(others)),picked:"",done:false};
}
function renderVgListen(head,pool){
  if(!vg.listen)vgNewListen(pool);
  var st=vg.listen,w=st.w;
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='card' style='background:linear-gradient(150deg,#EFF6FD,#FFF6FA)'>"+
  "<span class='kicker'>🎧 Nghe từ chọn hình</span>"+
  "<h3 style='font-size:24px;margin:8px 0 4px'>Nghe phát âm rồi chọn đúng hình</h3>"+
  "<p class='small muted' style='margin:0;font-weight:700'>Từ đang ở tầng "+LVL_NAMES[wordLevel(w.id)]+" · chủ đề "+esc(w.topic)+"</p>"+
  "<div class='row' style='margin-top:14px'><button class='btn primary' id='vgListenPlay'>🔊 Nghe từ</button>"+
  "<button class='btn small ice' id='vgListenSlow'>🐢 Nghe chậm</button></div>"+
  "<div class='vg-opts pics'>"+st.opts.map(function(o){
    var cls="vg-pic-opt"+(st.done&&o.id===w.id?" right":st.done&&o.id===st.picked?" wrong":"");
    var mark=st.done&&o.id===w.id?"<span class='vg-mark'>✓</span>":st.done&&o.id===st.picked?"<span class='vg-mark' style='background:var(--red)'>✗</span>":"";
    return "<button class='"+cls+"' data-vg-listen='"+esc(o.id)+"'"+(st.done?" disabled":"")+
    " aria-label='Hình gợi ý: "+esc(o.meaning)+"'>"+vocabScene(o,"md","Hình gợi ý nghĩa: "+o.meaning)+mark+"</button>";
  }).join("")+"</div>"+
  (st.done
    ? "<div class='vg-feedback"+(st.picked===w.id?"":" bad")+"'>"+
      (st.picked===w.id?"🎉 Đúng rồi! ":"Chưa đúng — đáp án là ")+
      "<b>"+esc(w.word)+"</b> "+esc(w.ipa||"")+" · "+esc(w.meaning)+
      (w.example?"<br><span class='small'>Ví dụ: "+esc(w.example)+"</span>":"")+
      "<div class='row' style='margin-top:11px'><button class='btn green' id='vgListenNext'>Từ tiếp theo →</button>"+
      "<button class='btn small' id='vgListenSay'>🔊 Nghe lại</button></div></div>"
    : "<p class='small muted' style='margin:14px 0 0;font-weight:700'>Bấm Nghe từ, rồi chạm vào hình đúng nghĩa của từ đó.</p>")+
  "</div>";
  if($("vgListenPlay"))$("vgListenPlay").onclick=function(){speak(w.word,"en-US");};
  if($("vgListenSlow"))$("vgListenSlow").onclick=function(){speak(w.word,"en-US",0.65);};
  if($("vgListenSay"))$("vgListenSay").onclick=function(){speak(w.word,"en-US");};
  if($("vgListenNext"))$("vgListenNext").onclick=function(){vg.listen=null;renderGameOrFlash();};
  document.querySelectorAll("[data-vg-listen]").forEach(function(b){b.onclick=function(){
    if(st.done)return;
    st.done=true;st.picked=b.dataset.vgListen;vg.total++;
    if(st.picked===w.id){
      vg.correct++;vg.combo++;if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;
      vgMarkWord(w,2);vgAward(10+Math.min(10,vg.combo*2),"vg-listen");
    }else{
      vg.combo=0;vgMarkWord(w,0);
    }
    renderGameOrFlash();
  };});
}
/* ----- Nối từ – hình ----- */
function vgNewMatch(pool){
  var words=[],guard=0;
  while(words.length<4&&guard++<60){
    var w=vgPick(pool,words.map(function(x){return x.id;}));
    if(w&&words.indexOf(w)<0)words.push(w);
  }
  vg.match={words:words,pics:shuffle(words),sel:"",matched:{},mistakes:0,done:false};
}
function renderVgMatch(head,pool){
  if(!vg.match)vgNewMatch(pool);
  var st=vg.match;
  var matchedCount=Object.keys(st.matched).length;
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='card' style='background:linear-gradient(150deg,#FFF6FA,#EFF6FD)'>"+
  "<span class='kicker'>🧩 Nối từ – hình</span>"+
  "<h3 style='font-size:24px;margin:8px 0 4px'>Ghép mỗi cụm từ với ảnh của nó</h3>"+
  "<p class='small muted' style='margin:0;font-weight:700'>Đã nối "+matchedCount+"/4 cặp"+(st.mistakes?" · sai "+st.mistakes+" lần":"")+"</p>"+
  "<div class='vg-match'><div class='vg-match-col'>"+st.words.map(function(w){
    var m=!!st.matched[w.id];
    return "<button class='tile vg-word-tile"+(st.sel===w.id?" sel":"")+(m?" matched":"")+"' data-vg-mword='"+esc(w.id)+"'"+(m?" disabled":"")+">"+
    (m?"✓ ":"")+esc(w.word)+"<br><span class='small muted'>"+esc(w.meaning)+"</span></button>";
  }).join("")+"</div><div class='vg-match-col'>"+st.pics.map(function(w){
    var m=!!st.matched[w.id];
    return "<button class='vg-pic-opt"+(m?" matched":"")+"' data-vg-mpic='"+esc(w.id)+"'"+(m?" disabled":"")+
    " aria-label='Hình gợi ý: "+esc(w.meaning)+"'>"+vocabScene(w,"md","Hình gợi ý nghĩa: "+w.meaning)+
    (m?"<span class='vg-mark'>✓</span>":"")+"</button>";
  }).join("")+"</div></div>"+
  (st.done
    ? "<div class='vg-feedback'>🎉 Nối xong cả 4 cặp"+(st.mistakes?" (sai "+st.mistakes+" lần)":" — không sai lần nào!")+
      "<div class='row' style='margin-top:11px'><button class='btn green' id='vgMatchNext'>Vòng mới →</button></div></div>"
    : "<p class='small muted' style='margin:14px 0 0;font-weight:700'>Chạm một cụm từ bên trái, rồi chạm ảnh đúng của nó bên phải.</p>")+
  "</div>";
  if($("vgMatchNext"))$("vgMatchNext").onclick=function(){vg.match=null;renderGameOrFlash();};
  document.querySelectorAll("[data-vg-mword]").forEach(function(b){b.onclick=function(){
    st.sel=st.sel===b.dataset.vgMword?"":b.dataset.vgMword;
    var w=st.words.filter(function(x){return x.id===st.sel;})[0];
    if(w)speak(w.word,"en-US");
    renderGameOrFlash();
  };});
  document.querySelectorAll("[data-vg-mpic]").forEach(function(b){b.onclick=function(){
    if(!st.sel){toast("Chạm một cụm từ bên trái trước nhé!");return;}
    var id=b.dataset.vgMpic;
    if(id===st.sel){
      st.matched[id]=1;st.sel="";
      var w=st.words.filter(function(x){return x.id===id;})[0];
      vg.total++;vg.correct++;vg.combo++;if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;
      vgMarkWord(w,st.mistakes?1:2);vgAward(10,"vg-match");
      if(Object.keys(st.matched).length>=st.words.length)st.done=true;
    }else{
      st.mistakes++;vg.combo=0;
      toast("Chưa đúng cặp này — nhìn kỹ nghĩa rồi thử lại nhé!");
    }
    renderGameOrFlash();
  };});
}
/* ----- Gõ từ này · luyện gõ 10 ngón lồng học tiếng Anh -----
   Nội dung: từ/cụm trong Kho từ hoặc câu tiếng Anh (ví dụ của cụm từ,
   câu trong bài Everyday đang học) kèm nghĩa tiếng Việt. Bàn phím ảo
   tô vùng phím theo ngón, gợi ý ngón cho chữ tiếp theo, hai bàn tay
   minh họa đặt đúng vị trí; gõ phím thật hay bấm phím ảo đều được.
   Hiện tốc độ gõ + độ chính xác; sai chữ nào tô nhẹ và nhắc ngón đúng. */
var VG_FINGERS={
  q:["left","pinky","ngón út trái"],a:["left","pinky","ngón út trái"],z:["left","pinky","ngón út trái"],
  w:["left","ring","ngón áp út trái"],s:["left","ring","ngón áp út trái"],x:["left","ring","ngón áp út trái"],
  e:["left","middle","ngón giữa trái"],d:["left","middle","ngón giữa trái"],c:["left","middle","ngón giữa trái"],
  r:["left","index","ngón trỏ trái"],f:["left","index","ngón trỏ trái"],v:["left","index","ngón trỏ trái"],
  t:["left","index","ngón trỏ trái"],g:["left","index","ngón trỏ trái"],b:["left","index","ngón trỏ trái"],
  y:["right","index","ngón trỏ phải"],h:["right","index","ngón trỏ phải"],n:["right","index","ngón trỏ phải"],
  u:["right","index","ngón trỏ phải"],j:["right","index","ngón trỏ phải"],m:["right","index","ngón trỏ phải"],
  i:["right","middle","ngón giữa phải"],k:["right","middle","ngón giữa phải"],
  o:["right","ring","ngón áp út phải"],l:["right","ring","ngón áp út phải"],
  p:["right","pinky","ngón út phải"]};
var vgTypeSource="word",vgLessonSents=null,vgLessonKey="";
function vgFingerOf(ch){return VG_FINGERS[ch]||null;}
function vgHandsHtml(active){
  function hand(side){
    var fingers=side==="left"
      ? [["pinky",18,52,54],["ring",52,34,72],["middle",86,26,80],["index",120,38,68]]
      : [["index",36,38,68],["middle",70,26,80],["ring",104,34,72],["pinky",138,52,54]];
    var thumbX=side==="left"?150:6;
    return "<svg viewBox='0 0 190 150' role='img' aria-label='Bàn tay "+(side==="left"?"trái":"phải")+" đặt trên hàng phím cơ sở'>"+
    fingers.map(function(f){
      var on=active&&active[0]===side&&active[1]===f[0];
      return "<rect class='finger f-"+f[0]+(on?" active":"")+"' x='"+f[1]+"' y='"+f[2]+"' width='27' height='"+f[3]+"' rx='13'/>";
    }).join("")+
    "<rect class='finger thumb' x='"+thumbX+"' y='92' width='24' height='46' rx='12' transform='rotate("+(side==="left"?32:-32)+" "+(thumbX+12)+" 115)'/>"+
    "<path class='palm' d='M14 96 Q14 84 30 84 L160 84 Q176 84 176 100 L176 132 Q176 146 160 146 L30 146 Q14 146 14 132 Z'/>"+
    "<text x='95' y='128' text-anchor='middle' font-size='14' font-weight='800' fill='#7A5C3E'>"+(side==="left"?"Tay trái · A S D F":"Tay phải · J K L ;")+"</text></svg>";
  }
  return "<div class='type-hands' aria-hidden='true'>"+hand("left")+hand("right")+"</div>";
}
function vgLoadLessonSents(){
  var L=currentLesson(),idx=ytIndex(L);
  if(idx<0)return;
  var key="ev"+(idx+1);
  if(vgLessonKey===key)return;
  vgLessonKey=key;vgLessonSents=null;
  loadTranscriptData("assets/transcripts/ev"+pad2(idx+1)+".json").then(function(data){
    var sents=(data.s||[]).map(function(a){return a[2];})
      .filter(function(t){return t&&t.replace(/[^a-zA-Z]/g,"").length>=12&&t.length<=72;});
    if(data.p)sents=sents.slice(0,60);
    vgLessonSents=sents;
    if(currentPage==="game"&&flashMode==="type"&&vgTypeSource==="sentence"&&!vg.type)renderGameOrFlash();
  }).catch(function(){vgLessonSents=[];});
}
function vgNewType(pool){
  var item=null;
  if(vgTypeSource==="sentence"){
    vgLoadLessonSents();
    var examples=pool.filter(function(w){return w.example&&w.example.length<=76;});
    if(vgLessonSents&&vgLessonSents.length&&Math.random()<0.55){
      var sent=vgLessonSents[Math.floor(Math.random()*vgLessonSents.length)];
      var base=vgPick(pool);
      item={w:base,text:sent,meaning:"Câu trong bài đang học · "+lessonName(currentLesson()),
        sub:"Gõ lại cả câu — cụm liên quan: "+base.word+" ("+base.meaning+")"};
    }else if(examples.length){
      var w2=vgPick(examples);
      item={w:w2,text:w2.example,meaning:"Câu ví dụ của cụm “"+w2.word+"”",
        sub:"Nghĩa của cụm: "+w2.meaning};
    }
  }
  if(!item){
    var w=vgPick(pool);
    item={w:w,text:w.word,meaning:w.meaning,sub:""};
  }
  vg.type={w:item.w,text:item.text,meaning:item.meaning,sub:item.sub,
    typed:"",tries:3,hints:0,status:"playing",msg:"",
    marks:{},keys:0,correctKeys:0,startedAt:0,lastWrong:""};
}
function vgTypeAnswer(st){return st.text.toLowerCase().replace(/[^a-z]/g,"");}
function vgTypeStats(st){
  var mins=st.startedAt?Math.max(0.02,(Date.now()-st.startedAt)/60000):0;
  var wpm=mins?Math.round((st.correctKeys/5)/mins):0;
  var acc=st.keys?Math.round(st.correctKeys/st.keys*100):100;
  return{wpm:wpm,acc:acc};
}
function vgTypeSlotsHtml(st){
  var letters=vgTypeAnswer(st),li=-1;
  return st.text.split("").map(function(ch){
    if(!/[a-zA-Z]/.test(ch))
      return "<span class='type-slot space'>"+(ch===" "?"":esc(ch))+"</span>";
    li++;
    var typed=st.typed[li],hinted=li<st.hints;
    var show=st.status==="correct"||st.status==="failed"||typed||hinted;
    var cls="type-slot"+(li===st.typed.length&&st.status==="playing"?" cur":"")+
      (!typed&&hinted&&st.status==="playing"?" hint":"")+
      (typed&&st.marks[li]===false?" wrong":"");
    return "<span class='"+cls+"'>"+(show?esc(typed||letters[li]):"")+"</span>";
  }).join("");
}
function renderVgType(head,pool){
  if(!vg.type)vgNewType(pool);
  var st=vg.type,w=st.w,answer=vgTypeAnswer(st);
  var kbRows=["qwertyuiop","asdfghjkl","zxcvbnm"];
  var finished=st.status==="correct"||st.status==="failed";
  var nextCh=st.status==="playing"?answer[st.typed.length]:"";
  var nextFinger=nextCh?vgFingerOf(nextCh):null;
  var stats=vgTypeStats(st);
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='chips' style='margin-bottom:14px' role='group' aria-label='Nội dung gõ'>"+
  "<button class='chip"+(vgTypeSource==="word"?" active":"")+"' data-vg-src='word'>⌨️ Từ / cụm trong Kho từ</button>"+
  "<button class='chip"+(vgTypeSource==="sentence"?" active":"")+"' data-vg-src='sentence'>✍️ Câu tiếng Anh</button></div>"+
  "<div class='type-game'>"+
  "<div>"+(wordIsConcrete(w)?vocabScene(w,"lg","Hình minh họa gợi ý nghĩa: "+w.meaning):contextPanelHtml(w))+
  "<p class='small muted' style='text-align:center;margin:11px 0 0;font-weight:750'>"+(wordIsConcrete(w)?"Ảnh thật gợi ý nghĩa":"Cụm trừu tượng: gợi ý bằng câu ngữ cảnh")+" · tầng "+LVL_NAMES[wordLevel(w.id)]+" · "+esc(w.topic)+"</p>"+
  vgHandsHtml(nextFinger)+
  "<p class='small muted' style='text-align:center;margin:2px 0 0;font-weight:700'>Đặt 8 ngón lên hàng cơ sở A S D F – J K L ;, hai ngón cái ở phím cách.</p></div>"+
  "<div><div class='type-meaning'>"+esc(st.meaning)+"</div>"+
  (st.sub?"<p class='small muted' style='text-align:center;margin:-4px 0 10px;font-weight:750'>"+esc(st.sub)+"</p>":"")+
  "<div class='type-box'><div class='type-slots"+(answer.length>24?" compact":"")+"' aria-label='Ô gõ từng chữ cái'>"+vgTypeSlotsHtml(st)+"</div>"+
  "<div class='small muted' style='font-weight:750'>"+answer.length+" chữ cái"+(st.text.trim().split(/\s+/).length>1?" · "+st.text.trim().split(/\s+/).length+" từ":"")+"</div></div>"+
  "<div class='type-stats'><span>⏱ Tốc độ "+stats.wpm+" từ/phút</span><span>🎯 Chính xác "+stats.acc+"%</span>"+
  "<span>⌨️ Đã gõ "+st.keys+" phím</span></div>"+
  (st.msg?"<div class='type-msg "+(st.status==="correct"?"right":"wrong")+"' style='margin-top:13px'>"+esc(st.msg)+"</div>":"")+
  (finished
    ? "<div class='type-answer' style='margin-top:15px'><div class='word'>"+esc(st.text)+"</div>"+
      "<div class='ipa'>"+esc(w.word)+(w.ipa?" · "+esc(w.ipa):"")+" · "+esc(w.meaning)+"</div>"+
      (w.colloc&&w.colloc!==w.word?"<p style='margin:9px 0 0'><b>Collocation:</b> "+esc(w.colloc)+"</p>":"")+
      (w.example&&vgTypeSource==="word"?"<p style='margin:7px 0 0'><b>Ví dụ:</b> "+esc(w.example)+"</p>":"")+
      "<div class='row' style='margin-top:14px;justify-content:center'><button class='btn small ice' id='vgTypeSay'>🔊 Nghe phát âm</button>"+
      "<button class='btn green' id='vgTypeNext'>"+(vgTypeSource==="sentence"?"Câu tiếp theo →":"Từ tiếp theo →")+"</button></div></div>"
    : "<p class='type-tries' style='margin:12px 0 4px'>Còn "+st.tries+" lần thử"+(st.hints?" · đã gợi ý "+st.hints+" chữ":"")+"</p>"+
      (nextFinger?"<p class='type-finger-note'>Chữ tiếp theo dùng <b>"+nextFinger[2]+"</b></p>":"")+
      "<div class='type-kb' aria-label='Bàn phím ảo theo vùng ngón tay' style='margin-top:10px'>"+kbRows.map(function(row,ri){
        return "<div class='type-kb-row'>"+row.split("").map(function(k){
          var f=vgFingerOf(k);
          return "<button class='type-key f-"+f[1]+(k===nextCh?" next":"")+((k==="f"||k==="j")?" home":"")+
          "' data-vg-key='"+k+"' aria-label='Chữ "+k+", "+f[2]+"'>"+k+"</button>";
        }).join("")+(ri===2?"<button class='type-key wide' data-vg-key='back' aria-label='Xoá chữ'>⌫ Xoá</button>":"")+"</div>";
      }).join("")+"</div>"+
      "<div class='row' style='margin-top:13px;justify-content:center'>"+
      "<button class='btn small' id='vgTypeHint'>💡 Gợi ý mở chữ</button>"+
      "<button class='btn primary' id='vgTypeCheck'>✓ Kiểm tra</button></div>"+
      "<p class='small muted' style='text-align:center;margin:10px 0 0;font-weight:700'>Gõ bằng bàn phím thật đúng 10 ngón, hoặc bấm phím ảo — màu phím trùng màu ngón trên hình bàn tay.</p>")+
  "</div></div>";
  document.querySelectorAll("[data-vg-src]").forEach(function(b){b.onclick=function(){
    if(vgTypeSource===b.dataset.vgSrc)return;
    vgTypeSource=b.dataset.vgSrc;vg.type=null;renderGameOrFlash();
  };});
  if($("vgTypeSay"))$("vgTypeSay").onclick=function(){speak(st.text,"en-US");};
  if($("vgTypeNext"))$("vgTypeNext").onclick=function(){vg.type=null;renderGameOrFlash();};
  if($("vgTypeHint"))$("vgTypeHint").onclick=function(){
    if(st.hints<answer.length-1){st.hints++;st.msg="";renderGameOrFlash();}
    else toast("Đã gợi ý gần hết rồi — gõ nốt chữ cuối nhé!");
  };
  if($("vgTypeCheck"))$("vgTypeCheck").onclick=function(){vgTypeCheck();};
  document.querySelectorAll("[data-vg-key]").forEach(function(b){b.onclick=function(){
    vgTypeKey(b.dataset.vgKey);
  };});
}
function vgTypeKey(k){
  var st=vg.type;
  if(!st||st.status!=="playing")return;
  var answer=vgTypeAnswer(st);
  if(k==="back"){
    if(st.typed.length){delete st.marks[st.typed.length-1];st.typed=st.typed.slice(0,-1);}
    renderGameOrFlash();return;
  }
  if(!/^[a-z]$/.test(k)||st.typed.length>=answer.length)return;
  if(!st.startedAt)st.startedAt=Date.now();
  var pos=st.typed.length,ok=k===answer[pos];
  st.keys++;if(ok)st.correctKeys++;
  st.marks[pos]=ok;
  st.typed+=k;
  if(!ok){
    var f=vgFingerOf(answer[pos]);
    st.msg="Chữ '"+answer[pos]+"' dùng "+(f?f[2]:"ngón đúng")+" nhé — ô sai đã tô nhẹ, xoá rồi gõ lại hoặc gõ tiếp.";
  }else st.msg="";
  if(st.typed.length>=answer.length){vgTypeCheck();return;}
  renderGameOrFlash();
}
function vgTypeCheck(){
  var st=vg.type;
  if(!st||st.status!=="playing")return;
  var w=st.w,answer=vgTypeAnswer(st);
  if(st.typed.length<answer.length){
    toast("Gõ đủ "+answer.length+" chữ cái rồi bấm Kiểm tra nhé!");
    return;
  }
  var stats=vgTypeStats(st);
  if(st.typed===answer){
    var clean=st.tries===3&&st.hints===0;
    st.status="correct";vg.total++;vg.correct++;
    vg.combo++;if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;
    vgMarkWord(w,clean?2:1);
    vgAward(clean?20:12,"vg-type");
    st.msg=(clean?"🎉 Chính xác ngay lần đầu!":"🎉 Đúng rồi! Cứ luyện là thuộc dần.")+
      " Tốc độ "+stats.wpm+" từ/phút · chính xác "+stats.acc+"%.";
    speak(st.text,"en-US");
  }else{
    st.tries--;vg.combo=0;
    if(st.tries<=0){
      st.status="failed";vg.total++;
      vgMarkWord(w,0);
      st.msg="Hết lượt thử rồi — đáp án ở dưới, đọc to lên rồi sang câu mới nhé! Chính xác "+stats.acc+"%.";
    }else{
      st.msg="Chưa đúng, bạn thử lại nhé!";
      if(st.hints<answer.length-1)st.hints++;
      st.typed="";st.marks={};
    }
  }
  renderGameOrFlash();
}
document.addEventListener("keydown",function(e){
  if(currentPage!=="game"||flashMode!=="type"||!vg.type||vg.type.status!=="playing")return;
  var t=e.target,tag=t&&t.tagName;
  if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable))return;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==="Backspace"){e.preventDefault();vgTypeKey("back");}
  else if(e.key==="Enter"){e.preventDefault();vgTypeCheck();}
  else if(/^[a-zA-Z]$/.test(e.key)){e.preventDefault();vgTypeKey(e.key.toLowerCase());}
  else if(/^Key[A-Z]$/.test(e.code||"")){e.preventDefault();vgTypeKey(e.code.slice(3).toLowerCase());}
});
/* ----- Phân loại từ cụ thể / trừu tượng -----
   Game hình (nhìn hình, nghe chọn hình, nối từ–hình) chỉ dùng từ/cụm
   cụ thể có ảnh thật khớp rõ nghĩa. Cụm trừu tượng (as soon as,
   acquire knowledge…) học trong game ngữ cảnh: điền cụm vào câu ví dụ
   hoặc chọn nghĩa đúng, kèm gợi ý tiếng Việt — không đoán mò theo hình. */
var CONCRETE_WORDS={
"distance learning":1,"tuition fees":1,"renewable energy":1,"climate change":1,
"natural resources":1,"air pollution":1,"social media":1,"artificial intelligence":1,
"online shopping":1,"screen time":1,"urban areas":1,"traffic congestion":1,
"public transport":1,"balanced diet":1,"regular exercise":1,"suffer from stress":1,
"medical care":1};
var ABSTRACT_WORDS={
"acquire knowledge":1,"academic performance":1,"meet a deadline":1,"critical thinking":1,
"reduce emissions":1,"reduce carbon emissions":1,"raise awareness":1,
"access to the internet":1,"keep in touch":1,"standard of living":1,"generation gap":1,
"quality of life":1,"mental health":1,"lead a healthy lifestyle":1,"job opportunities":1,
"work experience":1,"earn a living":1,"working conditions":1,"career prospects":1,
"work-life balance":1,"as soon as":1,"expand your vocabulary":1,"expand our vocabulary":1};
var CONCRETE_HINT=/\b(breakfast|lunch|dinner|coffee|tea|cat|dog|rain|bus|train|market|library|school|hospital|doctor|book|phone|computer|car|bicycle|bike|tree|flower|rice|water|house|room|kitchen|bed|shower|teeth|hair|hand|face|happy|sad|tired|angry|hungry|sleep|wake|brush|wash|cook|eat|drink|walk|run|swim|football|music|film|photo|ticket|passport|groceries|vegetables|fruit|bread|milk|egg|shoes|shirt|dress|hat|bag|key|door|window|table|chair|garden|beach|mountain|river|sea|sun|moon|star|snow|wind|fire)\b|ăn sáng|ăn trưa|ăn tối|cà phê|con mèo|con chó|trời mưa|xe buýt|chợ|thư viện|trường học|bệnh viện|bác sĩ|cuốn sách|điện thoại|máy tính|xe đạp|cái cây|hoa|rau|trái cây|bánh mì|sữa|giày|áo|mũ|túi|chìa khóa|cửa|bàn|ghế|vườn|bãi biển|núi|sông|biển|mặt trời|mặt trăng|tuyết|đánh răng|tắm|nấu ăn|đi bộ|chạy|bơi|bóng đá|âm nhạc|phim|vé|hộ chiếu|vui|buồn|mệt|đói|ngủ|thức dậy/i;
function wordIsConcrete(w){
  if(!w)return false;
  if(w.hasImg||w.picUrl)return true;
  var word=String(w.word||"").trim().toLowerCase();
  if(ABSTRACT_WORDS[word])return false;
  if(CONCRETE_WORDS[word])return true;
  if(/[+\\/]|\.\.\./.test(word))return false;
  return CONCRETE_HINT.test(word+" "+String(w.meaning||""));
}
function wordCloze(w){
  var ex=String(w.example||"").trim();
  if(!ex)return "";
  var word=String(w.word||"").trim();
  var idx=ex.toLowerCase().indexOf(word.toLowerCase());
  if(idx<0&&w.colloc){
    var c=String(w.colloc).trim();
    idx=ex.toLowerCase().indexOf(c.toLowerCase());
    if(idx>=0)return ex.slice(0,idx)+"_____"+ex.slice(idx+c.length);
  }
  if(idx<0)return "";
  return ex.slice(0,idx)+"_____"+ex.slice(idx+word.length);
}
function contextPanelHtml(w){
  var cloze=wordCloze(w);
  return "<div class='gram-formula' style='margin:14px 0'>"+
  "<div style='font-size:16px'>🧩 Cụm trừu tượng — học trong câu, không đoán theo hình</div>"+
  (cloze?"<div style='margin-top:8px'>"+esc(cloze)+"</div>"
        :(w.example?"<div style='margin-top:8px'>"+esc(w.example)+"</div>":""))+
  "</div>";
}
/* ----- Game ngữ cảnh: điền cụm vào câu / chọn nghĩa đúng ----- */
function vgContextPool(){
  return flashList().filter(function(w){
    return !wordIsConcrete(w)&&w.meaning&&(wordCloze(w)||w.example||w.colloc);
  });
}
function vgNewContext(pool){
  var w=vgPick(pool);
  var others=shuffle(pool.filter(function(x){return x.id!==w.id;})).slice(0,3);
  var kind=wordCloze(w)&&(vg.total%2===0)?"cloze":"meaning";
  vg.context={w:w,kind:kind,opts:shuffle([w].concat(others)),picked:"",done:false};
}
function renderVgContext(head,pool){
  if(pool.length<4){
    $(vgPageId()).innerHTML=head+"<div class='empty'>Chủ đề này chưa đủ cụm trừu tượng để chơi ngữ cảnh.<br>"+
    "<button class='btn primary' style='margin-top:12px' onclick=\"flashTopic='Tất cả';vgResetRound();renderGame()\">Chơi tất cả chủ đề →</button></div>";
    bindFlashChips();bindVgModeBar();return;
  }
  if(!vg.context)vgNewContext(pool);
  var st=vg.context,w=st.w;
  var cloze=wordCloze(w);
  var question=st.kind==="cloze"
    ? "<p class='small muted' style='margin:0;font-weight:700'>Điền cụm còn thiếu vào câu. Gợi ý nghĩa: <b>"+esc(w.meaning)+"</b></p>"+
      "<div class='shadow-sent' style='margin-top:13px'>"+esc(cloze)+"</div>"
    : "<p class='small muted' style='margin:0;font-weight:700'>Cụm này nghĩa là gì? Đọc câu ví dụ để đoán theo ngữ cảnh.</p>"+
      "<div class='shadow-sent' style='margin-top:13px'>"+esc(w.word)+"</div>"+
      (w.example?"<p style='margin:11px 0 0;font-weight:700'>Ví dụ: "+esc(w.example)+"</p>":"")+
      (w.colloc&&w.colloc!==w.word?"<p class='small muted' style='margin:6px 0 0;font-weight:700'>Collocation: "+esc(w.colloc)+"</p>":"");
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='card' style='background:linear-gradient(150deg,#EFFAF1,#FFF6E8)'>"+
  "<span class='kicker'>🧩 Học trong câu · cụm trừu tượng</span>"+
  "<h3 style='font-size:24px;margin:8px 0 4px'>"+(st.kind==="cloze"?"Điền cụm còn thiếu":"Chọn nghĩa đúng")+"</h3>"+
  question+
  "<div class='vg-opts' style='margin-top:15px'>"+st.opts.map(function(o){
    var label=st.kind==="cloze"?o.word:o.meaning;
    var cls="vg-opt"+(st.done&&o.id===w.id?" right":st.done&&o.id===st.picked?" wrong":"");
    return "<button type='button' class='"+cls+"' data-vg-context='"+esc(o.id)+"'"+(st.done?" disabled":"")+">"+esc(label)+"</button>";
  }).join("")+"</div>"+
  (st.done?"<div class='vg-feedback"+(st.picked===w.id?"":" bad")+"'>"+
    (st.picked===w.id?"🎉 Đúng rồi! ":"Chưa đúng — đáp án là ")+"<b>"+esc(w.word)+"</b> · "+esc(w.meaning)+
    (w.example?"<br>Ví dụ: "+esc(w.example):"")+"</div>":"")+
  "<div class='row' style='margin-top:14px'>"+
  "<button class='btn small ice' id='vgContextSay'>🔊 Nghe cụm từ</button>"+
  (st.done?"<button class='btn terra' id='vgContextNext'>Câu tiếp theo →</button>":"")+
  "</div></div>";
  bindFlashChips();bindVgModeBar();
  document.querySelectorAll("[data-vg-context]").forEach(function(b){b.onclick=function(){
    if(st.done)return;
    st.picked=b.dataset.vgContext;st.done=true;vg.total++;
    if(st.picked===w.id){
      vg.correct++;vg.combo++;if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;
      vgMarkWord(w,2);vgAward(15,"vg-context");speak(w.word,"en-US",0.92);
    }else{vg.combo=0;vgMarkWord(w,0);}
    renderGameOrFlash();
  };});
  if($("vgContextSay"))$("vgContextSay").onclick=function(){speak(w.example||w.word,"en-US",0.92,this);};
  if($("vgContextNext"))$("vgContextNext").onclick=function(){vg.context=null;renderGameOrFlash();};
}
/* ----- Sentence Scramble: sắp xếp từ thành câu ----- */
function vgNewScramble(){
  var sent=SCRAMBLE_POOL[Math.floor(Math.random()*SCRAMBLE_POOL.length)];
  if(vg.scramble&&vg.scramble.sent===sent)
    sent=SCRAMBLE_POOL[(SCRAMBLE_POOL.indexOf(sent)+1)%SCRAMBLE_POOL.length];
  var words=sent.split(/\s+/);
  var bank=shuffle(words.map(function(w,i){return{w:w,i:i};}));
  if(bank.map(function(x){return x.w;}).join(" ")===sent&&bank.length>2)bank.push(bank.shift());
  vg.scramble={sent:sent,words:words,bank:bank,built:[],done:false,ok:false};
}
function renderVgScramble(head){
  if(!vg.scramble)vgNewScramble();
  var st=vg.scramble;
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='card' style='background:linear-gradient(150deg,#FFF6E8,#EFF6FD)'>"+
  "<span class='kicker'>🔀 Sentence Scramble</span>"+
  "<h3 style='font-size:24px;margin:8px 0 4px'>Sắp xếp các từ thành câu đúng</h3>"+
  "<p class='small muted' style='margin:0;font-weight:700'>Bấm từ theo thứ tự; bấm vào từ đã xếp để bỏ ra.</p>"+
  "<div class='gram-built' style='margin-top:14px' aria-label='Câu bạn đang xếp'>"+
  (st.built.length?st.built.map(function(bi,pos){
    return "<button type='button' class='gram-word in-built' data-vg-scr-unpick='"+pos+"'"+(st.done?" disabled":"")+">"+esc(st.bank[bi].w)+"</button>";
  }).join(""):"<span class='small muted' style='font-weight:700'>Câu của bạn sẽ hiện ở đây…</span>")+"</div>"+
  "<div class='gram-bank'>"+st.bank.map(function(x,bi){
    var used=st.built.indexOf(bi)>=0;
    return "<button type='button' class='gram-word"+(used?" used":"")+"' data-vg-scr-pick='"+bi+"'"+
    ((used||st.done)?" disabled":"")+">"+esc(x.w)+"</button>";
  }).join("")+"</div>"+
  (st.done?"<div class='vg-feedback"+(st.ok?"":" bad")+"'>"+
    (st.ok?"🎉 Chính xác! ":"Chưa đúng — câu đúng là: ")+"<b>"+esc(st.sent)+"</b></div>":"")+
  "<div class='row' style='margin-top:14px'>"+
  (st.done
    ? "<button class='btn terra' id='vgScrNext'>Câu tiếp theo →</button><button class='btn ice' id='vgScrSay'>🔊 Nghe câu</button>"
    : "<button class='btn green' id='vgScrCheck'>✓ Kiểm tra</button><button class='btn' id='vgScrClear'>↺ Xếp lại</button>")+
  "</div></div>";
  bindFlashChips();bindVgModeBar();
  document.querySelectorAll("[data-vg-scr-pick]").forEach(function(b){b.onclick=function(){
    st.built.push(parseInt(b.dataset.vgScrPick,10));renderGameOrFlash();
  };});
  document.querySelectorAll("[data-vg-scr-unpick]").forEach(function(b){b.onclick=function(){
    st.built.splice(parseInt(b.dataset.vgScrUnpick,10),1);renderGameOrFlash();
  };});
  if($("vgScrClear"))$("vgScrClear").onclick=function(){st.built=[];renderGameOrFlash();};
  if($("vgScrCheck"))$("vgScrCheck").onclick=function(){
    if(st.built.length<st.words.length){toast("Xếp đủ "+st.words.length+" từ rồi kiểm tra nhé.");return;}
    var built=st.built.map(function(bi){return st.bank[bi].w;}).join(" ");
    st.ok=built.toLowerCase()===st.sent.toLowerCase();
    st.done=true;vg.total++;
    if(st.ok){vg.correct++;vg.combo++;if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;vgAward(15,"vg-scramble");speak(st.sent,"en-US",0.92);}
    else vg.combo=0;
    renderGameOrFlash();
  };
  if($("vgScrNext"))$("vgScrNext").onclick=function(){vg.scramble=null;renderGameOrFlash();};
  if($("vgScrSay"))$("vgScrSay").onclick=function(){speak(st.sent,"en-US",0.92);};
}
/* ----- Collocation Match: nối động từ với cụm đi kèm ----- */
function vgNewColloc(){
  var pairs=shuffle(MATCH_POOL.slice()).slice(0,6);
  vg.colloc={pairs:pairs,left:shuffle(pairs.map(function(p,i){return{t:p[0],i:i};})),
    right:shuffle(pairs.map(function(p,i){return{t:p[1],i:i};})),
    sel:-1,matched:{},wrong:-1,done:false};
}
function renderVgColloc(head){
  if(!vg.colloc)vgNewColloc();
  var st=vg.colloc,matchedN=Object.keys(st.matched).length;
  function col(items,side){
    return "<div style='display:grid;gap:9px'>"+items.map(function(x,pos){
      var isMatched=!!st.matched[x.i];
      var sel=side==="left"&&st.sel===pos;
      return "<button type='button' class='gram-word"+(isMatched?" in-built":"")+"' data-vg-col-"+side+"='"+pos+"'"+
      (isMatched?" disabled":"")+" style='text-align:left;min-height:46px"+(sel?";outline:3px solid var(--pink);outline-offset:1px":"")+"'>"+
      (isMatched?"✓ ":"")+esc(x.t)+"</button>";
    }).join("")+"</div>";
  }
  $(vgPageId()).innerHTML=head+vgScoreHtml()+
  "<div class='card' style='background:linear-gradient(150deg,#F3EFFF,#FFF6FA)'>"+
  "<span class='kicker'>🔗 Collocation Match</span>"+
  "<h3 style='font-size:24px;margin:8px 0 4px'>Nối động từ với cụm từ đi kèm</h3>"+
  "<p class='small muted' style='margin:0;font-weight:700'>Bấm một động từ bên trái, rồi bấm cụm đi kèm đúng ở bên phải. Đã nối "+matchedN+"/"+st.pairs.length+" cặp.</p>"+
  "<div style='display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px'>"+
  col(st.left,"left")+col(st.right,"right")+"</div>"+
  (st.done?"<div class='vg-feedback'>🎉 Nối đúng cả "+st.pairs.length+" cặp collocation!</div>":"")+
  "<div class='row' style='margin-top:14px'><button class='btn terra' id='vgColNext'>"+(st.done?"Vòng tiếp theo →":"↻ Vòng mới")+"</button></div></div>";
  bindFlashChips();bindVgModeBar();
  document.querySelectorAll("[data-vg-col-left]").forEach(function(b){b.onclick=function(){
    st.sel=parseInt(b.dataset.vgColLeft,10);renderGameOrFlash();
  };});
  document.querySelectorAll("[data-vg-col-right]").forEach(function(b){b.onclick=function(){
    if(st.sel<0){toast("Chọn một động từ bên trái trước nhé.");return;}
    var left=st.left[st.sel],right=st.right[parseInt(b.dataset.vgColRight,10)];
    vg.total++;
    if(left.i===right.i){
      st.matched[left.i]=1;st.sel=-1;vg.correct++;vg.combo++;
      if(vg.combo>vg.bestCombo)vg.bestCombo=vg.combo;
      vgAward(10,"vg-colloc");
      speak(left.t+" "+right.t,"en-US",0.92);
      if(Object.keys(st.matched).length>=st.pairs.length)st.done=true;
    }else{
      vg.combo=0;st.sel=-1;
      toast("Chưa đúng cặp — thử lại nhé: “"+left.t+"” đi với cụm nào?");
    }
    renderGameOrFlash();
  };});
  if($("vgColNext"))$("vgColNext").onclick=function(){vg.colloc=null;renderGameOrFlash();};
}
/* ================= KHO TỪ & SỔ LỖI ================= */
var vaultQ="",vaultTopic="Tất cả",vaultLevel="all";
var nwPic="",nwPicManual=false,nwPendingImg=null,nwPendingUrl="",vaultImgTargetId=null;
function renderVault(){
  var words=allWords().filter(function(w){
    if(vaultTopic!=="Tất cả"&&w.topic!==vaultTopic)return false;
    if(vaultLevel!=="all"&&wordLevel(w.id)!==parseInt(vaultLevel,10))return false;
    if(vaultQ&&(w.word+" "+w.meaning).toLowerCase().indexOf(vaultQ.toLowerCase())<0)return false;
    return true;
  });
  var errStats={};S.errors.forEach(function(e){errStats[e.type]=(errStats[e.type]||0)+1;});
  var topErrs=Object.keys(errStats).sort(function(a,b){return errStats[b]-errStats[a];}).slice(0,5);
  $("page-vault").innerHTML=
  "<div class='page-head'><span class='kicker'>[07] Kho từ &amp; Sổ lỗi</span><h2>Tài sản ngôn ngữ của bạn</h2><p>Mỗi cụm từ có một ảnh thật đúng nghĩa để nhớ bằng mắt. Thêm từ mới, web tự gợi ý ảnh; bạn tìm ảnh thật khác hoặc gắn ảnh của riêng mình được.</p></div>"+
  "<div class='grid g2'>"+
    "<div class='card'><span class='kicker'>Thêm cụm từ mới</span><h3 style='font-size:23px;margin:4px 0 6px'>Gặp cụm hay là nạp ngay</h3>"+
    "<label class='f' for='nwWord'>Từ / cụm từ *</label><input type='text' id='nwWord' placeholder='Ví dụ: take into account'>"+
    "<label class='f' for='nwMeaning'>Nghĩa tiếng Việt *</label><input type='text' id='nwMeaning' placeholder='Ví dụ: tính đến, cân nhắc'>"+
    "<label class='f' for='nwIpa'>IPA (không bắt buộc)</label><input type='text' id='nwIpa' placeholder='/teɪk ˈɪntuː əˈkaʊnt/'>"+
    "<label class='f' for='nwExample'>Câu ví dụ</label><input type='text' id='nwExample' placeholder='We must take the cost into account.'>"+
    "<label class='f' for='nwTopic'>Chủ đề</label><select id='nwTopic'>"+["Education","Environment","Technology","Society","Health","Work","Listening","IELTS"].map(function(t){return "<option>"+t+"</option>";}).join("")+"</select>"+
    "<label class='f'>Ảnh thật minh họa</label><div class='nw-pic-row'><span id='nwPicPreview'>"+(nwPendingUrl?"<div class='vscene vscene-sm'><img class='vimg' src='"+nwPendingUrl+"' alt='Ảnh bạn vừa chọn'></div>":vocabScene({id:"nw",word:"",meaning:"",topic:"Education",photoKey:nwPic,hasImg:false},"sm"))+"</span>"+
    "<span class='row'><button class='btn small' id='nwFind' type='button'>🔎 Tìm ảnh thật</button>"+
    "<button class='btn small' id='nwUpload' type='button'>🖼️ Tải ảnh của tôi</button>"+
    (nwPendingUrl?"<button class='btn small' id='nwClearImg' type='button' style='color:var(--red)'>Bỏ ảnh</button>":"")+"</span></div>"+
    "<p class='small muted' style='margin:8px 0 0'>Gõ từ và nghĩa, web tự gợi ý ảnh thật. Chưa đúng ý thì bấm Tìm ảnh thật để chọn ảnh khác. Ảnh bạn chọn chỉ lưu trên máy này.</p>"+
    "<input type='file' id='nwImgFile' accept='image/*' hidden>"+
    "<button class='btn primary' id='addWord' style='margin-top:16px'>+ Thêm vào kho từ</button></div>"+
    "<div class='card'><span class='kicker'>Sổ lỗi</span><h3 style='font-size:23px;margin:4px 0 10px'>Lỗi hay gặp nhất</h3>"+
    (topErrs.length?"<div class='grid' style='gap:8px'>"+topErrs.map(function(t){return "<div class='spread'><span class='tag' style='background:var(--red2)'>"+esc(t)+"</span><b>"+errStats[t]+" lần</b></div>";}).join("")+"</div>"
      :"<div class='empty'>Sổ lỗi đang trống — tốt đấy!<br><span class='small'>Khi làm bài dịch hoặc flashcard, bấm “Lưu vào sổ lỗi” để ghi lại điểm yếu cần ôn.</span></div>")+
    (S.errors.length?"<hr class='rule'><div class='grid' style='gap:10px;max-height:340px;overflow:auto'>"+S.errors.slice(0,20).map(function(e,i){
      return "<div class='formula'><div class='spread'><b>"+esc(e.type)+"</b><span class='small muted'>"+esc(e.date)+"</span></div><p class='small' style='margin:5px 0'>"+esc(e.detail)+"</p>"+(e.fix?"<p class='small muted' style='margin:5px 0'>💡 "+esc(e.fix)+"</p>":"")+"<button class='btn small' data-delerr='"+i+"'>Đã sửa xong, xoá</button></div>";
    }).join("")+"</div>":"")+
    "</div></div>"+
  "<div class='card' style='margin-top:16px'><div class='spread'><div><span class='kicker'>Kho từ</span><h3 style='font-size:23px;margin-top:4px'>"+words.length+" cụm đang hiển thị</h3></div></div>"+
  "<div class='grid g3' style='margin:14px 0'><input type='search' id='vaultSearch' placeholder='🔍 Tìm từ hoặc nghĩa…' value='"+esc(vaultQ)+"'>"+
  "<select id='vaultTopicSel'>"+["Tất cả","Education","Environment","Technology","Society","Health","Work","Listening","IELTS"].map(function(t){return "<option"+(t===vaultTopic?" selected":"")+">"+t+"</option>";}).join("")+"</select>"+
  "<select id='vaultLevelSel'><option value='all'"+(vaultLevel==="all"?" selected":"")+">Mọi cấp độ</option>"+LVL_NAMES.map(function(n,i){return "<option value='"+i+"'"+(vaultLevel===String(i)?" selected":"")+">"+n+"</option>";}).join("")+"</select></div>"+
  (words.length?"<div class='grid' style='gap:10px'>"+words.map(function(w){
    var lv=wordLevel(w.id);
    return "<div class='word-row'><div class='wthumb'>"+(wordIsConcrete(w)?vocabScene(w,"sm"):"<div class='vscene vscene-sm' role='img' aria-label='Cụm trừu tượng, học trong câu'><span class='vempty' style='font-size:26px'>🧩</span></div>")+"</div>"+
    "<div style='flex:1;min-width:190px'><span class='w'>"+esc(w.word)+"</span> <span class='mono small muted'>"+esc(w.ipa||"")+"</span><br><span class='small'>"+esc(w.meaning)+"</span><br><span class='small muted'>"+esc(w.example||"")+"</span>"+
    "<div class='row' style='margin-top:9px'><button class='btn small' data-pic-find='"+esc(w.id)+"'>🔎 Tìm ảnh thật</button>"+
    "<button class='btn small' data-pic-upload='"+esc(w.id)+"'>🖼️ Ảnh của tôi</button>"+
    (w.hasImg?"<button class='btn small' data-pic-delimg='"+esc(w.id)+"' style='color:var(--red)'>Xoá ảnh</button>":"")+"</div></div>"+
    "<span class='tag'>"+esc(w.topic)+"</span>"+
    "<button class='btn small ice' data-say='"+esc(w.word)+"'>🔊</button>"+
    "<select data-lvlsel='"+w.id+"' style='width:auto'>"+LVL_NAMES.map(function(n,i){return "<option value='"+i+"'"+(i===lv?" selected":"")+">"+n+"</option>";}).join("")+"</select>"+
    "<button class='btn small' data-delword='"+w.id+"' style='color:var(--red)'>Xoá</button></div>";
  }).join("")+"</div>"
  :"<div class='empty'>Không tìm thấy cụm nào khớp bộ lọc.<br><span class='small'>Thử xoá từ khoá tìm kiếm, hoặc thêm cụm mới ở ô phía trên.</span></div>")+
  "</div><input type='file' id='vaultImgFile' accept='image/*' hidden>";
  function nwRefreshPreview(){
    var pv=$("nwPicPreview");if(!pv)return;
    pv.innerHTML=nwPendingUrl?"<div class='vscene vscene-sm'><img class='vimg' src='"+nwPendingUrl+"' alt='Ảnh bạn vừa chọn'></div>"
      :vocabScene({id:"nw",word:$("nwWord").value,meaning:$("nwMeaning").value,topic:$("nwTopic").value,photoKey:nwPic,hasImg:false},"sm");
  }
  function nwSuggest(){
    if(nwPicManual||nwPendingUrl)return;
    nwPic=suggestPic($("nwWord").value,$("nwMeaning").value,$("nwTopic").value);
    nwRefreshPreview();
  }
  ["nwWord","nwMeaning"].forEach(function(id){$(id).addEventListener("input",nwSuggest);});
  $("nwTopic").addEventListener("change",nwSuggest);
  $("nwFind").onclick=function(){
    var q=$("nwWord").value.trim();
    if(!q){toast("Gõ từ tiếng Anh trước, rồi bấm Tìm ảnh thật nhé!");$("nwWord").focus();return;}
    openPhotoFinder(q,function(blob,meta){
      if(blob){
        nwPendingImg=blob;
        if(nwPendingUrl)URL.revokeObjectURL(nwPendingUrl);
        nwPendingUrl=URL.createObjectURL(blob);
        renderVaultKeepForm();
        toast("Đã chọn ảnh thật — bấm Thêm vào kho từ để lưu cùng từ này.");
      }else if(meta&&meta.thumb){
        nwPendingImg=null;nwPendingUrl=meta.thumb;nwPicManual=true;
        renderVaultKeepForm();
        toast("Đã chọn ảnh thật — bấm Thêm vào kho từ để lưu cùng từ này.");
      }
    });
  };
  function renderVaultKeepForm(){
    var keep={word:$("nwWord").value,meaning:$("nwMeaning").value,ipa:$("nwIpa").value,example:$("nwExample").value,topic:$("nwTopic").value};
    renderVault();
    $("nwWord").value=keep.word;$("nwMeaning").value=keep.meaning;$("nwIpa").value=keep.ipa;
    $("nwExample").value=keep.example;$("nwTopic").value=keep.topic;
  }
  $("nwUpload").onclick=function(){$("nwImgFile").click();};
  $("nwImgFile").addEventListener("change",function(){
    var f=this.files[0];this.value="";if(!f)return;
    if(!/^image\//.test(f.type||"")){toast("Hãy chọn file ảnh (JPG/PNG) nhé.");return;}
    nwPendingImg=f;
    if(nwPendingUrl)URL.revokeObjectURL(nwPendingUrl);
    nwPendingUrl=URL.createObjectURL(f);
    renderVaultKeepForm();
    toast("Đã chọn ảnh — bấm Thêm vào kho từ để lưu cùng từ này.");
  });
  if($("nwClearImg"))$("nwClearImg").onclick=function(){
    if(nwPendingUrl)URL.revokeObjectURL(nwPendingUrl);
    nwPendingUrl="";nwPendingImg=null;nwPicManual=false;
    renderVaultKeepForm();nwSuggest();
  };
  $("addWord").onclick=function(){
    var word=$("nwWord").value.trim(),meaning=$("nwMeaning").value.trim();
    if(!word||!meaning){toast("Hãy điền ít nhất cụm từ và nghĩa nhé!");return;}
    var topic=$("nwTopic").value;
    var pic=nwPicManual?nwPic:suggestPic(word,meaning,topic);
    var id="c"+Date.now();
    S.custom.unshift({id:id,word:word,ipa:$("nwIpa").value.trim(),meaning:meaning,colloc:word,example:$("nwExample").value.trim(),topic:topic,pic:pic,custom:true});
    save();addXP(3,"Đã nạp cụm mới '"+word+"' vào kho!",{kind:"repeat",key:"vocab-add",cap:9});
    var pending=nwPendingImg;
    var pendingRemote=(!pending&&nwPendingUrl&&/^https?:/.test(nwPendingUrl))?nwPendingUrl:"";
    nwPic="";nwPicManual=false;nwPendingImg=null;
    if(nwPendingUrl&&/^blob:/.test(nwPendingUrl))URL.revokeObjectURL(nwPendingUrl);
    nwPendingUrl="";
    if(pendingRemote){ensurePicState();S.picUrl[id]=pendingRemote;save();}
    if(pending){
      saveVocabImage(id,pending).then(function(){
        toast("Ảnh của bạn đã gắn cho '"+word+"' và lưu trên máy này.");
        if(currentPage==="vault")renderVault();
      }).catch(function(){toast("Từ đã lưu, nhưng ảnh chưa lưu được. Gắn lại ảnh ở dòng của từ nhé.");});
    }
    renderVault();
  };
  loadVocabImages();
  document.querySelectorAll("[data-pic-find]").forEach(function(b){
    b.onclick=function(){
      var id=b.dataset.picFind,w=null;
      allWords().forEach(function(x){if(x.id===id)w=x;});
      openPhotoFinder(w?w.word:"",function(blob,meta){
        applyFoundPhoto(id,blob,meta,w?w.word:"",renderVault);
      });
    };
  });
  document.querySelectorAll("[data-pic-upload]").forEach(function(b){
    b.onclick=function(){vaultImgTargetId=b.dataset.picUpload;$("vaultImgFile").click();};
  });
  $("vaultImgFile").addEventListener("change",function(){
    var f=this.files[0];this.value="";
    if(!f||!vaultImgTargetId)return;
    var id=vaultImgTargetId;vaultImgTargetId=null;
    saveVocabImage(id,f).then(function(){
      toast("Đã gắn ảnh của bạn — ảnh lưu trên máy này, mở lại vẫn còn.");
      renderVault();
    }).catch(function(){toast("Chưa lưu được ảnh. Hãy chọn file ảnh (JPG/PNG) rồi thử lại nhé.");});
  });
  document.querySelectorAll("[data-pic-delimg]").forEach(function(b){
    b.onclick=function(){
      deleteVocabImage(b.dataset.picDelimg).then(function(){
        toast("Đã xoá ảnh bạn chọn, quay lại ảnh thật sẵn có.");
        renderVault();
      });
    };
  });
  $("vaultSearch").addEventListener("input",function(){vaultQ=this.value;var pos=this.selectionStart;renderVault();var s=$("vaultSearch");s.focus();s.setSelectionRange(pos,pos);});
  $("vaultTopicSel").onchange=function(){vaultTopic=this.value;renderVault();};
  $("vaultLevelSel").onchange=function(){vaultLevel=this.value;renderVault();};
  document.querySelectorAll("[data-say]").forEach(function(b){b.onclick=function(){speak(b.dataset.say,"en-US");};});
  document.querySelectorAll("[data-lvlsel]").forEach(function(sel){sel.onchange=function(){S.levels[sel.dataset.lvlsel]=parseInt(sel.value,10);save();toast("Đã cập nhật cấp độ từ.");};});
  document.querySelectorAll("[data-delword]").forEach(function(b){b.onclick=function(){
    var id=b.dataset.delword;
    confirmBox("Xoá cụm từ này?","Cụm từ sẽ bị gỡ khỏi kho và flashcard. Bạn có thể thêm lại sau nếu cần.","Xoá cụm từ",function(){
      if(id.charAt(0)==="c")S.custom=S.custom.filter(function(c){return c.id!==id;});
      else if(S.deleted.indexOf(id)<0)S.deleted.push(id);
      ensurePicState();delete S.picEmoji[id];delete S.picUrl[id];
      save();deleteVocabImage(id);
      renderVault();toast("Đã xoá cụm từ khỏi kho.");
    });
  };});
  document.querySelectorAll("[data-delerr]").forEach(function(b){b.onclick=function(){S.errors.splice(parseInt(b.dataset.delerr,10),1);save();renderVault();};});
}
/* ================= POMODORO ================= */
var pomo={mode:"study",left:25*60,running:false,timer:null};
function pomoRender(){
  $("pomoTime").textContent=fmtTime(pomo.left);
  var m=$("pomoMode");
  m.textContent=pomo.mode==="study"?"Học 25′":"Nghỉ 5′";
  m.classList.toggle("rest",pomo.mode==="rest");
  $("pomoToggle").textContent=pomo.running?"⏸ Tạm dừng":"▶ Bắt đầu";
  refreshHeaderStats();
}
function pomoFinish(){
  beep();
  if(pomo.mode==="study"){
    var t=todayKey();S.pomo[t]=(S.pomo[t]||0)+1;save();
    addXP(25,"🍅 Hoàn thành 1 phiên Pomodoro 25 phút! Nghỉ 5 phút thôi.",{kind:"repeat",key:"pomo",cap:75});
    pomo.mode="rest";pomo.left=5*60;
  }else{
    toast("⏰ Hết giờ nghỉ — quay lại học tiếp nào!");
    pomo.mode="study";pomo.left=25*60;
  }
  pomoRender();
}
$("pomoToggle").onclick=function(){
  pomo.running=!pomo.running;
  if(pomo.running){
    pomo.timer=setInterval(function(){pomo.left--;if(pomo.left<=0){clearInterval(pomo.timer);pomo.running=false;pomo.left=0;pomoFinish();}pomoRender();},1000);
    toast(pomo.mode==="study"?"🍅 Bắt đầu phiên học 25 phút. Tập trung nhé!":"🌿 Bắt đầu nghỉ 5 phút.");
  }else{clearInterval(pomo.timer);toast("Đã tạm dừng Pomodoro.");}
  pomoRender();
};
$("pomoReset").onclick=function(){
  clearInterval(pomo.timer);pomo.running=false;pomo.mode="study";pomo.left=25*60;pomoRender();
  toast("Đã đặt lại Pomodoro về 25:00.");
};
/* ================= INIT ================= */
pomoRender();
renderHome();
if(window.location.hash==="#mic-shadowing"){
  dictState.mode="shadowing";dictState.round=3;
  go("listen");
  if(dictParts())dictSetRound(3,{});
  else{renderDictModePanel();}
  setTimeout(function(){
    var panel=$("extProgressPanel")||$("dictRoom");
    if(panel)panel.scrollIntoView({behavior:"smooth",block:"start"});
    toast("🎙 Bật mic nói theo ngay trong trang nhé — tiến độ tự ghi!");
  },350);
}
startReminderLoop();
var pcb=$("photoCreditsBtn");if(pcb)pcb.onclick=openPhotoCredits;
loadVocabImages();
setTimeout(function(){var s=$("page-home");if(s)s.classList.remove("enter");},750);
