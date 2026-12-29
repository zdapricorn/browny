/*
 * Browny – Reading data
 *
 * 1. PASSAGES: bài đọc do AI soạn mới theo format TOEFL ITP Section 3, dựa trên kiến thức phổ thông
 *    từ các nguồn của chính phủ Mỹ (National Park Service, USGS, NY State Canal, US Forest Service).
 *    Câu chữ và câu hỏi là bản viết mới, chưa được giáo viên duyệt.
 * 2. ETS_SETS: chỉ là bảng đáp án Section 3 của "TOEFL ITP Practice Test Level 1, Volume 3" (sách của người dùng),
 *    để chấm phiếu trả lời. Bài đọc và câu hỏi vẫn đọc trong sách/PDF, không chép vào đây.
 *
 * Dạng câu hỏi: main (ý chính), detail (chi tiết), vocab (từ vựng), reference (đại từ thay thế),
 *               inference (suy luận), except (NOT/EXCEPT), purpose (mục đích tác giả)
 */
(function () {
  const L = 'ABCD';
  const q = (type, text, options, ans, ev, explain) => ({ type, text, options, answer: L.indexOf(ans), ev, explain });

  const PASSAGES = [
    {
      id: 'geysers', title: 'The Geysers of Yellowstone', topic: 'Địa chất', level: 1, minutes: 11,
      lines: [
        'Yellowstone National Park contains more geysers than any other place on',
        'Earth. Of the roughly one thousand active geysers in the world, about half',
        'are found within the park\'s boundaries. A geyser is a hot spring that',
        'periodically erupts, throwing a column of hot water and steam into the air.',
        'Although hot springs are common in many volcanic regions, geysers are rare,',
        'because they require an unusual combination of heat, water, and plumbing.',
        'The heat comes from magma that lies relatively close to the surface beneath',
        'Yellowstone. Water is supplied by rain and melting snow, which seep slowly',
        'downward through cracks in the rock. As this water descends, it is heated by',
        'the surrounding rock until its temperature rises far above the normal boiling',
        'point. It does not boil at first, however, because the weight of the water',
        'above it creates great pressure, and water under pressure must reach a',
        'higher temperature before it can turn into steam.',
        'The third requirement is a narrow channel, or constriction, somewhere in',
        'the underground plumbing. The constriction prevents the hot water from',
        'rising freely and mixing with cooler water near the surface. Eventually, a',
        'few bubbles of steam form and push some water out of the opening. This',
        'reduces the pressure on the water below, which then flashes into steam',
        'almost instantly. The sudden expansion drives the remaining water upward',
        'in a spectacular eruption. When the reservoir is empty, the eruption ends,',
        'and the slow process of refilling and reheating begins again.',
        'Old Faithful, the park\'s most famous geyser, was named in 1870 by members',
        'of the Washburn Expedition, who were impressed by its regular behavior.',
        'Today its eruptions occur roughly every 60 to 110 minutes, and park rangers',
        'can predict them with considerable accuracy by measuring the length of the',
        'previous eruption.',
      ],
      paragraphs: [1, 7, 14, 22],
      glossary: {
        'geyser': 'mạch nước phun (suối nước nóng phun lên theo chu kỳ)', 'geysers': 'các mạch nước phun',
        'periodically': 'theo chu kỳ, định kỳ', 'erupts': 'phun trào', 'volcanic': 'thuộc núi lửa',
        'plumbing': 'hệ thống ống dẫn (ở đây: các khe, kênh dưới lòng đất)', 'magma': 'mắc-ma, đá nóng chảy',
        'seep': 'thấm, rỉ từ từ', 'descends': 'đi xuống', 'pressure': 'áp suất', 'constriction': 'chỗ thắt hẹp',
        'flashes into steam': 'bốc hơi tức thì', 'expansion': 'sự giãn nở', 'spectacular': 'ngoạn mục',
        'reservoir': 'bể chứa', 'expedition': 'đoàn thám hiểm', 'considerable': 'đáng kể', 'accuracy': 'độ chính xác',
      },
      questions: [
        q('main', 'What does the passage mainly discuss?',
          ['How geysers form and erupt, using Yellowstone as an example', 'The history of Yellowstone National Park',
            'Ways to protect visitors from volcanic activity', 'Differences between geysers in different countries'], 'A', [1, 6],
          'Cả bài giải thích điều kiện để có geyser (nhiệt, nước, kênh hẹp) và cơ chế phun, lấy Yellowstone làm ví dụ. Lịch sử công viên chỉ được nhắc một câu ở cuối nên không phải ý chính.'),
        q('detail', 'According to the passage, geysers are rare because they',
          ['are found only in national parks', 'erupt too briefly to be studied',
            'depend on several conditions occurring together', 'need large amounts of rainfall'], 'C', [5, 6],
          'Dòng 5–6: geyser hiếm vì cần "an unusual combination of heat, water, and plumbing", tức nhiều điều kiện cùng lúc.'),
        q('vocab', 'The word "seep" in line 8 is closest in meaning to',
          ['rush', 'evaporate', 'freeze', 'move slowly'], 'D', [8, 9],
          '"seep slowly downward through cracks": thấm từ từ xuống qua các khe nứt, nên chọn "move slowly". Từ "slowly" ngay sau cũng là manh mối.'),
        q('reference', 'The word "It" in line 11 refers to',
          ['the water', 'the surrounding rock', 'the boiling point', 'the weight'], 'A', [9, 11],
          'Câu trước nói về "this water" được nung nóng. "It does not boil at first" là nước chưa sôi, vì chỉ nước mới "boil" được.'),
        q('detail', 'According to the passage, water deep underground does not boil at first because',
          ['it is cooled by melting snow', 'it has not yet reached the magma',
            'the pressure above it raises the temperature needed to boil', 'it moves too quickly through the rock'], 'C', [11, 13],
          'Dòng 11–13: sức nặng của lớp nước phía trên tạo áp suất lớn, và nước bị nén phải nóng hơn mới hoá hơi được.'),
        q('vocab', 'The word "constriction" in line 14 is closest in meaning to',
          ['a source of heat', 'a narrow section', 'a deep pool', 'a layer of rock'], 'B', [14, 14],
          'Bài định nghĩa ngay trước: "a narrow channel, or constriction". Chữ "or" ở đây dùng để giải thích, nên constriction là chỗ hẹp.'),
        q('detail', 'What happens immediately after bubbles of steam push some water out of the opening?',
          ['Cooler water flows into the channel', 'The pressure on the water below decreases',
            'The reservoir begins to refill', 'Rangers record the time of the eruption'], 'B', [16, 18],
          'Dòng 17–18: "This reduces the pressure on the water below". Việc đẩy nước ra làm giảm áp suất, rồi nước bên dưới mới bốc hơi tức thì.'),
        q('inference', 'It can be inferred from the passage that without a constriction in the plumbing,',
          ['eruptions would be larger and more frequent', 'magma would rise to the surface',
            'the water would never be heated', 'the hot water would mix with cooler water and might not erupt'], 'D', [15, 16],
          'Dòng 15–16: chỗ hẹp ngăn nước nóng dâng lên và trộn với nước nguội. Suy ra nếu không có nó, nước nóng sẽ bị pha nguội và khó phun trào.'),
        q('except', 'All of the following are described as requirements for a geyser EXCEPT',
          ['heat from magma', 'a supply of water', 'a narrow underground channel', 'a cold climate'], 'D', [5, 16],
          'Ba điều kiện bài nêu là nhiệt (dòng 7), nước (dòng 8) và kênh hẹp (dòng 14). Khí hậu lạnh không được nhắc tới. Tuyết tan chỉ là nguồn nước, không phải điều kiện.'),
        q('detail', 'According to the passage, park rangers predict eruptions of Old Faithful by',
          ['counting the number of visitors', 'checking the temperature of the air',
            'measuring the length of the previous eruption', 'observing changes in the snow'], 'C', [24, 26],
          'Dòng 24–26: kiểm lâm dự đoán "by measuring the length of the previous eruption", tức dựa vào độ dài lần phun trước.'),
      ],
    },
    {
      id: 'erie', title: 'The Erie Canal', topic: 'Lịch sử Mỹ', level: 2, minutes: 11,
      lines: [
        'In the early nineteenth century, the Appalachian Mountains formed a',
        'barrier between the farms of the interior and the cities of the Atlantic',
        'coast. Moving goods overland by wagon was slow and expensive; carrying a',
        'ton of cargo from Buffalo to New York City cost about $100 and took weeks.',
        'Many people believed that a canal linking the Great Lakes to the Hudson',
        'River would solve this problem, but few thought such a project was possible.',
        'The most determined supporter of the idea was DeWitt Clinton, who became',
        'governor of New York in 1817. When the state legislature approved funds for',
        'the canal that year, critics mocked the plan as "Clinton\'s Ditch." The',
        'obstacles were indeed enormous. The route stretched 363 miles through',
        'forests and swamps, and the land rose more than 550 feet between the Hudson',
        'and Lake Erie. To raise and lower boats along this slope, engineers designed',
        'a series of 83 locks, chambers in which the water level can be adjusted.',
        'Remarkably, none of the canal\'s chief engineers had formal training; most',
        'had learned surveying on the job.',
        'Construction relied largely on human and animal muscle. Thousands of',
        'laborers, including many recent immigrants from Ireland, cleared trees,',
        'dug the channel with shovels, and hauled away earth in carts pulled by',
        'horses and mules. When the canal opened in 1825, it was an immediate',
        'success. Freight rates fell by about 90 percent, and within about a decade',
        'the tolls paid by boat operators had covered the entire cost of construction.',
        'The effects reached far beyond New York State. Settlers poured westward',
        'along the new route, and towns such as Rochester and Syracuse grew rapidly.',
        'Meanwhile, New York City, which received the goods flowing east, became the',
        'busiest port in the nation, a position it would hold for many decades.',
      ],
      paragraphs: [1, 7, 16, 22],
      glossary: {
        'barrier': 'rào cản', 'interior': 'vùng nội địa', 'overland': 'bằng đường bộ', 'cargo': 'hàng hoá chở đi',
        'canal': 'kênh đào', 'determined': 'quyết tâm', 'legislature': 'cơ quan lập pháp (nghị viện bang)',
        'mocked': 'chế giễu', 'obstacles': 'trở ngại', 'swamps': 'đầm lầy', 'locks': 'âu thuyền (khoang nâng hạ thuyền)',
        'chambers': 'khoang, buồng', 'remarkably': 'đáng chú ý là, thật bất ngờ là', 'surveying': 'đo đạc địa hình',
        'laborers': 'người lao động chân tay', 'immigrants': 'người nhập cư', 'hauled': 'kéo, chở đi',
        'freight': 'hàng hoá vận chuyển; cước chở hàng', 'tolls': 'phí qua lại', 'decade': 'thập kỷ (10 năm)',
        'settlers': 'người đến khai hoang, định cư', 'port': 'cảng',
      },
      questions: [
        q('main', 'What is the passage mainly about?',
          ['The life of DeWitt Clinton', 'The construction of the Erie Canal and its results',
            'Immigration from Ireland in the 1800s', 'The geography of the Appalachian Mountains'], 'B', [5, 9],
          'Bài đi từ lý do cần kênh, quá trình xây dựng, đến tác động sau khi hoàn thành. Clinton hay người Ireland chỉ là chi tiết.'),
        q('detail', 'According to the passage, what problem was the canal intended to solve?',
          ['A shortage of farmland in New York', 'Frequent flooding of the Hudson River',
            'A lack of workers in coastal cities', 'The high cost and slowness of moving goods between the interior and the coast'], 'D', [1, 4],
          'Dòng 3–4: chở hàng bằng xe ngựa "slow and expensive", khoảng 100 đô la một tấn và mất nhiều tuần. Kênh được xây để giải quyết vấn đề này.'),
        q('purpose', 'The author mentions that critics called the plan "Clinton\'s Ditch" in order to',
          ['show that many people doubted the project', 'explain how the canal got its official name',
            'describe the shape of the canal', 'praise Clinton\'s leadership'], 'A', [8, 9],
          '"mocked" nghĩa là chế giễu, và dòng 6 đã nói "few thought such a project was possible". Biệt danh này cho thấy nhiều người nghi ngờ dự án.'),
        q('vocab', 'The word "obstacles" in line 10 is closest in meaning to',
          ['rewards', 'difficulties', 'opinions', 'materials'], 'B', [10, 12],
          'Ngay sau đó tác giả liệt kê khó khăn: 363 dặm qua rừng và đầm lầy, địa hình cao hơn 550 feet. Vậy obstacles là trở ngại, khó khăn.'),
        q('detail', 'According to the passage, locks were needed because',
          ['boats needed places to unload', 'the canal crossed several rivers',
            'the land rose significantly along the route', 'tolls had to be collected'], 'C', [10, 13],
          'Dòng 11–13: đất cao dần hơn 550 feet, nên phải có 83 âu thuyền "to raise and lower boats along this slope".'),
        q('vocab', 'The word "Remarkably" in line 14 is closest in meaning to',
          ['Surprisingly', 'Fortunately', 'Recently', 'Obviously'], 'A', [14, 15],
          'Việc các kỹ sư chính không được đào tạo bài bản mà vẫn làm được công trình lớn là điều đáng ngạc nhiên, nên chọn "Surprisingly".'),
        q('inference', 'What can be inferred about the canal\'s chief engineers?',
          ['They were trained in Europe', 'They learned their skills mainly through practical experience',
            'They opposed Governor Clinton', 'They designed the canal in a few weeks'], 'B', [14, 15],
          'Dòng 14–15: họ không có đào tạo chính quy, "learned surveying on the job", tức học qua thực tế công việc.'),
        q('except', 'All of the following are mentioned as being used to build the canal EXCEPT',
          ['shovels', 'carts', 'horses and mules', 'steam engines'], 'D', [16, 19],
          'Dòng 16–19 nhắc xẻng (shovels), xe kéo (carts), ngựa và la. Máy hơi nước không xuất hiện, bài còn nhấn mạnh "human and animal muscle".'),
        q('reference', 'The word "it" in line 25 refers to',
          ['the nation', 'the canal', 'New York City', 'the route'], 'C', [24, 25],
          '"New York City ... became the busiest port in the nation, a position it would hold": chính New York City giữ vị trí cảng bận rộn nhất.'),
        q('detail', 'According to the last paragraph, one effect of the canal was that',
          ['towns along its route grew quickly', 'farmers moved back to the East',
            'New York lost trade to other ports', 'the cost of land decreased'], 'A', [22, 23],
          'Dòng 22–23: người định cư đổ về phía tây và "towns such as Rochester and Syracuse grew rapidly".'),
      ],
    },
    {
      id: 'monarch', title: 'The Journey of the Monarch', topic: 'Sinh học', level: 2, minutes: 11,
      lines: [
        'Each autumn, millions of monarch butterflies leave the northern United States',
        'and southern Canada and fly south to spend the winter in the mountains of',
        'central Mexico. For some individuals the journey covers nearly 3,000 miles,',
        'making it one of the longest insect migrations known. Even more puzzling to',
        'scientists is the fact that no butterfly makes the round trip. The monarchs',
        'that arrive in Mexico have never been there before, yet they gather in the',
        'same small groves of fir trees that their ancestors used the previous year.',
        'The explanation lies partly in the unusual life cycle of the species. Monarchs',
        'born in early summer live for only two to six weeks. The generation that',
        'emerges in late summer, however, is different. These butterflies delay',
        'reproduction and store fat, and they may survive for eight months or more.',
        'After spending the winter clustered on the trees, they begin flying north in',
        'spring and lay eggs along the way. Their offspring continue the journey, and',
        'it takes three or four generations to complete the return to the north.',
        'How such a creature finds its way remains only partly understood.',
        'Experiments suggest that monarchs use the position of the sun as a compass,',
        'correcting for its movement across the sky with an internal clock located',
        'partly in their antennae. On cloudy days, they may rely on the earth\'s',
        'magnetic field instead.',
        'The monarch\'s survival also depends on a single group of plants. Females lay',
        'their eggs only on milkweed, the sole food of the caterpillars. Milkweed',
        'contains chemicals that are poisonous to many animals, and the caterpillars',
        'store these substances in their bodies. As a result, adult monarchs taste',
        'bitter to birds, and their bright orange wings serve as a warning. Because',
        'milkweed has declined across much of North America, conservation groups now',
        'encourage people to plant it in gardens and along roadsides.',
      ],
      paragraphs: [1, 8, 15, 20],
      glossary: {
        'migrations': 'các cuộc di cư', 'puzzling': 'khó hiểu, gây bối rối', 'round trip': 'chuyến khứ hồi',
        'groves': 'lùm cây, khu rừng nhỏ', 'fir': 'cây linh sam', 'ancestors': 'tổ tiên', 'emerges': 'xuất hiện, nở ra',
        'reproduction': 'sự sinh sản', 'clustered': 'tụ thành đám', 'offspring': 'con cái, thế hệ sau',
        'compass': 'la bàn', 'antennae': 'râu (của côn trùng)', 'magnetic field': 'từ trường',
        'milkweed': 'cây bông tai (họ thiên lý)', 'sole': 'duy nhất', 'caterpillars': 'sâu bướm',
        'substances': 'chất', 'bitter': 'đắng', 'declined': 'suy giảm', 'conservation': 'bảo tồn',
      },
      questions: [
        q('main', 'What is the passage mainly about?',
          ['Why monarchs are disappearing from Mexico', 'How scientists track insects',
            'How monarchs complete their migration and survive', 'The differences between butterflies and moths'], 'C', [1, 5],
          'Bài nói về hành trình di cư, vòng đời giúp di cư, cách định hướng và loài cây giúp bướm sống sót. Tất cả xoay quanh việc bướm vua di cư và tồn tại.'),
        q('detail', 'According to the passage, what is especially puzzling about the monarchs that arrive in Mexico?',
          ['They travel only at night', 'They reach places they have never visited before',
            'They arrive in smaller numbers each year', 'They change color during the trip'], 'B', [4, 7],
          'Dòng 5–7: những con đến Mexico "have never been there before", vậy mà vẫn tìm đúng khu rừng tổ tiên chúng đã dùng.'),
        q('vocab', 'The word "puzzling" in line 4 is closest in meaning to',
          ['confusing', 'exciting', 'common', 'disappointing'], 'A', [4, 5],
          'Đây là điều các nhà khoa học chưa giải thích được, tức khó hiểu. Chọn "confusing".'),
        q('detail', 'How does the generation that emerges in late summer differ from earlier generations?',
          ['It lays more eggs', 'It feeds on different plants', 'It cannot fly as far', 'It lives much longer'], 'D', [9, 11],
          'Thế hệ đầu hè chỉ sống 2–6 tuần, còn thế hệ cuối hè "may survive for eight months or more".'),
        q('reference', 'The word "Their" in line 13 refers to',
          ['the trees', 'the monarchs that spent the winter in Mexico', 'the eggs', 'scientists'], 'B', [12, 13],
          'Câu trước: bướm trú đông bay lên phía bắc và đẻ trứng. "Their offspring" là con của những con bướm trú đông đó.'),
        q('inference', 'It can be inferred from the passage that a monarch born in early summer',
          ['usually does not travel to Mexico', 'spends the winter in Canada',
            'lives longer than eight months', 'feeds only on fir trees'], 'A', [8, 11],
          'Bướm sinh đầu hè chỉ sống 2–6 tuần, trong khi chuyến đi Mexico diễn ra vào mùa thu. Suy ra nó thường không kịp di cư.'),
        q('except', 'The passage mentions all of the following as possible aids to monarch navigation EXCEPT',
          ['the position of the sun', 'an internal clock', 'the earth\'s magnetic field', 'the position of the stars'], 'D', [16, 19],
          'Dòng 16–19 nêu mặt trời, đồng hồ sinh học trong râu và từ trường. Các vì sao không được nhắc tới.'),
        q('vocab', 'The word "sole" in line 21 is closest in meaning to',
          ['main', 'favorite', 'only', 'healthiest'], 'C', [20, 21],
          'Bướm cái "only" đẻ trứng trên milkweed, và đây là "the sole food" của sâu, tức thức ăn duy nhất. Chọn "only".'),
        q('detail', 'According to the passage, birds avoid eating adult monarchs because the butterflies',
          ['fly too high to be caught', 'taste bitter', 'are protected by law', 'hide in fir trees'], 'B', [22, 24],
          'Dòng 22–24: sâu tích chất độc từ milkweed, nên bướm trưởng thành "taste bitter to birds".'),
        q('purpose', 'Why do conservation groups encourage people to plant milkweed?',
          ['Monarchs depend on it, and it has become less common', 'It attracts birds that eat harmful insects',
            'It is a valuable food crop', 'It prevents soil erosion along roads'], 'A', [24, 26],
          'Dòng 24–26: "Because milkweed has declined", mà bướm vua phụ thuộc hoàn toàn vào cây này (dòng 20–21).'),
      ],
    },
  ];

  const ETS_SETS = [
    { id: 'ets-a', title: 'ETS Practice Test A', note: 'Sách TOEFL ITP Practice Test Level 1 Vol. 3, trang 37–60',
      groups: [[1, 10], [11, 21], [22, 32], [33, 42], [43, 50]],
      key: 'CBAABCCAABBBCDDBADAACCCDCAACAABDDCDDBBDCBADCAACCDA' },
    { id: 'ets-b', title: 'ETS Practice Test B', note: 'Sách TOEFL ITP Practice Test Level 1 Vol. 3, trang 82–102',
      groups: [[1, 10], [11, 19], [20, 29], [30, 40], [41, 50]],
      key: 'DBDBCABACBBBDCBBDABADDDBBACBCBDCACADBDADCBCBACACAD' },
  ];

  // Converted score ranges (number-right → scaled), same rows for both sections:
  // 48-50, 45-47, 42-44, 39-41, 36-38, 33-35, 30-32, 27-29, 24-26, 21-23, 18-20, 15-17, 12-14, 9-11, 0-8

  // 5 bài thêm sau, cùng cách soạn (AI, chưa có giáo viên duyệt).
  PASSAGES.push(...[
  {
    "id": "pony",
    "title": "The Pony Express",
    "topic": "Lịch sử Mỹ",
    "level": 1,
    "minutes": 11,
    "lines": [
      "In 1860, a letter sent from the eastern United States to California usually",
      "traveled for three weeks or more. Some mail went by ship, while the rest",
      "crossed the Southwest by stagecoach. California had become a state only ten",
      "years earlier, and its growing population was eager for faster news from",
      "the East. A freight company owned by William Russell, Alexander Majors, and",
      "William Waddell offered a bold solution: a relay of riders on horseback who",
      "would carry mail between St. Joseph, Missouri, and Sacramento, California,",
      "in about ten days.",
      "The service, known as the Pony Express, began in April 1860. Its route",
      "covered nearly 2,000 miles of prairie, desert, and mountains. Stations",
      "were placed roughly ten to fifteen miles apart, about the distance a horse",
      "could run at high speed before tiring. At each one, the rider leaped onto",
      "a fresh horse and took the mail with him, a task that required only about",
      "two minutes. The letters were kept in the locked pockets of a light leather",
      "cover that fit over the saddle and could be pulled off quickly. After 75 to",
      "100 miles, the rider himself was replaced by another.",
      "Everything about the operation was designed to save weight. The company",
      "preferred small, light riders, and letters were written on thin paper. The",
      "price, however, was high. At first, sending half an ounce of mail cost five",
      "dollars, more than most laborers earned in a day, so the service was used",
      "mainly by businesses, newspapers, and the government.",
      "Despite its fame, the Pony Express lasted only about eighteen months and",
      "never made a profit. In October 1861, workers completed a telegraph line",
      "that linked California with the East, and news that had once taken days",
      "to arrive could now be sent in minutes. The service was ended almost",
      "immediately, and its owners were left deeply in debt. Even so, its riders",
      "became lasting symbols of the American West."
    ],
    "paragraphs": [
      1,
      9,
      17,
      22
    ],
    "glossary": {
      "stagecoach": "xe ngựa chở khách và thư",
      "eager": "háo hức, mong mỏi",
      "freight": "hàng hoá vận chuyển",
      "bold": "táo bạo",
      "relay": "sự tiếp sức, chạy tiếp sức",
      "prairie": "đồng cỏ lớn",
      "leaped": "nhảy phóc",
      "leather": "da thuộc",
      "saddle": "yên ngựa",
      "replaced": "được thay thế",
      "operation": "hoạt động, việc vận hành",
      "ounce": "đơn vị khối lượng (khoảng 28 gam)",
      "laborers": "người lao động chân tay",
      "profit": "lợi nhuận",
      "telegraph": "điện báo",
      "linked": "nối liền",
      "debt": "nợ nần",
      "lasting": "lâu bền"
    },
    "questions": [
      {
        "type": "main",
        "text": "What does the passage mainly discuss?",
        "options": [
          "The growth of California after it became a state",
          "The effect of the telegraph on American newspapers and businesses",
          "The operation and brief history of the Pony Express",
          "The lives of famous riders in the American West"
        ],
        "answer": 2,
        "ev": [
          5,
          9
        ],
        "explain": "Bài kể lý do ra đời, cách vận hành, chi phí và kết thúc của Pony Express. California và điện báo chỉ là bối cảnh và nguyên nhân khiến dịch vụ chấm dứt."
      },
      {
        "type": "detail",
        "text": "According to the passage, why was a faster mail service desired in California?",
        "options": [
          "Its people were eager for news from the East",
          "It was preparing to become a state",
          "Its freight companies were losing money",
          "Its stagecoach companies had gone out of business"
        ],
        "answer": 0,
        "ev": [
          3,
          5
        ],
        "explain": "Dòng 4–5: dân số đang tăng của California \"was eager for faster news from the East\". California đã là bang từ mười năm trước, nên không phải đang chuẩn bị thành bang."
      },
      {
        "type": "vocab",
        "text": "The word \"bold\" in line 6 is closest in meaning to",
        "options": [
          "temporary",
          "secret",
          "familiar",
          "daring"
        ],
        "answer": 3,
        "ev": [
          5,
          8
        ],
        "explain": "Dùng người cưỡi ngựa tiếp sức để đưa thư trong khoảng mười ngày, thay vì ba tuần, là một giải pháp táo bạo. \"Daring\" cũng có nghĩa là táo bạo."
      },
      {
        "type": "detail",
        "text": "According to the passage, the distance between stations was based on",
        "options": [
          "how much mail a single rider could carry",
          "how far a horse could run fast without tiring",
          "where towns had already been built along the route",
          "how long a rider could go without sleep"
        ],
        "answer": 1,
        "ev": [
          10,
          12
        ],
        "explain": "Dòng 11–12: các trạm cách nhau \"about the distance a horse could run at high speed before tiring\", tức theo sức chạy của ngựa."
      },
      {
        "type": "reference",
        "text": "The word \"him\" in line 13 refers to",
        "options": [
          "the station",
          "the rider",
          "William Waddell",
          "the horse"
        ],
        "answer": 1,
        "ev": [
          12,
          13
        ],
        "explain": "Chủ ngữ của câu là \"the rider\": người cưỡi nhảy lên con ngựa mới và mang thư theo mình."
      },
      {
        "type": "detail",
        "text": "What helped riders move the mail quickly from one horse to another?",
        "options": [
          "It was carried loose in a large open bag",
          "Several workers at each station lifted it onto the saddle",
          "The letters were given to a different rider at every station",
          "The cover that held it could be pulled off easily"
        ],
        "answer": 3,
        "ev": [
          12,
          15
        ],
        "explain": "Dòng 14–15: thư nằm trong túi của một tấm da nhẹ phủ lên yên, và tấm da này \"could be pulled off quickly\"."
      },
      {
        "type": "inference",
        "text": "It can be inferred from the third paragraph that most ordinary laborers",
        "options": [
          "could not easily afford to use the service",
          "preferred to send their messages by telegraph",
          "wrote longer letters than businesses did",
          "hoped to work as riders for the company"
        ],
        "answer": 0,
        "ev": [
          18,
          21
        ],
        "explain": "Dòng 19–21: gửi nửa ounce thư tốn năm đô la, hơn một ngày công, nên khách chủ yếu là doanh nghiệp, báo chí và chính phủ. Suy ra người lao động bình thường khó trả nổi."
      },
      {
        "type": "vocab",
        "text": "The word \"linked\" in line 24 is closest in meaning to",
        "options": [
          "supplied",
          "introduced",
          "connected",
          "compared"
        ],
        "answer": 2,
        "ev": [
          23,
          25
        ],
        "explain": "Đường dây điện báo nối California với miền Đông, nhờ đó tin tức truyền đi trong vài phút. Chọn \"connected\"."
      },
      {
        "type": "except",
        "text": "All of the following are mentioned as features that kept the load light EXCEPT",
        "options": [
          "using a light cover to hold the mail",
          "choosing riders who were small",
          "writing letters on thin paper",
          "leaving some of the mail pockets empty"
        ],
        "answer": 3,
        "ev": [
          14,
          18
        ],
        "explain": "Dòng 14–18 nhắc tấm da nhẹ, người cưỡi nhỏ nhẹ và giấy mỏng. Bài không nói đến việc để trống túi thư."
      },
      {
        "type": "detail",
        "text": "According to the passage, what caused the Pony Express to end?",
        "options": [
          "The completion of a telegraph line",
          "The coming of winter in the mountains",
          "A dispute among its three owners",
          "A shortage of horses and riders"
        ],
        "answer": 0,
        "ev": [
          23,
          26
        ],
        "explain": "Dòng 23–26: tháng 10 năm 1861 đường điện báo hoàn thành, tin tức đi trong vài phút, và dịch vụ chấm dứt gần như ngay lập tức."
      }
    ]
  },
  {
    "id": "bees",
    "title": "The Dance of the Honeybee",
    "topic": "Sinh học",
    "level": 2,
    "minutes": 11,
    "lines": [
      "A honeybee that discovers a rich patch of flowers does not keep the find to",
      "herself. Soon after she returns to the hive, dozens of her fellow workers",
      "may be visiting the same patch, even if it lies several kilometers away. The",
      "question of how the news is spread was answered by the Austrian scientist",
      "Karl von Frisch, who showed in the 1940s that bees communicate by means of a",
      "kind of dance. He shared a Nobel Prize for his research in 1973.",
      "When food is far from the hive, the returning bee performs what is called",
      "the waggle dance on the vertical surface of the honeycomb. She runs forward",
      "in a straight line while shaking her body from side to side, circles back to",
      "her starting point, and repeats the run, so that her path resembles a figure",
      "eight. Both direction and distance are encoded in the straight run. Its",
      "angle corresponds to the angle between the food and the sun: a run straight",
      "up the comb means that the flowers lie in the direction of the sun, whereas",
      "one pointing 60 degrees to the right means that they lie 60 degrees to the",
      "right of it. The longer the run lasts, the farther away the food is.",
      "Because the inside of a hive is dark, the other bees cannot simply watch.",
      "Instead, they crowd around the dancer, following her movements with their",
      "antennae and sensing the vibrations she produces. They also detect the",
      "scent of the flowers clinging to her body, which helps them locate the exact",
      "blossoms once they reach the right area.",
      "The dance is not used only for food. When a colony outgrows its home, part",
      "of it leaves with the old queen and gathers in a cluster, often on a tree",
      "branch, while scouts search for a new nesting place. Returning scouts dance",
      "to advertise the sites they have found, and the better the site, the longer",
      "they continue. Gradually, support builds for one location, and the entire",
      "swarm flies off to it."
    ],
    "paragraphs": [
      1,
      7,
      16,
      21
    ],
    "glossary": {
      "patch": "đám, khoảnh (hoa, đất)",
      "hive": "tổ ong",
      "communicate": "giao tiếp",
      "waggle dance": "điệu múa lắc của ong",
      "vertical": "thẳng đứng",
      "surface": "bề mặt",
      "honeycomb": "tầng ong, bánh tổ ong",
      "resembles": "trông giống",
      "encoded": "được mã hoá",
      "corresponds": "tương ứng",
      "whereas": "trong khi đó, còn",
      "antennae": "râu (của côn trùng)",
      "vibrations": "sự rung động",
      "detect": "phát hiện, nhận ra",
      "scent": "mùi hương",
      "clinging": "bám vào",
      "blossoms": "bông hoa",
      "colony": "đàn, bầy (ong)",
      "cluster": "cụm, đám",
      "swarm": "đàn ong bay di chuyển"
    },
    "questions": [
      {
        "type": "main",
        "text": "What is the passage mainly about?",
        "options": [
          "Why honeybees prefer some kinds of flowers to others",
          "How honeybees share information by dancing",
          "How Karl von Frisch won the Nobel Prize",
          "How honeybees build and protect their hives"
        ],
        "answer": 1,
        "ev": [
          3,
          6
        ],
        "explain": "Cả bài nói về điệu múa của ong: cách báo hướng và khoảng cách thức ăn, cách ong khác tiếp nhận, và việc dùng điệu múa để chọn nơi ở mới."
      },
      {
        "type": "vocab",
        "text": "The word \"rich\" in line 1 is closest in meaning to",
        "options": [
          "distant",
          "colorful",
          "expensive",
          "plentiful"
        ],
        "answer": 3,
        "ev": [
          1,
          3
        ],
        "explain": "\"A rich patch of flowers\" là đám hoa dồi dào, đủ cho hàng chục con ong cùng đến. Chọn \"plentiful\", không phải nghĩa giàu tiền của."
      },
      {
        "type": "vocab",
        "text": "The word \"encoded\" in line 11 is closest in meaning to",
        "options": [
          "represented",
          "exaggerated",
          "repeated",
          "questioned"
        ],
        "answer": 0,
        "ev": [
          11,
          15
        ],
        "explain": "Góc của đường chạy cho biết hướng, còn thời gian chạy cho biết khoảng cách. Vậy hai thông tin này được thể hiện dưới dạng tín hiệu trong đường chạy thẳng."
      },
      {
        "type": "inference",
        "text": "It can be inferred that a straight run pointing 30 degrees to the left of straight up means that the food is",
        "options": [
          "30 degrees to the right of the sun",
          "directly below the sun",
          "30 degrees to the left of the sun",
          "thirty kilometers from the hive"
        ],
        "answer": 2,
        "ev": [
          11,
          15
        ],
        "explain": "Dòng 12–15: chạy thẳng lên là về phía mặt trời, lệch phải 60 độ là bên phải mặt trời 60 độ. Theo cùng quy tắc, lệch trái 30 độ nghĩa là bên trái mặt trời 30 độ."
      },
      {
        "type": "detail",
        "text": "According to the passage, what does the length of time of the straight run indicate?",
        "options": [
          "What kind of flower was found",
          "Where the sun is in the sky",
          "How much food is available",
          "How far away the food is"
        ],
        "answer": 3,
        "ev": [
          15,
          15
        ],
        "explain": "Dòng 15: \"The longer the run lasts, the farther away the food is\", tức thời gian chạy cho biết khoảng cách."
      },
      {
        "type": "purpose",
        "text": "Why does the author mention that the inside of a hive is dark?",
        "options": [
          "To describe the conditions in which honeycomb is built",
          "To explain why bees do not follow the dance by sight",
          "To show why bees must leave the hive to find food",
          "To suggest that the dance is performed only at night"
        ],
        "answer": 1,
        "ev": [
          16,
          18
        ],
        "explain": "Dòng 16–18: vì tổ tối nên các con ong khác \"cannot simply watch\", mà phải dùng râu và cảm nhận rung động."
      },
      {
        "type": "reference",
        "text": "The word \"They\" in line 18 refers to",
        "options": [
          "the antennae",
          "the vibrations",
          "the other bees",
          "the flowers"
        ],
        "answer": 2,
        "ev": [
          16,
          19
        ],
        "explain": "Đoạn này nói về \"the other bees\": chúng vây quanh con đang múa, cảm nhận rung động và cũng nhận ra mùi hoa."
      },
      {
        "type": "except",
        "text": "According to the passage, bees gathered around a dancer in the hive make use of all of the following EXCEPT",
        "options": [
          "the color of the flowers",
          "the vibrations she makes",
          "their own antennae",
          "the scent on her body"
        ],
        "answer": 0,
        "ev": [
          16,
          20
        ],
        "explain": "Dòng 17–19 nhắc râu, rung động và mùi hoa. Màu hoa không được nhắc tới, và trong tổ tối cũng khó nhìn thấy màu."
      },
      {
        "type": "detail",
        "text": "According to the last paragraph, what do scouts do when they return from a possible nesting site?",
        "options": [
          "They drive the others from the hive",
          "They dance to advertise it",
          "They look for the old queen",
          "They mark a branch with scent"
        ],
        "answer": 1,
        "ev": [
          23,
          25
        ],
        "explain": "Dòng 23–24: \"Returning scouts dance to advertise the sites they have found\"."
      },
      {
        "type": "inference",
        "text": "What can be inferred about the way a swarm chooses a new home?",
        "options": [
          "The old queen makes the final decision",
          "The nearest site is almost always selected",
          "Better sites tend to attract more support",
          "Scouts agree on a site before they return"
        ],
        "answer": 2,
        "ev": [
          23,
          26
        ],
        "explain": "Dòng 24–26: nơi càng tốt thì ong trinh sát múa càng lâu, rồi sự ủng hộ dồn dần về một địa điểm. Suy ra nơi tốt hơn thường được ủng hộ nhiều hơn."
      }
    ]
  },
  {
    "id": "tides",
    "title": "Why the Tides Rise and Fall",
    "topic": "Khoa học Trái Đất",
    "level": 1,
    "minutes": 11,
    "lines": [
      "Anyone who spends a day at the seashore will notice that the water does not",
      "stay at the same level. On most coasts it rises slowly for about six hours,",
      "reaches its highest point, and then falls for about another six. These",
      "regular movements, known as tides, are caused mainly by the gravity of the",
      "moon and, to a lesser degree, by that of the sun.",
      "The moon's gravity pulls more strongly on the side of the earth that faces",
      "it than on the side that faces away. As a result, the oceans bulge slightly",
      "in two places: one directly toward the moon and the other on the opposite",
      "side of the planet. As the earth rotates, most coasts pass through both",
      "bulges and therefore have two high tides and two low tides in each cycle.",
      "The cycle takes about 24 hours and 50 minutes rather than exactly 24 hours,",
      "because the moon moves forward in its orbit while the earth is turning. For",
      "this reason, high tide arrives a little later each day.",
      "Although the sun is far larger than the moon, it is also much farther away,",
      "so its effect on the tides is less than half as strong. Twice a month, at",
      "the new moon and the full moon, the sun, the moon, and the earth lie nearly",
      "in a line. The two forces then work together, producing unusually high",
      "and low tides called spring tides, a name that has nothing to do with the",
      "season. When the sun and moon are at right angles to each other, they partly",
      "cancel each other's effects, and the difference between high and low water",
      "is small. These weaker tides are called neap tides.",
      "The shape of the coastline matters as well. In the open ocean the water",
      "rises less than a meter, but in a narrow, funnel-shaped bay it can climb",
      "much higher. The Bay of Fundy, on the Atlantic coast of Canada, has some of",
      "the greatest tides in the world; there the water level may change by as much",
      "as 16 meters."
    ],
    "paragraphs": [
      1,
      6,
      14,
      22
    ],
    "glossary": {
      "seashore": "bờ biển",
      "gravity": "lực hấp dẫn, trọng lực",
      "to a lesser degree": "ở mức độ thấp hơn",
      "tides": "thuỷ triều",
      "bulge": "phồng lên",
      "opposite": "đối diện, ngược lại",
      "planet": "hành tinh",
      "rotates": "tự quay",
      "cycle": "chu kỳ",
      "orbit": "quỹ đạo",
      "unusually": "khác thường",
      "season": "mùa",
      "right angles": "góc vuông",
      "cancel": "triệt tiêu",
      "coastline": "đường bờ biển",
      "funnel-shaped": "có hình phễu",
      "bay": "vịnh"
    },
    "questions": [
      {
        "type": "main",
        "text": "What is the main purpose of the passage?",
        "options": [
          "To compare the size of the moon with that of the sun",
          "To explain what causes tides and why they vary",
          "To describe the dangers of swimming at high tide",
          "To show how the Bay of Fundy was formed"
        ],
        "answer": 1,
        "ev": [
          3,
          5
        ],
        "explain": "Bài giải thích nguyên nhân gây thuỷ triều (lực hấp dẫn của mặt trăng và mặt trời) và vì sao thuỷ triều khác nhau theo ngày, theo vị trí mặt trăng và theo hình dạng bờ biển."
      },
      {
        "type": "detail",
        "text": "According to the passage, about how long does the water on most coasts take to rise to its highest point?",
        "options": [
          "Six hours",
          "Twenty-four hours",
          "Fifty minutes",
          "Twelve hours"
        ],
        "answer": 0,
        "ev": [
          2,
          3
        ],
        "explain": "Dòng 2–3: nước \"rises slowly for about six hours, reaches its highest point\"."
      },
      {
        "type": "reference",
        "text": "The word \"that\" in line 5 refers to",
        "options": [
          "the level",
          "the moon",
          "the gravity",
          "the water"
        ],
        "answer": 2,
        "ev": [
          4,
          5
        ],
        "explain": "\"By the gravity of the moon and ... by that of the sun\": \"that\" thay cho \"the gravity\" để tránh lặp từ."
      },
      {
        "type": "vocab",
        "text": "The word \"bulge\" in line 7 is closest in meaning to",
        "options": [
          "flow backward",
          "become colder",
          "spin rapidly",
          "swell outward"
        ],
        "answer": 3,
        "ev": [
          7,
          9
        ],
        "explain": "Lực hút của mặt trăng làm nước đại dương phồng lên ở hai phía của Trái Đất. \"Swell outward\" là phồng ra ngoài."
      },
      {
        "type": "detail",
        "text": "According to the passage, high tide comes later each day because",
        "options": [
          "the moon moves in its orbit while the earth turns",
          "the earth is turning more and more slowly",
          "the oceans need time to flow around the land",
          "the sun rises at a slightly different time each day"
        ],
        "answer": 0,
        "ev": [
          11,
          13
        ],
        "explain": "Dòng 11–13: chu kỳ dài khoảng 24 giờ 50 phút \"because the moon moves forward in its orbit while the earth is turning\"."
      },
      {
        "type": "inference",
        "text": "It can be inferred from the passage that if the sun were closer to the earth,",
        "options": [
          "high tide would come at the same time each day",
          "the moon would have no effect on the oceans",
          "its effect on the tides would be greater",
          "spring tides would occur only in spring"
        ],
        "answer": 2,
        "ev": [
          14,
          15
        ],
        "explain": "Dòng 14–15: mặt trời lớn hơn nhiều nhưng ở xa nên tác động yếu hơn mặt trăng. Suy ra nếu ở gần hơn, tác động của nó sẽ mạnh hơn."
      },
      {
        "type": "detail",
        "text": "According to the passage, spring tides occur when",
        "options": [
          "the sun and the moon are at right angles to each other",
          "the weather on the coast becomes warmer",
          "the moon is farthest from the earth",
          "the sun, the moon, and the earth are almost in a line"
        ],
        "answer": 3,
        "ev": [
          15,
          18
        ],
        "explain": "Dòng 15–18: vào ngày trăng non và trăng tròn, ba thiên thể gần như thẳng hàng và tạo ra \"spring tides\". Tên này không liên quan đến mùa xuân."
      },
      {
        "type": "vocab",
        "text": "The word \"cancel\" in line 20 is closest in meaning to",
        "options": [
          "postpone",
          "neutralize",
          "resemble",
          "strengthen"
        ],
        "answer": 1,
        "ev": [
          19,
          21
        ],
        "explain": "Khi hai lực vuông góc, chúng triệt tiêu một phần tác động của nhau, nên chênh lệch mực nước nhỏ. Chọn \"neutralize\". \"Cancel\" ở đây không mang nghĩa hoãn hay huỷ lịch."
      },
      {
        "type": "except",
        "text": "All of the following are mentioned as affecting the height of tides EXCEPT",
        "options": [
          "the positions of the moon and the sun",
          "the gravity of the sun",
          "the temperature of the water",
          "the shape of the coast"
        ],
        "answer": 2,
        "ev": [
          14,
          24
        ],
        "explain": "Bài nhắc lực hấp dẫn của mặt trời (dòng 14–15), vị trí của mặt trăng và mặt trời (dòng 15–21) và hình dạng bờ biển (dòng 22). Nhiệt độ nước không được nhắc tới."
      },
      {
        "type": "inference",
        "text": "What can be inferred about the Bay of Fundy?",
        "options": [
          "It is deeper than any other bay in Canada",
          "It is narrow and shaped like a funnel",
          "It has only one high tide in each cycle",
          "It was the first place where tides were studied"
        ],
        "answer": 1,
        "ev": [
          22,
          26
        ],
        "explain": "Dòng 23–24 nói nước dâng cao hơn nhiều ở vịnh hẹp hình phễu, rồi đưa ngay Bay of Fundy ra làm ví dụ. Suy ra vịnh này có hình dạng như vậy."
      }
    ]
  },
  {
    "id": "piano",
    "title": "The Invention of the Piano",
    "topic": "Âm nhạc",
    "level": 2,
    "minutes": 11,
    "lines": [
      "Around the year 1700, the leading keyboard instrument in Europe was the",
      "harpsichord. When a player pressed one of its keys, a small piece of quill",
      "plucked a string inside the case. The sound was bright and clear, but it",
      "had a serious limitation: however hard or gently the key was struck, the",
      "loudness of the note hardly changed. The clavichord, another instrument of",
      "the period, did respond to the player's touch, but its tone was so faint",
      "that it was suited only to small rooms.",
      "Bartolomeo Cristofori, who looked after the musical instruments of the",
      "Medici court in Florence, found a way around this dilemma. Instead of",
      "plucking the strings, his new instrument struck them with small hammers",
      "tipped with leather. The difficulty was that a hammer resting against a",
      "string would silence it at once. Cristofori therefore devised a mechanism,",
      "called an escapement, that let the hammer fall away immediately after the",
      "blow while the string continued to vibrate. An early description called the",
      "invention a harpsichord with soft and loud, in Italian \"piano e forte,\" and",
      "the name was eventually shortened to \"piano.\"",
      "The instrument was slow to win acceptance, for it was costly and complicated",
      "to build. Only in the second half of the eighteenth century, when composers",
      "such as Mozart wrote extensively for it, did the piano begin to displace the",
      "older instrument.",
      "The greatest physical changes came in the nineteenth century, as concerts",
      "moved from private homes to large public halls. Builders sought a more",
      "powerful sound, which required thicker strings stretched more tightly than",
      "a wooden frame could bear. The solution was a frame of cast iron. In 1825",
      "Alpheus Babcock of Boston patented a frame made in a single piece, and later",
      "builders improved on it. The modern piano can fill a hall of thousands with",
      "sound, yet it still depends on the principle that Cristofori introduced."
    ],
    "paragraphs": [
      1,
      8,
      17,
      21
    ],
    "glossary": {
      "harpsichord": "đàn clavecin (đàn phím gảy dây)",
      "quill": "ống lông chim",
      "plucked": "gảy (dây đàn)",
      "limitation": "hạn chế",
      "clavichord": "đàn clavichord (đàn phím cổ, tiếng nhỏ)",
      "faint": "yếu, khẽ",
      "court": "triều đình, cung đình",
      "dilemma": "tình thế khó xử, vấn đề nan giải",
      "tipped with": "có bịt đầu bằng",
      "devised": "nghĩ ra, sáng chế",
      "mechanism": "cơ cấu, bộ phận máy",
      "escapement": "cơ cấu thoát (nhả búa đàn)",
      "vibrate": "rung",
      "eventually": "cuối cùng, về sau",
      "acceptance": "sự chấp nhận",
      "extensively": "nhiều, trên quy mô rộng",
      "displace": "thay thế, chiếm chỗ",
      "cast iron": "gang",
      "patented": "được cấp bằng sáng chế",
      "principle": "nguyên lý"
    },
    "questions": [
      {
        "type": "main",
        "text": "What does the passage mainly discuss?",
        "options": [
          "The origin and development of the piano",
          "The musical life of the Medici court in Florence",
          "The reasons that public concerts became popular",
          "The composers who wrote for early keyboard instruments"
        ],
        "answer": 0,
        "ev": [
          8,
          11
        ],
        "explain": "Bài đi từ hạn chế của các đàn phím trước đó, phát minh của Cristofori, đến những cải tiến ở thế kỷ 19. Triều đình Medici và các buổi hoà nhạc chỉ là bối cảnh."
      },
      {
        "type": "detail",
        "text": "According to the passage, what was a disadvantage of the harpsichord?",
        "options": [
          "Its strings broke when the keys were struck hard",
          "Players could hardly vary the loudness of a note",
          "Its sound was dull and unclear",
          "It was too quiet to be heard outside small rooms"
        ],
        "answer": 1,
        "ev": [
          3,
          5
        ],
        "explain": "Dòng 4–5: dù gõ phím mạnh hay nhẹ, \"the loudness of the note hardly changed\". Tiếng quá nhỏ là nhược điểm của clavichord, không phải harpsichord."
      },
      {
        "type": "vocab",
        "text": "The word \"faint\" in line 6 is closest in meaning to",
        "options": [
          "unusual",
          "sharp",
          "pleasant",
          "soft"
        ],
        "answer": 3,
        "ev": [
          5,
          7
        ],
        "explain": "Tiếng đàn clavichord \"so faint\" đến mức chỉ hợp với phòng nhỏ, tức là tiếng rất khẽ. Chọn \"soft\"."
      },
      {
        "type": "vocab",
        "text": "The word \"dilemma\" in line 9 is closest in meaning to",
        "options": [
          "tradition",
          "agreement",
          "problem",
          "invention"
        ],
        "answer": 2,
        "ev": [
          3,
          10
        ],
        "explain": "Đoạn trước nêu vấn đề: một đàn thì không đổi được độ to, đàn kia thì quá nhỏ tiếng. Cristofori tìm cách giải quyết, nên \"dilemma\" gần nghĩa với \"problem\"."
      },
      {
        "type": "reference",
        "text": "The word \"it\" in line 12 refers to",
        "options": [
          "the leather",
          "the court",
          "a hammer",
          "a string"
        ],
        "answer": 3,
        "ev": [
          11,
          12
        ],
        "explain": "\"A hammer resting against a string would silence it\": búa tì vào dây sẽ làm dây tắt tiếng. \"It\" là dây đàn."
      },
      {
        "type": "detail",
        "text": "According to the passage, what was the function of the escapement?",
        "options": [
          "To pluck the string after it was struck",
          "To press the hammer firmly against the string",
          "To let the hammer drop away from the string",
          "To cover the hammer with a layer of leather"
        ],
        "answer": 2,
        "ev": [
          12,
          14
        ],
        "explain": "Dòng 13–14: cơ cấu này \"let the hammer fall away immediately after the blow\" để dây tiếp tục rung."
      },
      {
        "type": "detail",
        "text": "According to the passage, the name \"piano\" comes from a phrase that refers to",
        "options": [
          "the shape of the case",
          "differences in loudness",
          "the city where it was first built",
          "the material used for the hammers"
        ],
        "answer": 1,
        "ev": [
          14,
          16
        ],
        "explain": "Dòng 15–16: \"piano\" rút gọn từ \"piano e forte\", nghĩa là nhỏ và to, tức nói về độ to nhỏ của âm thanh."
      },
      {
        "type": "inference",
        "text": "It can be inferred from the third paragraph that in the first half of the eighteenth century",
        "options": [
          "the harpsichord was still more widely used than the piano",
          "pianos could be built quickly and cheaply",
          "the clavichord was played mainly in large public halls",
          "most composers had stopped writing for the harpsichord"
        ],
        "answer": 0,
        "ev": [
          17,
          20
        ],
        "explain": "Dòng 18–20: chỉ đến nửa sau thế kỷ 18 piano mới bắt đầu thay thế nhạc cụ cũ. Suy ra trước đó harpsichord vẫn phổ biến hơn."
      },
      {
        "type": "detail",
        "text": "Why did builders begin to use iron frames?",
        "options": [
          "Wood could not withstand the force of the tighter strings",
          "Composers complained that wooden frames changed the tone",
          "Iron cost less than the wood used in earlier instruments",
          "Wooden frames were too heavy to move between concert halls"
        ],
        "answer": 0,
        "ev": [
          22,
          24
        ],
        "explain": "Dòng 22–24: muốn tiếng lớn cần dây dày hơn và căng hơn \"than a wooden frame could bear\", nên phải dùng khung gang."
      },
      {
        "type": "except",
        "text": "All of the following are mentioned as nineteenth-century changes to the piano EXCEPT",
        "options": [
          "thicker strings",
          "a frame made of iron",
          "greater tightness of the strings",
          "a larger number of keys"
        ],
        "answer": 3,
        "ev": [
          21,
          26
        ],
        "explain": "Dòng 22–25 nhắc dây dày hơn, dây căng hơn và khung gang. Số phím đàn không được nhắc tới."
      }
    ]
  },
  {
    "id": "container",
    "title": "The Box That Changed Trade",
    "topic": "Lịch sử kinh tế",
    "level": 3,
    "minutes": 11,
    "lines": [
      "Before the middle of the twentieth century, loading an ocean freighter was a",
      "laborious affair. Cargo arrived at the dock as thousands of separate items,",
      "such as barrels, sacks, and crates, each of which had to be lifted aboard",
      "and fitted into the hold by gangs of dockworkers. A vessel might spend as",
      "much time tied up in port as it did at sea, and theft was so common that it",
      "was regarded as an ordinary cost of business.",
      "The person who did most to alter this situation was not a shipping man but",
      "the founder of a trucking company, Malcom McLean. He reasoned that it was",
      "wasteful to unpack a truck at the pier and that the trailer body itself,",
      "detached from its wheels, should be carried on the ship. In April 1956",
      "a converted oil tanker, the Ideal X, sailed from Newark, New Jersey, to",
      "Houston, Texas, with 58 of these metal boxes on its deck. Boxes of various",
      "kinds had been tried by railroads and shippers before; McLean's contribution",
      "was to treat ship, truck, crane, and container as parts of a single system.",
      "The idea did not triumph overnight. Early containers came in so many sizes",
      "that one company's boxes often could not be carried on another's ships, and",
      "only in the 1960s, after lengthy negotiations, were international standards",
      "for their dimensions adopted. Dockworkers' unions, foreseeing the loss",
      "of jobs, resisted the change, and some accepted it only in exchange for",
      "guaranteed payments to their members.",
      "The consequences were far-reaching. Older ports such as those of Manhattan",
      "and London, which lacked room for giant cranes and storage yards, lost",
      "their traffic to more spacious sites nearby. As freight charges shrank to a",
      "minor part of the price of many products, manufacturers no longer needed to",
      "be near their customers, and they could assemble goods from parts made on",
      "several continents. Few inventions so plain in appearance have done so much",
      "to reshape the world economy."
    ],
    "paragraphs": [
      1,
      7,
      15,
      21
    ],
    "glossary": {
      "freighter": "tàu chở hàng",
      "laborious": "tốn nhiều công sức",
      "cargo": "hàng hoá chở đi",
      "dock": "bến tàu",
      "crates": "thùng gỗ thưa",
      "hold": "khoang chứa hàng của tàu",
      "vessel": "tàu lớn",
      "alter": "thay đổi",
      "pier": "cầu tàu",
      "detached": "được tháo rời",
      "converted": "được cải tạo để dùng vào việc khác",
      "triumph": "thắng lợi",
      "overnight": "chỉ sau một đêm, rất nhanh",
      "negotiations": "cuộc đàm phán",
      "dimensions": "kích thước",
      "unions": "công đoàn",
      "foreseeing": "thấy trước",
      "guaranteed": "được bảo đảm",
      "spacious": "rộng rãi",
      "assemble": "lắp ráp"
    },
    "questions": [
      {
        "type": "main",
        "text": "What is the passage mainly about?",
        "options": [
          "Why dockworkers in the twentieth century formed unions",
          "How Malcom McLean built a successful trucking company",
          "Why the ports of Manhattan and London were originally constructed",
          "How the shipping container changed the movement of goods"
        ],
        "answer": 3,
        "ev": [
          7,
          14
        ],
        "explain": "Bài so sánh việc xếp hàng trước khi có container, ý tưởng của McLean, những trở ngại ban đầu và tác động đến cảng biển, sản xuất. Công đoàn và các cảng cũ chỉ là chi tiết."
      },
      {
        "type": "vocab",
        "text": "The word \"laborious\" in line 2 is closest in meaning to",
        "options": [
          "organized",
          "secretive",
          "demanding",
          "profitable"
        ],
        "answer": 2,
        "ev": [
          1,
          4
        ],
        "explain": "Hàng nghìn món hàng phải được nâng lên tàu và xếp từng món, nên đây là việc tốn nhiều công sức. Chọn \"demanding\"."
      },
      {
        "type": "inference",
        "text": "It can be inferred from the first paragraph that people in the shipping business",
        "options": [
          "kept their vessels at sea nearly all the time",
          "accepted some loss from theft as unavoidable",
          "hired guards to watch goods left on the dock",
          "refused to carry goods packed in sacks and barrels"
        ],
        "answer": 1,
        "ev": [
          4,
          6
        ],
        "explain": "Dòng 5–6: mất cắp phổ biến đến mức bị coi là \"an ordinary cost of business\". Suy ra người trong ngành chấp nhận nó như điều khó tránh."
      },
      {
        "type": "detail",
        "text": "According to the passage, McLean believed that it was inefficient to",
        "options": [
          "take goods out of a truck at the pier",
          "carry goods by truck to a seaport",
          "use oil tankers for more than one purpose",
          "lift a trailer body off its wheels"
        ],
        "answer": 0,
        "ev": [
          8,
          10
        ],
        "explain": "Dòng 8–9: ông cho rằng \"it was wasteful to unpack a truck at the pier\". Tháo thùng xe khỏi bánh lại chính là cách ông đề xuất."
      },
      {
        "type": "purpose",
        "text": "Why does the author mention that boxes had been tried by railroads and shippers before?",
        "options": [
          "To argue that railroads were a better means of transport than ships",
          "To explain why the first containers were made of metal",
          "To make clear that McLean's achievement was not the box itself",
          "To suggest that McLean had once worked for a railroad company"
        ],
        "answer": 2,
        "ev": [
          12,
          14
        ],
        "explain": "Dòng 12–14: thùng chứa đã có người dùng trước đó, còn đóng góp của McLean là coi tàu, xe tải, cần cẩu và container là một hệ thống."
      },
      {
        "type": "detail",
        "text": "According to the passage, what made it hard for companies to carry one another's containers at first?",
        "options": [
          "The containers belonged to the unions",
          "The containers were too heavy to lift",
          "The containers were easily damaged at sea",
          "The containers differed in size"
        ],
        "answer": 3,
        "ev": [
          15,
          18
        ],
        "explain": "Dòng 15–16: container ban đầu có quá nhiều kích cỡ nên thùng của hãng này thường không chở được trên tàu của hãng khác."
      },
      {
        "type": "vocab",
        "text": "The word \"foreseeing\" in line 18 is closest in meaning to",
        "options": [
          "anticipating",
          "regretting",
          "preventing",
          "disregarding"
        ],
        "answer": 0,
        "ev": [
          18,
          20
        ],
        "explain": "Công đoàn thấy trước việc mất việc làm nên phản đối thay đổi. \"Anticipating\" là lường trước."
      },
      {
        "type": "reference",
        "text": "The word \"some\" in line 19 refers to",
        "options": [
          "jobs",
          "ships",
          "unions",
          "sizes"
        ],
        "answer": 2,
        "ev": [
          18,
          20
        ],
        "explain": "Chủ ngữ của câu là \"Dockworkers' unions\": một số công đoàn chấp nhận thay đổi để đổi lấy khoản chi trả bảo đảm cho \"their members\"."
      },
      {
        "type": "except",
        "text": "The passage mentions all of the following as results of container shipping EXCEPT",
        "options": [
          "greater freedom in the location of factories",
          "an increase in the number of dockworkers",
          "a loss of business at some older ports",
          "a fall in the importance of freight costs"
        ],
        "answer": 1,
        "ev": [
          18,
          26
        ],
        "explain": "Dòng 21–26 nhắc cảng cũ mất khách, cước vận chuyển chỉ còn là phần nhỏ của giá, và nhà sản xuất không cần ở gần khách hàng. Số công nhân bến tàu tăng thì trái với nỗi lo mất việc ở dòng 18–19."
      },
      {
        "type": "inference",
        "text": "What does the author imply about the container in the last sentence?",
        "options": [
          "Its simple look hides its great importance",
          "Its design should have been more attractive",
          "It will soon be replaced by a newer invention",
          "It was admired mainly for its unusual appearance"
        ],
        "answer": 0,
        "ev": [
          26,
          27
        ],
        "explain": "Dòng 26–27: ít phát minh nào \"so plain in appearance\" mà làm thay đổi kinh tế thế giới nhiều đến vậy. Vẻ ngoài đơn giản nhưng tầm quan trọng rất lớn."
      }
    ]
  }
]);
  // Phương án cân lại độ dài cho 3 bài đầu, để đáp án đúng không lộ vì dài nhất.
  Object.entries({
  "geysers": {
    "0": [
      "How geysers form and erupt, using Yellowstone as an example",
      "The history of Yellowstone National Park and its early explorers",
      "Ways to protect visitors from volcanic activity",
      "Differences between geysers in different countries"
    ],
    "1": [
      "are found only inside the boundaries of national parks",
      "erupt too briefly to be studied",
      "depend on several conditions occurring together",
      "need large amounts of rainfall"
    ],
    "2": [
      "rush forward",
      "evaporate",
      "freeze",
      "move slowly"
    ],
    "5": [
      "a source of underground heat",
      "a narrow section",
      "a deep pool",
      "a layer of rock"
    ],
    "6": [
      "Cooler water from the surface flows into the channel",
      "The pressure on the water below decreases",
      "The reservoir begins to refill",
      "Rangers record the time of the eruption"
    ],
    "9": [
      "counting the number of visitors",
      "checking the temperature of the air around the geyser",
      "measuring the length of the previous eruption",
      "observing changes in the snow"
    ]
  },
  "erie": {
    "0": [
      "The life of DeWitt Clinton",
      "The construction of the Erie Canal and its results",
      "Immigration from Ireland in the 1800s",
      "The geography of the Appalachian Mountains and the Atlantic coast"
    ],
    "1": [
      "A shortage of farmland in New York",
      "Frequent flooding of the Hudson River",
      "The difficulty of finding enough workers in the coastal cities to unload the cargo",
      "The high cost and slowness of moving goods between the interior and the coast"
    ],
    "4": [
      "boats needed places to unload",
      "the canal crossed several rivers on its way to Lake Erie",
      "the land rose significantly along the route",
      "tolls had to be collected"
    ],
    "6": [
      "They had been trained at engineering schools in several European countries",
      "They learned their skills mainly through practical experience",
      "They opposed Governor Clinton",
      "They designed the canal in a few weeks"
    ]
  },
  "monarch": {
    "0": [
      "Why monarchs are disappearing from Mexico",
      "How scientists track insects",
      "How monarchs complete their migration and survive",
      "The main differences between butterflies and other insects"
    ],
    "1": [
      "They travel only at night",
      "They reach places they have never visited before",
      "They arrive in noticeably smaller numbers with each passing year",
      "They change color during the trip"
    ],
    "9": [
      "Monarchs depend on it, and it has become less common",
      "It attracts birds that eat insects harmful to garden plants",
      "It is a valuable food crop",
      "It prevents soil erosion along roads"
    ]
  }
}).forEach(([id, qs]) => Object.entries(qs).forEach(([n, o]) => { PASSAGES.find(p => p.id === id).questions[n].options = o; }));

  window.BROWNY_READING = { PASSAGES, ETS_SETS };
})();
