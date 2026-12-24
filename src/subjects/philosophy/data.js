export const chapters = [
  {id:'ch1',title:'Chương 1',parts:[{id:'ch1-main',title:'Nội dung chương 1',questionIds:[1,2,3]}]},
  {id:'ch2',title:'Chương 2',parts:[
    {id:'ch2-p1',title:'Phần 1',questionIds:[4,5]},
    {id:'ch2-p2',title:'Phần 2',questionIds:[6,7,8]},
    {id:'ch2-p3',title:'Phần 3',questionIds:[9,10]}
  ]}
  ,{id:'ch3',title:'Chương 3',parts:[{id:'ch3-main',title:'Nội dung chương 3',questionIds:[11,12,13,14,15,16,17]}]}
];

export const questions = [
  {
    id: 1, chapterId:'ch1', partId:'ch1-main', includedQuestionIds:[2], marks: 6,
    title: 'Vấn đề cơ bản của triết học là gì? Phân tích nội dung vấn đề cơ bản của triết học?',
    short: 'Vấn đề cơ bản của triết học',
    structure: ['Khái niệm và hai mặt của vấn đề cơ bản','Vì sao đây là vấn đề cơ bản?','Giải quyết mặt thứ nhất: duy vật, duy tâm, nhị nguyên','Giải quyết mặt thứ hai: khả tri và bất khả tri'],
    sections: [
      {title:'I. Khái niệm và hai mặt',points:[
        'Engels: vấn đề cơ bản lớn của mọi triết học là quan hệ giữa tư duy và tồn tại. Tư duy = ý thức / tinh thần; tồn tại = vật chất / tự nhiên.',
        'Mặt 1, bản thể luận: vật chất hay ý thức có trước và quyết định cái nào?',
        'Mặt 2, nhận thức luận: con người có khả năng nhận thức thế giới và bản chất thế giới hay không?'
      ],keywords:['Engels','Tư duy = ý thức','Tồn tại = vật chất','Bản thể luận','Nhận thức luận']},
      {title:'II. Vì sao là vấn đề cơ bản?',points:[
        'Mọi nhà triết học, mọi hệ thống triết học đều phải giải quyết.',
        'Là nền tảng, chi phối việc giải quyết các vấn đề triết học khác.',
        'Là căn cứ khách quan phân biệt chủ nghĩa duy vật và chủ nghĩa duy tâm.',
        'Là cơ sở khoa học, thực tiễn để đánh giá lịch sử tư tưởng và định hướng hoạt động.'
      ],keywords:['Mọi triết gia','Nền tảng, chi phối','Phân biệt duy vật / duy tâm','Cơ sở khoa học và thực tiễn']},
      {title:'III. Giải quyết mặt thứ nhất: vật chất và ý thức',points:[
        'Chủ nghĩa duy vật: vật chất / tự nhiên có trước, ý thức có sau và do vật chất quyết định.',
        'Duy vật chất phác thời cổ đại: đồng nhất vật chất với dạng cụ thể như nước, lửa, không khí, nguyên tử; trực quan, cảm tính.',
        'Duy vật siêu hình thế kỷ XVII–XVIII: nhìn thế giới cô lập, tĩnh tại, máy móc.',
        'Duy vật biện chứng: do Marx và Engels sáng lập, Lenin phát triển; hình thức cao nhất.',
        'Chủ nghĩa duy tâm: ý thức / tinh thần có trước, quyết định vật chất. Duy tâm chủ quan: ý thức, cảm giác cá nhân (Berkeley, Hume). Duy tâm khách quan: tinh thần khách quan / ý niệm tuyệt đối (Plato, Hegel).',
        'Nhị nguyên luận: vật chất và ý thức là hai nguyên thể độc lập, song song (Descartes); khi giải quyết vấn đề cụ thể thường nghiêng về duy tâm.'
      ],keywords:['Duy vật: vật chất trước','Chất phác: dạng cụ thể','Siêu hình: cô lập, tĩnh tại','Biện chứng: Marx, Engels, Lenin','Duy tâm chủ quan: cảm giác cá nhân','Duy tâm khách quan: tinh thần khách quan','Nhị nguyên: hai nguyên thể']},
      {title:'IV. Giải quyết mặt thứ hai: khả năng nhận thức',points:[
        'Thuyết khả tri: con người có khả năng nhận thức thế giới và bản chất của nó; đa số nhà duy vật thừa nhận.',
        'Thuyết bất khả tri: con người không thể nhận thức được bản chất đích thực của thế giới; gắn với Hume và Kant (vật tự nó).'
      ],keywords:['Khả tri: nhận thức được','Bất khả tri: không nhận thức được bản chất','Hume, Kant']}
    ],
    recall:[
      ['Vấn đề cơ bản của triết học là quan hệ giữa những gì?','Giữa tư duy và tồn tại, hay giữa ý thức và vật chất.'],
      ['Hai mặt của vấn đề cơ bản là gì?','Bản thể luận: vật chất hay ý thức có trước, quyết định cái nào. Nhận thức luận: con người có thể nhận thức thế giới không.'],
      ['Bốn lý do vì sao đây là vấn đề cơ bản?','Mọi triết gia phải giải quyết; là nền tảng chi phối vấn đề khác; phân biệt duy vật và duy tâm; làm cơ sở khoa học và thực tiễn.'],
      ['Mặt thứ nhất có những lập trường nào?','Duy vật, duy tâm và nhị nguyên luận.'],
      ['Ba hình thức của chủ nghĩa duy vật?','Chất phác cổ đại; siêu hình XVII–XVIII; biện chứng của Marx và Engels, được Lenin phát triển.'],
      ['Hai hình thức của chủ nghĩa duy tâm?','Duy tâm chủ quan: ý thức / cảm giác cá nhân. Duy tâm khách quan: tinh thần khách quan / ý niệm tuyệt đối.'],
      ['Nhị nguyên luận là gì?','Coi vật chất và ý thức là hai nguyên thể độc lập, song song; thường nghiêng về duy tâm khi giải quyết vấn đề cụ thể.'],
      ['Mặt thứ hai có hai thuyết nào?','Khả tri: có thể nhận thức thế giới. Bất khả tri: không thể nhận thức bản chất đích thực của thế giới.']
    ],
    links:['Câu 2: cùng khái niệm và hai mặt; Câu 2 tập trung giải thích vì sao vấn đề này là cơ bản.','Câu 4: định nghĩa vật chất của Lenin làm rõ lập trường duy vật và khả năng nhận thức thế giới.']
  },
  {
    id: 2, chapterId:'ch1', partId:'ch1-main', parentId:1, marks: 4,
    title: 'Tại sao mối quan hệ giữa tư duy và tồn tại hay giữa vật chất và ý thức là vấn đề cơ bản của triết học?',
    short: 'Vì sao là vấn đề cơ bản?',
    structure: ['Khái niệm và hai mặt vấn đề cơ bản (1,5đ)', 'Bốn lý do khẳng định tính cơ bản (2,5đ)'],
    sections: [
      {title:'I. Khái niệm và nội dung',marks:'1,5 điểm',points:[
        'Engels: vấn đề cơ bản lớn của mọi triết học là quan hệ giữa tư duy và tồn tại.',
        'Tư duy = ý thức / tinh thần; tồn tại = vật chất / tự nhiên.',
        'Mặt 1, bản thể luận: vật chất hay ý thức có trước, cái nào quyết định cái nào?',
        'Mặt 2, nhận thức luận: con người có khả năng nhận thức thế giới và bản chất thế giới không?'
      ],keywords:['Engels','Tư duy = ý thức','Tồn tại = vật chất','Bản thể luận','Nhận thức luận']},
      {title:'II. Vì sao là vấn đề cơ bản?',marks:'2,5 điểm',points:[
        'Mọi nhà triết học, mọi học thuyết ở mọi thời kỳ đều phải giải quyết trực tiếp hoặc gián tiếp mối quan hệ này.',
        'Là nền tảng, chi phối việc giải quyết các vấn đề triết học khác: khách quan / chủ quan, lý luận / thực tiễn, tồn tại xã hội / ý thức xã hội, cơ sở hạ tầng / kiến trúc thượng tầng.',
        'Là tiêu chuẩn khách quan phân biệt lập trường, thế giới quan: vật chất có trước → chủ nghĩa duy vật; ý thức có trước → chủ nghĩa duy tâm.',
        'Hiểu đúng tạo cơ sở khoa học để nghiên cứu lịch sử tư tưởng triết học, phân biệt triết học với khoa học cụ thể và định hướng giải quyết vấn đề trong đời sống.'
      ],keywords:['Mọi học thuyết','Nền tảng, chi phối','Tiêu chuẩn phân biệt duy vật / duy tâm','Cơ sở khoa học, định hướng thực tiễn']}
    ],
    recall:[
      ['Vấn đề cơ bản của triết học có mấy mặt?','Hai mặt: bản thể luận và nhận thức luận.'],
      ['Bốn lý do khiến đây là vấn đề cơ bản?','Mọi học thuyết đều phải giải quyết; là nền tảng chi phối vấn đề khác; là tiêu chuẩn phân biệt duy vật và duy tâm; là cơ sở khoa học và định hướng thực tiễn.'],
      ['Mặt thứ nhất phân biệt hai lập trường nào?','Vật chất có trước, quyết định ý thức: duy vật. Ý thức có trước, quyết định vật chất: duy tâm.'],
      ['Mặt thứ hai hỏi điều gì?','Con người có khả năng nhận thức thế giới và bản chất thế giới hay không?']
    ],
    links:['Câu 1: phân tích hai mặt và cách giải quyết vấn đề cơ bản của triết học.','Câu 4: định nghĩa vật chất của Lênin khẳng định vật chất có trước và con người có khả năng nhận thức thế giới.']
  },
  {
    id: 3, chapterId:'ch1', partId:'ch1-main', marks: 4,
    title: 'Phân tích sự đối lập giữa phương pháp biện chứng và phương pháp siêu hình.',
    short: 'Biện chứng vs. siêu hình',
    structure: ['Phương pháp biện chứng: lịch sử, bản chất, ý nghĩa', 'Phương pháp siêu hình: lịch sử, bản chất, ý nghĩa', 'Đối chiếu ba điểm cốt lõi'],
    sections: [
      {title:'I. Phương pháp biện chứng',points:[
        'Lịch sử: biện chứng tự phát thời cổ đại → biện chứng duy tâm của Hegel → biện chứng duy vật của Marx và Engels (những năm 1840).',
        'Xem xét sự vật trong các mối liên hệ, tác động qua lại; thấy bộ phận trong chỉnh thể.',
        'Xem xét sự vật trong vận động, biến đổi và phát triển; có khuynh hướng chuyển hóa về chất.',
        'Nguồn gốc phát triển nằm bên trong sự vật, thông qua đấu tranh và giải quyết mâu thuẫn nội tại.',
        'Ý nghĩa: công cụ hiệu quả để nhận thức và cải tạo thế giới.'
      ],keywords:['Mối liên hệ','Vận động, phát triển','Mâu thuẫn nội tại','Nhận thức và cải tạo thế giới']},
      {title:'II. Phương pháp siêu hình',points:[
        'Lịch sử: thể hiện rõ trong chủ nghĩa duy vật siêu hình thế kỷ XVII–XVIII.',
        'Xem xét sự vật cô lập, tách rời; chỉ thấy bộ phận, không thấy chỉnh thể.',
        'Xem sự vật tĩnh tại; nếu có thay đổi thì chủ yếu là thay đổi về lượng.',
        'Nguồn gốc thay đổi nằm bên ngoài sự vật.',
        'Ý nghĩa: có vai trò trong phạm vi nhất định nhưng hạn chế khi xem xét vận động và mối liên hệ.'
      ],keywords:['Cô lập, tách rời','Tĩnh tại','Thay đổi về lượng','Nguồn gốc bên ngoài']},
      {title:'III. So sánh nhanh',points:[
        'Quan hệ: biện chứng = liên hệ; siêu hình = cô lập.',
        'Trạng thái: biện chứng = vận động, phát triển; siêu hình = tĩnh tại.',
        'Nguồn gốc: biện chứng = mâu thuẫn bên trong; siêu hình = tác động bên ngoài.'
      ],keywords:['Liên hệ ↔ cô lập','Phát triển ↔ tĩnh tại','Bên trong ↔ bên ngoài']}
    ],
    recall:[
      ['Ba đặc trưng bản chất của phương pháp biện chứng?','Xem xét trong mối liên hệ; trong vận động và phát triển; nguồn gốc phát triển từ mâu thuẫn bên trong.'],
      ['Ba đặc trưng bản chất của phương pháp siêu hình?','Xem xét cô lập; tĩnh tại; nguồn gốc thay đổi từ bên ngoài.'],
      ['Biện chứng phát triển qua những hình thức lịch sử nào?','Biện chứng tự phát cổ đại → biện chứng duy tâm Hegel → biện chứng duy vật Marx và Engels.'],
      ['So sánh nguồn gốc phát triển của hai phương pháp?','Biện chứng: mâu thuẫn nội tại. Siêu hình: tác động bên ngoài.']
    ],
    links:['Câu 1: phương pháp biện chứng và siêu hình là hai cách tiếp cận thế giới triết học.']
  },
  {
    id: 4, chapterId:'ch2', partId:'ch2-p1', marks: 6,
    title: 'Phân tích định nghĩa vật chất của Lênin và rút ra ý nghĩa khoa học của định nghĩa.',
    short: 'Định nghĩa vật chất của Lênin',
    structure: ['Quan niệm trước Mác (0,5đ)','Hoàn cảnh ra đời (1,0đ)','Định nghĩa (1,0đ)','Phân tích 3 nội dung (2,5đ)','Ý nghĩa khoa học (1,0đ)'],
    definition:'Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác.',
    sections:[
      {title:'I. Quan niệm CNDV trước Mác',marks:'0,5 điểm',points:[
        'Cổ đại: đồng nhất vật chất với một / vài dạng cụ thể, hữu hình, cảm tính. Phương Tây: nước (Thales), lửa (Heraclitus), không khí (Anaximenes), nguyên tử (Leucippus, Democritus). Phương Đông: Tứ đại và Ngũ hành.',
        'Ưu điểm: lấy tự nhiên giải thích tự nhiên. Hạn chế: trực quan, cảm tính, ngây thơ, chất phác.',
        'Thế kỷ XVII–XVIII: chịu ảnh hưởng cơ học Newton, đồng nhất vật chất với khối lượng; nhìn thế giới máy móc, cơ giới.',
        'Hạn chế: tách rời vật chất khỏi vận động, không gian, thời gian; chưa khái quát đúng phạm trù vật chất.'
      ],keywords:['Cổ đại: dạng cụ thể','Ưu: tự nhiên giải thích tự nhiên','Hạn chế: trực quan, cảm tính','XVII–XVIII: Newton, khối lượng, cơ giới']},
      {title:'II. Hoàn cảnh ra đời',marks:'1,0 điểm',points:[
        'Cuối XIX – đầu XX: vật lý học có phát minh mới: tia X (1895), phóng xạ (1896), điện tử (1897), khối lượng điện tử biến đổi theo tốc độ (1901).',
        'Nguyên tử không còn là phần tử nhỏ nhất, bất khả phân chia; quan niệm đồng nhất vật chất với nguyên tử / khối lượng bị thách thức.',
        'Khủng hoảng vật lý học; phái Mach và các nhà duy tâm tuyên bố “vật chất tiêu tan”, phủ nhận thực tại khách quan.',
        'Lênin viết Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán (1908), bảo vệ CNDV và khái quát thành tựu khoa học.'
      ],keywords:['1895 tia X','1896 phóng xạ','1897 điện tử','1901 khối lượng điện tử biến đổi','Khủng hoảng vật lý học','Lênin, 1908']},
      {title:'III. Định nghĩa',marks:'1,0 điểm',points:[
        'Học chính xác định nghĩa trong phần trích dẫn; nhớ bốn cụm: phạm trù triết học → thực tại khách quan → đem lại trong cảm giác → được cảm giác phản ánh và tồn tại độc lập.'
      ],keywords:['Phạm trù triết học','Thực tại khách quan','Cảm giác','Chép lại, chụp lại, phản ánh','Không lệ thuộc cảm giác']},
      {title:'IV. Phân tích nội dung định nghĩa',marks:'2,5 điểm',points:[
        'Phương pháp: đối lập phạm trù vật chất với phạm trù ý thức.',
        'Ý 1, “phạm trù triết học”: khái niệm rộng nhất, khái quát nhất về thế giới khách quan. Phân biệt phạm trù vật chất (trừu tượng, vô tận, phổ biến) với dạng vật chất cụ thể (có giới hạn, sinh ra và mất đi).',
        'Ý 2, “thực tại khách quan”: tồn tại thực sự bên ngoài, độc lập với ý thức, tư duy, cảm giác. Dù đã biết hay chưa biết, nó vẫn tồn tại. Đây là căn cứ phân biệt vật chất.',
        'Ý 3, “được đem lại trong cảm giác, được cảm giác phản ánh”: vật chất có trước, tác động vào giác quan gây cảm giác; ý thức có sau, phản ánh thực tại khách quan. Khẳng định con người có khả năng nhận thức thế giới.'
      ],keywords:['1. Phạm trù: khái quát nhất, không đồng nhất dạng cụ thể','2. Khách quan: bên ngoài, độc lập ý thức','3. Phản ánh: vật chất trước, ý thức sau, nhận thức được']},
      {title:'V. Ý nghĩa khoa học',marks:'1,0 điểm',points:[
        'Giải quyết hai mặt vấn đề cơ bản của triết học trên lập trường duy vật biện chứng: vật chất có trước, quyết định ý thức; con người có khả năng nhận thức thế giới. Bác bỏ duy tâm, nhị nguyên luận, bất khả tri.',
        'Khắc phục hạn chế CNDV cũ: không đồng nhất vật chất với vật thể / thuộc tính cơ học; định hướng khoa học tiếp tục khám phá thế giới vật chất, không lo “vật chất tiêu tan”.',
        'Là cơ sở lý luận cho CNDV lịch sử: xác định vật chất trong xã hội như tồn tại xã hội, lực lượng sản xuất, quan hệ sản xuất, điều kiện sinh hoạt vật chất.'
      ],keywords:['Giải quyết vấn đề cơ bản','Khắc phục CNDV cũ, định hướng khoa học','Cơ sở cho CNDV lịch sử']}
    ],
    recall:[
      ['Hai giai đoạn quan niệm vật chất trước Mác và hạn chế?','Cổ đại: đồng nhất với dạng cụ thể, trực quan cảm tính. XVII–XVIII: đồng nhất với khối lượng, máy móc siêu hình, tách khỏi vận động, không gian, thời gian.'],
      ['Chuỗi hoàn cảnh ra đời định nghĩa?','Phát minh vật lý mới → nguyên tử không bất khả phân chia → khủng hoảng vật lý học → duy tâm tuyên bố “vật chất tiêu tan” → Lênin bảo vệ CNDV, đưa ra định nghĩa năm 1908.'],
      ['Ba nội dung phân tích định nghĩa?','Vật chất là phạm trù triết học; thuộc tính cơ bản là thực tại khách quan; vật chất được đem lại trong cảm giác và được cảm giác phản ánh.'],
      ['“Thực tại khách quan” nghĩa là gì?','Tồn tại bên ngoài và độc lập với ý thức, tư duy, cảm giác; dù con người biết hay chưa biết, nó vẫn tồn tại.'],
      ['Ý nghĩa khoa học gồm những gì?','Giải quyết vấn đề cơ bản triết học; khắc phục hạn chế CNDV cũ và định hướng khoa học; làm cơ sở lý luận cho CNDV lịch sử.']
    ],
    links:['Câu 1: định nghĩa khẳng định vật chất có trước, quyết định ý thức và nêu vấn đề khả năng nhận thức.','Câu 2: củng cố hai mặt bản thể luận và nhận thức luận của vấn đề cơ bản triết học.']
  }
,
  {
    id:5,chapterId:'ch2',partId:'ch2-p1',marks:6,
    title:'Phân tích quan điểm của chủ nghĩa duy vật biện chứng về nguồn gốc và bản chất của ý thức.',
    short:'Nguồn gốc và bản chất ý thức',
    structure:['Nguồn gốc tự nhiên: phản ánh và bộ não người (2,0đ)','Nguồn gốc xã hội: lao động và ngôn ngữ (2,0đ)','Bản chất ý thức: 3 nội dung (2,0đ)'],
    sections:[
      {title:'I. Nguồn gốc tự nhiên',marks:'2,0 điểm',points:[
        'Phản ánh: thuộc tính phổ biến của mọi dạng vật chất; sự tái tạo đặc điểm của hệ thống vật chất này ở hệ thống vật chất khác trong quá trình tác động qua lại. Trình độ phản ánh phát triển từ thấp đến cao cùng lịch sử tiến hóa của thế giới vật chất.',
        'Phản ánh vật lý – hóa học: ở giới vô sinh, kết cấu đơn giản; thụ động, chưa định hướng hay lựa chọn.',
        'Phản ánh sinh học: ở giới sống; có định hướng và lựa chọn, giúp thích nghi môi trường. Ba cấp độ: tính kích thích (thực vật) → tính phản xạ (động vật có hệ thần kinh) → tâm lý động vật (động vật cấp cao có bộ não).',
        'Phản ánh ý thức: hình thức cao nhất, chỉ có ở con người; do dạng vật chất sống có tổ chức cao nhất là bộ não người thực hiện.',
        'Bộ não người: cấu trúc phát triển, tinh vi, phức tạp; khoảng 14–15 tỷ tế bào thần kinh theo tài liệu học. Là cơ quan phản ánh, khí quan vật chất của ý thức. Hoạt động ý thức diễn ra trên cơ sở quá trình sinh lý – thần kinh khi bộ não tiếp nhận tác động từ thế giới khách quan.',
        'Kết luận: con người với bộ não có năng lực phản ánh và thế giới khách quan tác động lên bộ não là điều kiện cần / nguồn gốc tự nhiên của ý thức.'
      ],keywords:['Phản ánh: thuộc tính phổ biến của vật chất','Tái tạo đặc điểm qua tác động qua lại','Vật lý – hóa học: vô sinh, thụ động','Sinh học: kích thích → phản xạ → tâm lý động vật','Ý thức: cao nhất, chỉ ở người','Bộ não: khí quan vật chất của ý thức','Thế giới khách quan tác động vào bộ não']},
      {title:'II. Nguồn gốc xã hội',marks:'2,0 điểm',points:[
        'Lao động: con người sử dụng công cụ tác động vào tự nhiên, cải biến vật chất để tạo của cải đáp ứng nhu cầu sinh tồn.',
        'Lao động và thực tiễn: giải phóng con người khỏi thế giới động vật; thúc đẩy bộ não, giác quan phát triển, hoàn thiện; nâng cao năng lực phản ánh.',
        'Qua lao động, con người làm thế giới khách quan bộc lộ thuộc tính, kết cấu, quy luật vận động để nhận thức sâu sắc hơn; đồng thời sáng tạo “giới tự nhiên thứ hai”.',
        'Ngôn ngữ hình thành từ nhu cầu giao tiếp, trao đổi kinh nghiệm trong lao động xã hội; gồm tiếng nói và chữ viết.',
        'Ngôn ngữ: hệ thống tín hiệu vật chất mang nội dung ý thức; là “vỏ vật chất của tư duy”, phương thức tồn tại của ý thức với tư cách sản phẩm xã hội – lịch sử.',
        'Ngôn ngữ giúp khái quát hóa, trừu tượng hóa tri thức; giao tiếp, trao đổi tư tưởng; lưu giữ và kế thừa kinh nghiệm qua các thế hệ. Thiếu ngôn ngữ, ý thức không thể hình thành và phát triển.',
        'Kết luận: lao động và ngôn ngữ là hai sức kích thích chủ yếu, nguồn gốc trực tiếp quyết định sự ra đời và phát triển của ý thức; ý thức là sản phẩm xã hội, hiện tượng xã hội đặc trưng của loài người.'
      ],keywords:['Lao động: công cụ + tác động tự nhiên + tạo của cải','Phát triển bộ não, giác quan, năng lực phản ánh','Bộc lộ thuộc tính, kết cấu, quy luật','Sáng tạo giới tự nhiên thứ hai','Ngôn ngữ: nhu cầu giao tiếp, trao đổi kinh nghiệm','Vỏ vật chất của tư duy','Khái quát hóa, trừu tượng hóa','Lưu giữ, kế thừa kinh nghiệm','Lao động + ngôn ngữ: nguồn gốc trực tiếp']},
      {title:'III. Bản chất của ý thức',marks:'2,0 điểm',points:[
        'Ý 1, ý thức là sự phản ánh tích cực, năng động, sáng tạo thế giới khách quan. Sáng tạo là thuộc tính bản chất nhất: ý thức không sao chép thụ động, nguyên xi; nó chọn lọc, định hướng, phân tích, tổng hợp, tạo tri thức mới, tưởng tượng, dự báo, đặt mục tiêu và chỉ đạo hoạt động thực tiễn cải tạo thế giới.',
        'Ý 2, ý thức là hình ảnh chủ quan của thế giới khách quan. Nội dung do thế giới khách quan quy định và cung cấp, nhưng hình thức phản ánh mang tính chủ quan. Đó là hình ảnh tinh thần / bản sao đã được cải biến trong đầu óc, không phải bản thân sự vật vật chất.',
        'Ý 3, ý thức là hiện tượng xã hội, mang bản chất xã hội. Ý thức ra đời, tồn tại, phát triển gắn với thực tiễn và hoạt động xã hội, chịu quy luật xã hội chi phối. Cá nhân sống ngoài quan hệ xã hội và thực tiễn không thể có ý thức; sáng tạo cá nhân kế thừa tri thức, văn hóa xã hội – lịch sử.'
      ],keywords:['1. Phản ánh tích cực, năng động, sáng tạo','Chọn lọc – phân tích – tổng hợp – dự báo – định hướng thực tiễn','2. Hình ảnh chủ quan của thế giới khách quan','Nội dung khách quan – hình thức chủ quan','3. Hiện tượng xã hội, bản chất xã hội','Gắn với thực tiễn, quan hệ xã hội, tri thức lịch sử']}
    ],
    recall:[
      ['Nguồn gốc của ý thức gồm hai nguồn gốc nào?','Nguồn gốc tự nhiên và nguồn gốc xã hội.'],
      ['Phản ánh là gì?','Thuộc tính phổ biến của vật chất; sự tái tạo đặc điểm của hệ thống vật chất này ở hệ thống khác trong quá trình tác động qua lại.'],
      ['Ba hình thức phản ánh cơ bản?','Vật lý – hóa học (vô sinh, thụ động); sinh học (kích thích → phản xạ → tâm lý động vật); phản ánh ý thức (cao nhất, chỉ ở con người).'],
      ['Vai trò của bộ não người đối với ý thức?','Bộ não là cơ quan phản ánh, khí quan vật chất của ý thức; hoạt động ý thức dựa trên các quá trình sinh lý – thần kinh khi tiếp nhận thế giới khách quan.'],
      ['Kết luận về nguồn gốc tự nhiên của ý thức?','Con người với bộ não có năng lực phản ánh và thế giới khách quan tác động lên bộ não là điều kiện cần / nguồn gốc tự nhiên.'],
      ['Lao động đóng vai trò gì trong sự hình thành ý thức?','Giải phóng con người khỏi thế giới động vật; phát triển bộ não, giác quan, năng lực phản ánh; làm thế giới bộc lộ thuộc tính, kết cấu, quy luật; tạo “giới tự nhiên thứ hai”.'],
      ['Ngôn ngữ có vai trò gì đối với ý thức?','Là hệ thống tín hiệu vật chất, “vỏ vật chất của tư duy”; giúp khái quát, trừu tượng hóa, giao tiếp, trao đổi, lưu giữ và kế thừa kinh nghiệm.'],
      ['Kết luận về nguồn gốc xã hội của ý thức?','Lao động và ngôn ngữ là hai sức kích thích chủ yếu, nguồn gốc trực tiếp quyết định; ý thức là sản phẩm xã hội.'],
      ['Ba nội dung bản chất của ý thức?','Phản ánh tích cực, năng động, sáng tạo; là hình ảnh chủ quan của thế giới khách quan; là hiện tượng xã hội mang bản chất xã hội.'],
      ['Vì sao ý thức là hình ảnh chủ quan của thế giới khách quan?','Nội dung do thế giới khách quan quy định, nhưng hình thức phản ánh mang tính chủ quan; hình ảnh tinh thần được cải biến trong đầu óc, không phải bản thân sự vật.'],
      ['Điểm cốt lõi nhất trong bản chất ý thức là gì?','Tính tích cực, năng động, sáng tạo: chọn lọc, phân tích, tổng hợp, tạo tri thức, tưởng tượng, dự báo, đặt mục tiêu và chỉ đạo thực tiễn.']
    ],
    links:['Câu 1: nối tiếp quan hệ vật chất – ý thức; Câu 5 tập trung giải thích nguồn gốc và bản chất của ý thức.','Câu 4: định nghĩa vật chất của Lênin khẳng định ý thức phản ánh thực tại khách quan, không tồn tại độc lập với vật chất.']
  }
  ,
  {
    id:6,chapterId:'ch2',partId:'ch2-p2',marks:6,
    title:'Phân tích cơ sở lý luận của Nguyên tắc Toàn diện. Đảng Cộng sản Việt Nam đã vận dụng nguyên tắc này như thế nào trong thời kỳ đổi mới?',
    short:'Nguyên tắc Toàn diện',
    structure:['Yêu cầu của nguyên tắc toàn diện (1,5đ)','Cơ sở lý luận: nguyên lý mối liên hệ phổ biến','Khái niệm mối liên hệ (1,0đ)','Ba tính chất của mối liên hệ (2,5đ)','Đảng vận dụng trong đổi mới (1,0đ)'],
    sections:[
      {title:'I. Yêu cầu của Nguyên tắc Toàn diện',marks:'1,5 điểm',points:[
        'Xem xét sự vật trong mối liên hệ biện chứng, tác động qua lại giữa các mặt, bộ phận, yếu tố bên trong và giữa sự vật đó với các sự vật khác.',
        'Phân loại từng mối liên hệ; xác định mối liên hệ tất yếu, cơ bản nhất để nhận thức sự vật trong sự thống nhất hữu cơ.',
        'Tránh ba sai lầm: phiến diện (chỉ nhìn một mặt); ngụy biện (đánh tráo mối liên hệ không cơ bản thành cơ bản); chiết trung (lắp ghép vô nguyên tắc các mối liên hệ trái ngược).'
      ],keywords:['Bên trong: mặt – bộ phận – yếu tố','Bên ngoài: sự vật với sự vật','Phân loại mối liên hệ','Chọn tất yếu, cơ bản nhất','Tránh: phiến diện – ngụy biện – chiết trung']},
      {title:'II. Cơ sở lý luận: Nguyên lý về mối liên hệ phổ biến',points:['Cơ sở lý luận của Nguyên tắc Toàn diện là nguyên lý về mối liên hệ phổ biến trong phép biện chứng duy vật.'],keywords:['Nguyên lý về mối liên hệ phổ biến']},
      {title:'III. Khái niệm mối liên hệ',marks:'1,0 điểm',points:[
        'Mối liên hệ là phạm trù triết học chỉ sự ràng buộc, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng.',
        'Sự thay đổi của một yếu tố hoặc đối tượng có thể làm đối tượng hoặc yếu tố liên quan thay đổi.',
        'Kết luận: sự vật không tồn tại biệt lập, cô lập mà nằm trong một chỉnh thể thống nhất và có thể chuyển hóa lẫn nhau.'
      ],keywords:['Ràng buộc – quy định – ảnh hưởng lẫn nhau','Thay đổi cái này có thể tác động cái kia','Không biệt lập: chỉnh thể thống nhất']},
      {title:'IV. Ba tính chất của mối liên hệ',marks:'2,5 điểm',points:[
        '1. Tính khách quan: mối liên hệ vốn có của bản thân sự vật, tồn tại độc lập với ý thức con người. Con người nhận thức và vận dụng, không thể tùy ý tạo ra hay xóa bỏ.',
        '2. Tính phổ biến: mối liên hệ tồn tại trong mọi sự vật, hiện tượng và trong cả tự nhiên, xã hội, tư duy; đồng thời có giữa các mặt, yếu tố, quá trình bên trong mỗi sự vật.',
        '3. Tính đa dạng, phong phú: sự vật khác nhau có mối liên hệ và vai trò khác nhau; vai trò, tính chất thay đổi theo không gian, thời gian, hoàn cảnh lịch sử. Biểu hiện: bên trong/bên ngoài; trực tiếp/gián tiếp; tất nhiên/ngẫu nhiên; cơ bản/không cơ bản; chủ yếu/thứ yếu.'
      ],keywords:['Khách quan: vốn có – độc lập ý thức','Phổ biến: mọi sự vật – tự nhiên – xã hội – tư duy','Đa dạng: khác nhau về loại và vai trò','Hoàn cảnh: không gian – thời gian – lịch sử','Dạng: trong/ngoài; trực tiếp/gián tiếp; tất nhiên/ngẫu nhiên; cơ bản/không cơ bản; chủ yếu/thứ yếu']},
      {title:'V. Đảng Cộng sản Việt Nam vận dụng trong thời kỳ đổi mới',marks:'1,0 điểm',points:[
        'Đổi mới toàn diện các mặt đời sống xã hội: kinh tế, chính trị, văn hóa, xã hội...; chủ động hội nhập kinh tế quốc tế theo lộ trình phù hợp điều kiện lịch sử cụ thể, với phương châm “hội nhập mà không hòa tan”.',
        'Trong từng giai đoạn, xác định khâu then chốt và tập trung nguồn lực giải quyết, tạo tiền đề thúc đẩy các khâu khác phát triển. Ví dụ: đổi mới kinh tế là trung tâm, xây dựng Đảng là then chốt.'
      ],keywords:['Đổi mới toàn diện: kinh tế – chính trị – văn hóa – xã hội','Hội nhập chủ động, theo lộ trình phù hợp','Hội nhập mà không hòa tan','Xác định khâu then chốt – tập trung nguồn lực – thúc đẩy khâu khác']}
    ],
    recall:[
      ['Cơ sở lý luận của Nguyên tắc Toàn diện là gì?','Nguyên lý về mối liên hệ phổ biến trong phép biện chứng duy vật.'],
      ['Nguyên tắc Toàn diện yêu cầu xem xét sự vật như thế nào?','Trong quan hệ bên trong giữa các mặt, bộ phận, yếu tố; và quan hệ bên ngoài với các sự vật khác.'],
      ['Sau khi xem xét các mối liên hệ, cần làm gì?','Phân loại chúng và xác định mối liên hệ tất yếu, cơ bản nhất.'],
      ['Ba sai lầm cần tránh khi vận dụng nguyên tắc toàn diện?','Phiến diện: chỉ nhìn một mặt. Ngụy biện: đánh tráo mối liên hệ không cơ bản thành cơ bản. Chiết trung: lắp ghép vô nguyên tắc các mối liên hệ trái ngược.'],
      ['Mối liên hệ là gì?','Sự ràng buộc, quy định và ảnh hưởng lẫn nhau giữa các yếu tố trong một đối tượng hoặc giữa các đối tượng.'],
      ['Ba tính chất của mối liên hệ phổ biến?','Khách quan – phổ biến – đa dạng, phong phú.'],
      ['Tính khách quan nghĩa là gì?','Mối liên hệ vốn có của sự vật, tồn tại độc lập với ý thức; con người chỉ nhận thức và vận dụng, không tùy ý tạo ra hay xóa bỏ.'],
      ['Tính phổ biến thể hiện ở đâu?','Trong mọi sự vật, hiện tượng; trong tự nhiên, xã hội, tư duy; và giữa các mặt, yếu tố bên trong sự vật.'],
      ['Tính đa dạng, phong phú thể hiện thế nào?','Các sự vật có mối liên hệ và vai trò khác nhau; thay đổi theo không gian, thời gian, hoàn cảnh lịch sử; có nhiều dạng như trong/ngoài, trực tiếp/gián tiếp, cơ bản/không cơ bản.'],
      ['Đảng vận dụng nguyên tắc toàn diện trong đổi mới như thế nào?','Đổi mới toàn diện các mặt; chủ động hội nhập theo lộ trình phù hợp, hội nhập mà không hòa tan; đồng thời xác định khâu then chốt và tập trung nguồn lực để thúc đẩy các khâu khác.']
    ],
    links:['Câu 3: phương pháp biện chứng xem xét sự vật trong mối liên hệ và vận động; Câu 6 vận dụng trực tiếp nguyên lý mối liên hệ phổ biến thành Nguyên tắc Toàn diện.','Câu 5: ý thức hình thành và phát triển trong quan hệ với bộ não, lao động, ngôn ngữ và đời sống xã hội.']
  },{
    id:7,chapterId:'ch2',partId:'ch2-p2',includedQuestionIds:[8],marks:6,title:'Phân tích quy luật chuyển hóa từ những thay đổi về lượng dẫn đến thay đổi về chất và ngược lại. Ý nghĩa phương pháp luận?',short:'Quy luật Lượng – Chất',
    structure:['Vị trí, vai trò','Khái niệm Chất và thuộc tính (1đ)','Khái niệm Lượng và đặc điểm (1đ)','Độ – Điểm nút – Bước nhảy (1đ)','Quan hệ Chất – Lượng (2đ)','Ý nghĩa phương pháp luận (1đ)'],
    sections:[
      {title:'I. Vị trí và vai trò',points:['Là một trong ba quy luật cơ bản của phép biện chứng duy vật.','Chỉ ra phương thức, cách thức vận động và phát triển của sự vật, hiện tượng.'],keywords:['Một trong ba quy luật cơ bản','Phương thức, cách thức vận động và phát triển']},
      {title:'II. Khái niệm Chất',marks:'1,0 điểm',points:['Chất là tính quy định khách quan vốn có của sự vật, hiện tượng; là sự thống nhất hữu cơ các thuộc tính, yếu tố làm cho sự vật là nó chứ không phải sự vật khác.','Chất được xác định bởi các thuộc tính khách quan vốn có và cấu trúc, tức phương thức liên kết các yếu tố cấu thành.','Chỉ những thuộc tính cơ bản mới tạo thành chất. Một sự vật có nhiều thuộc tính nên có thể có nhiều chất.','Thuộc tính là đặc điểm, tính chất bộc lộ qua tác động qua lại. Chất là tổng hợp hữu cơ các thuộc tính cơ bản. Thuộc tính không cơ bản thay đổi chưa chắc làm sự vật mất đi; thuộc tính cơ bản thay đổi có thể làm chất thay đổi.'],keywords:['Tính quy định khách quan vốn có','Thống nhất hữu cơ thuộc tính, yếu tố','Làm sự vật là nó, không phải cái khác','Thuộc tính cơ bản + cấu trúc','Thuộc tính = đặc điểm bộc lộ; Chất = tổng hợp thuộc tính cơ bản']},
      {title:'III. Khái niệm Lượng',marks:'1,0 điểm',points:['Lượng là tính quy định vốn có của sự vật về quy mô, trình độ phát triển; biểu hiện qua số lượng thuộc tính, tổng số bộ phận, đại lượng, tốc độ và nhịp điệu vận động, phát triển.','Lượng biểu hiện đa dạng: ít/nhiều, lớn/nhỏ, cao/thấp, nhanh/chậm, dài/ngắn...','Lượng có thể đo, đếm, tính toán bằng con số; một số lượng như trình độ nhận thức, ý thức trách nhiệm cần nhận thức bằng trừu tượng hóa.','Lượng có tính linh hoạt, thường xuyên tăng hoặc giảm trong quá trình vận động.'],keywords:['Quy mô – trình độ phát triển','Số lượng – đại lượng – tốc độ – nhịp điệu','Biểu hiện đa dạng','Đo đếm hoặc nhận thức trừu tượng','Linh hoạt, thường xuyên tăng/giảm']},
      {title:'IV. Độ – Điểm nút – Bước nhảy',marks:'1,0 điểm',points:['Độ: giới hạn thống nhất giữa chất và lượng, trong đó lượng thay đổi nhưng chưa làm chất thay đổi; sự vật vẫn là nó.','Điểm nút: thời điểm mà tại đó diễn ra sự thay đổi về chất.','Bước nhảy: quá trình chuyển hóa về chất do sự thay đổi về lượng trước đó gây ra.','Theo nhịp điệu: bước nhảy đột biến hoặc dần dần. Theo quy mô: bước nhảy toàn bộ hoặc cục bộ.'],keywords:['Độ: lượng đổi, chất chưa đổi','Điểm nút: thời điểm chất đổi','Bước nhảy: quá trình chuyển hóa chất','Đột biến/dần dần; toàn bộ/cục bộ']},
      {title:'V. Mối quan hệ giữa Chất và Lượng',marks:'2,0 điểm',points:['Ý 1: Lượng biến đổi dần dần, tuần tự và tích lũy. Khi lượng vượt giới hạn của Độ, sự vật đạt Điểm nút; tại đó diễn ra Bước nhảy, chất cũ mất đi, chất mới ra đời thay thế. Quá trình lặp lại, tạo nên phương thức vận động và phát triển phổ biến.','Ý 2: Chất mới ra đời tác động ngược trở lại lượng, quy định quy mô, trình độ, tốc độ và nhịp điệu phát triển mới, khiến lượng tiếp tục biến đổi ở nấc thang cao hơn.'],keywords:['Lượng đổi dần dần, tuần tự, tích lũy','Vượt Độ → Điểm nút → Bước nhảy → Chất mới','Chất mới tác động ngược lại Lượng','Quy định quy mô – trình độ – tốc độ – nhịp điệu mới']},
      {title:'VI. Ý nghĩa phương pháp luận',marks:'1,0 điểm',points:['Tích lũy về lượng để tạo điều kiện thay đổi về chất; khi lượng đạt điểm nút, thực hiện bước nhảy là yêu cầu khách quan.','Chống nôn nóng, chủ quan, duy ý chí, tả khuynh: đốt cháy giai đoạn khi chưa tích lũy đủ lượng đã muốn thay đổi chất.','Chống bảo thủ, trì trệ, hữu khuynh: không dám thực hiện bước nhảy khi lượng đã tích lũy đủ đến điểm nút.','Căn cứ điều kiện, hoàn cảnh cụ thể để lựa chọn hình thức bước nhảy phù hợp: đột biến/dần dần, toàn bộ/cục bộ.'],keywords:['Tích lũy đủ Lượng → đến Điểm nút thì thực hiện Bước nhảy','Chống nôn nóng/tả khuynh: chưa đủ lượng đã nhảy','Chống bảo thủ/hữu khuynh: đủ lượng nhưng không nhảy','Chọn bước nhảy phù hợp điều kiện cụ thể']}
    ],
    recall:[
      ['Quy luật Lượng – Chất là một trong những quy luật nào, chỉ ra điều gì?','Một trong ba quy luật cơ bản của PBCDV; chỉ ra phương thức, cách thức vận động và phát triển.'],
      ['Chất là gì?','Tính quy định khách quan vốn có; sự thống nhất hữu cơ các thuộc tính, yếu tố làm sự vật là nó chứ không phải sự vật khác.'],
      ['Chất được xác định bởi những yếu tố nào?','Các thuộc tính khách quan vốn có và cấu trúc, tức phương thức liên kết các yếu tố cấu thành.'],
      ['Phân biệt Chất và Thuộc tính?','Thuộc tính là đặc điểm, tính chất bộc lộ qua tác động qua lại; Chất là tổng hợp hữu cơ các thuộc tính cơ bản.'],
      ['Lượng là gì?','Tính quy định về quy mô, trình độ phát triển; biểu hiện qua số lượng, đại lượng, tốc độ và nhịp điệu vận động.'],
      ['Đặc điểm của Lượng?','Biểu hiện đa dạng; có thể đo đếm hoặc nhận thức trừu tượng; linh hoạt, thường xuyên tăng hoặc giảm.'],
      ['Độ là gì?','Giới hạn trong đó lượng thay đổi nhưng chưa làm chất thay đổi, sự vật vẫn là nó.'],
      ['Điểm nút là gì?','Thời điểm mà tại đó diễn ra sự thay đổi về chất.'],
      ['Bước nhảy là gì và có hình thức nào?','Quá trình chuyển hóa về chất do thay đổi lượng gây ra; đột biến/dần dần và toàn bộ/cục bộ.'],
      ['Lượng đổi dẫn đến Chất đổi như thế nào?','Lượng biến đổi, tích lũy dần; vượt giới hạn Độ, tới Điểm nút; diễn ra Bước nhảy, chất cũ mất và chất mới ra đời.'],
      ['Chất mới tác động ngược lại Lượng thế nào?','Chất mới quy định quy mô, trình độ, tốc độ và nhịp điệu phát triển mới của lượng.'],
      ['Ý nghĩa phương pháp luận của quy luật?','Tích lũy lượng; tránh nôn nóng/tả khuynh và bảo thủ/hữu khuynh; chọn hình thức bước nhảy phù hợp điều kiện cụ thể.']
    ],
    links:['Câu 3: phương pháp biện chứng xem xét sự vật trong vận động và phát triển; Câu 7 giải thích phương thức phát triển qua tích lũy lượng và bước nhảy về chất.','Câu 6: nguyên tắc toàn diện và quy luật Lượng – Chất đều thuộc phép biện chứng duy vật.']
  },
  {
    id:8,chapterId:'ch2',partId:'ch2-p2',parentId:7,marks:4,title:'Có thể đồng nhất chất của sự vật với thuộc tính của sự vật được không? Tại sao?',short:'Chất và thuộc tính',
    structure:['Khái niệm Chất và Thuộc tính (1đ)','Vì sao không thể đồng nhất? (3đ)','Ví dụ minh họa'],
    sections:[
      {title:'I. Khái niệm Chất và Thuộc tính',marks:'1,0 điểm',points:[
        'Chất là phạm trù triết học chỉ tính quy định khách quan vốn có của sự vật, hiện tượng; là sự thống nhất hữu cơ của các thuộc tính, yếu tố làm cho sự vật là nó mà không phải sự vật khác.',
        'Thuộc tính chỉ những đặc điểm, tính chất của sự vật, hiện tượng; được bộc lộ thông qua sự tác động qua lại trực tiếp hoặc gián tiếp giữa sự vật đó với sự vật khác.'
      ],keywords:['Chất: tính quy định khách quan vốn có','Thống nhất hữu cơ các thuộc tính, yếu tố','Thuộc tính: đặc điểm, tính chất','Bộc lộ qua tác động qua lại']},
      {title:'II. Vì sao không thể đồng nhất Chất với Thuộc tính?',marks:'3,0 điểm',points:[
        'Luận điểm 1: Chất là tổng hợp các thuộc tính khách quan vốn có, nhưng chỉ những thuộc tính cơ bản mới tạo thành chất. Thuộc tính gồm cơ bản và không cơ bản; thuộc tính cơ bản quy định sự tồn tại, vận động và phát triển của sự vật. Khi thuộc tính cơ bản thay đổi hoặc mất đi thì chất của sự vật thay đổi hoặc mất đi.',
        'Sự phân chia thuộc tính cơ bản và không cơ bản mang tính tương đối, phụ thuộc vào các mối quan hệ cụ thể. Một sự vật có nhiều thuộc tính, biểu hiện qua những quan hệ khác nhau, nên có thể có nhiều chất.',
        'Luận điểm 2: Chất còn được xác định bởi cấu trúc của sự vật, tức phương thức liên kết giữa các thuộc tính, yếu tố cấu thành.',
        'Chất không chỉ phụ thuộc vào bản thân các yếu tố cấu thành mà còn phụ thuộc vào cách chúng liên kết. Khi phương thức liên kết thay đổi, chất có thể thay đổi dù bản thân các yếu tố cấu thành không thay đổi.'
      ],keywords:['Chỉ thuộc tính cơ bản tạo thành chất','Cơ bản / không cơ bản','Phân chia mang tính tương đối, tùy quan hệ','Một sự vật có thể có nhiều chất','Chất phụ thuộc cấu trúc / phương thức liên kết','Liên kết đổi → chất có thể đổi dù yếu tố giữ nguyên']},
      {title:'III. Ví dụ minh họa',points:[
        'Kim cương và than chì đều được cấu tạo từ nguyên tử carbon, nhưng cấu trúc liên kết khác nhau nên có tính chất và chất khác nhau. Ví dụ này cho thấy chất không chỉ phụ thuộc vào yếu tố cấu thành mà còn phụ thuộc vào phương thức liên kết giữa chúng.',
        'Có thể dùng ví dụ kim loại: các thuộc tính như dẫn điện, dẫn nhiệt, tính dẻo và ánh kim cùng thống nhất tạo nên những đặc trưng của kim loại; một thuộc tính riêng lẻ không thể đại diện đầy đủ cho chất.'
      ],keywords:['Kim cương và than chì: cùng carbon, cấu trúc khác, chất khác','Kim loại: nhiều thuộc tính cơ bản cùng thống nhất']}
    ],
    recall:[
      ['Chất là gì?','Phạm trù triết học chỉ tính quy định khách quan vốn có; là sự thống nhất hữu cơ các thuộc tính, yếu tố làm sự vật là nó mà không phải sự vật khác.'],
      ['Thuộc tính là gì?','Những đặc điểm, tính chất của sự vật, hiện tượng; bộc lộ qua tác động qua lại trực tiếp hoặc gián tiếp.'],
      ['Có thể đồng nhất Chất với Thuộc tính không?','Không. Chất là sự thống nhất hữu cơ của nhiều thuộc tính, không phải một thuộc tính riêng lẻ.'],
      ['Vì sao chỉ thuộc tính cơ bản mới tạo thành chất?','Vì thuộc tính cơ bản quy định sự tồn tại, vận động và phát triển của sự vật; khi chúng thay đổi hoặc mất đi, chất có thể thay đổi hoặc mất đi.'],
      ['Vì sao nói sự phân chia thuộc tính cơ bản và không cơ bản mang tính tương đối?','Vì tính cơ bản phụ thuộc vào mối quan hệ cụ thể; trong những quan hệ khác nhau, thuộc tính giữ vai trò cơ bản có thể khác nhau.'],
      ['Vì sao một sự vật có thể có nhiều chất?','Vì sự vật có nhiều thuộc tính và chất được bộc lộ qua những mối quan hệ khác nhau.'],
      ['Cấu trúc ảnh hưởng đến chất như thế nào?','Chất phụ thuộc vào phương thức liên kết giữa các yếu tố; liên kết thay đổi có thể làm chất thay đổi dù yếu tố cấu thành không đổi.'],
      ['Ví dụ nào chứng minh vai trò của cấu trúc?','Kim cương và than chì đều là carbon nhưng cấu trúc liên kết khác nhau nên có tính chất và chất khác nhau.']
    ],
    links:['Câu 7: cùng làm rõ khái niệm Chất; Câu 8 tập trung phân biệt Chất với Thuộc tính và vai trò của cấu trúc, còn Câu 7 đặt Chất trong quy luật chuyển hóa Lượng – Chất.']
  },
  {
    id:9,chapterId:'ch2',partId:'ch2-p3',includedQuestionIds:[10],marks:6,title:'Lênin viết: “Từ trực quan sinh động đến tư duy trừu tượng và từ tư duy trừu tượng đến thực tiễn...” Hãy phân tích luận điểm trên và rút ra ý nghĩa.',short:'Con đường biện chứng của nhận thức',
    structure:['Nhận thức cảm tính – Trực quan sinh động (2đ)','Nhận thức lý tính – Tư duy trừu tượng (2đ)','Quan hệ giữa hai giai đoạn (0,5đ)','Nhận thức quay trở về thực tiễn (1đ)','Ý nghĩa phương pháp luận (0,5đ)'],
    sections:[
      {title:'I. Nhận thức cảm tính – Trực quan sinh động',marks:'2,0 điểm',points:[
        'Là giai đoạn đầu tiên của quá trình nhận thức; con người nhận thức thế giới trực tiếp thông qua các giác quan.',
        'Cảm giác: hình thức nhận thức cảm tính thấp nhất; nảy sinh do sự vật tác động trực tiếp vào giác quan, phản ánh từng thuộc tính riêng lẻ.',
        'Tri giác: sự tổng hợp nhiều cảm giác, phản ánh tương đối trọn vẹn hình ảnh bề ngoài của sự vật khi nó đang tác động trực tiếp vào giác quan.',
        'Biểu tượng: hình ảnh sự vật được tái tạo, lưu giữ trong óc nhờ trí nhớ khi đối tượng không còn tác động trực tiếp vào giác quan.',
        'Đặc điểm: phản ánh trực tiếp bằng giác quan; chủ yếu phản ánh cái bề ngoài, chưa nắm được bản chất và quy luật bên trong; có thể phản ánh cả cái tất nhiên/ngẫu nhiên, bản chất/không bản chất.'
      ],keywords:['Giai đoạn đầu tiên','Trực tiếp qua giác quan','Cảm giác: thuộc tính riêng lẻ','Tri giác: tổng hợp cảm giác, hình ảnh tương đối trọn vẹn','Biểu tượng: hình ảnh lưu giữ trong trí nhớ','Đặc điểm: trực tiếp, bề ngoài']},
      {title:'II. Nhận thức lý tính – Tư duy trừu tượng',marks:'2,0 điểm',points:[
        'Là giai đoạn nhận thức gián tiếp, dựa trên năng lực phân tích và khái quát hóa để phản ánh sự vật đầy đủ, sâu sắc hơn.',
        'Khái niệm: hình thức cơ bản của tư duy trừu tượng, phản ánh khái quát, gián tiếp những thuộc tính chung có tính bản chất của một nhóm sự vật, hiện tượng.',
        'Phán đoán: hình thức liên kết các khái niệm để khẳng định hoặc phủ định một thuộc tính của sự vật, hiện tượng; thường biểu hiện bằng câu trần thuật/mệnh đề.',
        'Suy luận (suy lý): liên kết các phán đoán đã biết, đã được chứng minh để rút ra phán đoán mới, tức tri thức mới.',
        'Đặc điểm: nhận thức khái quát và gián tiếp; phản ánh các mối liên hệ bản chất, tất nhiên, bên trong; giúp nhận thức sự vật sâu sắc hơn.'
      ],keywords:['Gián tiếp, phân tích, khái quát hóa','Khái niệm: thuộc tính chung, bản chất','Phán đoán: liên kết khái niệm, khẳng định/phủ định','Suy luận: liên kết phán đoán → tri thức mới','Đặc điểm: khái quát, gián tiếp, bản chất']},
      {title:'III. Quan hệ giữa nhận thức cảm tính và nhận thức lý tính',marks:'0,5 điểm',points:[
        'Nhận thức cảm tính là cơ sở, cung cấp tài liệu và dữ liệu ban đầu cho nhận thức lý tính; không có cảm tính thì không có cơ sở hình thành lý tính.',
        'Nhận thức lý tính tác động trở lại, định hướng nhận thức cảm tính, giúp con người vượt khỏi cái bề ngoài để nhận thức bản chất.',
        'Hai giai đoạn thống nhất hữu cơ, đan xen và hỗ trợ lẫn nhau trong quá trình nhận thức.'
      ],keywords:['Cảm tính → cơ sở, dữ liệu cho lý tính','Lý tính → định hướng, soi sáng cảm tính','Thống nhất hữu cơ, đan xen, hỗ trợ']},
      {title:'IV. Nhận thức quay trở về thực tiễn',marks:'1,0 điểm',points:[
        'Nhận thức không dừng lại ở tư duy trừu tượng mà phải quay trở về thực tiễn.',
        'Thực tiễn là mục đích của nhận thức: tri thức lý tính phải được vận dụng vào hoạt động thực tiễn để cải tạo thế giới khách quan, phục vụ con người.',
        'Thực tiễn là tiêu chuẩn kiểm tra chân lý: chỉ thông qua thực tiễn mới kiểm nghiệm được tri thức là đúng hay sai, là chân lý hay sai lầm.',
        'Lênin khái quát: “Từ trực quan sinh động đến tư duy trừu tượng và từ tư duy trừu tượng đến thực tiễn – đó là con đường biện chứng của sự nhận thức chân lý, nhận thức thực tại khách quan”.'
      ],keywords:['Không dừng ở lý luận','Thực tiễn là mục đích: vận dụng, cải tạo thế giới','Thực tiễn là tiêu chuẩn kiểm tra chân lý','Cảm tính → Lý tính → Thực tiễn']},
      {title:'V. Ý nghĩa phương pháp luận',marks:'0,5 điểm',points:[
        'Trong nhận thức và hoạt động thực tiễn phải xuất phát từ thực tiễn, bám sát thực tiễn và lấy thực tiễn làm thước đo kiểm nghiệm giá trị của tri thức.',
        'Chống chủ nghĩa duy cảm: tuyệt đối hóa nhận thức cảm tính, hạ thấp lý luận.',
        'Chống chủ nghĩa duy lý, bệnh giáo điều: tuyệt đối hóa lý tính, coi thường kinh nghiệm và thực tiễn.',
        'Chống bệnh duy ý chí, xa rời thực tiễn trong nhận thức và chỉ đạo hành động.'
      ],keywords:['Xuất phát từ thực tiễn','Lấy thực tiễn làm thước đo tri thức','Chống duy cảm','Chống duy lý/giáo điều','Chống duy ý chí, xa rời thực tiễn']}
    ],
    recall:[
      ['Con đường biện chứng của nhận thức gồm những chặng nào?','Từ trực quan sinh động đến tư duy trừu tượng, rồi từ tư duy trừu tượng trở về thực tiễn.'],
      ['Nhận thức cảm tính là gì?','Giai đoạn đầu tiên, nhận thức trực tiếp thế giới thông qua các giác quan.'],
      ['Ba hình thức của nhận thức cảm tính?','Cảm giác, tri giác, biểu tượng.'],
      ['Phân biệt cảm giác, tri giác và biểu tượng?','Cảm giác phản ánh thuộc tính riêng lẻ; tri giác tổng hợp cảm giác thành hình ảnh tương đối trọn vẹn khi sự vật đang tác động; biểu tượng là hình ảnh được tái tạo trong trí nhớ khi sự vật không còn tác động trực tiếp.'],
      ['Hai đặc điểm của nhận thức cảm tính?','Phản ánh trực tiếp bằng giác quan; chủ yếu phản ánh cái bề ngoài, chưa nắm bản chất và quy luật bên trong.'],
      ['Nhận thức lý tính là gì?','Giai đoạn nhận thức gián tiếp, dựa vào phân tích và khái quát hóa để phản ánh sự vật sâu sắc hơn.'],
      ['Ba hình thức của nhận thức lý tính?','Khái niệm, phán đoán, suy luận (suy lý).'],
      ['Phân biệt khái niệm, phán đoán và suy luận?','Khái niệm phản ánh khái quát thuộc tính chung có tính bản chất; phán đoán liên kết khái niệm để khẳng định/phủ định; suy luận liên kết phán đoán đã biết để rút ra tri thức mới.'],
      ['Hai đặc điểm của nhận thức lý tính?','Nhận thức khái quát, gián tiếp; phản ánh mối liên hệ bản chất, tất nhiên, bên trong.'],
      ['Quan hệ giữa nhận thức cảm tính và lý tính?','Cảm tính cung cấp cơ sở, dữ liệu cho lý tính; lý tính tác động trở lại, định hướng cảm tính. Hai giai đoạn thống nhất hữu cơ, đan xen và hỗ trợ.'],
      ['Vì sao nhận thức phải quay trở về thực tiễn?','Thực tiễn là mục đích của nhận thức, nơi vận dụng tri thức để cải tạo thế giới; đồng thời là tiêu chuẩn kiểm tra chân lý.'],
      ['Ý nghĩa phương pháp luận của luận điểm?','Xuất phát từ thực tiễn, lấy thực tiễn kiểm nghiệm tri thức; chống duy cảm, duy lý/giáo điều và duy ý chí, xa rời thực tiễn.']
    ],
    links:['Câu 6: nguyên tắc toàn diện yêu cầu nhận thức sự vật trong các mối liên hệ; Câu 9 trình bày các giai đoạn và con đường biện chứng của quá trình nhận thức.']
  },  {
    id:10,chapterId:'ch2',partId:'ch2-p3',parentId:9,marks:4,
    title:'Trình bày mối quan hệ giữa nhận thức cảm tính và nhận thức lý tính trong nhận thức luận duy vật biện chứng? Cho ví dụ.',
    short:'Quan hệ cảm tính và lý tính',
    structure:['Nhận thức cảm tính: khái niệm và đặc điểm (1,0đ)','Nhận thức lý tính: khái niệm và đặc điểm (1,0đ)','Mối quan hệ biện chứng (1,5đ)','Ví dụ đơn giản (0,5đ)'],
    sections:[
      {title:'I. Nhận thức cảm tính',marks:'1,0 điểm',points:[
        'Khái niệm: là giai đoạn đầu tiên của quá trình nhận thức; con người phản ánh sự vật, hiện tượng một cách trực tiếp thông qua các giác quan.',
        'Ba hình thức: cảm giác, tri giác, biểu tượng.',
        'Đặc điểm: phản ánh trực tiếp đối tượng bằng giác quan; chủ yếu phản ánh cái bề ngoài, có thể phản ánh cả cái tất nhiên và ngẫu nhiên, bản chất và không bản chất.'
      ],keywords:['Giai đoạn đầu tiên','Trực tiếp qua giác quan','Cảm giác – Tri giác – Biểu tượng','Bề ngoài; cả tất nhiên/ngẫu nhiên, bản chất/không bản chất']},
      {title:'II. Nhận thức lý tính',marks:'1,0 điểm',points:[
        'Khái niệm: là giai đoạn tiếp theo, phản ánh sự vật một cách gián tiếp, khái quát và sâu sắc hơn thông qua tư duy.',
        'Ba hình thức: khái niệm, phán đoán, suy luận (suy lý).',
        'Đặc điểm: nhận thức khái quát và gián tiếp; phản ánh các mối liên hệ bản chất, tất nhiên, bên trong của sự vật.'
      ],keywords:['Giai đoạn tiếp theo','Gián tiếp, khái quát','Khái niệm – Phán đoán – Suy luận','Bản chất, tất nhiên, bên trong']},
      {title:'III. Mối quan hệ biện chứng',marks:'1,5 điểm',points:[
        'Nhận thức cảm tính là cơ sở, tiền đề cho nhận thức lý tính: cung cấp tài liệu, dữ liệu ban đầu; không có cảm tính thì không có cơ sở hình thành lý tính.',
        'Nhận thức lý tính tác động trở lại, chi phối và định hướng nhận thức cảm tính; giúp con người hiểu sâu hơn, không dừng ở biểu hiện bề ngoài.',
        'Hai giai đoạn thống nhất hữu cơ, không tách rời; đan xen, bổ sung và hỗ trợ lẫn nhau trong quá trình nhận thức.'
      ],keywords:['Cảm tính → cơ sở, dữ liệu cho lý tính','Lý tính → tác động trở lại, định hướng cảm tính','Thống nhất hữu cơ, đan xen, bổ sung']},
      {title:'IV. Ví dụ minh họa',marks:'0,5 điểm',points:[
        'Quan sát nước: bằng giác quan, ta thấy nước trong suốt, không màu và ở thể lỏng. Đây là nhận thức cảm tính.',
        'Dựa trên phân tích và kiến thức khoa học, ta biết nước có thành phần phân tử H₂O. Đây là nhận thức lý tính.',
        'Quan sát và trải nghiệm ban đầu cung cấp dữ liệu cho tư duy; tri thức lý tính giúp ta hiểu sâu hơn về nước.'
      ],keywords:['Quan sát nước: trong suốt, không màu, thể lỏng → cảm tính','Phân tích: thành phần H₂O → lý tính','Cảm tính cung cấp dữ liệu; lý tính giúp hiểu sâu'] }
    ],
    recall:[
      ['Nhận thức cảm tính là gì?','Giai đoạn đầu tiên, phản ánh sự vật trực tiếp thông qua các giác quan.'],
      ['Ba hình thức của nhận thức cảm tính?','Cảm giác, tri giác, biểu tượng.'],
      ['Đặc điểm của nhận thức cảm tính?','Phản ánh trực tiếp bằng giác quan; chủ yếu phản ánh cái bề ngoài, cả cái tất nhiên/ngẫu nhiên và bản chất/không bản chất.'],
      ['Nhận thức lý tính là gì?','Giai đoạn tiếp theo, phản ánh sự vật gián tiếp, khái quát và sâu sắc hơn thông qua tư duy.'],
      ['Ba hình thức của nhận thức lý tính?','Khái niệm, phán đoán, suy luận (suy lý).'],
      ['Đặc điểm của nhận thức lý tính?','Nhận thức khái quát, gián tiếp; phản ánh mối liên hệ bản chất, tất nhiên, bên trong.'],
      ['Nhận thức cảm tính có vai trò gì đối với nhận thức lý tính?','Là cơ sở, tiền đề; cung cấp tài liệu và dữ liệu ban đầu cho nhận thức lý tính.'],
      ['Nhận thức lý tính tác động trở lại cảm tính như thế nào?','Chi phối, định hướng và giúp nhận thức cảm tính sâu sắc hơn, vượt khỏi biểu hiện bề ngoài.'],
      ['Mối quan hệ chung giữa hai giai đoạn?','Thống nhất hữu cơ, không tách rời; đan xen, bổ sung và hỗ trợ lẫn nhau.'],
      ['Ví dụ nước minh họa hai giai đoạn thế nào?','Thấy nước trong suốt, không màu, ở thể lỏng bằng giác quan là cảm tính; phân tích và biết thành phần phân tử H₂O là lý tính.']
    ],
    links:['Câu 9: cùng trình bày nhận thức cảm tính và lý tính; Câu 9 mở rộng sang con đường nhận thức quay trở về thực tiễn, còn Câu 10 tập trung phân tích mối quan hệ giữa hai giai đoạn.']
  },
  {
    id:11,chapterId:'ch3',partId:'ch3-main',marks:4,
    title:'Trong kết cấu của lực lượng sản xuất (LLSX), yếu tố nào giữ vai trò quyết định nhất? Tại sao?',
    short:'Vai trò quyết định của người lao động trong LLSX',
    structure:['Khái niệm LLSX và hai mặt của LLSX','Kết cấu LLSX: người lao động và tư liệu sản xuất','Ba lý do người lao động giữ vai trò quyết định nhất'],
    sections:[
      {title:'I. Khái niệm và hai mặt của LLSX',marks:'2,0 điểm',points:[
        'Lực lượng sản xuất là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.',
        'Mặt kinh tế – xã hội: người lao động, tức con người có tri thức, kinh nghiệm, kỹ năng lao động và năng lực sáng tạo trong quá trình sản xuất.',
        'Mặt kinh tế – kỹ thuật: tư liệu sản xuất, là điều kiện vật chất cần thiết để tổ chức sản xuất; gồm đối tượng lao động và tư liệu lao động.'
      ],keywords:['LLSX = Người lao động + Tư liệu sản xuất','Kinh tế – xã hội: người lao động','Kinh tế – kỹ thuật: tư liệu sản xuất']},
      {title:'II. Kết cấu của LLSX',points:[
        'Người lao động: chủ thể có thể lực và trí lực, trực tiếp tham gia quá trình sản xuất.',
        'Tư liệu sản xuất gồm hai bộ phận: đối tượng lao động và tư liệu lao động.',
        'Đối tượng lao động: những bộ phận của giới tự nhiên mà lao động tác động vào; gồm loại có sẵn trong tự nhiên (khoáng sản, rừng...) và loại đã qua chế biến (nguyên vật liệu...).',
        'Tư liệu lao động: vật hoặc hệ thống vật mà con người đặt giữa mình với đối tượng lao động.',
        'Công cụ lao động: bộ phận động nhất, cách mạng nhất của tư liệu lao động; được ví như hệ thống xương cốt và bắp thịt của sản xuất.',
        'Phương tiện lao động: những điều kiện, vật thể hỗ trợ quá trình lao động như nhà xưởng, kho tàng, phương tiện giao thông, đường sá; được ví như hệ thống mạch máu của sản xuất.'
      ],keywords:['Người lao động','Tư liệu sản xuất = Đối tượng lao động + Tư liệu lao động','Tư liệu lao động = Công cụ + Phương tiện','Công cụ: động nhất, cách mạng nhất']},
      {title:'III. Vì sao người lao động giữ vai trò quyết định nhất?',marks:'2,0 điểm',points:[
        'Thứ nhất, người lao động là lực lượng cơ bản sáng tạo ra công cụ lao động và trực tiếp sử dụng công cụ để tác động vào tự nhiên, tạo ra của cải vật chất. Giá trị và hiệu quả thực tế của công cụ phụ thuộc vào trình độ, kinh nghiệm và sự sáng tạo của người lao động.',
        'Thứ hai, người lao động là chủ thể của quá trình sản xuất, quyết định mục đích, nhiệm vụ, quy mô, trình độ, năng suất và hiệu quả của quá trình sản xuất.',
        'Thứ ba, thông qua lao động sản xuất, trình độ và kỹ năng lao động ngày càng phát triển, đặc biệt là hàm lượng trí tuệ ngày càng tăng; vì vậy con người ngày càng giữ vai trò quyết định trong LLSX.'
      ],keywords:['1. Sáng tạo + trực tiếp sử dụng công cụ','2. Chủ thể: quyết định mục đích, nhiệm vụ, quy mô, trình độ, năng suất, hiệu quả','3. Trình độ + kỹ năng + hàm lượng trí tuệ ngày càng tăng']}
    ],
    recall:[
      ['Lực lượng sản xuất là gì?','Sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn biến đổi giới tự nhiên theo nhu cầu con người và xã hội.'],
      ['Hai mặt của LLSX là gì?','Mặt kinh tế – xã hội: người lao động. Mặt kinh tế – kỹ thuật: tư liệu sản xuất.'],
      ['Kết cấu LLSX gồm những yếu tố nào?','Người lao động và tư liệu sản xuất; tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động.'],
      ['Đối tượng lao động là gì?','Bộ phận của giới tự nhiên mà lao động tác động vào; gồm loại có sẵn trong tự nhiên và loại đã qua chế biến.'],
      ['Tư liệu lao động gồm những gì?','Công cụ lao động và phương tiện lao động. Công cụ là bộ phận động nhất, cách mạng nhất.'],
      ['Yếu tố nào quyết định nhất trong kết cấu LLSX?','Người lao động.'],
      ['Ba lý do người lao động giữ vai trò quyết định nhất?','(1) Sáng tạo và trực tiếp sử dụng công cụ; hiệu quả công cụ phụ thuộc trình độ, kinh nghiệm, sáng tạo. (2) Là chủ thể quyết định mục đích, nhiệm vụ, quy mô, trình độ, năng suất, hiệu quả sản xuất. (3) Trình độ, kỹ năng và hàm lượng trí tuệ của người lao động ngày càng tăng.']
    ],
    links:['Câu 4: phần ý nghĩa định nghĩa vật chất của Lênin có nhắc đến lực lượng sản xuất trong cơ sở lý luận của chủ nghĩa duy vật lịch sử.']
  },
  {
    id:12,chapterId:'ch3',partId:'ch3-main',marks:4,
    title:'Trong kết cấu của lực lượng sản xuất (LLSX), yếu tố nào động nhất, cách mạng nhất? Tại sao?',
    short:'Công cụ lao động: yếu tố động nhất, cách mạng nhất',
    structure:['Khái niệm LLSX và hai mặt của LLSX (2,0đ)','Kết cấu LLSX','Ba lý do công cụ lao động động nhất, cách mạng nhất (2,0đ)'],
    sections:[
      {title:'I. Khái niệm và hai mặt của LLSX',marks:'2,0 điểm',points:[
        'Lực lượng sản xuất là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.',
        'Mặt kinh tế – xã hội: người lao động, tức con người có tri thức, kinh nghiệm, kỹ năng lao động và năng lực sáng tạo trong quá trình sản xuất.',
        'Mặt kinh tế – kỹ thuật: tư liệu sản xuất, là điều kiện vật chất cần thiết để tổ chức sản xuất; gồm đối tượng lao động và tư liệu lao động.'
      ],keywords:['LLSX = Người lao động + Tư liệu sản xuất','Kinh tế – xã hội: người lao động','Kinh tế – kỹ thuật: tư liệu sản xuất']},
      {title:'II. Kết cấu của LLSX',points:[
        'Người lao động: chủ thể có thể lực và trí lực, trực tiếp tham gia quá trình sản xuất.',
        'Tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động.',
        'Đối tượng lao động: bộ phận của giới tự nhiên mà lao động tác động vào; gồm loại có sẵn trong tự nhiên và loại đã qua chế biến.',
        'Tư liệu lao động: vật hoặc hệ thống vật mà con người đặt giữa mình với đối tượng lao động; gồm công cụ lao động và phương tiện lao động.',
        'Công cụ lao động là bộ phận động nhất, cách mạng nhất của tư liệu lao động.'
      ],keywords:['Người lao động','Tư liệu sản xuất = Đối tượng lao động + Tư liệu lao động','Tư liệu lao động = Công cụ + Phương tiện','Công cụ lao động: động nhất, cách mạng nhất']},
      {title:'III. Vì sao công cụ lao động là yếu tố động nhất, cách mạng nhất?',marks:'2,0 điểm',points:[
        'Thứ nhất, trong lao động sản xuất, con người luôn cải biến và sáng tạo ra công cụ lao động mới để đáp ứng nhu cầu sản xuất: tăng năng suất, giảm thời gian và công sức lao động. Vì vậy, công cụ lao động là yếu tố động nhất.',
        'Thứ hai, sự thay đổi và phát triển của công cụ lao động thúc đẩy lực lượng sản xuất phát triển không ngừng, kéo theo sự thay đổi của quan hệ sản xuất, từ đó có thể làm thay đổi phương thức sản xuất. Vì vậy, công cụ lao động là yếu tố cách mạng nhất.',
        'Thứ ba, công cụ lao động là nguyên nhân sâu xa của những biến đổi kinh tế – xã hội trong lịch sử; là thước đo trình độ con người cải biến tự nhiên và là tiêu chuẩn phân biệt các thời đại kinh tế.'
      ],keywords:['1. Liên tục cải biến, sáng tạo công cụ mới → tăng năng suất, giảm thời gian và công sức','2. Công cụ phát triển → LLSX phát triển → QHSX thay đổi → phương thức sản xuất thay đổi','3. Nguyên nhân sâu xa biến đổi kinh tế – xã hội; thước đo cải biến tự nhiên; tiêu chuẩn phân biệt thời đại kinh tế']}
    ],
    recall:[
      ['Hai mặt của LLSX là gì?','Mặt kinh tế – xã hội: người lao động. Mặt kinh tế – kỹ thuật: tư liệu sản xuất.'],
      ['Kết cấu LLSX gồm những yếu tố nào?','Người lao động và tư liệu sản xuất; tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động.'],
      ['Tư liệu lao động gồm những bộ phận nào?','Công cụ lao động và phương tiện lao động.'],
      ['Yếu tố nào động nhất, cách mạng nhất trong kết cấu LLSX?','Công cụ lao động.'],
      ['Vì sao công cụ lao động là yếu tố động nhất?','Con người luôn cải biến, sáng tạo công cụ mới để tăng năng suất, giảm thời gian và công sức lao động.'],
      ['Vì sao công cụ lao động là yếu tố cách mạng nhất?','Công cụ thay đổi và phát triển thúc đẩy LLSX phát triển, kéo theo QHSX thay đổi và có thể làm thay đổi phương thức sản xuất.'],
      ['Ba vai trò lịch sử của công cụ lao động được nêu trong đáp án?','Là nguyên nhân sâu xa của biến đổi kinh tế – xã hội; thước đo trình độ cải biến tự nhiên; tiêu chuẩn phân biệt các thời đại kinh tế.']
    ],
    links:['Câu 11: cùng có phần khái niệm và kết cấu LLSX; Câu 11 hỏi yếu tố quyết định nhất là người lao động, còn Câu 12 hỏi công cụ lao động là yếu tố động nhất, cách mạng nhất. Hai câu liên quan nhưng không phải câu con của nhau.']
  },
  {
    id:13,chapterId:'ch3',partId:'ch3-main',marks:4,
    title:'Tại sao khoa học là lực lượng sản xuất (LLSX) trực tiếp của xã hội ngày nay? Cho ví dụ.',
    short:'Khoa học là LLSX trực tiếp',
    structure:['Khái niệm LLSX và hai mặt của LLSX (2,0đ)','Kết cấu LLSX','Bốn lý do khoa học trở thành LLSX trực tiếp (2,0đ)','Ví dụ minh họa'],
    sections:[
      {title:'I. Khái niệm và hai mặt của LLSX',marks:'2,0 điểm',points:[
        'Lực lượng sản xuất là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.',
        'Mặt kinh tế – xã hội: người lao động, tức con người có tri thức, kinh nghiệm, kỹ năng lao động và năng lực sáng tạo trong quá trình sản xuất.',
        'Mặt kinh tế – kỹ thuật: tư liệu sản xuất, là điều kiện vật chất cần thiết để tổ chức sản xuất; gồm đối tượng lao động và tư liệu lao động.'
      ],keywords:['LLSX = Người lao động + Tư liệu sản xuất','Kinh tế – xã hội: người lao động','Kinh tế – kỹ thuật: tư liệu sản xuất']},
      {title:'II. Kết cấu của LLSX',points:[
        'Người lao động: chủ thể có thể lực và trí lực, trực tiếp tham gia quá trình sản xuất.',
        'Tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động.',
        'Đối tượng lao động: bộ phận của giới tự nhiên mà lao động tác động vào; gồm loại có sẵn trong tự nhiên và loại đã qua chế biến.',
        'Tư liệu lao động: vật hoặc hệ thống vật mà con người đặt giữa mình với đối tượng lao động; gồm công cụ lao động và phương tiện lao động.',
        'Công cụ lao động là bộ phận động nhất, cách mạng nhất của tư liệu lao động.'
      ],keywords:['Người lao động','Tư liệu sản xuất = Đối tượng lao động + Tư liệu lao động','Tư liệu lao động = Công cụ + Phương tiện','Công cụ lao động: động nhất, cách mạng nhất']},
      {title:'III. Vì sao khoa học trở thành LLSX trực tiếp?',marks:'2,0 điểm',points:[
        'Thứ nhất, khoa học trực tiếp sản xuất ra những hàng hóa đặc biệt như phát minh, sáng chế, quy trình công nghệ; hoạt động nghiên cứu khoa học ngày càng trở thành một ngành sản xuất được đầu tư lớn.',
        'Thứ hai, khoa học thâm nhập sâu vào mọi thành tố của LLSX, trở thành mắt khâu bên trong quá trình sản xuất; góp phần hợp lý hóa tổ chức và quản lý, làm biến đổi quá trình sản xuất và nâng cao năng suất lao động.',
        'Thứ ba, các phát minh khoa học làm xuất hiện ngành sản xuất, máy móc, thiết bị, công nghệ, nguyên vật liệu và nguồn năng lượng mới.',
        'Thứ tư, tri thức khoa học phát triển trí lực của người lao động, nâng cao năng lực, kỹ năng và tri thức quản lý.'
      ],keywords:['1. Sản xuất tri thức: phát minh – sáng chế – quy trình công nghệ','2. Thâm nhập mọi thành tố LLSX: tổ chức, quản lý, năng suất','3. Tạo ngành, máy móc, công nghệ, vật liệu, năng lượng mới','4. Phát triển trí lực, kỹ năng, năng lực quản lý của người lao động']},
      {title:'IV. Ví dụ minh họa',points:[
        'Trí tuệ nhân tạo (AI): thành tựu khoa học và công nghệ được ứng dụng vào thiết kế, kiểm tra chất lượng, dự báo bảo trì và tối ưu quy trình sản xuất; tri thức khoa học được chuyển thành công cụ và quy trình trực tiếp tạo ra sản phẩm, nâng cao năng suất.',
        'Có thể thay bằng công nghệ nano hoặc máy tính sinh học: tri thức khoa học tạo ra vật liệu, thiết bị và phương pháp sản xuất mới.'
      ],keywords:['AI trong sản xuất: thiết kế – kiểm tra – dự báo – tối ưu','Hoặc: công nghệ nano / máy tính sinh học']}
    ],
    recall:[
      ['Khái niệm LLSX và hai mặt của nó?','LLSX là sự kết hợp giữa người lao động và tư liệu sản xuất. Mặt kinh tế – xã hội: người lao động; mặt kinh tế – kỹ thuật: tư liệu sản xuất.'],
      ['Kết cấu LLSX gồm những gì?','Người lao động và tư liệu sản xuất; tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động; tư liệu lao động gồm công cụ và phương tiện lao động.'],
      ['Bốn lý do khoa học trở thành LLSX trực tiếp?','(1) Trực tiếp tạo ra phát minh, sáng chế, quy trình công nghệ. (2) Thâm nhập vào mọi thành tố sản xuất, hợp lý hóa tổ chức và quản lý, tăng năng suất. (3) Tạo ra ngành, máy móc, công nghệ, vật liệu và năng lượng mới. (4) Phát triển trí lực, kỹ năng và tri thức quản lý của người lao động.'],
      ['Khoa học trực tiếp tạo ra những “hàng hóa đặc biệt” nào?','Phát minh, sáng chế và quy trình công nghệ; hoạt động nghiên cứu ngày càng trở thành ngành sản xuất được đầu tư.'],
      ['Khoa học tác động vào quá trình sản xuất như thế nào?','Thâm nhập vào các thành tố của LLSX, trở thành mắt khâu bên trong; hợp lý hóa tổ chức, quản lý và nâng cao năng suất.'],
      ['Khoa học làm xuất hiện những gì mới?','Ngành sản xuất, máy móc, thiết bị, công nghệ, nguyên vật liệu và nguồn năng lượng mới.'],
      ['Tri thức khoa học tác động đến người lao động ra sao?','Phát triển trí lực, năng lực, kỹ năng lao động và tri thức quản lý.'],
      ['Nêu một ví dụ khoa học là LLSX trực tiếp.','AI được ứng dụng để thiết kế, kiểm tra chất lượng, dự báo bảo trì và tối ưu quy trình sản xuất, biến tri thức khoa học thành công cụ trực tiếp nâng cao năng suất.']
    ],
    links:['Câu 11 và 12: cùng sử dụng phần khái niệm, hai mặt và kết cấu LLSX; Câu 13 tập trung vào vai trò trực tiếp của khoa học trong sản xuất. Ba câu liên quan về nền tảng nhưng không phải câu con của nhau.']
  },
  {
    id:14,chapterId:'ch3',partId:'ch3-main',marks:6,
    title:'Phân tích nội dung quy luật về sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất. Đảng Cộng sản Việt Nam đã vận dụng quy luật này như thế nào trong thời kỳ đổi mới?',
    short:'Quy luật QHSX phù hợp với trình độ phát triển của LLSX',
    structure:['Khái niệm và kết cấu LLSX (2,0đ)','Khái niệm và kết cấu QHSX','Trình độ phát triển của LLSX','LLSX quyết định QHSX (1,5đ)','QHSX tác động trở lại LLSX (1,5đ)','Đảng vận dụng trong thời kỳ đổi mới (1,0đ)'],
    sections:[
      {title:'I. Các khái niệm cơ bản',marks:'2,0 điểm',points:[
        'Lực lượng sản xuất (LLSX) là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.',
        'LLSX có hai mặt: kinh tế – xã hội là người lao động, với tri thức, kinh nghiệm, kỹ năng và năng lực sáng tạo; kinh tế – kỹ thuật là tư liệu sản xuất.',
        'Kết cấu LLSX: người lao động + tư liệu sản xuất. Tư liệu sản xuất gồm đối tượng lao động (có sẵn trong tự nhiên hoặc đã qua chế biến) và tư liệu lao động; tư liệu lao động gồm công cụ lao động và phương tiện lao động.',
        'Quan hệ sản xuất (QHSX) là tổng hợp các quan hệ kinh tế – vật chất giữa người với người trong quá trình sản xuất vật chất.',
        'QHSX gồm ba mặt hữu cơ: quan hệ sở hữu đối với tư liệu sản xuất; quan hệ trong tổ chức, quản lý quá trình sản xuất; quan hệ phân phối sản phẩm lao động. Trong đó, quan hệ sở hữu giữ vai trò quyết định nhất.',
        'Trình độ phát triển của LLSX phản ánh khả năng con người chinh phục giới tự nhiên; thể hiện ở trình độ công cụ lao động, tri thức – kỹ năng – kinh nghiệm của người lao động, phân công lao động xã hội, ứng dụng khoa học – công nghệ, tổ chức và quy mô sản xuất.'
      ],keywords:['LLSX = Người lao động + Tư liệu sản xuất','LLSX: kinh tế – xã hội / kinh tế – kỹ thuật','Tư liệu sản xuất = Đối tượng lao động + Tư liệu lao động','QHSX = quan hệ kinh tế – vật chất giữa người với người','3 mặt QHSX: sở hữu / tổ chức – quản lý / phân phối','Sở hữu tư liệu sản xuất: quyết định nhất','Trình độ LLSX: công cụ / người lao động / phân công / khoa học – công nghệ / tổ chức – quy mô']},
      {title:'II. Nội dung quy luật QHSX phù hợp với trình độ phát triển của LLSX',marks:'3,0 điểm',points:[
        'LLSX và QHSX là hai mặt thống nhất của phương thức sản xuất; chúng tác động qua lại, trong đó LLSX giữ vai trò quyết định, còn QHSX tác động trở lại LLSX.',
        '1. LLSX quyết định QHSX: LLSX là nội dung vật chất, năng động và thường xuyên phát triển; QHSX là hình thức xã hội, có tính ổn định tương đối.',
        'Khi LLSX phát triển, QHSX cũ từ chỗ phù hợp, thúc đẩy sản xuất sẽ dần trở nên không phù hợp, trở thành xiềng xích kìm hãm LLSX. Mâu thuẫn đó đòi hỏi QHSX phải được cải biến, thay thế bằng QHSX mới phù hợp hơn.',
        'LLSX quyết định sự hình thành, biến đổi và nội dung của QHSX; sự thay đổi của QHSX phải xuất phát từ yêu cầu và trình độ phát triển thực tế của LLSX.',
        '2. QHSX tác động trở lại LLSX: do có tính độc lập tương đối, QHSX tác động thông qua mức độ phù hợp hoặc không phù hợp với LLSX.',
        'Khi phù hợp: QHSX tạo động lực, thúc đẩy các yếu tố LLSX phát triển; xác định mục đích, xu hướng sản xuất và khuyến khích người lao động.',
        'Khi không phù hợp, dù lạc hậu hay vượt trước một cách giả tạo: QHSX có thể kìm hãm LLSX, triệt tiêu động lực, gây trở ngại cho sản xuất. Mâu thuẫn cần được nhận thức và giải quyết để xác lập sự phù hợp mới ở trình độ cao hơn.'
      ],keywords:['LLSX = nội dung, năng động','QHSX = hình thức xã hội, ổn định tương đối','LLSX phát triển → QHSX cũ không phù hợp → kìm hãm','LLSX quyết định sự hình thành và biến đổi QHSX','QHSX phù hợp → thúc đẩy LLSX','QHSX không phù hợp (lạc hậu / vượt trước giả tạo) → kìm hãm LLSX']},
      {title:'III. Đảng Cộng sản Việt Nam vận dụng trong thời kỳ đổi mới',marks:'1,0 điểm',points:[
        'Từ Đại hội VI (1986), Đảng đổi mới tư duy, khắc phục cơ chế tập trung quan liêu, bao cấp và những quan niệm duy ý chí về QHSX; từng bước xác lập nền kinh tế thị trường định hướng xã hội chủ nghĩa.',
        '1. Phát triển LLSX: đẩy mạnh công nghiệp hóa, hiện đại hóa gắn với kinh tế tri thức; ứng dụng và chuyển giao khoa học – công nghệ; phát triển nguồn nhân lực, nhất là nhân lực chất lượng cao.',
        '2. Đổi mới QHSX: về sở hữu, phát triển nhiều hình thức sở hữu và nhiều thành phần kinh tế; về tổ chức – quản lý, đổi mới cơ chế quản lý, vận hành theo cơ chế thị trường có sự quản lý của Nhà nước; về phân phối, đa dạng hình thức, lấy phân phối theo kết quả lao động và hiệu quả kinh tế làm chủ yếu, kết hợp các hình thức khác và an sinh xã hội.',
        'Khái quát: điều chỉnh QHSX phù hợp với trình độ LLSX thực tế, đồng thời tạo điều kiện để LLSX phát triển.'
      ],keywords:['Đại hội VI – 1986: đổi mới tư duy','Khắc phục tập trung quan liêu, bao cấp và duy ý chí','Phát triển LLSX: công nghiệp hóa – hiện đại hóa / khoa học – công nghệ / nhân lực','Đổi mới QHSX: sở hữu / tổ chức – quản lý / phân phối','Kinh tế thị trường định hướng XHCN','QHSX phù hợp thực tế, thúc đẩy LLSX']}
    ],
    recall:[
      ['LLSX là gì? Gồm hai mặt nào?','LLSX là sự kết hợp giữa người lao động và tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn biến đổi tự nhiên. Hai mặt: kinh tế – xã hội (người lao động) và kinh tế – kỹ thuật (tư liệu sản xuất).'],
      ['Kết cấu của LLSX gồm những gì?','Người lao động và tư liệu sản xuất; tư liệu sản xuất gồm đối tượng lao động và tư liệu lao động; tư liệu lao động gồm công cụ và phương tiện lao động.'],
      ['QHSX là gì?','Là tổng hợp các quan hệ kinh tế – vật chất giữa người với người trong quá trình sản xuất vật chất.'],
      ['Ba mặt của QHSX là gì? Mặt nào quyết định nhất?','Quan hệ sở hữu tư liệu sản xuất; quan hệ tổ chức và quản lý sản xuất; quan hệ phân phối sản phẩm. Quan hệ sở hữu giữ vai trò quyết định nhất.'],
      ['Trình độ phát triển của LLSX thể hiện ở những mặt nào?','Trình độ công cụ lao động; tri thức, kỹ năng, kinh nghiệm và trí lực người lao động; phân công lao động xã hội; ứng dụng khoa học – công nghệ; tổ chức và quy mô sản xuất.'],
      ['LLSX và QHSX có quan hệ thế nào trong phương thức sản xuất?','Là hai mặt thống nhất, tác động qua lại; LLSX quyết định QHSX, QHSX tác động trở lại LLSX.'],
      ['Vì sao nói LLSX quyết định QHSX?','LLSX là nội dung vật chất, năng động; QHSX là hình thức xã hội, ổn định tương đối. LLSX phát triển làm QHSX cũ trở nên không phù hợp và đòi hỏi QHSX mới.'],
      ['Khi nào QHSX trở thành xiềng xích kìm hãm LLSX?','Khi LLSX đã phát triển nhưng QHSX không còn phù hợp; QHSX cũ từ chỗ thúc đẩy chuyển thành lực cản.'],
      ['QHSX tác động trở lại LLSX theo hai chiều nào?','Phù hợp thì thúc đẩy LLSX; không phù hợp, dù lạc hậu hay vượt trước giả tạo, thì kìm hãm LLSX và triệt tiêu động lực sản xuất.'],
      ['Đảng bắt đầu công cuộc đổi mới vào mốc nào và đổi mới tư duy gì?','Đại hội VI năm 1986; khắc phục cơ chế tập trung quan liêu, bao cấp và quan niệm duy ý chí, từng bước phát triển kinh tế thị trường định hướng XHCN.'],
      ['Đảng phát triển LLSX trong thời kỳ đổi mới bằng những hướng nào?','Công nghiệp hóa, hiện đại hóa gắn với kinh tế tri thức; ứng dụng khoa học – công nghệ; phát triển nguồn nhân lực chất lượng cao.'],
      ['Đảng đổi mới QHSX trên ba mặt nào?','Sở hữu: nhiều hình thức sở hữu, nhiều thành phần kinh tế. Tổ chức – quản lý: đổi mới cơ chế quản lý, vận hành theo cơ chế thị trường có quản lý của Nhà nước. Phân phối: đa dạng hình thức, lấy theo lao động và hiệu quả kinh tế làm chủ yếu, kết hợp các hình thức khác và an sinh xã hội.'],
      ['Tóm tắt nguyên tắc vận dụng quy luật trong đổi mới?','Điều chỉnh QHSX phù hợp với trình độ phát triển thực tế của LLSX, đồng thời tạo điều kiện thúc đẩy LLSX phát triển.']
    ],
    links:['Câu 11, 12 và 13: cùng sử dụng nền tảng khái niệm và kết cấu LLSX. Câu 14 mở rộng sang quan hệ giữa LLSX và QHSX, cùng sự vận dụng trong thời kỳ đổi mới; là câu độc lập, không phải câu con của các câu trước.']
  }
  ,
  {
    id:15,chapterId:'ch3',partId:'ch3-main',includedQuestionIds:[16,17],marks:6,
    title:'Phân tích mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội. Đảng Cộng sản Việt Nam đã vận dụng mối quan hệ này như thế nào trong thời kỳ đổi mới?',
    short:'Tồn tại xã hội và ý thức xã hội',
    structure:['Khái niệm tồn tại xã hội và các yếu tố (0,75đ)','Khái niệm và kết cấu ý thức xã hội (0,75đ)','Tồn tại xã hội quyết định ý thức xã hội (1,0đ)','Tính độc lập tương đối của ý thức xã hội (3,0đ)','Đảng vận dụng trong thời kỳ đổi mới (0,5đ)'],
    sections:[
      {title:'I. Khái niệm tồn tại xã hội và ý thức xã hội',marks:'1,5 điểm',points:[
        'Tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội.',
        'Các yếu tố cơ bản: phương thức sản xuất vật chất (gồm LLSX và QHSX), điều kiện tự nhiên và hoàn cảnh địa lý, dân số và mật độ dân số. Trong đó, phương thức sản xuất vật chất là yếu tố cơ bản nhất, giữ vai trò quyết định.',
        'Ý thức xã hội là phương diện sinh hoạt tinh thần của đời sống xã hội, gồm quan điểm, tư tưởng, tình cảm, tâm trạng, truyền thống... của cộng đồng; nảy sinh từ và phản ánh tồn tại xã hội trong những giai đoạn lịch sử nhất định.',
        'Kết cấu ý thức xã hội theo trình độ phản ánh: ý thức xã hội thông thường và ý thức lý luận.',
        'Theo tính tự giác, tự phát: tâm lý xã hội (tình cảm, tâm trạng, thói quen nảy sinh tự phát) và hệ tư tưởng (hệ thống quan điểm được khái quát thành lý luận).',
        'Theo lĩnh vực phản ánh, có các hình thái: ý thức chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, khoa học và triết học.'
      ],keywords:['Tồn tại xã hội = sinh hoạt vật chất + điều kiện vật chất','Yếu tố: phương thức sản xuất / tự nhiên – địa lý / dân số','Phương thức sản xuất: cơ bản nhất, quyết định','Ý thức xã hội = đời sống tinh thần, nảy sinh từ và phản ánh tồn tại xã hội','Trình độ: thông thường / lý luận','Tự giác – tự phát: tâm lý xã hội / hệ tư tưởng','Hình thái: chính trị / pháp quyền / đạo đức / tôn giáo / nghệ thuật / khoa học / triết học']},
      {title:'II. Mối quan hệ biện chứng giữa tồn tại xã hội và ý thức xã hội',marks:'4,0 điểm',points:[
        'Tồn tại xã hội quyết định ý thức xã hội, đồng thời ý thức xã hội có tính độc lập tương đối và tác động trở lại tồn tại xã hội.',
        '1. Tồn tại xã hội quyết định ý thức xã hội (3 ý):',
        'Thứ nhất, tồn tại xã hội là nguồn gốc và cơ sở hình thành, phát triển của ý thức xã hội; ý thức xã hội nảy sinh từ và phụ thuộc vào tồn tại xã hội.',
        'Thứ hai, tồn tại xã hội là cái được phản ánh, ý thức xã hội là cái phản ánh; nội dung và hình thức của ý thức xã hội do tồn tại xã hội quy định trong từng giai đoạn lịch sử.',
        'Thứ ba, khi tồn tại xã hội thay đổi, đặc biệt là phương thức sản xuất vật chất, thì sớm hay muộn ý thức xã hội cũng thay đổi theo.',
        '2. Tính độc lập tương đối của ý thức xã hội (5 ý):',
        'Thứ nhất, ý thức xã hội thường lạc hậu hơn tồn tại xã hội: do tồn tại xã hội biến đổi nhanh; do sức mạnh của thói quen, tập quán, truyền thống bảo thủ và sự níu kéo lợi ích của các giai cấp lạc hậu.',
        'Thứ hai, ý thức xã hội có thể vượt trước tồn tại xã hội: tư tưởng khoa học tiên tiến và lý luận cách mạng có thể dự báo tương lai, đi trước và chỉ đạo hoạt động thực tiễn trong những điều kiện nhất định.',
        'Thứ ba, ý thức xã hội có tính kế thừa: đời sống tinh thần thời đại sau tiếp thu những tiền đề tư tưởng, văn hóa của các giai đoạn trước.',
        'Thứ tư, các hình thái ý thức xã hội tác động qua lại: chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, khoa học, triết học phản ánh các mặt khác nhau của tồn tại xã hội nhưng cũng xâm nhập, thúc đẩy hoặc kìm hãm lẫn nhau.',
        'Thứ năm, ý thức xã hội tác động trở lại tồn tại xã hội: tư tưởng tiến bộ, phản ánh đúng đắn có thể thúc đẩy xã hội; tư tưởng lạc hậu, sai lệch có thể cản trở sự phát triển.'
      ],keywords:['Tồn tại xã hội quyết định; ý thức xã hội độc lập tương đối, tác động trở lại','Quyết định: nguồn gốc – cơ sở / nội dung phản ánh / biến đổi sớm muộn','Độc lập tương đối: lạc hậu / vượt trước / kế thừa / tác động qua lại giữa các hình thái / tác động trở lại','Tiến bộ → thúc đẩy; lạc hậu, sai lệch → cản trở']},
      {title:'III. Đảng Cộng sản Việt Nam vận dụng trong thời kỳ đổi mới',marks:'0,5 điểm',points:[
        'Đảng kết hợp đổi mới, cải tạo tồn tại xã hội với xây dựng đời sống tinh thần xã hội.',
        'Về tồn tại xã hội: xác định phát triển kinh tế là trung tâm; đẩy mạnh công nghiệp hóa, hiện đại hóa, đổi mới phương thức sản xuất và nâng cao đời sống vật chất của nhân dân.',
        'Về ý thức xã hội: phát triển giáo dục – đào tạo, khoa học – công nghệ, văn hóa; nâng cao trí tuệ và đạo đức; hoàn thiện hệ thống pháp quyền; khơi dậy lòng yêu nước, ý chí tự cường và phát huy nhân tố con người.',
        'Khái quát: vừa xây dựng cơ sở vật chất của xã hội, vừa phát huy vai trò tích cực của đời sống tinh thần đối với sự phát triển.'
      ],keywords:['Đổi mới toàn diện: vật chất + tinh thần','Tồn tại xã hội: kinh tế là trung tâm / công nghiệp hóa – hiện đại hóa / nâng cao đời sống','Ý thức xã hội: giáo dục / khoa học – công nghệ / văn hóa / pháp quyền / yêu nước / nhân tố con người']}
    ],
    recall:[
      ['Tồn tại xã hội là gì?','Là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội.'],
      ['Ba nhóm yếu tố cơ bản của tồn tại xã hội?','Phương thức sản xuất vật chất; điều kiện tự nhiên và hoàn cảnh địa lý; dân số và mật độ dân số. Phương thức sản xuất vật chất là yếu tố cơ bản nhất, giữ vai trò quyết định.'],
      ['Ý thức xã hội là gì?','Là phương diện sinh hoạt tinh thần của đời sống xã hội, gồm quan điểm, tư tưởng, tình cảm, tâm trạng, truyền thống... của cộng đồng; nảy sinh từ và phản ánh tồn tại xã hội.'],
      ['Kết cấu ý thức xã hội theo trình độ phản ánh?','Ý thức xã hội thông thường và ý thức lý luận.'],
      ['Kết cấu theo tính tự giác, tự phát?','Tâm lý xã hội (tình cảm, tâm trạng, thói quen tự phát) và hệ tư tưởng (hệ thống quan điểm được khái quát thành lý luận).'],
      ['Kể các hình thái ý thức xã hội?','Chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, khoa học và triết học.'],
      ['Mối quan hệ khái quát giữa tồn tại xã hội và ý thức xã hội?','Tồn tại xã hội quyết định ý thức xã hội; ý thức xã hội có tính độc lập tương đối và tác động trở lại tồn tại xã hội.'],
      ['Ba biểu hiện của vai trò quyết định của tồn tại xã hội?','Là nguồn gốc và cơ sở của ý thức xã hội; quy định nội dung phản ánh; khi tồn tại xã hội thay đổi thì sớm muộn ý thức xã hội cũng thay đổi.'],
      ['Vì sao ý thức xã hội thường lạc hậu hơn tồn tại xã hội?','Do tồn tại xã hội biến đổi nhanh; do sức mạnh thói quen, tập quán, truyền thống bảo thủ và sự níu kéo lợi ích của các giai cấp lạc hậu.'],
      ['Ý thức xã hội có thể vượt trước tồn tại xã hội như thế nào?','Tư tưởng khoa học tiên tiến và lý luận cách mạng có thể dự báo tương lai, đi trước và chỉ đạo thực tiễn trong những điều kiện nhất định.'],
      ['Tính kế thừa của ý thức xã hội là gì?','Đời sống tinh thần thời đại sau tiếp thu những tiền đề tư tưởng và văn hóa của các giai đoạn lịch sử trước.'],
      ['Các hình thái ý thức xã hội tác động qua lại ra sao?','Chúng phản ánh các mặt khác nhau của tồn tại xã hội nhưng xâm nhập, tác động, thúc đẩy hoặc kìm hãm lẫn nhau.'],
      ['Ý thức xã hội tác động trở lại tồn tại xã hội theo hai hướng nào?','Ý thức tiến bộ, phản ánh đúng đắn có thể thúc đẩy; ý thức lạc hậu, sai lệch có thể cản trở sự phát triển.'],
      ['Đảng vận dụng mối quan hệ này trong đổi mới như thế nào?','Kết hợp phát triển cơ sở vật chất, kinh tế, công nghiệp hóa – hiện đại hóa với phát triển giáo dục, khoa học – công nghệ, văn hóa, pháp quyền, đạo đức và nhân tố con người.']
    ],
    links:['Câu 14: cùng thuộc Chương 3 và cùng bàn về các quan hệ trong chủ nghĩa duy vật lịch sử, nhưng Câu 15 nghiên cứu quan hệ tồn tại xã hội – ý thức xã hội, không phải câu con của Câu 14.','Câu 6 và 9: có liên hệ ở vai trò của thực tiễn, đời sống vật chất và nhận thức, nhưng nội dung lý luận khác nhau.']
  }
  ,
  {
    id:16,chapterId:'ch3',partId:'ch3-main',parentId:15,marks:4,
    title:'Tại sao ý thức xã hội thường lạc hậu hơn so với tồn tại xã hội? Cho ví dụ chứng minh.',
    short:'Vì sao ý thức xã hội thường lạc hậu?',
    structure:['Khái niệm tồn tại xã hội và ý thức xã hội (1,0đ)','Ba nguyên nhân ý thức xã hội thường lạc hậu (1,5đ)','Ví dụ chứng minh (1,5đ)'],
    sections:[
      {title:'I. Khái niệm tồn tại xã hội và ý thức xã hội',marks:'1,0 điểm',points:[
        'Tồn tại xã hội: toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội; gồm phương thức sản xuất vật chất (quyết định nhất), điều kiện tự nhiên – hoàn cảnh địa lý, dân số – mật độ dân số.',
        'Ý thức xã hội: phương diện sinh hoạt tinh thần của đời sống xã hội, gồm quan điểm, tư tưởng, tình cảm, tâm trạng, truyền thống... của cộng đồng; nảy sinh từ và phản ánh tồn tại xã hội.'
      ],keywords:['Tồn tại xã hội = sinh hoạt vật chất + điều kiện vật chất','3 yếu tố: phương thức sản xuất / tự nhiên – địa lý / dân số','Ý thức xã hội = đời sống tinh thần, nảy sinh từ và phản ánh tồn tại xã hội']},
      {title:'II. Vì sao ý thức xã hội thường lạc hậu hơn?',marks:'1,5 điểm',points:[
        'Khái quát: xã hội cũ có thể đã mất đi lâu nhưng ý thức do xã hội ấy sản sinh vẫn tiếp tục tồn tại.',
        '1. Tồn tại xã hội biến đổi nhanh hơn khả năng phản ánh của ý thức xã hội: thực tiễn, nhất là sự phát triển của lực lượng sản xuất và phương thức sản xuất, làm điều kiện vật chất thay đổi nhanh; ý thức là cái phản ánh nên thường thay đổi chậm hơn.',
        '2. Sức mạnh của thói quen, tập quán, truyền thống: được hình thành và ăn sâu qua nhiều thế hệ, có tính bền vững, bảo thủ; điều kiện mới xuất hiện nhưng nếp nghĩ và tập quán cũ không mất đi ngay.',
        '3. Gắn với lợi ích của các giai cấp, tập đoàn xã hội lạc hậu: những lực lượng này có thể níu kéo tư tưởng, tàn dư cũ để bảo vệ lợi ích riêng và chống lại lực lượng tiến bộ.'
      ],keywords:['Tồn tại xã hội đổi nhanh → ý thức phản ánh chậm','Thói quen / tập quán / truyền thống → bền vững, bảo thủ','Lợi ích giai cấp, tập đoàn lạc hậu → níu kéo tư tưởng cũ']},
      {title:'III. Ví dụ chứng minh',marks:'1,5 điểm',points:[
        '1. Tư tưởng trọng nam khinh nữ: điều kiện kinh tế – xã hội và pháp luật hiện đại ngày càng khẳng định bình đẳng giới, nhưng ở một số nơi vẫn còn quan niệm phải có con trai nối dõi hoặc duy trì hủ tục cưới hỏi, ma chay tốn kém. Nếp nghĩ cũ tồn tại dai dẳng dù điều kiện xã hội đã thay đổi.',
        '2. Tiếp nhận công nghệ mới: máy móc tự động hóa, phần mềm quản lý và AI ngày càng phổ biến trong sản xuất; tuy nhiên, một bộ phận người lao động hoặc tiểu thương vẫn quen cách làm thủ công, ngại cập nhật và thay đổi phương thức làm việc. Thói quen cũ khiến việc thích ứng với điều kiện sản xuất mới chậm hơn.'
      ],keywords:['Trọng nam khinh nữ / tư tưởng phải có con trai / hủ tục','Công nghệ mới phát triển nhưng thói quen làm việc cũ còn dai dẳng','Ví dụ phải chỉ ra: điều kiện vật chất đã đổi, quan niệm / thói quen chưa đổi kịp']}
    ],
    recall:[
      ['Tồn tại xã hội gồm những yếu tố cơ bản nào?','Phương thức sản xuất vật chất (quyết định nhất); điều kiện tự nhiên – hoàn cảnh địa lý; dân số – mật độ dân số.'],
      ['Ý thức xã hội là gì?','Là phương diện sinh hoạt tinh thần của đời sống xã hội, gồm quan điểm, tư tưởng, tình cảm, tâm trạng, truyền thống...; nảy sinh từ và phản ánh tồn tại xã hội.'],
      ['Khái quát tính lạc hậu tương đối của ý thức xã hội?','Tồn tại xã hội có thể đã thay đổi hoặc xã hội cũ đã mất đi, nhưng những quan niệm do nó sản sinh vẫn tiếp tục tồn tại.'],
      ['Ba nguyên nhân khiến ý thức xã hội thường lạc hậu?','Tồn tại xã hội biến đổi nhanh hơn khả năng phản ánh; thói quen, tập quán, truyền thống có sức bền và tính bảo thủ; các giai cấp, tập đoàn lạc hậu níu kéo tư tưởng cũ vì lợi ích riêng.'],
      ['Ví dụ về tư tưởng trọng nam khinh nữ chứng minh điều gì?','Dù điều kiện kinh tế – xã hội và pháp luật đã thay đổi theo hướng bình đẳng giới, một số quan niệm cũ như phải có con trai nối dõi vẫn tồn tại dai dẳng.'],
      ['Ví dụ về việc tiếp nhận công nghệ mới chứng minh điều gì?','Công nghệ và phương thức sản xuất đã đổi mới nhưng thói quen làm việc cũ, tâm lý ngại thay đổi vẫn có thể tồn tại, khiến con người thích ứng chậm.'],
      ['Công thức phân tích một ví dụ về tính lạc hậu?','Nêu điều kiện tồn tại xã hội đã thay đổi → chỉ ra quan niệm / thói quen cũ còn tồn tại → kết luận ý thức xã hội thay đổi chậm hơn.']
    ],
    links:['Câu 15: Câu 16 là câu hỏi thành phần về biểu hiện “ý thức xã hội thường lạc hậu hơn tồn tại xã hội”, vốn nằm trong phần tính độc lập tương đối của ý thức xã hội ở Câu 15. Khi ôn Câu 15, phần kiến thức Câu 16 được gộp vào; Câu 16 vẫn có thể mở riêng để luyện đúng đề thi.']
  }


  ,
  {
    id:17,chapterId:'ch3',partId:'ch3-main',parentId:15,marks:4,
    title:'Tính vượt trước của ý thức xã hội so với tồn tại xã hội? Ý nghĩa của nó trong việc xây dựng đời sống tinh thần ở Việt Nam hiện nay?',
    short:'Tính vượt trước của ý thức xã hội',
    structure:['Khái niệm tồn tại xã hội, ý thức xã hội và kết cấu ý thức xã hội (1,0đ)','Biểu hiện và điều kiện của tính vượt trước (2,0đ)','Ý nghĩa trong xây dựng đời sống tinh thần ở Việt Nam hiện nay (1,0đ)'],
    sections:[
      {title:'I. Khái niệm và kết cấu',marks:'1,0 điểm',points:[
        'Tồn tại xã hội: toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội; gồm phương thức sản xuất vật chất (quyết định nhất), điều kiện tự nhiên – hoàn cảnh địa lý, dân số – mật độ dân số.',
        'Ý thức xã hội: phương diện sinh hoạt tinh thần của đời sống xã hội, nảy sinh từ và phản ánh tồn tại xã hội trong những giai đoạn lịch sử nhất định.',
        'Theo trình độ phản ánh: ý thức xã hội thông thường và ý thức lý luận.',
        'Theo tính tự giác, tự phát: tâm lý xã hội và hệ tư tưởng.',
        'Theo lĩnh vực phản ánh: ý thức chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, khoa học và triết học.'
      ],keywords:['Tồn tại xã hội = sinh hoạt vật chất + điều kiện vật chất','Ý thức xã hội = đời sống tinh thần, nảy sinh từ và phản ánh tồn tại xã hội','Trình độ: thông thường / lý luận','Tự giác – tự phát: tâm lý xã hội / hệ tư tưởng','Hình thái: chính trị / pháp quyền / đạo đức / tôn giáo / nghệ thuật / khoa học / triết học']},
      {title:'II. Tính vượt trước của ý thức xã hội',marks:'2,0 điểm',points:[
        'Khái quát: trong những điều kiện nhất định, ý thức xã hội, đặc biệt là tư tưởng khoa học tiên tiến, có thể phản ánh và dự báo những xu hướng phát triển chưa biểu hiện đầy đủ trong tồn tại xã hội hiện tại.',
        '1. Khả năng dự báo và chỉ đạo thực tiễn: tư tưởng khoa học, dự báo và giả thuyết khoa học có thể đi trước, dự báo tương lai; đồng thời tổ chức, định hướng và chỉ đạo hoạt động thực tiễn.',
        'Ví dụ: học thuyết Mác – Lênin ra đời từ giữa thế kỷ XIX, khi chủ nghĩa tư bản đang phát triển mạnh, đã dự báo xu hướng vận động của chủ nghĩa tư bản và sự xuất hiện của hình thái kinh tế – xã hội cộng sản chủ nghĩa; trở thành cơ sở tư tưởng định hướng phong trào công nhân và cách mạng xã hội.',
        '2. Điều kiện để sự vượt trước có hiệu quả: tư tưởng phải phản ánh đúng những mối liên hệ bản chất, tất yếu, khách quan của tồn tại xã hội. Nếu tách rời thực tiễn, mang tính ảo tưởng hoặc duy ý chí thì sẽ trở thành chủ quan, viển vông và cản trở phát triển.',
        '3. Nguyên nhân: ý thức xã hội có tính độc lập tương đối và khả năng sáng tạo trong quá trình phản ánh tồn tại xã hội.'
      ],keywords:['Tư tưởng khoa học tiên tiến → dự báo tương lai','Dự báo → tổ chức / định hướng / chỉ đạo thực tiễn','Điều kiện: phản ánh đúng bản chất – tất yếu – khách quan','Tách thực tiễn, duy ý chí → ảo tưởng, cản trở','Nguyên nhân: độc lập tương đối + tính sáng tạo']},
      {title:'III. Ý nghĩa trong xây dựng đời sống tinh thần ở Việt Nam hiện nay',marks:'1,0 điểm',points:[
        'Phát huy nhân tố con người, tính năng động, sáng tạo và tích cực của ý thức xã hội trong hoạt động thực tiễn.',
        'Đảng chủ trương phát huy nguồn lực con người làm yếu tố cơ bản cho phát triển bền vững; khơi dậy lòng yêu nước, ý chí quật cường, tài trí và sức sáng tạo để xây dựng, bảo vệ Tổ quốc.',
        'Khắc phục tư tưởng bảo thủ, trì trệ, thụ động, tiêu cực, thiếu sáng tạo.',
        'Chủ động đi trước mở đường về tư tưởng, lý luận và khoa học để định hướng, dẫn dắt sự phát triển kinh tế – xã hội.'
      ],keywords:['Phát huy con người + năng động sáng tạo','Nguồn lực con người → phát triển bền vững','Khơi dậy yêu nước / ý chí / tài trí / sáng tạo','Khắc phục bảo thủ / trì trệ / thụ động','Tư tưởng – lý luận – khoa học đi trước mở đường']}
    ],
    recall:[
      ['Tồn tại xã hội và ý thức xã hội được hiểu thế nào?','Tồn tại xã hội là toàn bộ sinh hoạt vật chất và điều kiện sinh hoạt vật chất. Ý thức xã hội là phương diện sinh hoạt tinh thần, nảy sinh từ và phản ánh tồn tại xã hội.'],
      ['Kết cấu ý thức xã hội theo ba căn cứ?','Theo trình độ: thông thường / lý luận. Theo tính tự giác – tự phát: tâm lý xã hội / hệ tư tưởng. Theo lĩnh vực: chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, khoa học, triết học.'],
      ['Tính vượt trước của ý thức xã hội là gì?','Trong điều kiện nhất định, nhất là qua tư tưởng khoa học tiên tiến, ý thức xã hội có thể dự báo xu hướng phát triển chưa biểu hiện đầy đủ trong tồn tại xã hội hiện tại.'],
      ['Tính vượt trước thể hiện qua khả năng nào?','Dự báo tương lai; tổ chức, định hướng và chỉ đạo hoạt động thực tiễn.'],
      ['Điều kiện để tư tưởng vượt trước có tác dụng tích cực?','Phải phản ánh đúng những mối liên hệ bản chất, tất yếu, khách quan của tồn tại xã hội; không tách rời thực tiễn hay rơi vào duy ý chí.'],
      ['Nguyên nhân nào tạo nên khả năng vượt trước?','Ý thức xã hội có tính độc lập tương đối và khả năng sáng tạo trong quá trình phản ánh tồn tại xã hội.'],
      ['Ví dụ học thuyết Mác – Lênin minh họa tính vượt trước ra sao?','Ra đời giữa thế kỷ XIX khi chủ nghĩa tư bản đang phát triển, học thuyết dự báo xu hướng vận động xã hội và trở thành cơ sở tư tưởng định hướng phong trào công nhân, cách mạng xã hội.'],
      ['Ba ý nghĩa trong xây dựng đời sống tinh thần Việt Nam hiện nay?','Phát huy nhân tố con người và sáng tạo; khơi dậy lòng yêu nước, ý chí, tài trí; khắc phục bảo thủ, trì trệ, thụ động và chủ động đi trước bằng tư tưởng, lý luận, khoa học.']
    ],
    links:['Câu 15: Câu 17 khai triển biểu hiện “ý thức xã hội có thể vượt trước tồn tại xã hội” trong phần tính độc lập tương đối. Khi ôn Câu 15, nội dung Câu 17 được gộp vào; Câu 17 vẫn có thể mở riêng để luyện đúng đề thi.','Câu 16: hai câu đều là câu hỏi thành phần thuộc phần tính độc lập tương đối của ý thức xã hội ở Câu 15, nhưng khai triển hai biểu hiện khác nhau: lạc hậu và vượt trước.']
  }

];