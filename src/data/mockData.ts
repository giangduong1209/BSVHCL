export interface SongData {
  title: string;
  slug: string;
  category: string;
  description: string;
  history: string;
  rhythmStructure: string;
  instruments: string[];
  audioUrl: string;
  vocalUrl?: string;
  lyrics: string;
}

export interface PlayData {
  title: string;
  slug: string;
  genre: string;
  summary: string;
  author: string;
  year: number;
  videoUrl: string;
  coverUrl: string;
  songsUsed: string[]; // slugs of songs
  characters: { name: string; roleInPlay: string }[];
}

export interface CharacterData {
  name: string;
  slug: string;
  role: string;
  birthYear: number;
  deathYear?: number;
  avatarUrl: string;
  biography: string;
  timelineEvents: { year: number; event: string }[];
}

export const mockSongs: SongData[] = [
  // 3 Nam
  {
    title: "Nam Xuân",
    slug: "nam-xuan",
    category: "Nam",
    description: "Một trong ba bài Nam cốt lõi, mang tính chất thanh thoát, trang nghiêm, hòa nhã.",
    history: "Xuất xứ từ nhạc lễ Nam Bộ, được định hình và đưa vào sân khấu Cải lương từ những ngày đầu lập ban. Thường dùng trong các cảnh thanh nhàn, cầu nguyện, hoặc đối thoại giữa những người tri kỷ trong khung cảnh yên bình.",
    rhythmStructure: "Nhịp đôi (Nhịp 2), gồm 8 hoặc 12 câu, giai điệu uyển chuyển tao nhã.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Đờn Tỳ Bà", "Sáo trúc"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    vocalUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    lyrics: "Trời xuân quang đãng... gió đưa hương trần lan tỏa...\nCúc mai tươi cười đón nắng ban mai...\nLòng nhân thế chan hòa tình bằng hữu...\nKính dâng hương trầm nguyện quốc thái dân an..."
  },
  {
    title: "Nam Ai",
    slug: "nam-ai",
    category: "Nam",
    description: "Điệu nhạc mang âm hưởng u buồn, bi ai, diễn tả sự ly biệt, đau thương sâu lắng.",
    history: "Là điệu ca buồn cổ điển, gắn liền với tâm trạng u sầu của con người trước nghịch cảnh. Trong tuồng Cải lương, Nam Ai thường được ngân lên khi nhân vật lâm vào cảnh chia lìa, tang tóc hoặc ôm nỗi u uất khôn nguôi.",
    rhythmStructure: "Nhịp 8 hoặc nhịp đôi gõ nhịp lơi, âm điệu trầm buồn thổn thức.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Guitar phím lõm", "Cò"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    vocalUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    lyrics: "Nỗi đau chia lìa... lệ tuôn sầu bi biệt...\nNhìn dòng nước trôi lòng đau nhói lòng...\nNgười đi viễn xứ biết phương nào...\nĐèn khuya hiu hắt bóng cô đơn lẻ loi..."
  },
  {
    title: "Nam Đảo",
    slug: "nam-dao",
    category: "Nam",
    description: "Bài bản mang giai điệu mạnh mẽ, oai hùng, thúc giục hoặc giận dữ.",
    history: "Còn gọi là Đảo Ngũ Cung, xuất phát từ nhạc võ nghệ thuật truyền thống. Thường được sử dụng trong các phân cảnh chiến trận, lời thề độc lập, hoặc các quyết định mang tính lịch sử đầy quả cảm của các vị anh hùng dũng tướng.",
    rhythmStructure: "Nhịp đôi dồn dập, tiết tấu mạnh mẽ, dứt khoát.",
    instruments: ["Đờn Kìm", "Đờn Sến", "Trống trận", "Guitar phím lõm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    vocalUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    lyrics: "Chí anh hùng quyết vì non sông...\nMáu đào xông pha gian nguy sá gì...\nGươm thiêng vung giữa trời căm phẫn...\nQuét sạch ngoại xâm cứu sơn hà nguy nan..."
  },

  // 6 Bắc
  {
    title: "Lưu Thủy",
    slug: "luu-thuy",
    category: "Bắc",
    description: "Bài Bắc tiêu biểu, mô phỏng tiếng nước chảy êm đềm, mang không khí tươi vui, thanh thản.",
    history: "Là bài bản khởi đầu trong dàn nhạc ngũ âm và nhạc tài tử. Trong cải lương, Lưu Thủy được dùng trong các phân cảnh vui tươi, hội ngộ, lễ hội hoặc biểu lộ tâm trạng hân hoan nhẹ nhàng.",
    rhythmStructure: "Nhịp đôi (Nhịp 2), tiết tấu đều đặn trôi chảy.",
    instruments: ["Đờn Tranh", "Đờn Kìm", "Đờn Tỳ Bà", "Sáo"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    lyrics: "Nước xuôi dòng... hoa cười đón gió xuân...\nKhắp thôn trang rộn rã tiếng cười vui...\nTình non nước thắm thiết duyên quê hương..."
  },
  {
    title: "Kim Tiền",
    slug: "kim-tien",
    category: "Bắc",
    description: "Bài bản vui tươi, rộn ràng, tượng trưng cho sự sung túc và phát đạt.",
    history: "Thường dùng làm nhạc dạo đầu hoặc nhạc đệm cho những cảnh vui chơi, chúc tụng, cưới hỏi đầm ấm sum vầy.",
    rhythmStructure: "Nhịp đôi, tiết tấu nhanh trung bình, tươi sáng.",
    instruments: ["Đờn Tranh", "Đờn Kìm", "Guitar phím lõm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    lyrics: "Chúc mừng gia chủ... tấn tài tấn lộc...\nXuân sang phú quý cát tường an khang...\nNhà nhà chung vui tiếng đàn reo vang..."
  },
  {
    title: "Xuân Phong",
    slug: "xuan-phong",
    category: "Bắc",
    description: "Gió xuân mát lành, mang giai điệu vui tươi, phơi phới sức sống mới.",
    history: "Được soạn thảo để mô tả khí thế mùa xuân tràn trề nhựa sống. Thường diễn tả tâm trạng lạc quan của người nông dân trước mùa vụ bội thu, tình yêu đôi lứa chớm nở.",
    rhythmStructure: "Nhịp đôi, tiết tấu rộn rã nhẹ nhàng.",
    instruments: ["Đờn Tranh", "Sáo trúc", "Đờn Kìm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    lyrics: "Gió xuân thổi nhẹ... cành đào khoe sắc hương...\nTình quê hương chan chứa ngàn muôn ý thơ...\nMùa màng bội thu lúa thơm ngập tràn..."
  },
  {
    title: "Long Hổ",
    slug: "long-ho",
    category: "Bắc",
    description: "Rồng cuộn hổ gầm, tiết tấu mạnh mẽ, dứt khoát thể hiện sự tôn nghiêm.",
    history: "Gốc nhạc triều đình cổ xưa. Dùng trong cảnh triều đình khai hội, các vị vương hầu bái yết, hoặc các nghi lễ uy nghiêm trang trọng.",
    rhythmStructure: "Nhịp đôi dồn dập oai vệ.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Trống cái"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    lyrics: "Sơn hà xã tắc bừng sáng hào quang...\nVua tôi đồng lòng giữ yên bờ cõi...\nUy nghi điện ngọc rực rỡ vàng son..."
  },
  {
    title: "Tây Thi",
    slug: "tay-thi",
    category: "Bắc",
    description: "Giai điệu thanh cao, trong sáng, miêu tả vẻ đẹp thuần khiết mỹ miều.",
    history: "Lấy cảm hứng từ nhân vật Tây Thi, bài bản diễn tả vẻ đẹp nhu mì nhưng sắc sảo của người thiếu nữ hoặc phong cảnh thiên nhiên tú lệ thơ mộng.",
    rhythmStructure: "Nhịp 2 hoặc nhịp 4, uyển chuyển tinh tế.",
    instruments: ["Đờn Tranh", "Sáo trúc", "Đờn Tỳ Bà"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    lyrics: "Nước trong xanh... bóng nguyệt soi dòng sông dài...\nTóc mây vương vấn gót hài duyên dáng...\nTình xuân ý thơ ngập tràn muôn lối..."
  },
  {
    title: "Cổ Bản",
    slug: "co-ban",
    category: "Bắc",
    description: "Bản nhạc gốc cổ kính, trang nghiêm, mẫu mực của âm nhạc truyền thống.",
    history: "Là một trong những điệu nhạc nền tảng nhất của âm nhạc thính phòng cổ. Thường dùng trong các cảnh dạy bảo thế hệ sau, đối thoại luân lý gia đình.",
    rhythmStructure: "Nhịp đôi, đi nhịp chậm rãi chính xác.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Đờn Tỳ Bà"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    lyrics: "Lời cha ông ghi khắc... muôn đời chớ quên...\nĐạo làm con hiếu nghĩa vẹn tròn trước sau...\nGia phong giữ gìn sáng danh tổ tiên..."
  },

  // 4 Oán
  {
    title: "Tứ Đại Oán",
    slug: "tu-dai-oan",
    category: "Oán",
    description: "Bài Oán cốt lõi lớn nhất, oai hùng nhưng chất chứa u uất cay đắng khôn nguôi.",
    history: "Sáng tác gắn liền với những biến cố đau thương của lịch sử dân tộc. Thường dùng trong các cảnh tráng sĩ ra đi không hẹn ngày về, nỗi oan khuất thấu trời xanh hoặc bi kịch mất nước nhà tan.",
    rhythmStructure: "Nhịp 4 hoặc nhịp 8 cay đắng nghẹn ngào.",
    instruments: ["Đờn Kìm", "Guitar phím lõm", "Đờn Cò"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    lyrics: "Trời cao có thấu... nỗi oan khiên này chăng...\nNợ nước thù nhà đè nặng đôi vai gầy...\nMáu rơi căm hờn lòng ta khôn nguôi...\nRa đi quyết tử cứu lấy quê hương..."
  },
  {
    title: "Phụng Hoàng",
    slug: "phung-hoang",
    category: "Oán",
    description: "Buồn bã nhẹ nhàng, sâu lắng, mang sắc thái chiêm nghiệm triết lý và u sầu.",
    history: "Dùng để độc thoại nội tâm của nhân vật, suy ngẫm về sự đời dâu bể, tự oán trách số phận trớ trêu hoặc hoài niệm quá khứ huy hoàng đã mất.",
    rhythmStructure: "Nhịp đôi, nhịp lơi chậm rãi trầm buồn.",
    instruments: ["Đờn Kìm", "Guitar phím lõm", "Sáo"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    lyrics: "Đời trôi thế sự... biết bao thăng trầm gian nan...\nCát bụi cuộc đời hợp rồi lại tan...\nThân ta hao gầy bóng xế chiều hôm...\nNgẫm cuộc đời sao lắm đắng cay ê chề..."
  },
  {
    title: "Giang Nam",
    slug: "giang-nam",
    category: "Oán",
    description: "Nhạc điệu man mác u uất, như sông nước Giang Nam nhuộm màu biệt ly khói sóng.",
    history: "Thường dùng tả cảnh đi thuyền viễn xứ, tiễn biệt khách tha hương nơi biên thùy lạnh lẽo u tối.",
    rhythmStructure: "Nhịp đôi chậm rãi buồn bã.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Đờn Cò"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    lyrics: "Khói sóng mịt mù... sông lạnh chiều hôm tiễn biệt...\nNgười đi vạn dặm biết thuở nào ngộ ngộ...\nLệ rơi thấm sầu chiếc xuồng ba lá xuôi dòng..."
  },
  {
    title: "Phụng Cầu",
    slug: "phung-cau",
    category: "Oán",
    description: "Khát khao mỏi mòn tìm kiếm tri âm, tình cảm thiết tha pha chút oán giận.",
    history: "Dùng trong các cảnh tình cảm dở dang, người con gái nhớ mong người yêu phương xa không tin tức, hoặc nỗi lòng hoài vọng người xưa trong vô vọng.",
    rhythmStructure: "Nhịp đôi thiết tha thổn thức.",
    instruments: ["Đờn Tranh", "Sáo trúc", "Đờn Kìm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    lyrics: "Trông ngóng phương xa... cánh chim bay mỏi mòn...\nTin nhạn nơi nào sao nỡ quên lời thề...\nLòng thiếp sắt son mong đợi ngày sum họp..."
  },

  // 7 Ngự
  {
    title: "Đường Thái Tông",
    slug: "duong-thai-tong",
    category: "Ngự",
    description: "Sang trọng, tôn nghiêm, âm hưởng cung đình xa hoa, trang trọng.",
    history: "Vốn là nhạc cung đình Huế truyền vào Nam Bộ. Dùng trong cảnh vua ngự triều, hoàng gia tổ chức yến tiệc cung đình rực rỡ ánh vàng.",
    rhythmStructure: "Nhịp đôi nghiêm trang, mực thước.",
    instruments: ["Đờn Kìm", "Đờn Tranh", "Đờn Tỳ Bà"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3",
    lyrics: "Hoàng triều hưng thịnh... bá tánh an cư lạc nghiệp...\nĐiện ngọc nguy nga chiếu sáng vinh hoa...\nMuôn phương quy phục mừng đấng minh quân..."
  },
  {
    title: "Chiêu Quân",
    slug: "chieu-quan",
    category: "Ngự",
    description: "Nỗi buồn của nàng Chiêu Quân cống hồ, u uất tiếc thương quê hương đất nước xứ sở.",
    history: "Dùng trong những hoàn cảnh hy sinh vì nghĩa lớn, nhân vật phải rời xa quê hương dấn thân vào nơi hiểm nguy xa lạ cô đơn tịch mịch.",
    rhythmStructure: "Nhịp đôi u sầu, chậm rải đứt ruột.",
    instruments: ["Đờn Cò", "Sáo trúc", "Đờn Tranh"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3",
    lyrics: "Rời xa cố quốc... bước chân đi ngàn trùng dặm xa...\nGió tuyết biên thùy buốt lạnh lòng ta...\nTrông về quê cũ lệ ướt hai hàng..."
  },
  {
    title: "Trường Sa",
    slug: "truong-sa",
    category: "Ngự",
    description: "Nhịp điệu dập dềnh sóng gió, hào hùng nhưng man mác buồn thương chí chí lập thân.",
    history: "Gắn liền với cảnh sóng nước bao la, các chuyến hành quân vượt biển khơi hiểm trở hoặc chí khí kiên cường bảo vệ biển đảo quê hương.",
    rhythmStructure: "Nhịp đôi cuồn cuộn uy nghi.",
    instruments: ["Trống cái", "Đờn Kìm", "Guitar phím lõm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3",
    lyrics: "Sóng nước bao la... trùng trùng đại dương gầm vang...\nThuyền lướt sóng khơi hướng về đảo xa...\nChí trai trung dũng giữ yên biển trời Tổ quốc..."
  },
  {
    title: "Bát Man Tấn Cống",
    slug: "bat-man-tan-cong",
    category: "Ngự",
    description: "Ngoại bang triều cống tôn kính, tiết tấu lạ mắt độc đáo mang sắc thái dã sử.",
    history: "Dùng trong các vở tuồng dã sử xưa, cảnh sứ giả phương xa mang lễ vật cống nạp hoàng đế uy quyền.",
    rhythmStructure: "Nhịp đôi dồn dập, tiết tấu kỳ ảo lạ tai.",
    instruments: ["Đờn Sến", "Sinh tiền", "Đờn Kìm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3",
    lyrics: "Dâng cúng trân bảo... tỏ lòng thành từ vạn dặm xa...\nKính chúc hoàng đế vạn tuế thiên thu...\nChâu báu ngọc ngà ngập tràn sân rồng..."
  },
  {
    title: "Hạ Giang",
    slug: "ha-giang",
    category: "Ngự",
    description: "Giai điệu lững lờ trôi như sông nước hạ nguồn, êm dịu thanh bình mang nét thơ mộng.",
    history: "Dùng mô tả đời sống dân dã yên ấm dọc theo sông Tiền, sông Hậu Nam Bộ ấm no sum vầy.",
    rhythmStructure: "Nhịp đôi thanh thản trôi chảy.",
    instruments: ["Đờn Tranh", "Sáo trúc", "Đờn Kìm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    lyrics: "Sông nước hiền hòa... xuồng ai đưa lối về...\nĐồng lúa chín vàng thơm hương dịu ngọt...\nKhói chiều ấm áp tỏa khắp xóm nghèo yên vui..."
  },
  {
    title: "Vạn Hựu",
    slug: "van-huu",
    category: "Ngự",
    description: "Giai điệu trang nghiêm trầm mặc, chứa đựng triết lý nhân sinh sâu sắc.",
    history: "Thường dùng trong các cảnh đàm đạo đạo lý, các vị thiền sư răn dạy đồ đệ hoặc lúc tĩnh tâm trầm tư giữa thiên nhiên tĩnh lặng tịch mịch.",
    rhythmStructure: "Nhịp đôi chững chạc tĩnh tại.",
    instruments: ["Đờn Kìm", "Sáo trúc"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    lyrics: "Ngộ ra chân lý... bụi trần hóa mây khói trôi...\nTâm sáng như gương tựa dòng suối trong...\nBình thản ung dung đi giữa đất trời..."
  },
  {
    title: "Khương Nữ Hiến Khâu",
    slug: "khuong-nu-hien-khau",
    category: "Ngự",
    description: "Lòng trung trinh của người phụ nữ, tiết tấu uyển chuyển nhưng quả cảm dũng mãnh.",
    history: "Dựa trên tích chuyện xưa về tấm lòng sắt son chung thủy. Thường dùng trong các cảnh người phụ nữ lên án kẻ bạo tàn bảo vệ khí tiết gia phong đạo đức.",
    rhythmStructure: "Nhịp đôi dứt khoát kiên cường.",
    instruments: ["Đờn Tranh", "Đờn Kìm", "Đờn Cò"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    lyrics: "Thân gái dẫu mềm... gan vàng dạ ngọc trinh nguyên...\nQuyết chẳng cúi đầu trước lũ bạo tàn...\nKhí tiết trung trinh sáng ngời vạn thế..."
  },

  // Vọng cổ & Lý
  {
    title: "Vọng Cổ (Nhịp 32)",
    slug: "vong-co-nhip-32",
    category: "Vọng cổ",
    description: "Linh hồn của sân khấu Cải lương, vua của các bài bản, sâu lắng bi tráng thiết tha ngọt ngào.",
    history: "Từ bài Dạ Cổ Hoài Lang của nhạc sư Cao Văn Lầu nhịp đôi năm 1919, qua thời gian được các nghệ nhân phát triển lên nhịp 4, nhịp 8, nhịp 16 rồi nhịp 32 vào khoảng những năm 1950. Đây là điệu ca quyết định sự thành bại của một nghệ sĩ cải lương thực thụ.",
    rhythmStructure: "Nhịp 32 (gồm 6 câu vọng cổ, lấy nhịp song lang ở nhịp thứ 32 của chu kỳ).",
    instruments: ["Guitar phím lõm", "Đờn Kìm", "Đờn Tranh", "Song lang"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    vocalUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    lyrics: "Từ là từ phu tướng... báu kiếm sắc phong lên đàng...\nVào ra luống trông tin nhạn... năm canh mơ màng...\nTrông tin chàng, ôi gan héo ruột đau...\nĐường dầu xa, thiếp nguyện theo chân chàng...\nNguyện cầu bình an, mong ngày sum họp đầm ấm..."
  },
  {
    title: "Lý Chim Quyên",
    slug: "ly",
    category: "Lý",
    description: "Điệu lý dân ca Nam Bộ vui tươi thanh tao mộc mạc, ngọt ngào dễ đi vào lòng người.",
    history: "Bắt nguồn từ các điệu hò, lý dân gian gắn liền với đời sống sông nước miền Tây. Được đưa vào Cải lương để làm dịu bớt không khí căng thẳng bi thương của vở diễn.",
    rhythmStructure: "Nhịp đôi tự do uyển chuyển, tươi vui ấm áp.",
    instruments: ["Đờn Tranh", "Sáo trúc", "Guitar phím lõm"],
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    vocalUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    lyrics: "Chim quyên quầy... ăn trái nhãn lồng...\nLia thia quầy... quen chậu...\nVợ chồng quầy... quen hơi..."
  }
];

export const mockPlays: PlayData[] = [
  {
    title: "Tiếng Trống Mê Linh",
    slug: "tieng-trong-me-linh",
    genre: "Lịch sử/Dã sử",
    summary: "Vở cải lương kinh điển tái hiện cuộc khởi nghĩa Hai Bà Trưng chống lại ách đô hộ của nhà Đông Hán. Đỉnh điểm là phân cảnh bà Trưng Trắc hạ lệnh nổi trống đồng tấn công dù chồng mình là Thi Sách đang bị giặc trói trên giàn hỏa thiêu. Tiếng trống biểu trưng cho ý chí độc lập quật cường của dân tộc ta.",
    author: "Việt Dung - Vĩnh Điền (chuyển thể từ kịch bản của soạn giả Trần Hữu Trang)",
    year: 1977,
    videoUrl: "https://www.youtube.com/embed/p1W-lpx_V08", // trích đoạn hoặc vở diễn mẫu
    coverUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    songsUsed: ["nam-dao", "tu-dai-oan", "vong-co-nhip-32"],
    characters: [
      { name: "Thanh Nga", roleInPlay: "Diễn vai Trưng Trắc (xuất thần)" },
      { name: "Phùng Há", roleInPlay: "Cố vấn nghệ thuật chỉ đạo diễn xuất" }
    ]
  },
  {
    title: "Bên Cầu Dệt Lụa",
    slug: "ben-cau-det-lua",
    genre: "Lịch sử/Dã sử",
    summary: "Vở diễn ca ngợi tình yêu thủy chung son sắt và tấm lòng trượng nghĩa hiếu thảo của Trần Minh 'Khố Chuối' và tiểu thư Quỳnh Nga. Dù trải qua nghèo khó, đỗ đạt vinh hiển rồi bị hàm oan thế sự, tấm lòng nhân nghĩa sắt son của họ vẫn sáng ngời như tấm lụa quê hương tự dệt.",
    author: "Thế Châu",
    year: 1976,
    videoUrl: "https://www.youtube.com/embed/XqC94T7E1k4",
    coverUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    songsUsed: ["nam-xuan", "tay-thi", "vong-co-nhip-32", "ly"],
    characters: [
      { name: "Thanh Nga", roleInPlay: "Diễn vai Quỳnh Nga dệt lụa" },
      { name: "Năm Châu", roleInPlay: "Soạn giả tiền đề chỉ đạo diễn xuất" }
    ]
  },
  {
    title: "Đời Cô Lựu",
    slug: "doi-co-luu",
    genre: "Tâm lý xã hội",
    summary: "Bi kịch gia đình thời phong kiến - thực dân phản ánh số phận cay đắng chịu nhiều oan khuất của người phụ nữ Nam Bộ tên Lựu. Do chồng bị đày biệt xứ oan ức, cô phải cắn răng lấy tên hội đồng gian ác để cứu con, chịu đựng sự ghẻ lạnh chia cách tình mẫu tử đau đớn xót xa tột cùng.",
    author: "Trần Hữu Trang",
    year: 1936,
    videoUrl: "https://www.youtube.com/embed/Tsz5649YqU0",
    coverUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
    songsUsed: ["nam-ai", "phung-hoang", "vong-co-nhip-32"],
    characters: [
      { name: "Phùng Há", roleInPlay: "Diễn vai cô Lựu thời kỳ đầu tiên xuất thần" },
      { name: "Viễn Châu", roleInPlay: "Viết thêm các bản vọng cổ đan xen kinh điển" }
    ]
  }
];

export const mockCharacters: CharacterData[] = [
  {
    name: "Cao Văn Lầu",
    slug: "cao-van-lau",
    role: "Người khai sáng",
    birthYear: 1892,
    deathYear: 1976,
    avatarUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80",
    biography: "Nhạc sĩ Cao Văn Lầu (còn gọi là Sáu Lầu) sinh ra tại Long An và gắn liền cuộc đời với vùng đất Bạc Liêu sông nước. Ông chính là cha đẻ của bản Dạ Cổ Hoài Lang (Đêm nghe tiếng trống nhớ chồng) sáng tác năm 1919 - viên gạch đặt nền móng tiên phong vĩ đại nhất để hình thành nên bản nhạc Vọng Cổ lừng lẫy, xương sống chính của nghệ thuật sân khấu Cải Lương ngày nay.",
    timelineEvents: [
      { year: 1892, event: "Sinh ra tại tỉnh Long An, sau đó gia đình di cư đến Bạc Liêu" },
      { year: 1908, event: "Bắt đầu học nhạc cổ điển với thầy nhạc sư nổi tiếng Lê Tài Khí (Nhạc Khị)" },
      { year: 1919, event: "Sáng tác bản 'Dạ Cổ Hoài Lang' nhịp đôi bất hủ khơi mào cho lịch sử Vọng Cổ" },
      { year: 1976, event: "Tạ thế tại Bạc Liêu, để lại di sản âm nhạc truyền thống đồ sộ quý giá" }
    ]
  },
  {
    name: "Phùng Há",
    slug: "phung-ha",
    role: "Nghệ sĩ",
    birthYear: 1911,
    deathYear: 2009,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    biography: "Nghệ sĩ Nhân dân Phùng Há (tên thật Trương Phụng Hảo) được tôn kính là 'Cây đại thụ', vị tổ nghề sống tổ chức giảng dạy chỉ đạo diễn xuất đào tạo nên hàng loạt thế hệ nghệ sĩ vàng cho sân khấu Cải Lương Nam Bộ. Sở hữu giọng ca thiên phú cùng lối diễn xuất mẫu mực uy nghi sang quý, bà ghi dấu ấn sâu đậm với vai Cô Lựu, An Lộc Sơn... và dành nửa cuối cuộc đời chăm lo cho đời sống các nghệ sĩ nghèo neo đơn qua việc sáng lập Chùa Nghệ Sĩ và Nghĩa trang Nghệ Sĩ tại Gò Vấp.",
    timelineEvents: [
      { year: 1911, event: "Sinh ra tại Mỹ Tho, mang dòng máu lai Việt - Hoa đầy bản sắc" },
      { year: 1926, event: "Bắt đầu tham gia gánh hát Tái Đồng Ban và vụt sáng thành ngôi sao rực rỡ" },
      { year: 1950, event: "Đóng vai trò quan trọng trong việc giảng dạy, mở trường đào tạo nghệ sĩ Cải Lương chính quy" },
      { year: 2009, event: "Tạ thế tại TP. Hồ Chí Minh hưởng thọ 98 tuổi trong sự tiếc thương của hàng triệu khán giả" }
    ]
  },
  {
    name: "Viễn Châu",
    slug: "vien-chau",
    role: "Soạn giả",
    birthYear: 1924,
    deathYear: 2016,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    biography: "Nghệ sĩ Nhân dân - Soạn giả Viễn Châu (tên thật Huỳnh Anh Kiệt, danh cầm đờn tranh nổi tiếng Bảy Bá) là vua sáng tác vọng cổ danh tiếng. Ông là người có công khai sinh ra thể loại 'Tân cổ giao duyên' độc đáo kết hợp nhạc tân thời phương Tây với vọng cổ truyền thống, viết hơn 2000 bản vọng cổ hài hước sâu lắng và hơn 70 vở tuồng cải lương bất hủ nuôi sống hàng chục gánh hát lớn nhỏ.",
    timelineEvents: [
      { year: 1924, event: "Sinh ra trong gia đình danh gia vọng tộc tại Trà Vinh, đam mê âm nhạc cổ truyền từ nhỏ" },
      { year: 1943, event: "Bắt đầu chuyên nghiệp hóa tài nghệ đờn Tranh và đờn Kìm trong các ban nhạc tài tử" },
      { year: 1958, event: "Sáng tạo bản Tân cổ giao duyên đầu tiên gặt hái thành công vang dội chưa từng có" },
      { year: 2016, event: "Qua đời tại TP. Hồ Chí Minh để lại gia sản tân cổ đồ sộ tôn vinh nhạc Việt" }
    ]
  },
  {
    name: "Thanh Nga",
    slug: "thanh-nga",
    role: "Nghệ sĩ",
    birthYear: 1942,
    deathYear: 1978,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    biography: "Nghệ sĩ Ưu tú Thanh Nga (tên thật Nguyễn Thị Nga) được vinh danh là 'Nữ hoàng sân khấu' của nghệ thuật cải lương Nam Bộ. Bà sở hữu nhan sắc thanh tú đài các quyến rũ cùng lối diễn xuất đầy cảm xúc chạm đến trái tim người xem qua vai Trưng Trắc (Tiếng Trống Mê Linh), Quỳnh Nga (Bên Cầu Dệt Lụa)... Cuộc đời bà dừng lại đột ngột bi thảm ở tuổi 36 trong một vụ ám sát chấn động bảo vệ đứa con trai cưng của mình.",
    timelineEvents: [
      { year: 1942, event: "Sinh ra tại Tây Ninh trong cái nôi đại gia đình bầu thơ gánh hát Thanh Minh - Thanh Nga" },
      { year: 1958, event: "Đoạt giải Thanh Tâm danh giá với vai diễn đầu tay vang dội" },
      { year: 1977, event: "Hóa thân xuất thần vai Trưng Trắc trong vở Tiếng Trống Mê Linh tạo cơn sốt vé chưa từng có" },
      { year: 1978, event: "Bị sát hại cùng chồng trước cửa nhà riêng, ra đi khi đang ở đỉnh cao vinh quang chói lọi" }
    ]
  }
];
