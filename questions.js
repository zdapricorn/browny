/*
 * Browny – ngân hàng câu hỏi TOEFL ITP Section 2 (Structure & Written Expression)
 *
 * TRẠNG THÁI: BẢN NHÁP DO AI SOẠN – CẦN GIÁO VIÊN DUYỆT TRƯỚC KHI PHÁT HÀNH.
 *
 * Cách soạn:
 *  - Format, số câu, thời gian và cách ra đề lấy theo TOEFL ITP Test Taker Handbook (ETS)
 *    và bộ Official Practice Test Level 1 Vol. 3 (ETS): Structure = câu chưa hoàn chỉnh + 4 lựa chọn,
 *    Written Expression = 4 phần gạch chân, chọn phần phải sửa; Level 1 có 40 câu / 25 phút.
 *  - Danh sách điểm ngữ pháp và các dạng lỗi hay gặp tổng hợp từ tài liệu "TOEFL Grammar"
 *    và "Error Checking Part 1.1" do người dùng cung cấp, cùng nhóm kỹ năng quen thuộc của sách Longman.
 *  - TẤT CẢ câu hỏi bên dưới là câu mới, không chép hay chỉnh sửa từ câu hỏi trong các tài liệu trên.
 *
 * Định dạng:
 *  S(id, station, level, topic, "câu có _____", [4 lựa chọn], "đáp án A-D", "giải thích")
 *  W(id, station, level, topic, "câu có [4] [phần] [gạch] [chân]", "đáp án A-D", "giải thích")
 *  level: 1 = dễ, 2 = trung bình, 3 = khó
 */
