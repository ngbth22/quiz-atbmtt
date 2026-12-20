window.QUIZ_EXPLANATIONS = {
  "1": {
    "hint": "Liên hệ đến một trong 3 mục tiêu CIA: tính bí mật/bảo mật (Confidentiality) bảo vệ dữ liệu khỏi truy cập trái phép.",
    "explain": "Đáp án đề PDF đánh dấu B (lưu trữ dưới dạng mật mã). Lưu ý học thuật: định nghĩa chuẩn của tính bảo mật là C — chỉ những người dùng được cấp phép mới có thể truy xuất thông tin."
  },
  "2": {
    "hint": "Toàn vẹn (Integrity) nhằm chống sửa đổi trái phép, không phải chỉ nén hay mã hóa toàn bộ.",
    "explain": "Đáp án đề PDF đánh dấu B (mật mã hóa toàn bộ). Lưu ý học thuật: cơ chế chuẩn của tính toàn vẹn là A (cơ chế ngăn chặn và phát hiện vi phạm toàn vẹn như hàm băm, MAC, chữ ký số)."
  },
  "3": {
    "hint": "Tính khả dụng (Availability) bị đe dọa bởi mọi yếu tố làm hệ thống gián đoạn hoặc không truy cập được.",
    "explain": "Cả thiết bị không an toàn, tấn công DoS/DDoS và virus phá hoại đều có thể làm gián đoạn hệ thống, nên chọn Tất cả các nguy cơ trên."
  },
  "4": {
    "hint": "Tính bí mật bị vi phạm khi thông tin bị lộ cho người không có quyền xem.",
    "explain": "Việc một người dùng xem được thông tin của người khác làm lộ dữ liệu (vi phạm Confidentiality). Xóa file ảnh hưởng toàn vẹn/khả dụng; mất điện ảnh hưởng khả dụng."
  },
  "5": {
    "hint": "Tính khả dụng liên quan đến khả năng hệ thống luôn sẵn sàng hoạt động khi cần.",
    "explain": "Mất điện thường xuyên làm hệ thống gián đoạn, không thể phục vụ truy xuất hợp lệ → ảnh hưởng trực tiếp đến tính khả dụng (Availability)."
  },
  "6": {
    "hint": "Thám mã (cryptanalysis) không chỉ dựa vào một kỹ thuật duy nhất.",
    "explain": "Để phá mã tìm bản rõ, người thám mã thường kết hợp nhiều phương pháp (phân tích thống kê, biết bản rõ, vét cạn, khai thác lỗ hổng triển khai...)."
  },
  "7": {
    "hint": "Khác với Worm (tự lây lan độc lập), Virus cần gắn vào một chương trình/tập tin khác.",
    "explain": "Đặc trưng chính của Virus là sống ký sinh vào tập tin/chương trình vật chủ và lây nhiễm khi vật chủ được thực thi."
  },
  "8": {
    "hint": "An toàn thông tin áp dụng nguyên tắc phòng thủ theo chiều sâu (Defense in Depth).",
    "explain": "Không một biện pháp đơn lẻ nào đủ an toàn; cần kết hợp mã hóa, tường lửa và phân quyền truy cập."
  },
  "9": {
    "hint": "Mã hóa công khai dựa trên phép toán số lớn (lũy thừa modulo), còn mã hóa đối xứng dùng phép bit đơn giản.",
    "explain": "Do chi phí tính toán số học lớn cao hơn nhiều so với phép XOR/dịch bit/hoán vị, hệ mật mã công khai (như RSA) chậm hơn đáng kể so với mật mã đối xứng (như AES)."
  },
  "10": {
    "hint": "Phân biệt 3 khái niệm: mã hóa (ẩn), giải mã (mở hợp lệ), thám mã (tấn công).",
    "explain": "Giải mã (Decryption) là quá trình biến đổi bản mã (không đọc được) về lại bản rõ (đọc được) bằng khóa hợp lệ."
  },
  "11": {
    "hint": "Đây là hành động tìm bản rõ/khóa mà không được cấp khóa hợp lệ.",
    "explain": "Thám mã (Cryptanalysis) là quá trình tấn công hệ mật mã để khôi phục bản rõ hoặc tìm khóa bí mật."
  },
  "12": {
    "hint": "Quá trình ngược lại với giải mã, dùng để bảo vệ nội dung thông tin.",
    "explain": "Mã hóa (Encryption) biến đổi thông tin từ dạng đọc được (bản rõ) sang dạng không đọc được (bản mã)."
  },
  "13": {
    "hint": "Toàn vẹn (Integrity) bị phá vỡ khi dữ liệu bị sửa đổi, làm sai lệch hoặc bị xóa.",
    "explain": "Virus xóa mất các tập tin trên đĩa cứng làm dữ liệu bị thay đổi/mất mát → ảnh hưởng đến tính toàn vẹn."
  },
  "14": {
    "hint": "Chú ý cụm từ khóa phân biệt giữa 'mọi nhu cầu' và 'nhu cầu hợp lệ'.",
    "explain": "Tính khả dụng đảm bảo thông tin và dịch vụ luôn sẵn sàng cho các nhu cầu truy xuất hợp lệ (đúng người, đúng quyền, đúng thời điểm)."
  },
  "15": {
    "hint": "Hãy nhớ máy tính cô lập (air-gapped) vẫn có thể bị tấn công qua USB hoặc người nội bộ.",
    "explain": "Câu sai là C: ngay cả hệ thống không nối Internet vẫn có nguy cơ từ thiết bị ngoại vi (USB), phần cứng, hoặc kẻ tấn công nội bộ (insider threat)."
  },
  "16": {
    "hint": "Trojan thường ngụy trang thành phần mềm hữu ích để nạn nhân tự cài đặt.",
    "explain": "Trojan mở cửa hậu cho phép kẻ tấn công điều khiển máy nạn nhân từ xa thông qua phần mềm đã cài sẵn trên máy nạn nhân."
  },
  "17": {
    "hint": "Metasploit chứa nhiều payload/exploit nên thường bị phần mềm bảo mật trên chính máy cài đặt nhận diện.",
    "explain": "Phần mềm Anti-Virus trên máy tấn công nhận diện Metasploit là công cụ nguy hiểm và đã chặn (block) việc thực thi các lệnh."
  },
  "18": {
    "hint": "Xét loại phương tiện lưu trữ chỉ-đọc (read-only) khi đã ghi hoàn tất.",
    "explain": "Trong đề gốc chọn Đĩa CD (vì đĩa CD-ROM thông thường là chỉ-đọc, không thể ghi thêm virus lây nhiễm ngược vào đĩa sau khi đã dập/đóng phiên)."
  },
  "19": {
    "hint": "DDoS phân tán từ rất nhiều máy nên không thể chặn tuyệt đối chỉ bằng một tường lửa hay backup.",
    "explain": "Theo đáp án đề: có thể hạn chế DDoS bằng cách lập trình (tối ưu truy vấn, giới hạn tốc độ/rate-limit, xử lý bất đồng bộ hợp lý)."
  },
  "20": {
    "hint": "Tên tấn công chứa tên ngôn ngữ truy vấn cơ sở dữ liệu (SQL).",
    "explain": "SQL Injection là kỹ thuật chèn mã SQL độc hại vào ô nhập liệu/tham số web để truy xuất trái phép hoặc thay đổi dữ liệu trong CSDL."
  },
  "21": {
    "hint": "Bản chất của SQLi là tin tưởng trực tiếp dữ liệu đầu vào từ người dùng.",
    "explain": "Cách phòng chống cơ bản là kiểm tra/bắt lỗi và lọc chặt dữ liệu đầu vào (kèm prepared statements/parameterized queries ngoài thực tế)."
  },
  "22": {
    "hint": "XSS viết tắt của Cross-Site Scripting — tập trung vào 'script' chạy ở phía người dùng.",
    "explain": "XSS là lỗ hổng cho phép kẻ tấn công chèn mã kịch bản phía máy khách (thường là JavaScript) vào trang web để chạy trên trình duyệt của nạn nhân."
  },
  "23": {
    "hint": "Đây là tấn công nhắm vào yếu tố con người thay vì lỗ hổng kỹ thuật.",
    "explain": "Social Engineering (Kỹ nghệ xã hội) là kỹ thuật thao túng tâm lý để người dùng tự tiết lộ thông tin mật hoặc thực hiện hành vi bất lợi."
  },
  "24": {
    "hint": "Rootkit hoạt động ẩn sâu ở mức hệ điều hành/kernel để che giấu dấu vết.",
    "explain": "Rootkit là tập hợp công cụ được thiết kế để che giấu sự tồn tại và qua mặt các cơ chế bảo mật/diệt virus của máy tính."
  },
  "25": {
    "hint": "Khác với mô hình OSI có 7 tầng, TCP/IP gộp gọn hơn.",
    "explain": "Kiến trúc TCP/IP kinh điển gồm 4 tầng: Application, Transport, Internet và Network Access (Link)."
  },
  "26": {
    "hint": "Tìm trường tiêu đề dùng để khai báo độ dài nội dung HTTP body.",
    "explain": "Theo đáp án đề gốc là Content-length (nhắc lại: đề dịch từ nguồn tiếng Anh, các phương án còn lại đều liên quan đến tiêu đề/tấn công HTTP phổ biến hơn trong bộ câu hỏi)."
  },
  "27": {
    "hint": "HTML dùng để hiển thị giao diện, còn ngôn ngữ đánh dấu nào sinh ra để lưu và vận chuyển dữ liệu?",
    "explain": "XML (Extensible Markup Language) được thiết kế để lưu trữ và truyền tải dữ liệu có cấu trúc."
  },
  "28": {
    "hint": "Tên tấn công nghĩa đen là 'duyệt thư mục' (ví dụ dùng ../)",
    "explain": "Directory Traversal (Path Traversal) cho phép kẻ tấn công đi ra ngoài thư mục gốc của web để đọc các tệp nhạy cảm của hệ thống."
  },
  "29": {
    "hint": "Các đặc tính của gói tin web (User-Agent, Cookie, Referer...) nằm ở đâu?",
    "explain": "Tấn công sửa đổi HTTP header thay đổi các trường tiêu đề chứa siêu dữ liệu về gói tin đang truyền."
  },
  "30": {
    "hint": "SYN flood, Ping flood và Smurf đều là các kỹ thuật DoS kinh điển.",
    "explain": "'push flood' không phải là kiểu tấn công DoS tiêu chuẩn; SYN flood, Ping flood và Smurf đều là tấn công làm ngập lụt tài nguyên mạng."
  },
  "31": {
    "hint": "SQL injection thành công vì ứng dụng ghép trực tiếp input người dùng vào câu truy vấn.",
    "explain": "Cơ sở của SQL Injection là chèn câu lệnh SQL thông qua dữ liệu đầu vào chưa được lọc/tham số hóa."
  },
  "32": {
    "hint": "SQL Injection tác động chủ yếu lên cơ sở dữ liệu (đọc/ghi/xóa bảng), không phải thao tác vật lý ổ cứng web.",
    "explain": "Định dạng lại ổ cứng của máy chủ ứng dụng web không phải hành động trực tiếp có thể thực hiện qua SQL Injection."
  },
  "33": {
    "hint": "Từ 'replay' nghĩa là ghi lại rồi phát lại về sau.",
    "explain": "Tấn công phát lại (Replay Attack) sao chép/bắt lại gói tin hợp lệ khi truyền để gửi lại sau nhằm mạo danh hoặc lặp lại giao dịch."
  },
  "34": {
    "hint": "Liên tưởng đến công nghệ LSO (Local Shared Object) của Adobe trước đây.",
    "explain": "Local Shared Object (LSO) còn được gọi là Flash cookie, dùng để lưu dữ liệu cục bộ trên máy người dùng thông qua Flash."
  },
  "35": {
    "hint": "Phân biệt plug-in (nhúng nội dung trong trang như Flash/PDF) với extension (mở rộng chức năng trình duyệt).",
    "explain": "Plug-in có thể được nhúng bên trong trang web nhưng không tự thêm tiện ích cho toàn bộ trình duyệt như extension."
  },
  "36": {
    "hint": "Đề bài nhắc trực tiếp đến 'kích thước tối đa của một loại số nguyên'.",
    "explain": "Integer Overflow (tràn số nguyên) xảy ra khi phép toán tạo ra giá trị vượt quá giới hạn tối đa/tối thiểu của kiểu số nguyên."
  },
  "37": {
    "hint": "Khi ghi đè địa chỉ trả về (return address) trên stack, kẻ tấn công muốn chuyển luồng thực thi đi đâu?",
    "explain": "Tấn công tràn bộ đệm nhằm ghi đè con trỏ lệnh để trỏ tới vùng nhớ chứa mã độc (shellcode) của kẻ tấn công."
  },
  "38": {
    "hint": "XSS nhắm vào nạn nhân là người dùng duyệt web chứ không nhắm trực tiếp vào CSDL/máy chủ như SQLi.",
    "explain": "Điểm khác biệt cốt lõi của XSS là không tấn công trực tiếp máy chủ ứng dụng web mà thực thi mã độc trên trình duyệt của người dùng khác."
  },
  "39": {
    "hint": "Cookie do domain khác (như mạng quảng cáo) đặt khi bạn xem trang hiện tại gọi là gì?",
    "explain": "Cookie không được tạo bởi trang web đang xem được gọi là cookie của bên thứ ba (third-party cookie)."
  },
  "40": {
    "hint": "A tin B, B tin C nên kẻ tấn công từ A leo sang C gọi là tính chất bắc cầu.",
    "explain": "Tấn công bắc cầu (transitive attack) lợi dụng mối quan hệ tin cậy nối tiếp giữa nhiều hệ thống để mở rộng xâm nhập."
  },
  "41": {
    "hint": "Tìm câu có lập luận vô lý về phần cứng máy khách/máy chủ.",
    "explain": "Kích thước bộ vi xử lý trên máy khách không làm cho việc bảo mật ứng dụng web phía máy chủ trở nên dễ hay khó hơn."
  },
  "42": {
    "hint": "Tường lửa/thiết bị mạng truyền thống kiểm soát gói tin tầng mạng/vận chuyển chứ không hiểu sâu logic ứng dụng web.",
    "explain": "Theo đáp án đề gốc chọn C (các thiết bị bảo mật mạng truyền thống không thể tự chặn mọi cuộc tấn công đến từ tài nguyên/nội dung ứng dụng web)."
  },
  "43": {
    "hint": "Trojan Horse ngụy trang thành phần mềm hợp pháp nhưng bên trong chứa mã độc đánh cắp thông tin.",
    "explain": "Theo đáp án đề gốc chọn A: chương trình độc hại đánh cắp thông tin đăng nhập (tên người dùng, mật khẩu)."
  },
  "44": {
    "hint": "Thực hiện từ ngoài qua mạng Internet, không cần tiếp cận vật lý máy chủ.",
    "explain": "Tấn công qua Internet từ một vị trí bên ngoài hệ thống gọi là tấn công từ xa (remote attack)."
  },
  "45": {
    "hint": "Xem lại các đáp án phổ biến về tấn công làm tê liệt dịch vụ web.",
    "explain": "Theo đáp án đề gốc chọn C (Từ chối dịch vụ — DoS)."
  },
  "46": {
    "hint": "HMAC kết hợp hàm băm mật mã với một khóa bí mật.",
    "explain": "HMAC (Hash-based Message Authentication Code) dùng cả khóa bí mật và thông điệp (message) để tạo mã xác thực toàn vẹn."
  },
  "47": {
    "hint": "Sau SHA-1 và SHA-2, NIST đã chuẩn hóa thế hệ SHA tiếp theo.",
    "explain": "Phiên bản mới nhất trong các lựa chọn là SHA-3 (dựa trên thuật toán Keccak)."
  },
  "48": {
    "hint": "Tính năng giúp lộ khóa dài hạn vẫn không làm lộ dữ liệu các phiên cũ.",
    "explain": "Perfect Forward Secrecy (PFS) tạo khóa phiên ngẫu nhiên riêng cho mỗi phiên giao tiếp để bảo vệ các phiên trước đó."
  },
  "49": {
    "hint": "Chữ ký số gắn với khóa riêng giúp người gửi không thể phủ nhận mình đã gửi.",
    "explain": "Tính không từ chối (Non-repudiation) chứng minh và đảm bảo người gửi không thể chối bỏ đã gửi thông điệp/email."
  },
  "50": {
    "hint": "Muốn CHỈ Alice đọc được, Bob phải mã hóa bằng khóa mà chỉ Alice có khóa giải mã tương ứng.",
    "explain": "Bob mã hóa bằng khóa công khai (public key) của Alice; sau đó chỉ Alice có khóa bí mật (private key) tương ứng mới giải mã được."
  },
  "51": {
    "hint": "Thuật toán khóa công khai nổi tiếng dựa trên bài toán phân tích tích hai số nguyên tố lớn.",
    "explain": "RSA sinh khóa dựa trên tích n = p × q của hai số nguyên tố lớn p và q."
  },
  "52": {
    "hint": "Loại bỏ SHA-2 (hàm băm) và các tên không phải thuật toán mã hóa bất đối xứng chuẩn.",
    "explain": "Trong các lựa chọn, RSA là thuật toán mã hóa bất đối xứng tiêu chuẩn và được sử dụng rộng rãi."
  },
  "53": {
    "hint": "Chữ ký số do người GỬI tạo ra, không phải do người nhận.",
    "explain": "Chữ ký điện tử chứng minh tính toàn vẹn, xác minh người gửi và đảm bảo tính không từ chối — không dùng để xác minh người nhận."
  },
  "54": {
    "hint": "So sánh DES (56-bit), 3DES, RC và chuẩn hiện đại thay thế DES.",
    "explain": "AES (Advanced Encryption Standard) là thuật toán mật mã đối xứng mạnh và phổ biến nhất hiện nay (khóa 128/192/256-bit)."
  },
  "55": {
    "hint": "PKCS là bộ tiêu chuẩn của RSA Laboratories dành cho mật mã khóa công khai.",
    "explain": "PKCS (Public-Key Cryptography Standards) được chấp nhận rộng rãi trong ngành công nghiệp bảo mật."
  },
  "56": {
    "hint": "Digest là kết quả hàm băm một chiều (dấu vân tay dữ liệu), không dùng để chứa khóa.",
    "explain": "Khóa không được lưu trong digests (giá trị băm); khóa có thể lưu trong token, máy cục bộ hoặc chứng chỉ số (khóa công khai)."
  },
  "57": {
    "hint": "PKI là hạ tầng để phát hành, phân phối và thu hồi chứng chỉ số.",
    "explain": "Cơ sở hạ tầng khóa công khai (PKI) là hệ thống quản lý chứng chỉ kỹ thuật số và các cặp khóa công khai/bí mật."
  },
  "58": {
    "hint": "Thay thế an toàn cho Telnet để đăng nhập dòng lệnh từ xa.",
    "explain": "SSH (Secure Shell) là giao thức mã hóa dùng để truy cập và quản trị máy tính từ xa an toàn."
  },
  "59": {
    "hint": "Phiên bản SSL/TLS càng cũ thì càng có nhiều lỗ hổng bảo mật đã bị khai thác.",
    "explain": "SSL v2.0 là giao thức cũ nhất và yếu nhất, đã bị ngừng sử dụng do chứa nhiều lỗ hổng nghiêm trọng."
  },
  "60": {
    "hint": "Mục đích của chứng chỉ số là khẳng định một khóa công khai thực sự thuộc về ai.",
    "explain": "Chứng chỉ số (Digital Certificate) do CA ký để liên kết danh tính của người dùng/máy chủ với khóa công khai tương ứng."
  },
  "61": {
    "hint": "Khi truy cập HTTPS, phía máy chủ web gửi chứng chỉ nào cho trình duyệt?",
    "explain": "Server digital certificate (chứng chỉ số của máy chủ) được dùng để xác thực máy chủ và thiết lập kênh mã hóa HTTPS với trình duyệt."
  },
  "62": {
    "hint": "Trong mô hình PKI, tổ chức tin cậy đứng ra ký và cấp phát chứng chỉ gọi là CA.",
    "explain": "Certificate Authority (CA) là tổ chức phát hành, xác minh và quản lý vòng đời chứng chỉ kỹ thuật số."
  },
  "63": {
    "hint": "Khóa tạm thời sinh ra chỉ dùng cho một phiên làm việc rồi hủy.",
    "explain": "Session keys là các khóa đối xứng dùng để mã hóa/giải mã dữ liệu trao đổi trong một phiên kết nối."
  },
  "64": {
    "hint": "Khác với Euclid thường (tìm ƯCLN), Euclid mở rộng tìm thêm hệ số Bézout x, y.",
    "explain": "Thuật toán Euclid mở rộng được dùng phổ biến để tìm phần tử nghịch đảo của một số theo modulo n (ví dụ tìm d trong RSA)."
  },
  "65": {
    "hint": "Không gian khóa là 2^128; trung bình phải thử một nửa không gian khóa.",
    "explain": "Trung bình cần thử 2^128 / 2 = 2^127 lần. Với tốc độ 10^9 phép/giây, thời gian xấp xỉ 2^127 / (10^9 × 365 × 24 × 3600) ≈ 5,4 × 10^18 năm."
  },
  "66": {
    "hint": "Chữ ký số không phải ảnh chữ ký tay quét lại mà là phép biến đổi mật mã.",
    "explain": "Chữ ký số là kết quả biến đổi mật mã gắn kèm thông điệp giúp người nhận xác minh nguồn gốc (tác giả) và tính đích thực/toàn vẹn."
  },
  "67": {
    "hint": "RSA dùng 2 khóa khác nhau: khóa công khai và khóa bí mật.",
    "explain": "RSA (Rivest–Shamir–Adleman) là thuật toán mã hóa khóa công khai (bất đối xứng)."
  },
  "68": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: C = (P + k) mod 26 với k=5 (dịch cộng 5 chữ cái).",
    "explain": "Áp dụng C = (P + k) mod 26 (k=5): C(2)+5=7(H), E(4)+5=9(J), N(13)+5=18(S), T(19)+5=24(Y), E(4)+5=9(J), R(17)+5=22(W) → kết quả chuẩn là HJSYJW. (Lưu ý: theo công thức chuẩn thu được HJSYJW, nhưng đáp án đề PDF đánh dấu là HGRGXV.)"
  },
  "69": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: C = (P + k) mod 26 với k=18 (dịch cộng 18 chữ cái).",
    "explain": "Áp dụng C = (P + k) mod 26 (k=18): M(12)+18=4(E), O(14)+18=6(G), D(3)+18=21(V), A(0)+18=18(S), Y(24)+18=16(Q) → kết quả chuẩn là EGVSQ. (Lưu ý: theo công thức chuẩn thu được EGVSQ, nhưng đáp án đề PDF đánh dấu là EARDY.)"
  },
  "70": {
    "hint": "Trong RSA, n = p × q và khóa công khai là cặp (n, e).",
    "explain": "Tính n = p × q = 17 × 3 = 51. Với e = 5, khóa công khai của A là (n, e) = (51, 5)."
  },
  "71": {
    "hint": "A gửi bản tin mật cho B thì phải mã hóa bằng khóa công khai CỦA NGƯỜI NHẬN (B).",
    "explain": "Khóa của B: n_B = 11 × 5 = 55, e_B = 13. A mã hóa gửi B nên dùng khóa công khai của B: (e_B, n_B) = (13, 55)."
  },
  "72": {
    "hint": "Khi kí số, B dùng khóa bí mật d_B thỏa mãn e_B × d_B ≡ 1 (mod φ(n_B)).",
    "explain": "Với B: p=11, q=5 → φ(n_B) = (11−1)(5−1) = 40. Cần tìm d sao cho 13 × d ≡ 1 (mod 40). Thử d=37: 13×37 = 481 = 12×40 + 1 ≡ 1 (mod 40) → d_B = 37."
  },
  "73": {
    "hint": "B mã hóa gửi cho A thì dùng khóa công khai CỦA A: (e_A, n_A).",
    "explain": "Với A: p=17, q=3 → n_A = 17×3 = 51, e_A = 5. Do đó B dùng khóa công khai của A là (5, 51)."
  },
  "74": {
    "hint": "Chữ 'S' trong DES là 'Standard' (tiêu chuẩn), giống AES.",
    "explain": "DES là viết tắt của Data Encryption Standard — tiêu chuẩn mã hóa dữ liệu đối xứng cổ điển."
  },
  "75": {
    "hint": "Về nguyên tắc mật mã, ai tạo chữ ký thì phải dùng khóa chỉ riêng người đó giữ.",
    "explain": "Đáp án đề PDF đánh dấu B (khóa công khai người gửi). Lưu ý học thuật: chuẩn xác phải là C — khóa riêng (private key) của người gửi mới tạo chữ ký số; khóa công khai dùng để kiểm tra chữ ký."
  },
  "76": {
    "hint": "Chữ ký số giải quyết hai việc: ai là người gửi và nội dung có bị sửa không.",
    "explain": "Đáp án D mô tả đúng bản chất: giúp người nhận chứng minh nguồn gốc (xác thực) và tính toàn vẹn của thông điệp."
  },
  "77": {
    "hint": "Hàm băm biến đầu vào có độ dài tùy ý thành chuỗi đầu ra độ dài cố định.",
    "explain": "Chức năng chính của hàm băm (hash function) là tạo giá trị băm ngắn có độ dài cố định từ thông điệp gốc bất kỳ."
  },
  "78": {
    "hint": "DES là mạng Feistel với số vòng lặp là lũy thừa của 2 lớn hơn 8.",
    "explain": "Thuật toán DES thực hiện đúng 16 vòng lặp (rounds) Feistel."
  },
  "79": {
    "hint": "Các kiểm soát theo pha hoạt động gồm preventive, detective, deterrent, compensating, corrective...",
    "explain": "Resource control không phải là tên một loại kiểm soát trong nhóm activity phase control."
  },
  "80": {
    "hint": "Tìm cảm biến không dùng để phát hiện chuyển động của con người/vật thể.",
    "explain": "Độ ẩm (humidity) chỉ đo lượng hơi nước trong không khí, không phải phương pháp phát hiện chuyển động."
  },
  "81": {
    "hint": "Bảo mật vật lý để chống mất cắp thiết bị như laptop/thiết bị di động.",
    "explain": "Cable lock (khóa cáp) giúp cố định vật lý thiết bị di động vào bàn hoặc điểm neo chắc chắn."
  },
  "82": {
    "hint": "Trước khi cấu hình kỹ thuật hay vá lỗi, cần có quy định và chuẩn mực làm căn cứ.",
    "explain": "Bước đầu tiên trong bảo mật hệ điều hành là phát triển chính sách bảo mật (security policy) để định hướng các biện pháp triển khai."
  },
  "83": {
    "hint": "Security Template của Windows quản lý quyền, chính sách mật khẩu, dịch vụ, không quản lý layout phím.",
    "explain": "Ánh xạ bàn phím (Keyboard Mapping) không phải là thiết lập bảo mật trong Security Template của Windows."
  },
  "84": {
    "hint": "Công cụ trong môi trường Windows Domain giúp áp cấu hình hàng loạt cho nhiều máy/người dùng.",
    "explain": "Group Policy (GPO) cho phép quản trị viên thiết lập một cấu hình duy nhất và triển khai áp dụng cho nhiều người dùng/máy tính."
  },
  "85": {
    "hint": "DLP không chỉ giới hạn trên một máy cá nhân mà còn bảo vệ cả dữ liệu khi truyền đi và lưu trữ.",
    "explain": "Câu A sai vì hệ thống DLP (Data Loss Prevention) còn giám sát dữ liệu trên mạng, email, USB, máy chủ và đám mây."
  },
  "86": {
    "hint": "Configuration baseline là các bước thiết lập kỹ thuật cứng hóa hệ thống (hardening).",
    "explain": "Đánh giá rủi ro an ninh (risk assessment) là hoạt động quản lý riêng, không nằm trực tiếp trong danh mục thiết lập configuration baseline."
  },
  "87": {
    "hint": "Black = chặn, White = cho phép, Grey = tạm hoãn kiểm tra.",
    "explain": "Whitelist (danh sách trắng) chứa danh sách người gửi email đáng tin cậy được chấp thuận."
  },
  "88": {
    "hint": "Phân biệt các cổng quen thuộc: FTP (21), Telnet (23), SMTP (25), HTTP (80).",
    "explain": "Giao thức truyền tệp FTP sử dụng cổng điều khiển mặc định là 21 (và cổng 20 cho dữ liệu)."
  },
  "89": {
    "hint": "HTTP dùng cổng 80, còn HTTPS (HTTP qua TLS/SSL) dùng cổng nào?",
    "explain": "HTTPS sử dụng cổng mặc định là 443."
  },
  "90": {
    "hint": "SSL/TLS thường đi kèm để bảo mật giao thức web HTTP tạo thành HTTPS.",
    "explain": "Trong các lựa chọn, SSL cung cấp lớp bảo mật (mã hóa và xác thực) cho dữ liệu lưu thông trên dịch vụ HTTP."
  },
  "91": {
    "hint": "Lỗ hổng bảo mật có thể phát sinh ở cả phần mềm dịch vụ, nhân hệ điều hành và sai sót con người.",
    "explain": "Cả 3 yếu tố (dịch vụ cung cấp, bản thân hệ điều hành và con người) đều là nguồn gốc tạo ra lỗ hổng bảo mật."
  },
  "92": {
    "hint": "Tìm tên chuẩn mã hóa từng dùng cho Wi-Fi (802.11).",
    "explain": "WEP (Wired Equivalent Privacy) là cơ chế bảo mật mạng không dây Wi-Fi đời đầu (dù hiện đã yếu và thay bằng WPA2/WPA3)."
  },
  "93": {
    "hint": "Mạng riêng ảo tạo 'đường hầm' mã hóa đi qua Internet.",
    "explain": "VPN (Virtual Private Network) cho phép kết nối an toàn từ xa vào mạng LAN công ty qua Internet thông qua kênh mã hóa."
  },
  "94": {
    "hint": "Tìm hành động lọc gói ở tầng mạng không thuộc chức năng cân bằng tải HTTP.",
    "explain": "Theo đáp án đề gốc chọn C: lọc các gói dựa trên cài đặt giao thức không phải là tính năng cân bằng tải."
  },
  "95": {
    "hint": "Bộ lọc nội dung Internet kiểm soát URL, nội dung và mã độc web; việc phát hiện xâm nhập là của IDS.",
    "explain": "Phát hiện xâm nhập (Intrusion Detection) là chức năng của hệ thống IDS/IPS, không phải bộ lọc nội dung Internet."
  },
  "96": {
    "hint": "Đề gốc nhấn mạnh vai trò lọc/ngăn gói không mong muốn đi vào từ bên ngoài.",
    "explain": "Đáp án đề PDF đánh dấu A (loại bỏ các gói không mong muốn). Về bản chất, NAT còn che giấu địa chỉ IP nội bộ khỏi Internet."
  },
  "97": {
    "hint": "VLAN là mạng LAN 'ảo' — không bị ràng buộc bởi vị trí dây cáp vật lý.",
    "explain": "VLAN cho phép nhóm các thiết bị một cách hợp lý (logical) bất kể vị trí kết nối vật lý."
  },
  "98": {
    "hint": "Thiết bị tầng 1 hoạt động kiểu broadcast: gửi mọi khung dữ liệu tới tất cả các cổng.",
    "explain": "Hub chuyển tiếp gói tin đến mọi cổng kết nối, nên kẻ tấn công rất dễ nghe lén (sniffing) lưu lượng mạng."
  },
  "99": {
    "hint": "Switch học địa chỉ MAC (tầng 2), phân biệt kỹ tên kiểu tấn công.",
    "explain": "Theo đáp án đề gốc chọn D (Mạo danh địa chỉ ARP), trong khi MAC spoofing, ARP poisoning và MAC flooding là các tấn công kinh điển nhắm vào switch/mạng LAN."
  },
  "100": {
    "hint": "NAT dịch địa chỉ IP riêng (private) thành IP công cộng (public) khi gói đi ra ngoài.",
    "explain": "Khi gói tin rời khỏi mạng nội bộ, NAT thay thế/loại bỏ địa chỉ IP riêng bằng địa chỉ IP công cộng."
  },
  "101": {
    "hint": "Reverse proxy đứng phía trước các máy chủ nội bộ để nhận yêu cầu từ người dùng Internet.",
    "explain": "Proxy ngược (Reverse Proxy) tiếp nhận yêu cầu từ client và định tuyến đến máy chủ nội bộ phù hợp."
  },
  "102": {
    "hint": "Nên lọc thư rác ngay ở máy chủ tiếp nhận/gửi thư trước khi nó vào hộp thư người dùng.",
    "explain": "Đặt bộ lọc spam tại máy chủ SMTP giúp chặn thư rác sớm ngay ở cổng vào hệ thống email."
  },
  "103": {
    "hint": "Tường lửa có theo dõi trạng thái kết nối an toàn hơn lọc gói đơn lẻ không trạng thái.",
    "explain": "Lọc trạng thái gói (Stateful packet filtering) theo dõi trạng thái từng phiên kết nối TCP/UDP nên an toàn hơn stateless filtering."
  },
  "104": {
    "hint": "Thiết bị đứng ở biên mạng ghi lại toàn bộ kết nối được phép và bị chặn.",
    "explain": "Nhật ký tường lửa (Firewall log) chứa thông tin bảo mật hữu ích nhất về lưu lượng vào/ra và các nỗ lực xâm nhập."
  },
  "105": {
    "hint": "Nhật ký ghi lại ai đã truy cập (access) tệp/tài nguyên nào và khi nào.",
    "explain": "Access log cung cấp chi tiết các yêu cầu truy cập đối với từng tệp cụ thể trên hệ thống."
  },
  "106": {
    "hint": "Kẻ tấn công 'đầu độc' bộ nhớ đệm DNS để chuyển hướng tên miền sang IP giả.",
    "explain": "DNS poisoning (đầu độc DNS) làm sai lệch bản ghi DNS, trả về địa chỉ IP gian lận cho một tên miền hợp lệ."
  },
  "107": {
    "hint": "SFTP chạy trực tiếp trên kênh mã hóa SSH, rất an toàn và chuẩn hóa.",
    "explain": "SFTP (SSH File Transfer Protocol) được coi là giao thức an toàn và linh hoạt nhất để truyền tệp qua mạng."
  },
  "108": {
    "hint": "Tách biệt vật lý luôn có độ cô lập cao hơn tách biệt logic (VLAN/subnet).",
    "explain": "Kết nối các nhóm người dùng bằng thiết bị switch và router riêng biệt (cách ly vật lý) là thiết kế bảo mật nhất."
  },
  "109": {
    "hint": "Trong chuẩn 802.1X có 3 thành phần: Supplicant (máy khách), Authenticator (switch/AP), Authentication Server (RADIUS).",
    "explain": "Supplicant là thiết bị khách gửi yêu cầu xác thực đến Authenticator (người xác thực)."
  },
  "110": {
    "hint": "Tìm câu nói về chi phí kinh tế chứ không phải rủi ro bảo mật.",
    "explain": "'Các máy chủ ảo rẻ hơn các máy chủ vật lý của chúng' là yếu tố chi phí, không phải mối quan tâm về bảo mật ảo hóa."
  },
  "111": {
    "hint": "Tìm công cụ dùng để bắt và phân tích gói tin chứ không phải để che giấu mạng.",
    "explain": "Protocol analyzer (như Wireshark) dùng để quan sát/phân tích lưu lượng mạng, không dùng để ẩn thông tin mạng nội bộ."
  },
  "112": {
    "hint": "DDoS là tấn công từ chối dịch vụ phân tán bằng lưu lượng rất lớn.",
    "explain": "DDoS làm ngập lụt máy chủ nạn nhân bằng một lượng rất lớn các yêu cầu kết nối giả mạo từ nhiều nguồn."
  },
  "113": {
    "hint": "Tìm phần mềm độc hại hoạt động như máy ma độc lập không ký sinh vào file chương trình chủ.",
    "explain": "Theo đáp án đề gốc chọn B (Zombie — máy tính bị nhiễm mã độc chờ lệnh điều khiển từ botmaster)."
  },
  "114": {
    "hint": "Khác với Virus, loại mã độc này tự sao chép và lan truyền độc lập qua mạng.",
    "explain": "Worm (sâu máy tính) là phần mềm độc hại tự lây lan độc lập mà không cần chương trình vật chủ."
  },
  "115": {
    "hint": "Mật khẩu an toàn đòi hỏi cả độ mạnh, thay đổi định kỳ và truyền tải an toàn.",
    "explain": "Cả 3 nguyên tắc trên đều là quy tắc cơ bản để bảo vệ mật khẩu an toàn."
  },
  "116": {
    "hint": "Xét các loại mã độc trong câu này theo phân loại của đề bài.",
    "explain": "Đề gốc chọn Tất cả các ý trên (Logic bomb, Backdoor, Trojan Horse)."
  },
  "117": {
    "hint": "Nhớ bộ ba kinh điển C – I – A của An toàn bảo mật thông tin.",
    "explain": "3 mục tiêu cơ bản của ATBMTT là Tính bí mật (Confidentiality), Tính toàn vẹn (Integrity) và Tính sẵn dùng (Availability)."
  },
  "118": {
    "hint": "Hàm băm không thể giải ngược và khó tạo ra hai thông điệp trùng giá trị băm.",
    "explain": "Hai tính chất cơ bản của hàm băm mật mã là tính một chiều (pre-image resistance) và tính duy nhất/kháng đụng độ."
  },
  "119": {
    "hint": "Kiểm tra lựa chọn bao gồm Virus và các loại mã độc đi kèm trong đề.",
    "explain": "Đáp án đề gốc chọn D (Tất cả các ý trên)."
  },
  "120": {
    "hint": "Áp dụng nguyên tắc phòng thủ nhiều lớp (Defense in Depth).",
    "explain": "Cần kết hợp cả mã hóa, tường lửa và phân quyền truy cập để đảm bảo an toàn thông tin toàn diện."
  },
  "121": {
    "hint": "Tấn công DoS có thể khai thác lỗi phần mềm (logic) hoặc làm quá tải băng thông (flood).",
    "explain": "Tấn công DoS được chia thành 2 nhóm chính: tấn công logic (khai thác lỗi) và tấn công gây ngập lụt (flooding)."
  },
  "122": {
    "hint": "Nhớ nguyên tắc lưu mật khẩu bằng hash có salt, không lưu dạng rõ (plaintext).",
    "explain": "Cả 3 ý (đủ mạnh, không lưu dạng rõ, thay đổi định kỳ) đều là quy tắc đặt và bảo quản mật khẩu an toàn."
  },
  "123": {
    "hint": "Bất kỳ thiết bị/cá nhân/tổ chức nào có kết nối mạng đều có thể là mục tiêu.",
    "explain": "Tất cả mọi người sử dụng mạng đều có nguy cơ bị tấn công qua mạng."
  },
  "124": {
    "hint": "Playfair chia bản rõ thành từng cặp 2 chữ cái (cặp chữ trùng nhau chèn thêm X) và tra ma trận 5×5 tạo từ khóa.",
    "explain": "Với ma trận Playfair khóa 'KEYWORD' (gộp I/J), giải mã cặp 'BQ' và 'CX' theo quy tắc cùng hàng/cùng cột/hình chữ nhật → theo đáp án đề PDF là B (MEET)."
  },
  "125": {
    "hint": "Dùng ma trận Playfair 5×5 lập từ khóa 'KEYWORD' để giải mã từng cặp ký tự.",
    "explain": "Tạo ma trận Playfair từ khóa 'KEYWORD' (bỏ chữ trùng, gộp I/J) rồi giải mã từng cặp; đáp án đề PDF đánh dấu D (GC IM KS)."
  },
  "126": {
    "hint": "Chia 'MORNING' thành các cặp 2 chữ (MO RN IN GX) và tra ma trận Playfair khóa 'SECRET'.",
    "explain": "Đáp án đề PDF đánh dấu A (NR BN HG). Lưu ý: khi tự kiểm tra với ma trận Playfair khóa 'SECRET', mỗi cặp 2 ký tự được thay thế theo vị trí hàng/cột/chữ nhật."
  },
  "127": {
    "hint": "Mật mã Vigenère lặp lại từ khóa có độ dài m để mã hóa theo chu kỳ.",
    "explain": "Mật mã Vigenère mã hóa theo từng khối có độ dài m ký tự (bằng độ dài của từ khóa)."
  },
  "128": {
    "hint": "Mật mã Hill dùng phép nhân ma trận khóa (ở đây ma trận 3×3 từ 'GYBNQKURP' gồm 9 ký tự) theo modulo 26.",
    "explain": "Chuyển khóa 'GYBNQKURP' thành ma trận 3×3 và tìm ma trận nghịch đảo theo mod 26. Đáp án đề PDF đánh dấu A (SECRET)."
  },
  "129": {
    "hint": "Tách 'HELLO' thành các cặp chữ và dùng ma trận Playfair lập từ khóa 'PLAYFAIR'.",
    "explain": "Theo đáp án đề PDF chọn D (HI NX LO). (Lưu ý học thuật: bước tách cặp chuẩn của Playfair cho 'HELLO' thường chèn 'X' giữa hai chữ L thành HE LX LO.)"
  },
  "130": {
    "hint": "Tìm phần mềm chuyên dùng để nén/giải nén tệp tin.",
    "explain": "WinRAR là phần mềm nén và giải nén file, không phải chương trình diệt virus (Norton, Kaspersky, BKAV đều là phần mềm diệt virus)."
  },
  "131": {
    "hint": "Phân biệt mã hóa đối xứng (1 khóa chung) và mã hóa khóa công khai (1 cặp 2 khóa).",
    "explain": "RSA là hệ mã hóa khóa công khai vì sử dụng cặp 2 khóa khác nhau: khóa công khai (public key) để mã hóa và khóa bí mật (private key) để giải mã."
  },
  "132": {
    "hint": "Lặp khóa 'READ' cho khớp độ dài ('READ'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: READ. Tính từng ký tự (C = (P + K) mod 26): S(18)+R(17)≡9(J); A(0)+E(4)≡4(E); C(2)+A(0)≡2(C); H(7)+D(3)≡10(K) → JECK."
  },
  "133": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: C = (P + k) mod 26 với k=5 (dịch cộng 5 chữ cái).",
    "explain": "Áp dụng C = (P + k) mod 26 (k=5): C(2)+5=7(H), E(4)+5=9(J), N(13)+5=18(S), T(19)+5=24(Y), E(4)+5=9(J), R(17)+5=22(W) → kết quả chuẩn là HJSYJW. (Lưu ý: theo công thức chuẩn thu được HJSYJW, nhưng đáp án đề PDF đánh dấu là HGRGXV.)"
  },
  "134": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: C = (P + k) mod 26 với k=18 (dịch cộng 18 chữ cái).",
    "explain": "Áp dụng C = (P + k) mod 26 (k=18): M(12)+18=4(E), O(14)+18=6(G), D(3)+18=21(V), A(0)+18=18(S), Y(24)+18=16(Q) → kết quả chuẩn là EGVSQ. (Lưu ý: theo công thức chuẩn thu được EGVSQ, nhưng đáp án đề PDF đánh dấu là EARDY.)"
  },
  "135": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: P = (C − k) mod 26 với k=5 (dịch trừ 5 chữ cái).",
    "explain": "Áp dụng P = (C − k) mod 26 (k=5): H(7)−5=2(C), J(9)−5=4(E), S(18)−5=13(N), Y(24)−5=19(T), J(9)−5=4(E), W(22)−5=17(R) → kết quả chuẩn là CENTER."
  },
  "136": {
    "hint": "Mỗi hàng và mỗi cột tương ứng với toàn bộ bảng chữ cái tiếng Anh.",
    "explain": "Bảng Vigenère (Vigenère square / tabula recta) có kích thước 26 hàng × 26 cột tương ứng 26 chữ cái tiếng Anh."
  },
  "137": {
    "hint": "Tra giao điểm giữa hàng (khóa) và cột (bản rõ) trên bảng vuông 26×26.",
    "explain": "Mã hóa Vigenère cổ điển được thực hiện bằng cách tra hình vuông Vigenère (Vigenère square)."
  },
  "138": {
    "hint": "Một chữ cái bản rõ có thể được mã hóa thành nhiều chữ cái bản mã khác nhau tùy vị trí khóa.",
    "explain": "Vigenère là mật mã thay thế đa bảng/đa ký tự (polyalphabetic substitution cipher)."
  },
  "139": {
    "hint": "Đề gốc dịch từ câu hỏi về mật mã Vigenère.",
    "explain": "Đáp án đề PDF đánh dấu B (Mật mã Vigenère). Lưu ý học thuật: thực tế Vigenère chuẩn giữ nguyên độ dài giữa bản rõ và bản mã."
  },
  "140": {
    "hint": "Lặp khóa 'HELLO' cho khớp độ dài ('HELLOHELLO'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: HELLOHELLO. Tính từng ký tự (C = (P + K) mod 26): S(18)+H(7)≡25(Z); A(0)+E(4)≡4(E); N(13)+L(11)≡24(Y); F(5)+L(11)≡16(Q); O(14)+O(14)≡2(C); U(20)+H(7)≡1(B); N(13)+E(4)≡17(R); D(3)+L(11)≡14(O); R(17)+L(11)≡2(C); Y(24)+O(14)≡12(M) → ZEYQCBROCM."
  },
  "141": {
    "hint": "Lặp khóa 'GO' cho khớp độ dài ('GOGO'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: GOGO. Tính từng ký tự (P = (C − K) mod 26): I(8)−G(6)≡2(C); C(2)−O(14)≡14(O); V(21)−G(6)≡15(P); M(12)−O(14)≡24(Y) → COPY."
  },
  "142": {
    "hint": "Lặp khóa 'AM' cho khớp độ dài ('AMAM'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: AMAM. Tính từng ký tự (P = (C − K) mod 26): P(15)−A(0)≡15(P); M(12)−M(12)≡0(A); G(6)−A(0)≡6(G); Q(16)−M(12)≡4(E) → PAGE."
  },
  "143": {
    "hint": "Độ dài khối lặp lại phụ thuộc vào độ dài m của khóa Vigenère.",
    "explain": "Mật mã Vigenère mã hóa theo từng khối m ký tự, với m là độ dài từ khóa."
  },
  "144": {
    "hint": "Lặp khóa 'USE' cho khớp độ dài ('USEU'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: USEU. Tính từng ký tự (C = (P + K) mod 26): V(21)+U(20)≡15(P); I(8)+S(18)≡0(A); E(4)+E(4)≡8(I); T(19)+U(20)≡13(N) → PAIN."
  },
  "145": {
    "hint": "Lặp khóa 'BYE' cho khớp độ dài ('BYE'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: BYE. Tính từng ký tự (C = (P + K) mod 26): H(7)+B(1)≡8(I); O(14)+Y(24)≡12(M); A(0)+E(4)≡4(E) → IME."
  },
  "146": {
    "hint": "Lặp khóa 'READ' cho khớp độ dài ('READ'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: READ. Tính từng ký tự (C = (P + K) mod 26): S(18)+R(17)≡9(J); A(0)+E(4)≡4(E); C(2)+A(0)≡2(C); H(7)+D(3)≡10(K) → JECK."
  },
  "147": {
    "hint": "Lặp khóa 'LEO' cho khớp độ dài ('LEOL'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: LEOL. Tính từng ký tự (C = (P + K) mod 26): H(7)+L(11)≡18(S); I(8)+E(4)≡12(M); L(11)+O(14)≡25(Z); L(11)+L(11)≡22(W) → SMZW."
  },
  "148": {
    "hint": "Lặp khóa 'HOA' cho khớp độ dài ('HOAH'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: HOAH. Tính từng ký tự (C = (P + K) mod 26): N(13)+H(7)≡20(U); H(7)+O(14)≡21(V); A(0)+A(0)≡0(A); I(8)+H(7)≡15(P) → UVAP."
  },
  "149": {
    "hint": "Lặp khóa 'KP' cho khớp độ dài ('KPKP'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: KPKP. Tính từng ký tự (P = (C − K) mod 26): R(17)−K(10)≡7(H); X(23)−P(15)≡8(I); V(21)−K(10)≡11(L); A(0)−P(15)≡11(L) → HILL."
  },
  "150": {
    "hint": "Lặp khóa 'CL' cho khớp độ dài ('CLCL'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: CLCL. Tính từng ký tự (P = (C − K) mod 26): J(9)−C(2)≡7(H); Z(25)−L(11)≡14(O); O(14)−C(2)≡12(M); P(15)−L(11)≡4(E) → HOME."
  },
  "151": {
    "hint": "Lặp khóa 'AM' cho khớp độ dài ('AMAM'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: AMAM. Tính từng ký tự (P = (C − K) mod 26): P(15)−A(0)≡15(P); M(12)−M(12)≡0(A); G(6)−A(0)≡6(G); Q(16)−M(12)≡4(E) → PAGE."
  },
  "152": {
    "hint": "Lặp khóa 'AM' cho khớp độ dài ('AMAM'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: AMAM. Tính từng ký tự (P = (C − K) mod 26): A(0)−A(0)≡0(A); G(6)−M(12)≡20(U); T(19)−A(0)≡19(T); A(0)−M(12)≡14(O) → AUTO."
  },
  "153": {
    "hint": "Lặp khóa 'HE' cho khớp độ dài ('HEHE'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: HEHE. Tính từng ký tự (P = (C − K) mod 26): O(14)−H(7)≡7(H); E(4)−E(4)≡0(A); U(20)−H(7)≡13(N); H(7)−E(4)≡3(D) → HAND."
  },
  "154": {
    "hint": "Lặp khóa 'HELLO' cho khớp độ dài ('HELLO'), quy ước A=0…Z=25 và dùng P = (C − K) mod 26.",
    "explain": "Khóa lặp: HELLO. Tính từng ký tự (P = (C − K) mod 26): P(15)−H(7)≡8(I); R(17)−E(4)≡13(N); O(14)−L(11)≡3(D); T(19)−L(11)≡8(I); O(14)−O(14)≡0(A) → INDIA."
  },
  "155": {
    "hint": "Lặp khóa 'KP' cho khớp độ dài ('KPKP'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: KPKP. Tính từng ký tự (C = (P + K) mod 26): H(7)+K(10)≡17(R); I(8)+P(15)≡23(X); L(11)+K(10)≡21(V); L(11)+P(15)≡0(A) → RXVA."
  },
  "156": {
    "hint": "Lặp khóa 'AM' cho khớp độ dài ('AMAM'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: AMAM. Tính từng ký tự (C = (P + K) mod 26): P(15)+A(0)≡15(P); A(0)+M(12)≡12(M); G(6)+A(0)≡6(G); E(4)+M(12)≡16(Q) → PMGQ."
  },
  "157": {
    "hint": "Lặp khóa 'GO' cho khớp độ dài ('GOGO'), quy ước A=0…Z=25 và dùng C = (P + K) mod 26.",
    "explain": "Khóa lặp: GOGO. Tính từng ký tự (C = (P + K) mod 26): C(2)+G(6)≡8(I); O(14)+O(14)≡2(C); P(15)+G(6)≡21(V); Y(24)+O(14)≡12(M) → ICVM."
  },
  "158": {
    "hint": "Quy ước A=0…Z=25, áp dụng công thức Caesar: P = (C − k) mod 26 với k=5 (dịch trừ 5 chữ cái).",
    "explain": "Áp dụng P = (C − k) mod 26 (k=5): H(7)−5=2(C), J(9)−5=4(E), S(18)−5=13(N), Y(24)−5=19(T), J(9)−5=4(E), W(22)−5=17(R) → kết quả chuẩn là CENTER."
  }
};