(function () {
  const L = 'ABCD';
  const questions = [];
  function S(id, station, level, topic, text, options, ans, explain) {
    questions.push({ id, station, level, kind: 'Structure', topic, text, options, answer: L.indexOf(ans), explain, review: 'ai-draft' });
  }
  function W(id, station, level, topic, sentence, ans, explain) {
    const parts = sentence.split(/\[([^\]]+)\]/);
    const segs = []; let n = 0;
    parts.forEach((p, i) => {
      if (i % 2 === 1) segs.push([p, L[n++]]);
      else if (p) segs.push(p);
    });
    if (n !== 4) throw new Error('Câu ' + id + ' phải có đúng 4 phần gạch chân');
    questions.push({ id, station, level, kind: 'Written Expression', topic, segs, options: ['A', 'B', 'C', 'D'], answer: L.indexOf(ans), explain, review: 'ai-draft' });
  }

  /* ---------- Trạm 1: Chủ ngữ, động từ và liên từ ---------- */
  S('s1a', 1, 1, 'Thiếu chủ ngữ và động từ',
    'In 1915, _____ the first transcontinental telephone call in the United States.',
    ['completed engineers', 'engineers completed', 'engineers completing', 'the completion by engineers'], 'B',
    'Câu chưa có chủ ngữ và động từ chính. Chỉ có "engineers completed" cung cấp đủ cả hai. "Engineers completing" dùng V-ing nên không có động từ chính, còn "the completion by engineers" chỉ là cụm danh từ.');
  S('s1b', 1, 1, 'Thiếu động từ chính',
    'The Great Lakes _____ about one fifth of the world\'s fresh surface water.',
    ['containing', 'to contain', 'contain', 'which contain'], 'C',
    'Chủ ngữ "The Great Lakes" cần một động từ chia thì. "Containing" và "to contain" không phải động từ chính; "which contain" biến phần sau thành mệnh đề quan hệ nên câu vẫn thiếu động từ.');
  S('s1c', 1, 2, 'Because / Because of',
    '_____ honey contains very little water, it can stay edible for thousands of years.',
    ['Because of', 'Because', 'Despite', 'In spite'], 'B',
    'Phía sau là một mệnh đề đầy đủ (honey contains...), nên cần liên từ "Because". "Because of" và "Despite" chỉ đi với danh từ; "In spite" thiếu "of" và cũng sai nghĩa.');
  S('s1d', 1, 2, 'Liên từ nối mệnh đề',
    'Sea otters can float on their backs for hours _____ their thick fur traps a layer of air.',
    ['since', 'due to', 'owing', 'as a result of'], 'A',
    '"Their thick fur traps..." là mệnh đề có chủ ngữ và động từ, nên cần liên từ "since" (vì). "Due to" và "as a result of" là giới từ, chỉ đi với danh từ.');
  W('s1e', 1, 2, 'Thừa liên từ',
    'Although [the cactus] [stores] water in its stem, [but it] can still die [during] a long drought.', 'C',
    '"Although" đã nối hai mệnh đề, không dùng thêm "but". Sửa: "Although the cactus stores water..., it can still die..."');
  W('s1f', 1, 1, 'Thừa chủ ngữ',
    'The violin, [which] [has] four [strings], [it is] usually played with a bow.', 'D',
    'Chủ ngữ là "The violin". Thêm "it" là lặp chủ ngữ. Sửa: "The violin, which has four strings, is usually played with a bow."');

  /* ---------- Trạm 2: Mệnh đề quan hệ và rút gọn ---------- */
  S('s2a', 2, 2, 'Mệnh đề quan hệ',
    'Jazz, a musical style _____ in New Orleans, blends African and European traditions.',
    ['originated', 'that originated', 'it originated', 'was originated'], 'B',
    'Cần mệnh đề quan hệ bổ nghĩa cho "a musical style": "that originated". "Originate" là nội động từ nên không rút gọn thành "originated" kiểu bị động được, và cũng không có dạng "was originated".');
  S('s2b', 2, 2, 'Whose',
    'The hummingbird, _____ wings can beat more than fifty times per second, is able to hover in midair.',
    ['its', 'which', 'whose', 'that its'], 'C',
    'Cần đại từ quan hệ chỉ sở hữu đứng trước danh từ "wings": "whose wings" (đôi cánh của nó). "Its" không nối được mệnh đề; "which" không đứng trước danh từ như vậy.');
  S('s2c', 2, 2, 'Đồng vị ngữ',
    'Mount Rainier, _____, is an active volcano in Washington State.',
    ['is the highest peak in the Cascade Range', 'the highest peak in the Cascade Range', 'which the highest peak in the Cascade Range', 'it is the highest peak in the Cascade Range'], 'B',
    'Giữa hai dấu phẩy là đồng vị ngữ (một cụm danh từ giải thích cho chủ ngữ). Câu đã có động từ "is", nên chỗ trống không được thêm động từ. Phương án có "which" lại thiếu động từ sau "which".');
  S('s2d', 2, 3, 'Rút gọn mệnh đề quan hệ',
    'Scientists _____ the behavior of whales often use underwater microphones.',
    ['study', 'are studying', 'studying', 'who they study'], 'C',
    '"Studying" là dạng rút gọn của "who study" (chủ động). "Study" và "are studying" tạo ra hai động từ chính trong một câu; "who they study" thừa "they".');
  W('s2e', 2, 2, 'Whom / Whose',
    'Amelia Earhart was a pilot [whom] [achievements] [inspired] many women [to pursue] careers in aviation.', 'A',
    'Đứng trước danh từ "achievements" để chỉ sở hữu phải dùng "whose" (những thành tựu của bà). "Whom" là tân ngữ, không đứng trước danh từ.');
  W('s2f', 2, 3, 'Which / That',
    'The Rocky Mountains, [that] [stretch] more than 3,000 miles, [extend] from Canada [to] New Mexico.', 'A',
    'Mệnh đề quan hệ có dấu phẩy (không xác định) không dùng "that". Sửa thành "which stretch".');

  /* ---------- Trạm 3: Hoà hợp chủ ngữ – động từ và thì ---------- */
  W('s3a', 3, 2, 'The number of',
    '[The number of] [students] [studying] abroad [have increased] steadily in recent years.', 'D',
    '"The number of + danh từ số nhiều" là chủ ngữ số ít, nên phải dùng "has increased". Cẩn thận phân biệt với "A number of" (số nhiều).');
  W('s3b', 3, 1, 'Each of',
    '[Each] of the [planets] [in] our solar system [travel] around the Sun in an elliptical orbit.', 'D',
    'Chủ ngữ là "Each" (số ít), không phải "planets". Sửa thành "travels".');
  S('s3c', 3, 1, 'There is / There are',
    'There _____ several theories about why the dinosaurs became extinct.',
    ['is', 'are', 'has', 'being'], 'B',
    'Sau "there", động từ hoà hợp với danh từ đứng sau nó: "several theories" là số nhiều nên dùng "are".');
  W('s3d', 3, 1, 'Thì quá khứ',
    'In 1849, thousands of people [travel] to California [because] gold [had been discovered] [there].', 'A',
    'Mốc "In 1849" là quá khứ, nên động từ chính phải là "traveled". "Had been discovered" đúng vì việc tìm ra vàng xảy ra trước đó.');
  S('s3e', 3, 2, 'Neither ... nor',
    'Neither the professor nor the students _____ aware of the schedule change.',
    ['was', 'were', 'has been', 'being'], 'B',
    'Với "neither ... nor", động từ hoà hợp với chủ ngữ gần nhất là "the students" (số nhiều), nên dùng "were".');
  W('s3f', 3, 3, 'Chủ ngữ bị ngăn cách',
    'The [results] of the experiment, [which lasted] three years, [was published] [in] a scientific journal.', 'C',
    'Chủ ngữ thật là "The results" (số nhiều). Cụm "of the experiment" và mệnh đề "which lasted three years" chỉ là phần chen giữa. Sửa thành "were published".');

  /* ---------- Trạm 4: Dạng từ ---------- */
  W('s4a', 4, 1, 'Danh từ / Tính từ',
    '[Rainforests] [are] [extremely] [importance] to the global climate.', 'D',
    'Sau "are extremely" cần tính từ: "important". "Importance" là danh từ.');
  W('s4b', 4, 2, 'Tính từ / Trạng từ',
    'The Hubble Space Telescope has [provided] [remarkably] [clearly] images of [distant] galaxies.', 'C',
    'Đứng trước danh từ "images" phải là tính từ: "clear". "Remarkably" là trạng từ bổ nghĩa cho "clear" nên đúng.');
  W('s4c', 4, 1, 'Trạng từ bổ nghĩa động từ',
    'Bamboo grows [rapid] and can [reach] its [full] height [within] a few months.', 'A',
    '"Grows" là động từ thường, cần trạng từ bổ nghĩa: "rapidly".');
  S('s4d', 4, 1, 'Danh từ sau mạo từ',
    'The _____ of the transcontinental railroad in 1869 transformed trade in the United States.',
    ['complete', 'completely', 'completion', 'completed'], 'C',
    'Sau "The" và trước "of" cần một danh từ làm chủ ngữ: "completion" (sự hoàn thành).');
  W('s4e', 4, 2, 'Trạng từ bổ nghĩa tính từ',
    'Benjamin Banneker was a self-taught [mathematician] [whose] [astronomical] calculations were [remarkable] accurate.', 'D',
    'Bổ nghĩa cho tính từ "accurate" phải là trạng từ: "remarkably accurate".');
  W('s4f', 4, 2, 'Động từ / Danh từ',
    'The [discover] of penicillin [in] 1928 [changed] the [practice] of medicine.', 'A',
    'Sau "The" và trước "of" cần danh từ: "discovery". "Discover" là động từ.');

  /* ---------- Trạm 5: Danh từ, đại từ, mạo từ và lượng từ ---------- */
  W('s5a', 5, 1, 'Many / Much',
    '[Much] of the [animals] in the Arctic [have] thick fur [to stay] warm.', 'A',
    '"Animals" là danh từ đếm được số nhiều, phải dùng "Many". "Much" chỉ đi với danh từ không đếm được.');
  W('s5b', 5, 1, 'Danh từ số nhiều',
    'The giant panda feeds [almost] [entirely] on bamboo, [eating] up to forty [pound] of it each day.', 'D',
    'Sau số "forty", danh từ đếm được phải ở số nhiều: "pounds".');
  W('s5c', 5, 2, 'Danh từ không đếm được',
    'When beavers build a dam, [they use] branches, mud, and stones [to block] [the flow of] [a water].', 'D',
    '"Water" là danh từ không đếm được, không dùng "a". Sửa thành "the flow of water" hoặc "the flow of the water".');
  S('s5d', 5, 2, 'Lượng từ',
    '_____ of the colonists at Jamestown died during the harsh winter of 1609–1610.',
    ['Many', 'Much', 'A great deal', 'Every'], 'A',
    '"Colonists" là danh từ đếm được số nhiều, nên dùng "Many of". "Much" và "a great deal" dùng cho danh từ không đếm được; "Every" không đi với "of the".');
  W('s5e', 5, 2, 'Mạo từ "the"',
    'The Statue of Liberty was a gift [from] the people of France [to] the people of [United States] [in] 1886.', 'C',
    'Tên nước có dạng liên bang hoặc số nhiều cần "the": "the United States".');
  W('s5f', 5, 1, 'Đại từ phải khớp số',
    'Octopuses can change the color of [its] skin [in less than] [a second] [to hide] from predators.', 'A',
    '"Octopuses" là số nhiều, nên tính từ sở hữu phải là "their".');

  /* ---------- Trạm 6: Cấu trúc song song và so sánh ---------- */
  W('s6a', 6, 2, 'Cấu trúc song song',
    'Thomas Jefferson was [a statesman], an architect, and [an invent] [who designed] many devices [for] his home.', 'B',
    'Ba thành phần nối bằng "and" phải cùng là danh từ chỉ người: a statesman, an architect, and an inventor. "Invent" là động từ.');
  S('s6b', 6, 1, 'So sánh nhất',
    'The cheetah is _____ land animal in the world.',
    ['fastest', 'the fastest', 'faster', 'the most fast'], 'B',
    'So sánh nhất với tính từ ngắn: "the + adj-est". "In the world" là dấu hiệu so sánh nhất.');
  W('s6c', 6, 1, 'So sánh hơn',
    'Gold is [more heavier] [than] silver, [but] silver is [a better] conductor of electricity.', 'A',
    'Tính từ ngắn so sánh hơn chỉ thêm "-er": "heavier". Không dùng "more" cùng với "-er".');
  S('s6d', 6, 2, 'So sánh kép',
    'The higher a climber goes, _____ the air becomes.',
    ['the thinner', 'thinner', 'the thin', 'more thinner'], 'A',
    'Cấu trúc "The + so sánh hơn ..., the + so sánh hơn ...". Vế sau cũng phải có "the thinner".');
  W('s6e', 6, 2, 'Song song với to-infinitive',
    'Students in the program learn [to read] maps, [collecting] soil samples, and [to analyze] [weather] data.', 'B',
    'Sau "learn" là chuỗi to-infinitive: to read, to collect, and to analyze. "Collecting" phá vỡ cấu trúc song song.');
  S('s6f', 6, 3, 'So sánh bội số',
    'Jupiter\'s diameter is about eleven times _____ Earth\'s.',
    ['as large as', 'as large than', 'larger as', 'so large as'], 'A',
    'So sánh gấp nhiều lần dùng "số lần + as + adj + as". Không ghép "as" với "than".');

  /* ---------- Trạm 7: Đảo ngữ và lỗi thừa ---------- */
  S('s7a', 7, 3, 'Đảo ngữ với Only after',
    'Only after the invention of the telescope _____ the moons of Jupiter.',
    ['astronomers could see', 'could astronomers see', 'astronomers seeing', 'did astronomers could see'], 'B',
    'Câu mở đầu bằng "Only after + cụm từ" phải đảo trợ động từ lên trước chủ ngữ: "could astronomers see".');
  S('s7b', 7, 2, 'Đảo ngữ với Rarely',
    'Rarely _____ snow in the southern part of Florida.',
    ['there is', 'is there', 'does there', 'there has'], 'B',
    'Trạng từ phủ định "Rarely" đứng đầu câu thì đảo ngữ: "is there snow".');
  W('s7c', 7, 2, 'Thừa liên từ',
    'Because the river [flooded] [every] [spring], [so] the early settlers built their homes on higher ground.', 'D',
    'Hai mệnh đề chỉ cần một liên từ. Đã có "Because" thì bỏ "so".');
  W('s7d', 7, 1, 'Thừa từ',
    'After the Olympic Games, [the] athletes [returned back] [to] their [home] cities.', 'B',
    '"Return" đã có nghĩa là quay lại, thêm "back" là thừa. Sửa thành "returned".');
  S('s7e', 7, 3, 'Đảo ngữ với So + tính từ',
    'So strong _____ that it uprooted hundreds of trees.',
    ['the wind was', 'was the wind', 'the wind', 'did the wind'], 'B',
    '"So + tính từ" đứng đầu câu thì đảo động từ "to be" lên trước chủ ngữ: "So strong was the wind that...".');
  W('s7f', 7, 3, 'Hardly ... when',
    'Hardly [had] the concert [begun] [than] the power [went out].', 'C',
    'Cấu trúc đúng là "Hardly ... when" hoặc "No sooner ... than". Sửa "than" thành "when".');

  /* ================= Bổ sung đợt 2 ================= */

  /* Trạm 1 */
  S('s1g', 1, 1, 'Câu bị động thiếu động từ',
    'The Library Company of Philadelphia _____ in 1731 by Benjamin Franklin and a group of friends.',
    ['was founded', 'founded', 'founding', 'it was founded'], 'A',
    'Thư viện được thành lập (bị động) và câu đang thiếu động từ chính, nên chọn "was founded". "Founded" mang nghĩa chủ động (thư viện tự thành lập ai đó); "it was founded" thừa chủ ngữ "it".');
  S('s1h', 1, 2, 'Liên từ tương phản',
    '_____ most birds build their nests in trees, some species nest on the ground.',
    ['While', 'Despite', 'Because of', 'During'], 'A',
    'Phía sau là mệnh đề đầy đủ và hai vế trái ngược nhau, nên cần liên từ "While" (trong khi). "Despite, because of, during" là giới từ, chỉ đi với danh từ.');
  W('s1i', 1, 2, 'Hai động từ, thiếu từ nối',
    'The giraffe [has] a long neck [allows] it [to reach] leaves [high] in trees.', 'B',
    'Câu có hai động từ chính "has" và "allows" mà không có từ nối. Sửa thành "which allows" (hoặc "that allows").');
  W('s1j', 1, 3, 'Động từ trong mệnh đề phụ',
    'Coffee plants [grow] best in regions [where] temperatures [remaining] mild [throughout] the year.', 'C',
    'Mệnh đề "where temperatures ..." cần động từ chia thì: "remain". V-ing không làm động từ chính được.');

  /* Trạm 2 */
  S('s2g', 2, 2, 'Rút gọn bị động',
    'The Smithsonian Institution, _____ in 1846, operates museums and research centers in Washington, D.C.',
    ['founded', 'was founded', 'which founded', 'it was founded'], 'A',
    '"Founded in 1846" là dạng rút gọn của "which was founded in 1846" (bị động). "Was founded" và "it was founded" thêm một động từ chính thứ hai; "which founded" mang nghĩa chủ động, sai nghĩa.');
  S('s2h', 2, 1, 'Who làm chủ ngữ',
    'The physician _____ the first successful vaccine was Edward Jenner.',
    ['developed', 'who developed', 'whom developed', 'he developed'], 'B',
    'Cần mệnh đề quan hệ bổ nghĩa cho "The physician" và làm chủ ngữ của "developed": "who developed". "Whom" là tân ngữ.');
  W('s2i', 2, 1, 'Who / Which',
    'The Wright brothers, [which] [owned] a bicycle shop, [built] their first airplane [in] Ohio.', 'A',
    '"The Wright brothers" là người, nên dùng "who", không dùng "which".');
  W('s2j', 2, 3, 'Thừa đại từ sau mệnh đề quan hệ',
    'The town [in which] Mark Twain grew up [it] [inspired] many of [his] stories.', 'B',
    'Chủ ngữ là "The town" (đã được bổ nghĩa bởi "in which Mark Twain grew up"). Thêm "it" là lặp chủ ngữ.');

  /* Trạm 3 */
  W('s3g', 3, 2, 'A number of',
    'A number of [scientists] [believes] that [the climate] [is changing] rapidly.', 'B',
    '"A number of + danh từ số nhiều" mang nghĩa "nhiều", đi với động từ số nhiều: "believe".');
  S('s3h', 3, 2, 'Danh từ tận cùng -s nhưng số ít',
    'Mathematics _____ a required subject in most American high schools.',
    ['is', 'are', 'have been', 'being'], 'A',
    'Tên môn học như mathematics, physics, economics tuy có "-s" nhưng là số ít, nên dùng "is".');
  W('s3i', 3, 2, 'Quá khứ hoàn thành',
    'By the time the settlers [reached] Oregon, [most of] their supplies [has] [run out].', 'C',
    '"By the time + quá khứ đơn" thì hành động xảy ra trước đó dùng quá khứ hoàn thành: "had run out".');
  W('s3j', 3, 3, 'Every one of',
    'Every one of the [paintings] in the exhibition [were] [created] [by] local artists.', 'B',
    'Chủ ngữ là "Every one" (số ít), không phải "paintings". Sửa thành "was created".');

  /* Trạm 4 */
  W('s4g', 4, 2, 'Danh từ / Tính từ',
    'The Grand Canyon is [famous] for its [beauty] and its [geology] [importance].', 'C',
    'Bổ nghĩa cho danh từ "importance" cần tính từ: "geological". "Geology" là danh từ.');
  S('s4h', 4, 2, 'Danh từ song song',
    'Dolphins are known for their _____ and playful behavior.',
    ['intelligent', 'intelligence', 'intelligently', 'intelligentness'], 'B',
    'Sau "their" cần danh từ, và nó được nối với cụm danh từ "playful behavior" bằng "and": "intelligence". "Intelligentness" không phải từ chuẩn.');
  W('s4i', 4, 1, 'Trạng từ bổ nghĩa tính từ',
    'Monarch butterflies [travel] [incredible] long distances [during] their [annual] migration.', 'B',
    'Bổ nghĩa cho tính từ "long" phải là trạng từ: "incredibly long".');
  W('s4j', 4, 2, 'Trạng từ bổ nghĩa động từ',
    'The [economic] growth of the region [depended] [heavy] on the [fishing] industry.', 'C',
    'Bổ nghĩa cho động từ "depended" cần trạng từ: "heavily".');

  /* Trạm 5 */
  W('s5g', 5, 1, 'Each + danh từ số ít',
    '[Each] [students] in the class [must submit] [a] research paper.', 'B',
    '"Each" đi với danh từ số ít: "Each student".');
  S('s5h', 5, 1, 'Little / Few',
    'There is _____ reliable information about the early history of the island.',
    ['little', 'few', 'a few', 'many'], 'A',
    '"Information" là danh từ không đếm được, nên dùng "little". "Few, a few, many" chỉ đi với danh từ đếm được số nhiều.');
  W('s5i', 5, 2, 'Danh từ không đếm được',
    'Scientists [have found] [an evidence] [of] water [on] Mars.', 'B',
    '"Evidence" là danh từ không đếm được, không dùng "an". Sửa thành "evidence" hoặc "a piece of evidence".');
  W('s5j', 5, 3, 'Đại từ phải khớp số',
    '[The] bald eagle and [the] golden eagle [differ] in [its] diet and nesting habits.', 'D',
    'Chủ ngữ gồm hai loài nối bằng "and" là số nhiều, nên dùng "their".');

  /* Trạm 6 */
  S('s6g', 6, 2, 'Than any other',
    'The Nile is longer _____ in Africa.',
    ['than any other river', 'than any river other', 'any other river than', 'than other rivers any'], 'A',
    'Cấu trúc so sánh hơn với tất cả phần còn lại: "longer than any other + danh từ số ít".');
  W('s6h', 6, 2, 'So sánh và song song',
    'The new library is [bigger], [brighter], and [more comfortably] [than] the old one.', 'C',
    'Sau "is" cần tính từ, và phải cùng dạng với "bigger, brighter": "more comfortable".');
  W('s6i', 6, 2, 'As ... as',
    '[Hiking] in the [mountains] [is] as enjoyable [than] swimming in the ocean.', 'D',
    'So sánh bằng dùng "as ... as": "as enjoyable as". Không dùng "than".');
  S('s6j', 6, 3, 'Song song với V-ing',
    'Reading novels, _____, and writing poetry were her favorite activities.',
    ['to paint landscapes', 'painting landscapes', 'she painted landscapes', 'landscapes painted'], 'B',
    'Hai thành phần còn lại là V-ing (reading, writing), nên chỗ trống cũng phải là "painting landscapes".');

  /* Trạm 7 */
  S('s7g', 7, 3, 'Đảo ngữ với Not until',
    'Not until 1920 _____ the right to vote in national elections in the United States.',
    ['women gained', 'did women gain', 'women did gain', 'gained women'], 'B',
    '"Not until + mốc thời gian" đứng đầu câu thì đảo trợ động từ: "did women gain".');
  S('s7h', 7, 2, 'Đảo ngữ với Seldom',
    'Seldom _____ such a large crowd at the town festival.',
    ['we have seen', 'have we seen', 'we saw', 'seen we have'], 'B',
    '"Seldom" đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ: "have we seen".');
  W('s7i', 7, 1, 'Thừa từ',
    'The [annual] festival [is held] [every year] [in] October.', 'C',
    '"Annual" đã có nghĩa là hằng năm, thêm "every year" là thừa. Bỏ "every year".');
  S('s7j', 7, 3, 'No sooner ... than',
    'No sooner _____ the stage than the audience began to cheer.',
    ['the singer had reached', 'had the singer reached', 'the singer reached', 'did the singer reached'], 'B',
    '"No sooner" đứng đầu câu thì đảo trợ động từ: "No sooner had the singer reached ... than ...".');

  /* ---------- Trạm 8: Động từ (bị động, V-ing / to V) ---------- */
  W('s8a', 8, 1, 'Bị động: be + V3',
    'The Declaration of Independence [was] [sign] [in] Philadelphia [in] 1776.', 'B',
    'Câu bị động cần "be + V3": "was signed".');
  S('s8b', 8, 1, 'Enjoy + V-ing',
    'Many people enjoy _____ the night sky with a telescope.',
    ['to observe', 'observing', 'observe', 'observed'], 'B',
    'Sau "enjoy" dùng V-ing: "enjoy observing".');
  S('s8c', 8, 1, 'Decide + to V',
    'The students decided _____ a garden behind the school.',
    ['planting', 'to plant', 'plant', 'planted'], 'B',
    'Sau "decide" dùng to-infinitive: "decided to plant".');
  W('s8d', 8, 2, 'Giới từ + V-ing',
    'Penguins [are] birds [that] cannot fly, but they are [excellent] at [swim].', 'D',
    'Sau giới từ "at" phải là danh từ hoặc V-ing: "at swimming".');
  S('s8e', 8, 3, 'Bị động tiếp diễn',
    'The bridge _____ when the earthquake struck.',
    ['was being repaired', 'was repairing', 'is repaired', 'repaired'], 'A',
    'Cây cầu đang được sửa (bị động) vào lúc động đất xảy ra (quá khứ), nên dùng quá khứ tiếp diễn bị động: "was being repaired".');
  W('s8f', 8, 2, 'Make + V nguyên mẫu',
    'The teacher made the students [to rewrite] [their] essays [before] the [final] deadline.', 'A',
    '"Make somebody do something": sau "make" dùng động từ nguyên mẫu không "to". Sửa thành "rewrite".');
  S('s8g', 8, 1, 'Bị động hiện tại',
    'Bread _____ from flour, water, and yeast.',
    ['makes', 'is made', 'making', 'has made'], 'B',
    'Bánh mì được làm từ nguyên liệu (bị động), sự thật chung nên dùng hiện tại đơn: "is made".');
  W('s8h', 8, 3, 'Rút gọn bị động',
    'Large amounts of rain [are needed] [to support] the [rich] plant life [finding] in rainforests.', 'D',
    'Thực vật "được tìm thấy" (bị động), nên dạng rút gọn phải là V3: "found in rainforests".');

  /* ---------- Trạm 9: Phân từ và mệnh đề danh từ ---------- */
  S('s9a', 9, 2, 'Cụm phân từ V3 đầu câu',
    '_____ in the Andes Mountains, Lake Titicaca is one of the highest navigable lakes in the world.',
    ['Located', 'It is located', 'Locating', 'Is located'], 'A',
    'Hồ "được đặt ở" dãy Andes (bị động), dạng rút gọn đầu câu là "Located". "It is located" tạo hai mệnh đề không có liên từ; "Is located" thiếu chủ ngữ.');
  S('s9b', 9, 2, 'Cụm phân từ V-ing đầu câu',
    '_____ the map carefully, the hikers chose the safest route.',
    ['Studying', 'Studied', 'They studied', 'To be studied'], 'A',
    'Những người leo núi tự xem bản đồ (chủ động), nên dùng "Studying". "They studied" tạo hai mệnh đề mà không có liên từ.');
  S('s9c', 9, 2, 'Câu hỏi gián tiếp',
    'Scientists still do not know exactly _____.',
    ['why do whales sing', 'why whales sing', 'whales sing why', 'why sing whales'], 'B',
    'Mệnh đề danh từ (câu hỏi gián tiếp) giữ trật tự câu khẳng định: "why whales sing", không đảo trợ động từ.');
  S('s9d', 9, 3, 'That làm chủ ngữ',
    '_____ the Earth revolves around the Sun was once a controversial idea.',
    ['That', 'What', 'Because', 'It'], 'A',
    'Cả mệnh đề "the Earth revolves around the Sun" làm chủ ngữ của "was", nên cần "That". Mệnh đề đã đủ thành phần nên không dùng "What".');
  W('s9e', 9, 2, 'Phân từ bị động đầu câu',
    '[Writing] in 1852, Uncle Tom\'s Cabin [became] one of the [most widely] read [novels] of its time.', 'A',
    'Cuốn sách "được viết" (bị động), nên dùng "Written in 1852".');
  W('s9f', 9, 1, '-ed / -ing',
    'The audience was [boring] by the [long] speech [and] began [to leave].', 'A',
    'Khán giả cảm thấy chán nên dùng "bored". "Boring" mô tả thứ gây ra sự nhàm chán.');
  W('s9g', 9, 3, 'Having + V3',
    '[Having] [finishing] the experiment, the researchers [recorded] [their] results.', 'B',
    'Phân từ hoàn thành có dạng "Having + V3": "Having finished".');
  S('s9h', 9, 2, 'Mệnh đề danh từ với how',
    'The museum guide explained _____ the ancient pottery had been made.',
    ['how', 'what', 'that how', 'which'], 'A',
    'Cần từ nối mệnh đề danh từ chỉ cách thức: "how". Mệnh đề phía sau đã đủ thành phần nên "what" và "which" không hợp; "that how" thừa từ.');

  /* ================= Bổ sung đợt 3 ================= */

  /* Trạm 1 */
  S('s1k', 1, 1, 'Thiếu chủ ngữ và động từ',
    'In 1793, _____ the cotton gin, a machine that separated cotton fibers from seeds.',
    ['Eli Whitney invented', 'invented by Eli Whitney', 'Eli Whitney inventing', 'the invention of Eli Whitney'], 'A',
    'Câu còn thiếu cả chủ ngữ và động từ chính: "Eli Whitney invented". "Inventing" không phải động từ chia thì, còn "the invention of Eli Whitney" chỉ là cụm danh từ.');
  S('s1l', 1, 1, 'Thiếu động từ chính',
    'The human heart _____ about 100,000 times each day.',
    ['beating', 'to beat', 'which beats', 'beats'], 'D',
    'Chủ ngữ "The human heart" cần động từ chia thì: "beats". "Which beats" tạo mệnh đề quan hệ nên câu vẫn thiếu động từ chính.');
  S('s1m', 1, 2, 'Because / Because of',
    '_____ its high salt content, the Dead Sea allows swimmers to float easily.',
    ['Because', 'Because of', 'Since it', 'Although'], 'B',
    '"Its high salt content" chỉ là cụm danh từ, nên cần giới từ "Because of". "Because" và "Although" phải đi với mệnh đề.');
  S('s1n', 1, 2, 'Liên từ tương phản',
    '_____ penguins cannot fly, they are among the fastest swimmers of all birds.',
    ['Despite', 'In spite of', 'Although', 'However,'], 'C',
    '"Penguins cannot fly" là mệnh đề đầy đủ nên cần liên từ "Although". "Despite" và "In spite of" đi với danh từ; "However" là trạng từ, không nối được hai mệnh đề.');
  S('s1o', 1, 2, 'There + be',
    'In the deepest parts of the ocean, _____ no sunlight at all.',
    ['it is', 'there is', 'is there', 'where is'], 'B',
    'Để nói sự tồn tại dùng "there is": "there is no sunlight". Câu trần thuật mở đầu bằng cụm chỉ nơi chốn này không đảo thành "is there".');
  S('s1p', 1, 3, 'Thiếu mệnh đề chính',
    '_____ that bees perform a special dance to tell other bees where food is located.',
    ['Discovered by Karl von Frisch', 'Karl von Frisch, who discovered', 'Karl von Frisch discovered', 'The discovery of Karl von Frisch'], 'C',
    'Trước mệnh đề "that bees perform..." cần chủ ngữ và động từ chính: "Karl von Frisch discovered". Các phương án còn lại đều không có động từ chính.');
  W('s1q', 1, 1, 'Thừa liên từ',
    'Although [the tomato] is [usually served] as a vegetable, [but it is] botanically [a fruit].', 'C',
    '"Although" đã nối hai mệnh đề nên phải bỏ "but". Sửa thành "it is".');
  W('s1r', 1, 2, 'Thừa chủ ngữ',
    '[Marie Curie], who [was born] in Poland, [she won] two Nobel Prizes [for] her research.', 'C',
    'Chủ ngữ "Marie Curie" đã có, thêm "she" là lặp chủ ngữ. Sửa thành "won".');
  W('s1s', 1, 2, 'Thiếu động từ chính',
    'The Amazon River, [which] flows through Brazil, [carrying] more water [than] any [other] river in the world.', 'B',
    'Sau mệnh đề quan hệ, chủ ngữ "The Amazon River" vẫn cần động từ chia thì. Sửa thành "carries".');
  W('s1t', 1, 1, 'Thiếu động từ chính',
    'Every year, [millions of] visitors [to travel] to Yellowstone National Park [to see] its geysers [and] hot springs.', 'B',
    'Chủ ngữ "millions of visitors" cần động từ chia thì, không phải to-infinitive. Sửa thành "travel".');
  W('s1u', 1, 2, 'Because / Because of',
    '[Because] the high [cost] of silk, only wealthy families [in] medieval Europe [could afford] it.', 'A',
    '"The high cost of silk" là cụm danh từ, không có động từ. Sửa thành "Because of".');
  W('s1v', 1, 3, 'Despite / Although',
    '[Despite] the Sahara receives very [little] rain, [some] plants manage [to survive] there.', 'A',
    '"The Sahara receives..." là mệnh đề đầy đủ nên cần liên từ. Sửa "Despite" thành "Although".');

  /* Trạm 2 */
  S('s2k', 2, 1, 'That làm chủ ngữ',
    'The heart is a muscle _____ pumps blood throughout the body.',
    ['who', 'that', 'it', 'whose'], 'B',
    '"A muscle" là vật và chỗ trống làm chủ ngữ của "pumps", nên dùng "that". "Who" dùng cho người; "whose" phải đứng trước danh từ.');
  S('s2l', 2, 1, 'Đồng vị ngữ',
    'Rachel Carson, _____, wrote Silent Spring in 1962.',
    ['was a marine biologist', 'she was a marine biologist', 'who a marine biologist', 'a marine biologist'], 'D',
    'Giữa hai dấu phẩy cần đồng vị ngữ là cụm danh từ: "a marine biologist". Câu đã có động từ chính "wrote"; phương án có "who" lại thiếu động từ.');
  S('s2m', 2, 2, 'Mệnh đề quan hệ với where',
    'The cave _____ the paintings were discovered is now closed to the public.',
    ['where', 'which', 'that', 'in where'], 'A',
    'Mệnh đề "the paintings were discovered" đã đủ thành phần nên cần trạng từ quan hệ chỉ nơi chốn "where" (= in which). "Which" và "that" thiếu giới từ "in".');
  S('s2n', 2, 2, 'Rút gọn bị động',
    'The Rosetta Stone, _____ in Egypt in 1799, helped scholars read hieroglyphs.',
    ['was discovered', 'discovering', 'discovered', 'it was discovered'], 'C',
    '"Discovered" là dạng rút gọn của "which was discovered" (bị động). "Was discovered" tạo thêm một động từ chính thứ hai trong câu.');
  S('s2o', 2, 3, 'Giới từ + which',
    'The temperature _____ water boils depends on air pressure.',
    ['at which', 'which', 'at that', 'which at'], 'A',
    'Nước sôi "at a temperature", nên mệnh đề quan hệ cần "at which". Sau giới từ không dùng "that".');
  S('s2p', 2, 3, 'The first + to V',
    'Valentina Tereshkova was the first woman _____ into space.',
    ['traveled', 'travels', 'who travel', 'to travel'], 'D',
    'Sau "the first + danh từ", mệnh đề quan hệ rút gọn thành to-infinitive: "to travel". "Who travel" sai vì động từ không hoà hợp với "the first woman".');
  W('s2q', 2, 1, 'Who / Which',
    'The geologist [which] studied the [rock samples] [concluded] that they [were] millions of years old.', 'A',
    '"The geologist" là người, nên sửa "which" thành "who".');
  W('s2r', 2, 2, 'Who / Whose',
    'Emily Dickinson, [who] poems [were] mostly [published] after her death, [lived] in Massachusetts.', 'A',
    'Đứng trước danh từ "poems" để chỉ sở hữu phải dùng "whose". Sửa thành "whose poems".');
  W('s2s', 2, 2, 'Rút gọn bị động',
    '[Many] of the spices [using] in Indian cooking [were] once traded [along] ancient sea routes.', 'B',
    'Gia vị "được dùng" (bị động), nên dạng rút gọn phải là V3. Sửa thành "used".');
  W('s2t', 2, 3, 'Thừa đại từ trong mệnh đề quan hệ',
    'Archaeologists [working] in Peru [have found] textiles [that they are] [more than] two thousand years old.', 'C',
    '"That" đã làm chủ ngữ của mệnh đề quan hệ, thêm "they" là thừa. Sửa thành "that are".');
  W('s2u', 2, 2, 'Đồng vị ngữ và động từ chính',
    'The platypus, [a mammal] [that] lays eggs, [living] in [eastern] Australia.', 'C',
    'Phần giữa hai dấu phẩy là đồng vị ngữ, nên chủ ngữ "The platypus" vẫn thiếu động từ chính. Sửa thành "lives".');
  W('s2v', 2, 3, 'Giới từ + which',
    'Green plants [make] [their own] food [through] a process [that] light energy is changed into chemical energy.', 'D',
    'Mệnh đề phía sau đã đủ chủ ngữ và động từ bị động, nên cần giới từ + "which". Sửa thành "by which" hoặc "in which".');

  /* Trạm 3 */
  S('s3k', 3, 1, 'Chủ ngữ bị ngăn cách',
    'The sounds made by a humpback whale _____ for many miles underwater.',
    ['travels', 'travel', 'traveling', 'has traveled'], 'B',
    'Chủ ngữ thật là "The sounds" (số nhiều), không phải "whale", nên dùng "travel".');
  S('s3l', 3, 2, 'Hiện tại hoàn thành với Since',
    'Since 1990, the Hubble Space Telescope _____ more than a million observations.',
    ['makes', 'making', 'was making', 'has made'], 'D',
    '"Since + mốc thời gian" đi với hiện tại hoàn thành: "has made".');
  S('s3m', 3, 2, 'Phân số + of',
    'Two thirds of the island _____ covered by forest.',
    ['is', 'are', 'being', 'have been'], 'A',
    'Với phân số, động từ hoà hợp với danh từ sau "of": "the island" là số ít nên dùng "is".');
  S('s3n', 3, 2, 'Either ... or',
    'Either the teachers or the principal _____ the school library every morning.',
    ['open', 'opening', 'opens', 'have opened'], 'C',
    'Với "either ... or", động từ hoà hợp với chủ ngữ gần nhất là "the principal" (số ít), nên dùng "opens".');
  S('s3o', 3, 3, 'Quá khứ hoàn thành',
    'By the end of the nineteenth century, railroads _____ most major American cities.',
    ['connect', 'had connected', 'have connected', 'connecting'], 'B',
    '"By + mốc quá khứ" chỉ việc đã hoàn tất trước mốc đó, nên dùng quá khứ hoàn thành: "had connected".');
  W('s3p', 3, 1, 'Chủ ngữ bị ngăn cách',
    'The [leaves] of the maple tree [turns] red and [orange] [in] autumn.', 'B',
    'Chủ ngữ là "The leaves" (số nhiều), không phải "tree". Sửa thành "turn".');
  W('s3q', 3, 1, 'Thì quá khứ',
    'The first modern Olympic Games [take place] in Athens [in 1896], [when] athletes [from] several nations competed.', 'A',
    'Mốc "in 1896" là quá khứ, nên động từ phải chia quá khứ đơn. Sửa thành "took place".');
  W('s3r', 3, 2, 'Danh từ tận cùng -s nhưng số ít',
    'Physics, [one of] the oldest [academic] subjects, [deal with] matter, energy, and the relationship [between] them.', 'C',
    'Tên môn học "Physics" là số ít dù có "-s". Sửa thành "deals with".');
  W('s3s', 3, 2, 'Each of',
    '[Each] [of the] species on the island [have adapted] to a [different] source of food.', 'C',
    'Chủ ngữ là "Each" (số ít). Sửa thành "has adapted".');
  W('s3t', 3, 2, 'Chủ ngữ bị ngăn cách',
    '[The quality] of the paintings [created] [during] this period [vary] greatly.', 'D',
    'Chủ ngữ thật là "The quality" (số ít), không phải "paintings". Sửa thành "varies".');
  W('s3u', 3, 3, 'Hiện tại hoàn thành với Since',
    'Since the [early] 1900s, the average height [of] people in [many] countries [increased] considerably.', 'D',
    '"Since the early 1900s" chỉ khoảng thời gian kéo dài đến hiện tại. Sửa thành "has increased".');
  W('s3v', 3, 1, 'There is / There are',
    'There [is] [many] different kinds [of] bacteria [living] in the human body.', 'A',
    'Danh từ theo sau là "many different kinds" (số nhiều). Sửa thành "are".');
  W('s3w', 3, 3, 'Together with',
    'The captain, [together with] all [of the] sailors [on] the ship, [were] rescued before the storm arrived.', 'D',
    'Cụm "together with ..." không làm thay đổi số của chủ ngữ; chủ ngữ thật là "The captain" (số ít). Sửa thành "was".');

  /* Trạm 4 */
  S('s4k', 4, 1, 'Trạng từ bổ nghĩa động từ',
    'Vitamin D helps the body absorb calcium _____.',
    ['efficient', 'efficiency', 'more efficient', 'efficiently'], 'D',
    'Bổ nghĩa cho động từ "absorb" cần trạng từ: "efficiently".');
  S('s4l', 4, 1, 'Danh từ sau mạo từ',
    'The _____ of the Panama Canal by the United States took about ten years.',
    ['constructive', 'construct', 'construction', 'constructively'], 'C',
    'Sau "The" và trước "of" cần danh từ: "construction" (việc xây dựng).');
  S('s4m', 4, 2, 'Trạng từ bổ nghĩa tính từ',
    'Many of the roads built by the ancient Romans were _____ straight.',
    ['surprisingly', 'surprise', 'surprising', 'surprised'], 'A',
    'Bổ nghĩa cho tính từ "straight" cần trạng từ: "surprisingly straight".');
  S('s4n', 4, 3, 'Tính từ sau to be',
    'Because it is so _____, gold can be hammered into extremely thin sheets.',
    ['softness', 'soft', 'softly', 'soften'], 'B',
    'Sau "is so" cần tính từ mô tả chủ ngữ "it" (vàng): "soft".');
  W('s4o', 4, 1, 'Danh từ / Tính từ',
    'Honeybees play an [importance] role [in] the [production] of many [crops].', 'A',
    'Đứng trước danh từ "role" cần tính từ. Sửa thành "important".');
  W('s4p', 4, 2, 'Trạng từ bổ nghĩa động từ',
    'Sound travels more [quick] [through] water [than] through [air].', 'A',
    'Bổ nghĩa cho động từ "travels" cần trạng từ. Sửa thành "more quickly".');
  W('s4q', 4, 2, 'Trạng từ bổ nghĩa tính từ',
    'The [invention] of the printing press [made] books [wide] available [to] ordinary readers.', 'C',
    'Bổ nghĩa cho tính từ "available" cần trạng từ. Sửa thành "widely available".');
  W('s4r', 4, 1, 'Động từ / Danh từ',
    '[Before] the experiment, the chemists [carefully] recorded the [exact] [weigh] of each substance.', 'D',
    'Sau tính từ "exact" và trước "of" cần danh từ. Sửa thành "weight".');
  W('s4s', 4, 2, 'Động từ / Danh từ',
    'The Vikings were [skilled] sailors who [reached] North America [long] before the [arrive] of Columbus.', 'D',
    'Sau "the" và trước "of" cần danh từ. Sửa thành "arrival".');
  W('s4t', 4, 2, 'Danh từ / Tính từ',
    'Georgia O\'Keeffe is [best known] for her [large] paintings of flowers and her [beauty] scenes [of] the New Mexico desert.', 'C',
    'Đứng trước danh từ "scenes" cần tính từ. Sửa thành "beautiful".');
  W('s4u', 4, 3, 'Trạng từ bổ nghĩa động từ',
    'Even a [relatively] small change in temperature can [serious] [affect] the [growth] of coral.', 'B',
    'Bổ nghĩa cho động từ "affect" cần trạng từ. Sửa thành "seriously".');
  W('s4v', 4, 3, 'Danh từ / Tính từ',
    'The [development] of a new vaccine is [usually] a [length] and [costly] process.', 'C',
    'Bổ nghĩa cho "process" và song song với "costly" phải là tính từ. Sửa thành "lengthy".');

  /* Trạm 5 */
  S('s5k', 5, 1, 'Much / Many',
    '_____ salt in the ocean comes from rocks on land.',
    ['Many', 'A few', 'Much of the', 'Several of'], 'C',
    '"Salt" là danh từ không đếm được, nên dùng "Much of the". "Many, a few, several" chỉ đi với danh từ đếm được số nhiều.');
  S('s5l', 5, 2, 'Tính từ sở hữu',
    'Mercury and Venus are the only planets in the solar system that have no moons of _____ own.',
    ['their', 'its', 'theirs', 'them'], 'A',
    'Trước "own" cần tính từ sở hữu khớp với "planets" (số nhiều): "their own".');
  S('s5m', 5, 1, 'Mạo từ với so sánh nhất',
    'Mount Everest is _____ highest mountain above sea level.',
    ['a', 'the', 'an', 'one'], 'B',
    'So sánh nhất "highest" đi với mạo từ xác định: "the highest mountain".');
  S('s5n', 5, 3, 'A few / A little',
    'Only _____ of the original paintings survived the fire.',
    ['a little', 'much', 'little', 'a few'], 'D',
    '"Paintings" là danh từ đếm được số nhiều, nên dùng "a few". "A little, little, much" đi với danh từ không đếm được.');
  W('s5o', 5, 1, 'Danh từ số nhiều',
    'There are [hundreds] of [different] [language] [spoken] in Papua New Guinea.', 'C',
    'Sau "hundreds of", danh từ đếm được phải ở số nhiều. Sửa thành "languages".');
  W('s5p', 5, 2, 'Fewer / Less',
    '[Fewer] rain [falls] in the Atacama Desert [than] in almost any [other place] on Earth.', 'A',
    '"Rain" là danh từ không đếm được, không đi với "fewer". Sửa thành "Less".');
  W('s5q', 5, 2, 'Thừa mạo từ',
    'The scientists published [their] [findings] after [a ten years] of [careful] study.', 'C',
    '"Ten years" là số nhiều nên không dùng "a". Sửa thành "ten years".');
  W('s5r', 5, 1, 'Danh từ không đếm được',
    'The researcher collected [a great deal of] [informations] [about] the [feeding] habits of wolves.', 'B',
    '"Information" là danh từ không đếm được, không thêm "-s". Sửa thành "information".');
  W('s5s', 5, 1, 'A / An',
    'Abraham Lincoln worked [as] [an] lawyer [in] Illinois [before] he became president.', 'B',
    '"Lawyer" bắt đầu bằng phụ âm. Sửa "an" thành "a".');
  W('s5t', 5, 2, 'Đại từ chủ ngữ / tân ngữ',
    'Mozart began composing [music] [when] [him] was only five [years] old.', 'C',
    'Trước động từ "was" cần đại từ chủ ngữ. Sửa "him" thành "he".');
  W('s5u', 5, 1, 'Danh từ số nhiều',
    'Sharks have been [swimming] [in] the oceans for [millions of] [year].', 'D',
    'Sau "millions of" danh từ đếm được phải ở số nhiều. Sửa thành "years".');
  W('s5v', 5, 3, 'Danh từ tập hợp young',
    'Unlike [most] reptiles, crocodiles take [good] care of [their] [youngs].', 'D',
    '"Young" với nghĩa "con non" đã mang nghĩa số nhiều và không thêm "-s". Sửa thành "young".');

  /* Trạm 6 */
  S('s6k', 6, 1, 'So sánh hơn',
    'Light travels _____ sound.',
    ['faster than', 'more fast than', 'fastest than', 'as fast than'], 'A',
    'Trạng từ ngắn "fast" so sánh hơn là "faster than". Không dùng "more fast" và không ghép "as" với "than".');
  S('s6l', 6, 1, 'Song song với động từ quá khứ',
    'The early settlers raised cattle, grew corn, and _____ wild turkeys.',
    ['hunting', 'to hunt', 'hunted', 'hunts'], 'C',
    'Ba động từ nối bằng "and" phải cùng dạng quá khứ: raised, grew, and hunted.');
  S('s6m', 6, 2, 'Both ... and',
    'Bats are useful both for controlling insects _____ for pollinating plants.',
    ['or', 'and', 'but also', 'as well'], 'B',
    'Cặp liên từ cố định là "both ... and". "But also" chỉ đi với "not only".');
  S('s6n', 6, 2, 'So sánh giữa hai đối tượng',
    'Of the Missouri and the Mississippi, the Missouri is _____ river.',
    ['longest', 'more longer', 'the longest', 'the longer'], 'D',
    'Khi chỉ có hai đối tượng dùng "the + so sánh hơn": "the longer river". So sánh nhất dùng cho ba đối tượng trở lên.');
  S('s6o', 6, 3, 'That thay cho danh từ',
    'The population of California is larger than _____ of any other state.',
    ['that', 'those', 'it', 'this'], 'A',
    '"That" thay cho danh từ số ít "the population" để so sánh đúng hai dân số với nhau. "Those" chỉ thay cho danh từ số nhiều.');
  S('s6p', 6, 3, 'So sánh kép',
    'The more slowly magma cools, _____ the crystals in the rock become.',
    ['larger', 'the large', 'the larger', 'more large'], 'C',
    'Cấu trúc "The + so sánh hơn ..., the + so sánh hơn ...": vế sau cần "the larger".');
  W('s6q', 6, 1, 'So sánh nhất',
    'This [is] the [most oldest] wooden bridge [still] [used] in the state.', 'B',
    'Tính từ ngắn đã thêm "-est" thì không dùng "most". Sửa thành "oldest".');
  W('s6r', 6, 1, 'Cấu trúc song song',
    'Volunteers at the zoo [feed] the animals, clean [their] cages, and [answering] [visitors\'] questions.', 'C',
    'Ba động từ nối bằng "and" phải cùng dạng: feed, clean, and answer. Sửa thành "answer".');
  W('s6s', 6, 2, 'Not only ... but also',
    'Benjamin Franklin was [not only] a writer [and] also a scientist [who] studied [electricity].', 'B',
    'Cặp liên từ cố định là "not only ... but also". Sửa "and" thành "but".');
  W('s6t', 6, 3, 'That / Those trong so sánh',
    'The climate [of] the coast is [much] [milder] than [those] of the interior.', 'D',
    'Đại từ thay cho "the climate" (số ít) phải là "that". Sửa thành "that of the interior".');
  W('s6u', 6, 2, 'As ... as',
    'Iron is [not] as [heavier] as lead, [but] it is far [stronger].', 'B',
    'Giữa "as ... as" dùng tính từ nguyên dạng. Sửa thành "heavy".');
  W('s6v', 6, 2, 'Song song với to-infinitive',
    'The students were asked to [read] the article [carefully], [summarize] its main points, and [writing] a short response.', 'D',
    'Các động từ sau "to" phải cùng dạng nguyên mẫu: read, summarize, and write. Sửa thành "write".');
  W('s6w', 6, 3, 'Like / Alike',
    '[Alike] the violin, the cello [has] four strings [and] is played [with] a bow.', 'A',
    '"Alike" không đứng trước danh từ. Sửa thành giới từ "Like".');

  /* Trạm 7 */
  S('s7k', 7, 2, 'Đảo ngữ với Not only',
    'Not only _____ honey, but they also pollinate crops.',
    ['bees produce', 'do bees produce', 'bees do produce', 'produce bees'], 'B',
    '"Not only" đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ: "do bees produce".');
  S('s7l', 7, 2, 'Đảo ngữ với cụm chỉ nơi chốn',
    'On the top of the hill _____ an old stone lighthouse.',
    ['stands', 'it stands', 'standing', 'stand'], 'A',
    'Cụm chỉ nơi chốn đứng đầu câu thì động từ đứng trước chủ ngữ. Chủ ngữ "an old stone lighthouse" là số ít nên dùng "stands".');
  S('s7m', 7, 3, 'Đảo ngữ câu điều kiện loại 3',
    '_____ more rain in the spring, the harvest would have been better.',
    ['If there had', 'There had been', 'Had there been', 'Were there be'], 'C',
    'Câu điều kiện loại 3 bỏ "if" thì đảo "had" lên đầu: "Had there been" (= If there had been).');
  S('s7n', 7, 3, 'Đảo ngữ với Under no circumstances',
    'Under no circumstances _____ the ancient manuscripts without gloves.',
    ['visitors should touch', 'visitors touching', 'touch visitors should', 'should visitors touch'], 'D',
    'Cụm phủ định "Under no circumstances" đứng đầu câu thì đảo trợ động từ: "should visitors touch".');
  S('s7o', 7, 2, 'Đảo ngữ với Only recently',
    'Only recently _____ the importance of sleep for memory.',
    ['have scientists recognized', 'scientists have recognized', 'scientists recognizing', 'recognized have scientists'], 'A',
    '"Only + trạng từ thời gian" đứng đầu câu thì đảo trợ động từ: "have scientists recognized".');
  S('s7p', 7, 3, 'Đảo ngữ với Little',
    'Little _____ that their discovery would change the practice of medicine.',
    ['the scientists knew', 'the scientists did know', 'did the scientists know', 'did the scientists knew'], 'C',
    '"Little" mang nghĩa phủ định đứng đầu câu thì đảo trợ động từ, động từ chính ở nguyên mẫu: "did the scientists know".');
  S('s7q', 7, 3, 'Đảo ngữ với Such',
    'Such _____ of the explosion that windows broke several miles away.',
    ['the force was', 'was the force', 'the force', 'did the force'], 'B',
    '"Such" đứng đầu câu với nghĩa "đến mức" thì đảo "to be" lên trước chủ ngữ: "Such was the force ... that".');
  W('s7r', 7, 1, 'Thừa từ',
    'The explorers [advanced forward] slowly [through] the [thick] [jungle].', 'A',
    '"Advance" đã có nghĩa là tiến lên, thêm "forward" là thừa. Sửa thành "advanced".');
  W('s7s', 7, 1, 'Thừa từ nối',
    'Since the soil [was] poor, [therefore] many farmers [moved] [farther] west.', 'B',
    '"Since" đã chỉ quan hệ nguyên nhân – kết quả, thêm "therefore" là thừa. Bỏ "therefore".');
  W('s7t', 7, 2, 'Động từ sau trợ động từ đảo',
    'The valley is [so] dry that only rarely [do] [any] flowers [blooming] there.', 'D',
    'Sau trợ động từ đảo "do", động từ chính ở nguyên mẫu. Sửa thành "bloom".');
  W('s7u', 7, 3, 'No sooner ... than',
    'No sooner [had] the rain [stopped] [when] the farmers [returned] to the fields.', 'C',
    'Cặp cố định là "No sooner ... than". Sửa "when" thành "than".');
  W('s7v', 7, 3, 'Đảo ngữ với Not until',
    'Not until the nineteenth century [doctors understood] [that] germs [could cause] [disease].', 'A',
    '"Not until + mốc thời gian" đứng đầu câu thì phải đảo trợ động từ. Sửa thành "did doctors understand".');

  /* Trạm 8 */
  S('s8i', 8, 1, 'Bị động quá khứ',
    'The telephone _____ by Alexander Graham Bell in 1876.',
    ['patented', 'was patented', 'was patenting', 'has patented'], 'B',
    'Điện thoại "được cấp bằng sáng chế" (bị động) vào năm 1876, nên dùng "was patented".');
  S('s8j', 8, 1, 'Hope + to V',
    'Researchers hope _____ a cure for the disease within ten years.',
    ['finding', 'find', 'to find', 'found'], 'C',
    'Sau "hope" dùng to-infinitive: "hope to find".');
  S('s8k', 8, 1, 'Avoid + V-ing',
    'Doctors advise patients to avoid _____ too much salt.',
    ['to eat', 'eat', 'eaten', 'eating'], 'D',
    'Sau "avoid" dùng V-ing: "avoid eating".');
  S('s8l', 8, 2, 'Bị động với động từ khuyết thiếu',
    'Ancient manuscripts must _____ in a cool, dry place.',
    ['be kept', 'keeping', 'be keeping', 'to keep'], 'A',
    'Bản thảo "được giữ" (bị động), sau "must" dùng "be + V3": "must be kept".');
  S('s8m', 8, 3, 'Giới từ + being + V3',
    'Many of the world\'s languages are in danger of _____ within the next century.',
    ['lost', 'being lost', 'be lost', 'to be lost'], 'B',
    'Sau giới từ "of" cần V-ing, và ngôn ngữ "bị mất" là bị động: "being lost".');
  S('s8n', 8, 3, 'To have been + V3',
    'The ancient city is believed _____ by an earthquake.',
    ['destroying', 'that it was destroyed', 'to have been destroyed', 'having destroyed'], 'C',
    'Cấu trúc "be believed + to V". Việc bị phá huỷ đã xảy ra trước đó và là bị động: "to have been destroyed".');
  W('s8o', 8, 1, 'Bị động: be + V3',
    '[Today], coffee is [grow] in many [tropical] countries [around] the world.', 'B',
    'Cà phê "được trồng" (bị động) nên cần "be + V3". Sửa thành "grown".');
  W('s8p', 8, 1, 'Plan + to V',
    'The city council [plans] [building] a new [library] [near] the park.', 'B',
    'Sau động từ "plan" dùng to-infinitive. Sửa thành "to build".');
  W('s8q', 8, 2, 'After + V-ing',
    'After [finish] the experiment, the students [cleaned] the [equipment] and [wrote] a report.', 'A',
    'Sau giới từ "After" dùng V-ing. Sửa thành "finishing".');
  W('s8r', 8, 2, 'Let + V nguyên mẫu',
    'The guide let the visitors [to touch] [some of] the [ancient] tools [in] the museum.', 'A',
    '"Let somebody do something": sau "let" dùng động từ nguyên mẫu không "to". Sửa thành "touch".');
  W('s8s', 8, 2, 'Bị động hiện tại',
    'The pyramids of Giza [were] built [more than] 4,000 years ago and [are] still [visit] by millions of tourists.', 'D',
    'Kim tự tháp "được thăm" (bị động) nên cần "be + V3". Sửa thành "visited".');
  W('s8t', 8, 3, 'Giới từ + V-ing',
    'The old theater must [be] [repaired] before it can be [used] for [perform] plays.', 'D',
    'Sau giới từ "for" dùng V-ing. Sửa thành "performing".');
  W('s8u', 8, 3, 'Chủ động / Bị động',
    'An earthquake [that] [struck] San Francisco in 1906 [was destroyed] thousands of [buildings].', 'C',
    'Trận động đất tự gây ra sự phá huỷ và có tân ngữ "thousands of buildings", nên phải dùng chủ động. Sửa thành "destroyed".');
  W('s8v', 8, 2, 'To V chỉ mục đích',
    'Farmers [in] dry regions [often] use canals [for bring] [water] to their fields.', 'C',
    'Chỉ mục đích dùng to-infinitive. Sửa "for bring" thành "to bring".');

  /* Trạm 9 */
  S('s9i', 9, 1, 'Cụm phân từ V3 đầu câu',
    '_____ by the loud noise, the birds flew away.',
    ['Frightening', 'Frightened', 'They were frightened', 'Frighten'], 'B',
    'Đàn chim "bị làm cho sợ" (bị động), nên dùng "Frightened". "They were frightened" tạo hai mệnh đề mà không có liên từ.');
  S('s9j', 9, 1, 'Mệnh đề danh từ với when',
    'Historians are not certain _____ the first people arrived in Australia.',
    ['when', 'what', 'which', 'that when'], 'A',
    'Mệnh đề phía sau đã đủ thành phần và cần từ nối chỉ thời gian: "when". "What" và "which" không hợp vì mệnh đề không thiếu danh từ.');
  S('s9k', 9, 2, 'What làm chủ ngữ',
    '_____ surprised the researchers was the speed of the reaction.',
    ['That', 'It', 'Which', 'What'], 'D',
    'Mệnh đề danh từ làm chủ ngữ của "was" và đang thiếu chủ ngữ cho "surprised", nên dùng "What" (điều mà). "That" chỉ dùng khi mệnh đề đã đủ thành phần.');
  S('s9l', 9, 3, 'Having + V3',
    '_____ at high altitudes for generations, the people of the Andes are well adapted to thin air.',
    ['They have lived', 'Lived', 'Having lived', 'To have living'], 'C',
    'Hành động kéo dài từ trước và mang nghĩa chủ động, nên dùng phân từ hoàn thành "Having lived". "They have lived" tạo hai mệnh đề không có liên từ.');
  S('s9m', 9, 2, 'Whether',
    'Many people wonder _____ life exists on other planets.',
    ['whether', 'that whether', 'does', 'whether does'], 'A',
    'Câu hỏi gián tiếp dạng "có hay không" dùng "whether". Không đảo trợ động từ "does" trong mệnh đề danh từ.');
  S('s9n', 9, 3, 'Mệnh đề danh từ làm chủ ngữ',
    '_____ the Maya abandoned many of their cities is still debated by scholars.',
    ['Why did', 'Because', 'It is why', 'Why'], 'D',
    'Cả mệnh đề danh từ "Why the Maya abandoned..." làm chủ ngữ của "is", giữ trật tự câu khẳng định nên không có "did".');
  S('s9o', 9, 2, 'The fact that',
    'The fact _____ water expands when it freezes explains why pipes burst in winter.',
    ['which', 'what', 'of', 'that'], 'D',
    'Sau "The fact" dùng "that" + mệnh đề đầy đủ để giải thích nội dung. "Which" không dùng được vì mệnh đề không thiếu thành phần nào.');
  W('s9p', 9, 1, '-ed / -ing',
    'The results of the study [were] [surprised] [to] many [experts].', 'B',
    'Kết quả là thứ gây ra sự ngạc nhiên nên dùng "-ing". Sửa thành "surprising".');
  W('s9q', 9, 1, 'Phân từ bị động đầu câu',
    '[Knowing] as the Red Planet, Mars [gets] [its] color [from] iron-rich dust.', 'A',
    'Sao Hoả "được biết đến" (bị động) nên dùng V3. Sửa thành "Known".');
  W('s9r', 9, 2, 'Câu hỏi gián tiếp',
    'Biologists are trying [to learn] how [do sea turtles] find [their way] [to] the beaches where they were born.', 'B',
    'Câu hỏi gián tiếp giữ trật tự câu khẳng định, không có trợ động từ "do". Sửa thành "sea turtles".');
  W('s9s', 9, 2, 'Phân từ bị động đầu câu',
    '[Completing] in 1889, the Eiffel Tower was [originally] [intended] to stand [for] only twenty years.', 'A',
    'Tháp Eiffel "được hoàn thành" (bị động) nên dùng V3. Sửa thành "Completed".');
  W('s9t', 9, 3, 'Phân từ bị động sau danh từ',
    'While [digging] a well, farmers [in] China [discovered] an army of clay soldiers [burying] near the tomb of an emperor.', 'D',
    'Các tượng lính "được chôn" (bị động) nên dùng V3. Sửa thành "buried".');
  W('s9u', 9, 2, 'What / Why',
    'Ancient sailors [knew] that the tides [rose] and fell [each] day, but they could not explain [what] this happened.', 'D',
    '"This happened" đã đủ chủ ngữ và động từ nên không dùng "what". Sửa thành "why" hoặc "how".');
  W('s9v', 9, 3, 'Having been + V3',
    'The manuscript was [difficult] to read, [having] [been] [write] in an old form of Latin.', 'D',
    'Phân từ hoàn thành bị động có dạng "having been + V3". Sửa thành "written".');

  const stations = [
    { type: 'info', title: 'Làm quen đề ITP', sub: '3 phần thi · 115 phút' },
    { type: 'lesson', title: 'Chủ ngữ & động từ', sub: 'Mệnh đề, liên từ', tips: [
      'Mỗi mệnh đề cần ít nhất một chủ ngữ và một động từ chia thì. V-ing và to V không phải động từ chính.',
      'Hai mệnh đề cần đúng một liên từ nối. Không dùng "although ... but" hay "because ... so".',
      '"Because, although, since" + mệnh đề. "Because of, despite, due to" + danh từ.' ] },
    { type: 'lesson', title: 'Mệnh đề quan hệ', sub: 'Who, which, whose, rút gọn', tips: [
      '"Who" cho người, "which" cho vật, "whose + danh từ" chỉ sở hữu.',
      'Có dấu phẩy thì không dùng "that".',
      'Rút gọn: V-ing nếu chủ động, V3 nếu bị động. Đồng vị ngữ là một cụm danh từ đặt giữa hai dấu phẩy.' ] },
    { type: 'lesson', title: 'Hoà hợp chủ – vị', sub: 'Số ít, số nhiều, thì', tips: [
      'Tìm chủ ngữ thật, bỏ qua các cụm "of ..." hay mệnh đề chen giữa.',
      '"Each, every, the number of" đi với động từ số ít. "A number of" đi với số nhiều.',
      'Có mốc thời gian quá khứ (in 1849) thì động từ chính chia quá khứ.' ] },
    { type: 'lesson', title: 'Dạng từ', sub: 'Danh, động, tính, trạng từ', tips: [
      'Sau "the, a, of, tính từ sở hữu" thường là danh từ.',
      'Trước danh từ là tính từ. Bổ nghĩa cho động từ hoặc tính từ là trạng từ (-ly).',
      'Đọc lướt từng phần gạch chân và tự hỏi: vị trí này cần loại từ gì?' ] },
    { type: 'lesson', title: 'Danh từ & đại từ', sub: 'Many/much, mạo từ, số nhiều', tips: [
      '"Many, few" đi với danh từ đếm được số nhiều. "Much, little" đi với danh từ không đếm được.',
      'Sau số lớn hơn 1, danh từ đếm được phải ở số nhiều.',
      'Đại từ và tính từ sở hữu (its, their) phải khớp số với danh từ mà nó thay thế.' ] },
    { type: 'lesson', title: 'Song song & so sánh', sub: 'And/or, -er, the more', tips: [
      'Các thành phần nối bằng "and, or" phải cùng dạng: cùng danh từ, cùng V-ing, cùng to V...',
      'Không dùng "more" cùng "-er". "As ... as" không đi với "than".',
      'So sánh kép: "The + so sánh hơn ..., the + so sánh hơn ...".' ] },
    { type: 'lesson', title: 'Đảo ngữ & lỗi thừa', sub: 'Only, rarely, hardly, so', tips: [
      '"Only after, not until, rarely, seldom, hardly, so + adj" đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ.',
      'Các cặp cố định: "hardly ... when", "no sooner ... than".',
      'Tránh từ thừa nghĩa như "return back", "repeat again".' ] },
    { type: 'lesson', title: 'Động từ', sub: 'Bị động, V-ing hay to V', tips: [
      'Bị động luôn là "be + V3". Chủ ngữ không tự làm hành động thì nghĩ ngay đến bị động.',
      'Sau "enjoy, avoid, finish" và sau giới từ dùng V-ing. Sau "decide, plan, want" dùng to V.',
      '"Make, let, have + người" đi với động từ nguyên mẫu không "to".' ] },
    { type: 'lesson', title: 'Phân từ & mệnh đề danh từ', sub: 'V-ing, V3, that, how, why', tips: [
      'Cụm phân từ đầu câu bổ nghĩa cho chủ ngữ ngay sau dấu phẩy: chủ động dùng V-ing, bị động dùng V3.',
      '"-ed" cho cảm xúc của người (bored), "-ing" cho thứ gây ra cảm xúc (boring).',
      'Câu hỏi gián tiếp giữ trật tự câu khẳng định: "know why whales sing", không đảo ngữ.' ] },
    { type: 'test', title: 'Mini test Section 2', sub: '20 câu · 12 phút', structure: 8, written: 12, minutes: 12 },
    { type: 'test', title: 'Full test Section 2', sub: '40 câu · 25 phút, như đề thật', structure: 15, written: 25, minutes: 25 },
  ];

  window.BROWNY_BANK = { version: '2026-11-19-draft', questions, stations };
})();
