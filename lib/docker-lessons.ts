import type { Lesson } from "./lesson-types";

// Chặng 39 "Docker và container" (ids 1920-1925, professional track).
//
// Đứng sau chặng triển khai và phát hành: người học đã biết đưa một ứng dụng lên
// máy chủ, chặng này đóng gói nó để "chạy trên máy tôi" và "chạy trên máy chủ"
// là cùng một thứ. Không gắn với nhà cung cấp registry hay nền tảng điều phối nào.
// Lệnh docker không chạy được trong trình duyệt: khối bash là để đọc, bài tập
// mô phỏng cơ chế (lớp và bộ nhớ đệm, volume, thứ tự khởi động) bằng JavaScript.

export const DOCKER_LESSONS: Lesson[] = [
  {
    "id": 1920,
    "slug": "container-la-gi-va-khong-phai-la-gi",
    "title": "Docker, Bài 1: Container là gì - và không phải là gì",
    "subtitle": "Không phải một máy ảo nhỏ, mà là một tiến trình bình thường được rào lại.",
    "duration": "10 phút",
    "difficulty": "Trung bình",
    "emoji": "📦",
    "track": "professional",
    "whyItMatters": "\"Chạy trên máy tôi mà\" là câu mở đầu của rất nhiều sự cố: khác phiên bản ngôn ngữ, thiếu một thư viện hệ thống, biến môi trường khác. Container gói ứng dụng cùng mọi thứ nó cần thành một khối chạy giống nhau ở mọi nơi. Hiểu nó thật ra là gì giúp bạn tránh hai sai lầm ngược nhau: coi nó như máy ảo an toàn tuyệt đối, hoặc coi nó như phép màu làm mọi thứ tự chạy.",
    "openingQuestion": "Trên một máy Linux đang chạy ba container, lệnh ps ở máy chủ sẽ thấy tiến trình bên trong các container không?",
    "openingOptions": [
      "Có, vì container là tiến trình của chính máy đó, chỉ bị giới hạn tầm nhìn",
      "Không, vì mỗi container chạy trên một nhân hệ điều hành riêng tách biệt hẳn",
      "Không, vì Docker mã hoá bộ nhớ của container nên máy chủ không đọc được",
      "Chỉ thấy nếu container được chạy với quyền root trên máy chủ đó mà thôi"
    ],
    "correctOption": 0,
    "explanation": "Container dùng chung nhân hệ điều hành với máy chủ. Nó là một tiến trình bình thường, được nhân Linux rào lại bằng namespace (chỉ nhìn thấy tiến trình, mạng, hệ thống tệp của riêng nó) và cgroup (giới hạn CPU, bộ nhớ). Từ bên trong, nó tưởng mình là cả một máy; từ bên ngoài, ps thấy nó như mọi tiến trình khác. Máy ảo thì khác: nó có nhân riêng chạy trên phần cứng ảo hoá, nặng hơn nhưng cách ly mạnh hơn.",
    "diagram": [
      {
        "label": "Image: bản đóng gói chỉ đọc, gồm nhiều lớp",
        "arrow": true
      },
      {
        "label": "docker run: tạo container từ image",
        "arrow": true
      },
      {
        "label": "Tiến trình trên nhân máy chủ, rào bằng namespace và cgroup",
        "arrow": true
      },
      {
        "label": "Lớp ghi tạm của container, mất khi xoá container"
      }
    ],
    "realWorldExample": {
      "company": "AWS Lambda và Firecracker",
      "description": "AWS chạy hàm Lambda của rất nhiều khách hàng trên cùng một đội máy chủ. Để mã của những khách hàng không quen biết nhau dùng chung một nhân là quá mạo hiểm, nên năm 2018 AWS công bố Firecracker: một trình quản lý máy ảo siêu nhẹ (microVM) mà Lambda dùng để đặt mỗi môi trường chạy hàm trong một máy ảo có nhân riêng, khởi động trong khoảng 125 mili giây. Đó là câu trả lời cho đúng giới hạn bài này nêu: container nhanh vì chung nhân, và cũng vì chung nhân nên không đủ làm ranh giới giữa những bên không tin nhau."
    },
    "quiz": [
      {
        "question": "Lệnh này chạy một ứng dụng xử lý ảnh với hạn mức bộ nhớ:\n```\n$ docker run --rm --memory 256m app-xu-ly-anh\n```\nỨng dụng nạp một ảnh cần khoảng 1 GB bộ nhớ. Chuyện gì xảy ra?",
        "options": [
          "Nhân dừng tiến trình vì vượt hạn mức của cgroup; container thoát với mã 137",
          "Ứng dụng dùng tiếp phần bộ nhớ trống của máy chủ, vì --memory chỉ là mức gợi ý",
          "Máy chủ hết bộ nhớ và mọi container khác trên máy cũng bị dừng theo nó",
          "Ứng dụng vẫn nhận đủ 1 GB, vì cgroup chỉ giới hạn CPU chứ không giới hạn bộ nhớ"
        ],
        "correct": 0,
        "explanation": "--memory ghi một hạn mức vào cgroup của container. Khi tiến trình đòi vượt hạn mức (cộng phần swap được phép, nếu máy có swap), nhân Linux giết nó bằng SIGKILL (OOM kill), nên mã thoát là 128 + 9 = 137 và docker inspect thường ghi OOMKilled: true. Hạn mức là thật chứ không phải gợi ý, cgroup giới hạn cả bộ nhớ lẫn CPU, và chính vì mỗi cgroup có trần riêng nên các container khác trên máy không bị kéo theo."
      },
      {
        "question": "Vì sao container khởi động nhanh hơn máy ảo truyền thống nhiều lần?",
        "options": [
          "Vì container được nén nhỏ hơn nhiều lần nên tải từ ổ đĩa lên bộ nhớ nhanh hơn hẳn",
          "Vì nó không phải khởi động một hệ điều hành, chỉ khởi động một tiến trình",
          "Vì container bỏ qua bước kiểm tra bảo mật mà máy ảo luôn phải thực hiện",
          "Vì Docker giữ sẵn mọi container ở trạng thái chạy nền để dùng lại ngay"
        ],
        "correct": 1,
        "explanation": "Máy ảo truyền thống phải khởi động cả một hệ điều hành, thường mất hàng chục giây; microVM như Firecracker rút việc đó còn khoảng trăm mili giây, nhưng vẫn phải khởi động một nhân. Container dùng nhân đã chạy sẵn của máy chủ, nên khởi động container gần như chỉ là khởi động tiến trình của ứng dụng - thường dưới một giây."
      },
      {
        "question": "Một image dựng trên máy Mac chip ARM, chỉ có bản linux/arm64, được chạy trên một máy chủ Linux x86 không cài thêm gì. Chuyện gì xảy ra?",
        "options": [
          "Chạy bình thường, vì container không phụ thuộc vào loại bộ xử lý nào cả",
          "Chạy được nhưng chậm hơn, vì Docker tự giả lập ARM như Docker Desktop trên Mac",
          "Báo lỗi định dạng tệp thực thi, vì mã máy trong image dành cho ARM",
          "Docker tự tải bản x86 của image từ kho nên không bao giờ có vấn đề gì"
        ],
        "correct": 2,
        "explanation": "Container dùng chung nhân và bộ xử lý của máy chủ, nên mã máy trong image phải đúng kiến trúc. Image chỉ dựng cho ARM chứa tệp thực thi ARM, và máy x86 báo \"exec format error\". Docker Desktop trên Mac chip M giả lập được image x86 (chậm hơn hẳn), nên dễ tưởng Docker luôn tự lo chiều ngược lại; một máy chủ Linux thường thì không có sẵn giả lập. Kho cũng chỉ có bản x86 khi người dựng đã đẩy image đa kiến trúc. Cách xử lý là dựng image đa kiến trúc, hoặc dựng đúng cho nền tảng đích bằng tuỳ chọn --platform."
      },
      {
        "question": "Khi nào máy ảo vẫn là lựa chọn đúng hơn container?",
        "options": [
          "Khi ứng dụng cần khởi động nhanh và chạy nhiều bản song song cùng lúc",
          "Khi cần chạy mã không tin cậy của người khác với ranh giới cách ly mạnh",
          "Khi ứng dụng viết bằng ngôn ngữ thông dịch như Python hoặc JavaScript",
          "Khi đội muốn mọi người có cùng một môi trường phát triển trên máy mình"
        ],
        "correct": 1,
        "explanation": "Container chia chung nhân với máy chủ, nên một lỗ hổng ở nhân có thể cho mã bên trong thoát ra ngoài. Với mã không tin cậy - bài nộp của người dùng, mã của khách hàng khác - ranh giới của máy ảo (nhân riêng) mạnh hơn nhiều. Khởi động nhanh, chạy nhiều bản song song, ngôn ngữ thông dịch hay môi trường phát triển giống nhau đều là chỗ container làm tốt bằng hoặc hơn máy ảo, nên chúng không phải lý do để chọn máy ảo."
      },
      {
        "question": "Container bị xoá rồi chạy lại từ cùng image. Tệp ứng dụng đã ghi vào /tmp trong lần trước còn không?",
        "options": [
          "Còn, vì Docker tự lưu mọi thay đổi vào image mỗi khi container dừng lại",
          "Còn, nếu tệp đó nhỏ hơn giới hạn dung lượng mặc định của lớp ghi tạm",
          "Chỉ còn nếu container trước đó được dừng đúng cách bằng lệnh docker stop",
          "Không còn, vì lớp ghi thuộc về container cũ và đã bị xoá theo nó"
        ],
        "correct": 3,
        "explanation": "Mỗi container có một lớp ghi riêng nằm trên các lớp chỉ đọc của image. Xoá container là xoá lớp đó. Dữ liệu cần sống qua lần xoá - cơ sở dữ liệu, tệp người dùng tải lên - phải nằm trong volume, là chủ đề của Bài 4."
      }
    ],
    "keyTakeaways": [
      "Container là tiến trình trên nhân máy chủ, được rào bằng namespace và giới hạn bằng cgroup.",
      "Image là bản đóng gói chỉ đọc; container là một lần chạy của nó, có lớp ghi riêng.",
      "Khởi động nhanh vì không phải khởi động hệ điều hành; trên Mac và Windows, Docker Desktop chạy container trong một máy ảo Linux.",
      "Cùng nhân, cùng kiến trúc bộ xử lý: image chỉ có bản ARM không chạy trên máy Linux x86.",
      "Cách ly yếu hơn máy ảo: mã không tin cậy cần ranh giới mạnh hơn."
    ],
    "practicePrompt": {
      "question": "Đồng nghiệp đề xuất chạy mã do người dùng tải lên trong container để \"an toàn tuyệt đối\". Phản hồi hợp lý nhất?",
      "options": [
        "Đồng ý, vì container được thiết kế riêng để chạy mã không đáng tin cậy của người khác",
        "Đồng ý, miễn là container được giới hạn CPU và bộ nhớ bằng cgroup",
        "Không đủ: container chia nhân với máy chủ, cần thêm lớp cách ly mạnh hơn",
        "Không nên, vì container không chạy được mã do người dùng tự tải lên"
      ],
      "correct": 2,
      "explanation": "Giới hạn tài nguyên chỉ chống việc ăn hết CPU, không chống thoát ra ngoài. Vì mọi container chia chung một nhân, một lỗ hổng ở nhân là đường ra cho mã độc. Chạy mã không tin cậy cần thêm ranh giới: máy ảo nhỏ, sandbox ở mức nhân, không quyền root, không mạng ra ngoài."
    },
    "summary": {
      "keyIdea": "Container là một tiến trình được rào lại, không phải một máy ảo thu nhỏ.",
      "formula": "Container = image chỉ đọc + lớp ghi tạm + namespace + cgroup, trên nhân của máy chủ.",
      "commonMistake": "Coi container là ranh giới bảo mật tuyệt đối, hoặc lưu dữ liệu quan trọng trong lớp ghi tạm.",
      "action": "Chạy một container, rồi dùng docker top để thấy chính tiến trình của nó với PID phía máy chủ."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy docker run --rm alpine uname -m: container báo đúng kiến trúc CPU của máy bạn, vì nó không có CPU nào khác để báo. Rồi thử kiến trúc kia - --platform linux/arm64 trên máy Linux x86, hoặc --platform linux/amd64 trên Mac chip M. Một bên báo exec format error, bên kia chạy được nhờ giả lập của Docker Desktop: cả hai đều là hệ quả của việc dùng chung phần cứng.",
      "secondary": "Bài sau: viết Dockerfile, và vì sao thứ tự các dòng quyết định bạn chờ 5 giây hay 5 phút."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Phần lớn nhầm lẫn về Docker đến từ một hình ảnh sai: container là một máy ảo nhỏ, có hệ điều hành riêng bên trong. Nó không phải vậy. Container là một tiến trình bình thường trên máy của bạn, chỉ có điều nhân Linux đã rào nó lại để nó tưởng mình đang ở một mình.\nBài này trả lời: cái rào ấy làm bằng gì, và vì sao chính nó giải thích gần hết hành vi của container - khởi động chưa tới một giây, dữ liệu mất khi xoá, image ARM không chạy trên máy x86, và cách ly yếu hơn máy ảo."
      },
      {
        "type": "feynman",
        "title": "Container giải thích bằng một toà chung cư",
        "intro": "Hình dung máy chủ là một toà nhà, và các ứng dụng là người thuê.",
        "columns": [
          "Khái niệm",
          "Toà nhà",
          "Máy chủ"
        ],
        "rows": [
          [
            "Máy ảo",
            "Mỗi người thuê xây nguyên một căn nhà riêng trong khuôn viên",
            "Mỗi ứng dụng có nhân hệ điều hành riêng"
          ],
          [
            "Container",
            "Căn hộ trong cùng toà nhà, chung móng, chung đường ống",
            "Chung nhân, riêng hệ thống tệp và mạng"
          ],
          [
            "Namespace",
            "Tường ngăn: không nhìn thấy nhà hàng xóm",
            "Chỉ thấy tiến trình, mạng, tệp của mình"
          ],
          [
            "cgroup",
            "Công tơ điện nước có giới hạn",
            "Giới hạn CPU và bộ nhớ"
          ]
        ],
        "oneLiner": "Chung móng nên xây nhanh và rẻ - và cũng vì chung móng nên tường ngăn không dày bằng hai căn nhà riêng."
      },
      {
        "type": "heading",
        "text": "Container là một tiến trình, được nhân rào lại bằng hai cơ chế"
      },
      {
        "type": "paragraph",
        "text": "**Namespace quyết định tiến trình nhìn thấy gì.** Nhân Linux cho phép đặt một tiến trình vào các không gian tên (namespace) riêng. Trong PID namespace riêng, tiến trình đầu tiên mang số 1 và không thấy tiến trình nào bên ngoài. Trong mount namespace riêng, thư mục gốc / là hệ thống tệp lấy từ image chứ không phải ổ đĩa của máy. Network namespace cho nó card mạng và localhost riêng; UTS namespace cho nó hostname riêng. Docker không tạo ra cái máy nào: nó nhờ nhân dựng mấy bức tường này rồi chạy lệnh của bạn bên trong.\n**cgroup quyết định tiến trình được dùng bao nhiêu.** Nhóm điều khiển (control group, cgroup) đặt trần cho CPU, bộ nhớ, số tiến trình. --memory 256m là một con số ghi vào cgroup: đòi vượt trần đó (cộng phần swap được phép, nếu có) thì nhân giết tiến trình (OOM kill) và container thoát với mã 137. Namespace không giới hạn tài nguyên, cgroup không che tầm nhìn; container cần cả hai.\n**Chung nhân kéo theo ba hệ quả.** Khởi động container là khởi động một tiến trình chứ không phải một hệ điều hành, nên thường mất dưới một giây, trong khi máy ảo truyền thống cần hàng chục giây để khởi động hệ điều hành của nó (microVM như Firecracker rút còn khoảng trăm mili giây, nhưng vẫn phải khởi động một nhân). Container dùng chung CPU với máy, nên mã máy trong image phải đúng kiến trúc: image chỉ dựng cho ARM (linux/arm64) chạy trên máy Linux x86 sẽ báo exec format error, trừ khi image có bản cho nhiều kiến trúc hoặc máy đã cài giả lập. Và vì cần một nhân Linux, trên Mac hay Windows, Docker Desktop chạy một máy ảo Linux nhỏ và mọi container sống trong máy ảo đó - nên ps trên máy Mac không thấy chúng, còn docker top thì thấy.\n**Image và container: như chương trình và tiến trình.** Image là hệ thống tệp chỉ đọc xếp thành nhiều lớp, kèm lệnh khởi động; nó được lưu và phân phối qua kho image (registry), gọi tên bằng thẻ (tag) như node:22-slim - một nhãn có thể bị gán lại cho bản khác. Chạy image thì Docker đặt thêm một lớp ghi mỏng lên trên: mọi tệp container tạo hay sửa nằm ở lớp đó, image bên dưới không đổi. Xoá container là xoá lớp ghi; mười container chạy từ cùng một image dùng chung các lớp chỉ đọc."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "Bên trong, sh là tiến trình số 1 và ps chỉ thấy hai tiến trình: đó là PID namespace. hostname in mã container chứ không phải tên máy: UTS namespace. Từ cửa sổ khác, docker top cho thấy chính sh ấy mang một PID lớn của máy chủ (với Docker Desktop là PID trong máy ảo Linux của nó), và docker stats đọc trần 256MiB từ cgroup. PID, mã container và mức bộ nhớ là số minh hoạ; đầu ra docker top và docker stats đã lược bớt cột.",
        "code": "# Cửa sổ 1: chạy alpine với trần bộ nhớ, đặt tên để gọi lại, xoá khi thoát\n$ docker run --rm -it --name thu --memory 256m alpine sh\n/ # ps\nPID   USER     TIME  COMMAND\n    1 root      0:00 sh\n    7 root      0:00 ps\n/ # hostname\n3f9c2a7b1d4e\n\n# Cửa sổ 2: cùng tiến trình sh, nhìn từ phía máy chủ\n$ docker top thu\nUID      PID      PPID     CMD\nroot     48213    48190    sh\n$ docker stats --no-stream thu\nNAME   CPU %   MEM USAGE / LIMIT\nthu    0.00%   812KiB / 256MiB\n\n# -p nối cổng 8080 của máy chủ vào cổng 80 trong network namespace của container\n$ docker run -d -p 8080:80 nginx"
      },
      {
        "type": "callout",
        "label": "Cách ly có giới hạn",
        "text": "Root bên trong container, với nhân, vẫn là UID 0: mặc định Docker không đổi số người dùng (user namespace remapping là tuỳ chọn phải tự bật), chỉ bỏ bớt nhiều quyền nguy hiểm và chặn một số lời gọi hệ thống. Bức tường là phần mềm, và phần mềm có lỗ: năm 2019, lỗ hổng CVE-2019-5736 trong runc - thành phần Docker dùng để khởi chạy container - cho phép một container độc hại ghi đè chính chương trình runc trên máy chủ và chạy lệnh bằng quyền root ở đó.\n**Khi nào chọn máy ảo.** Khi mã bên trong là của người bạn không tin - bài nộp của người dùng, mã của khách hàng khác - hãy đặt ranh giới bằng một nhân riêng: máy ảo, hoặc container chạy trong máy ảo nhỏ. Với mã của chính đội bạn, container là đủ, và thói quen chạy ứng dụng bằng người dùng thường (Bài 3) thu hẹp thiệt hại nếu có sự cố."
      },
      {
        "type": "closing",
        "lines": [
          "Các hành vi lạ của container ở những bài sau - dữ liệu mất khi xoá, localhost không trỏ tới container bên cạnh, image ARM không chạy trên x86 - đều suy ra từ một câu: nó là tiến trình được rào lại, không phải một cái máy.",
          "Bài sau viết Dockerfile đầu tiên, và xem các lớp của image được dựng ra sao."
        ]
      }
    ]
  },
  {
    "id": 1921,
    "slug": "dockerfile-va-bo-nho-dem-tung-lop",
    "title": "Docker, Bài 2: Dockerfile và bộ nhớ đệm từng lớp",
    "subtitle": "Đổi một dòng mã mà phải cài lại toàn bộ thư viện là dấu hiệu thứ tự các bước đang sai.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🧱",
    "track": "professional",
    "whyItMatters": "Mỗi lệnh RUN, COPY, ADD trong Dockerfile là một bước có bộ nhớ đệm (cache), và Docker dùng lại kết quả cũ cho tới bước đầu tiên có đầu vào thay đổi. Viết đúng thứ tự thì sửa một dòng mã chỉ dựng lại vài giây; viết sai thì mỗi lần sửa là một lần cài lại toàn bộ thư viện. Trên CI, khác biệt đó nhân với mọi lần đẩy mã của cả đội.",
    "openingQuestion": "Dockerfile chép toàn bộ mã nguồn vào trước, rồi mới chạy npm install. Bạn sửa một dòng CSS. Lần dựng tiếp theo chạy lại những bước nào?",
    "openingOptions": [
      "Chỉ bước chép mã, vì Docker biết npm install không phụ thuộc vào tệp CSS",
      "Bước chép mã và mọi bước sau nó, gồm cả npm install tốn vài phút",
      "Không bước nào, vì Docker chỉ dựng lại khi tệp Dockerfile thay đổi",
      "Toàn bộ các bước từ đầu, kể cả bước tải lại image nền ở dòng FROM"
    ],
    "correctOption": 1,
    "explanation": "Docker so đầu vào của từng bước với lần dựng trước: với COPY là nội dung các tệp được chép, với RUN là chính dòng lệnh. Bước đầu tiên có đầu vào khác bị dựng lại, và mọi bước sau nó cũng vậy vì chúng nằm trên một lớp đã đổi. Chép toàn bộ mã lên trước nghĩa là mọi thay đổi mã đều làm hỏng bộ nhớ đệm của npm install. Cách sửa là chép riêng tệp khai báo thư viện, cài thư viện, rồi mới chép phần mã còn lại.",
    "diagram": [
      {
        "label": "FROM: image nền",
        "arrow": true
      },
      {
        "label": "COPY tệp khai báo thư viện, rồi RUN cài thư viện",
        "arrow": true
      },
      {
        "label": "COPY phần mã còn lại",
        "arrow": true
      },
      {
        "label": "CMD: lệnh khởi động"
      }
    ],
    "realWorldExample": {
      "company": "Docker - lệnh docker init",
      "description": "docker init sinh sẵn Dockerfile cho dự án theo ngôn ngữ nó nhận ra. Với dự án Node, bước cài thư viện chạy npm ci khi chỉ nhìn thấy package.json và package-lock.json, còn COPY . . đứng sau - đúng thứ tự bài này dạy. Nó thêm một tầng nữa: một cache mount (RUN --mount=type=cache) giữ thư mục gói đã tải của npm giữa các lần dựng, nên kể cả khi tệp khoá đổi và bước npm ci buộc phải chạy lại, những gói không đổi không phải tải lại từ mạng."
    },
    "quiz": [
      {
        "question": "Docker quyết định dùng lại lớp của một bước COPY dựa vào đâu?",
        "options": [
          "Thời điểm sửa đổi cuối cùng của thư mục chứa các tệp được chép vào",
          "Nội dung của các tệp được chép, so với lần dựng trước đó",
          "Tên các tệp được chép, bất kể nội dung bên trong có đổi hay không",
          "Dung lượng tổng của các tệp, so với dung lượng ở lần dựng trước"
        ],
        "correct": 1,
        "explanation": "Với COPY và ADD, Docker tính giá trị băm từ nội dung (và siêu dữ liệu) của tệp. Sửa một ký tự là đổi giá trị băm, lớp bị dựng lại. Chỉ đổi thời gian sửa mà nội dung giữ nguyên thì vẫn dùng lại được."
      },
      {
        "question": "Vì sao RUN apt-get update đứng riêng một dòng, tách khỏi apt-get install, lại gây lỗi khó hiểu?",
        "options": [
          "Vì apt-get update không chạy được nếu không đi kèm lệnh cài đặt nào",
          "Vì hai dòng riêng tạo hai lớp làm image to gấp đôi so với một dòng",
          "Vì lớp update được dùng lại mãi, còn install thêm gói mới thì đọc danh sách cũ",
          "Vì Docker chạy các dòng RUN song song nên update có thể xong sau install"
        ],
        "correct": 2,
        "explanation": "Dòng RUN apt-get update không đổi chữ nào, nên Docker dùng lại lớp của nó từ nhiều tháng trước. Khi bạn thêm một gói vào dòng install, dòng đó được dựng lại nhưng đọc danh sách gói cũ, và có thể không tìm thấy phiên bản cần. Gộp hai lệnh vào một dòng RUN để chúng luôn được dựng lại cùng nhau."
      },
      {
        "question": "Tệp .dockerignore chỉ có một dòng node_modules. Giữa hai lần dựng bạn không sửa dòng mã nào, chỉ chạy thử ứng dụng trên máy, và nó ghi thêm vài dòng vào logs/app.log trong thư mục dự án.\n```\nFROM node:22-slim\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n```\nỞ lần dựng sau, những bước nào chạy lại?",
        "options": [
          "COPY . . và RUN npm run build, vì logs/app.log thuộc ngữ cảnh dựng và đã đổi",
          "Chỉ COPY . ., vì npm run build không đọc tệp nhật ký nên bước đó vẫn được dùng lại",
          "Không bước nào, vì Docker chỉ so những tệp được nêu tên trong Dockerfile",
          "Từ RUN npm ci trở đi, vì mọi tệp trong thư mục đều là đầu vào của npm ci"
        ],
        "correct": 0,
        "explanation": "COPY . . chép cả thư mục, nên logs/app.log là một phần đầu vào của nó: nội dung đổi, bước bị dựng lại, kéo theo npm run build vì bước này nằm trên lớp vừa đổi - dù bản thân nó không đọc tệp nhật ký. RUN npm ci không bị ảnh hưởng: đầu vào của nó là dòng lệnh và lớp bên dưới, mà lớp bên dưới chỉ chứa hai tệp khai báo. Thêm logs (và .git, .env) vào .dockerignore thì chúng không bao giờ vào ngữ cảnh dựng, và lần dựng này dùng lại toàn bộ bộ nhớ đệm."
      },
      {
        "question": "CMD và ENTRYPOINT khác nhau ở đâu?",
        "options": [
          "CMD chạy lúc dựng image, còn ENTRYPOINT chạy lúc container khởi động",
          "ENTRYPOINT là lệnh cố định; CMD là tham số mặc định, ghi đè được khi chạy",
          "CMD chỉ dùng được cho ứng dụng web, còn ENTRYPOINT dùng cho mọi loại",
          "Hai lệnh giống nhau, chỉ khác tên gọi giữa các phiên bản của Docker"
        ],
        "correct": 1,
        "explanation": "ENTRYPOINT [\"node\"] và CMD [\"server.js\"] nghĩa là mặc định chạy node server.js, còn docker run image migrate.js thì chạy node migrate.js. Cả hai đều chạy lúc container khởi động; thứ chạy lúc dựng là RUN."
      },
      {
        "question": "Viết CMD dạng mảng [\"node\", \"server.js\"] thay vì dạng chuỗi node server.js có lợi gì?",
        "options": [
          "Dạng mảng làm image nhỏ hơn vì không phải chép thêm chương trình shell vào",
          "Dạng mảng chạy nhanh hơn vì Docker biên dịch trước câu lệnh ngay lúc dựng image",
          "Chắc chắn node là tiến trình số 1, nên SIGTERM của docker stop tới thẳng nó",
          "Dạng mảng là bắt buộc với mọi image dựa trên hệ điều hành Linux hiện nay"
        ],
        "correct": 2,
        "explanation": "Dạng chuỗi được bọc thành /bin/sh -c \"node server.js\". Có shell tự thay mình bằng lệnh cuối (dash trong image Debian làm vậy với một lệnh đơn), có shell thì không; khi shell ở lại làm tiến trình số 1, SIGTERM dừng ở shell, docker stop chờ mười giây rồi gửi SIGKILL và ứng dụng không kịp đóng kết nối. Dạng mảng bỏ hẳn sự không chắc đó. Nó không làm image nhỏ đi hay chạy nhanh hơn, và dạng chuỗi vẫn hợp lệ. Ứng dụng vẫn phải tự bắt SIGTERM: nhân bỏ qua tín hiệu này với tiến trình số 1 nếu nó không đăng ký xử lý."
      }
    ],
    "keyTakeaways": [
      "Mỗi bước dựng như RUN, COPY có bộ nhớ đệm (EXPOSE, CMD chỉ là cấu hình); bước đầu tiên có đầu vào đổi sẽ dựng lại nó và mọi bước dựng sau nó.",
      "Chép tệp khai báo thư viện và cài thư viện trước, chép mã sau.",
      "Gộp apt-get update với install trong cùng một dòng RUN.",
      ".dockerignore loại node_modules, .git, .env khỏi ngữ cảnh dựng.",
      "CMD dạng mảng để ứng dụng nhận được tín hiệu dừng."
    ],
    "practicePrompt": {
      "question": "Thêm một thư viện vào package.json. Với Dockerfile đã sắp đúng thứ tự, những bước nào chạy lại?",
      "options": [
        "Chỉ bước chép mã nguồn, vì bước cài thư viện đã có sẵn trong bộ nhớ đệm",
        "Bước chép package.json, cài thư viện, và chép mã - mọi bước từ chỗ đổi trở đi",
        "Chỉ bước cài thư viện, vì Docker nhận ra chỉ có một thư viện mới được thêm",
        "Toàn bộ các bước, kể cả dòng FROM, vì tệp khai báo thư viện là tệp đặc biệt với Docker"
      ],
      "correct": 1,
      "explanation": "package.json đổi nên bước COPY chép nó bị dựng lại, kéo theo bước cài thư viện và mọi bước sau. Đó là đúng như mong muốn: thư viện đổi thì phải cài lại. Điều thứ tự tốt mang lại là những lần chỉ sửa mã - phần lớn các lần - không phải trả giá đó."
    },
    "summary": {
      "keyIdea": "Xếp các bước từ ít đổi tới hay đổi, để bộ nhớ đệm làm việc cho bạn.",
      "formula": "FROM → cài hệ thống → chép khai báo thư viện → cài thư viện → chép mã → CMD.",
      "commonMistake": "COPY . . ở đầu, khiến mỗi lần sửa mã là một lần cài lại toàn bộ thư viện.",
      "action": "Mở Dockerfile của bạn, tìm dòng COPY đầu tiên và hỏi: dòng này có chép mã nguồn không?"
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Dựng image hai lần liên tiếp và ghi thời gian. Sửa một dòng mã, dựng lại và xem những bước nào in CACHED. Nếu bước cài thư viện không nằm trong số đó, đổi thứ tự rồi đo lại.",
      "secondary": "Bài sau: làm image nhỏ và an toàn hơn bằng dựng nhiều giai đoạn."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Một Dockerfile đúng chạy được. Một Dockerfile tốt chạy được và dựng lại trong vài giây khi bạn sửa mã. Khác biệt nằm gần như trọn ở thứ tự các dòng.\nCâu hỏi của bài: Docker dựa vào đâu để dùng lại một bước cũ, và vì sao chỉ một dòng COPY đặt sai chỗ đủ bắt bạn cài lại toàn bộ thư viện sau mỗi lần sửa CSS?"
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Sửa server.js rồi dựng lại: bộ dựng (BuildKit) in CACHED cho WORKDIR, COPY package.json package-lock.json và RUN npm ci; chỉ COPY . . chạy thật, nên lần dựng mất vài giây thay vì vài phút. Chỉ RUN, COPY và ADD tạo lớp hệ thống tệp. Với BuildKit (bộ dựng mặc định từ Docker Engine 23), EXPOSE, CMD, ENTRYPOINT và LABEL chỉ ghi vào cấu hình image: sửa chúng không làm bước nào phía sau dựng lại. ENV và ARG thì khác, vì giá trị của chúng thành môi trường của các lệnh RUN phía sau - đổi giá trị là đổi khoá đệm của những RUN ấy.",
        "code": "FROM node:22-slim\nWORKDIR /app\n\n# Ít đổi: chỉ đổi khi thêm hoặc nâng thư viện\nCOPY package.json package-lock.json ./\n# Khoá đệm của bước này: chính dòng lệnh + lớp ngay dưới nó\nRUN npm ci --omit=dev\n\n# Hay đổi: mọi lần sửa mã đều đổi nội dung được chép\nCOPY . .\n\nEXPOSE 3000\n# Dạng mảng: node chạy thẳng, không qua /bin/sh -c\nCMD [\"node\", \"server.js\"]"
      },
      {
        "type": "heading",
        "text": "Bước đầu tiên có đầu vào đổi kéo theo mọi bước sau nó"
      },
      {
        "type": "paragraph",
        "text": "**Mỗi bước có một khoá bộ nhớ đệm (cache key).** Docker đi từ trên xuống. Với mỗi bước, nó ghép lớp cha - kết quả của mọi bước phía trên - với đầu vào của chính bước đó, rồi tra xem đã từng dựng tổ hợp này chưa. Đầu vào của RUN là chính dòng lệnh; của COPY và ADD là giá trị băm (checksum) nội dung các tệp được chép, nên chỉ đổi thời điểm sửa tệp mà nội dung giữ nguyên thì vẫn trùng. Tra trúng thì lấy lớp cũ, không chạy gì.\n**Vì sao một bước đổi kéo theo tất cả phía sau.** Lớp cha là một phần của khoá. COPY . . đổi thì lớp cha của mọi bước sau nó đổi, nên khoá của chúng cũng đổi, dù dòng lệnh y nguyên. Docker không biết npm ci có đọc tệp CSS hay không; nó chỉ biết nền bên dưới đã khác.\n**Hệ quả: xếp từ ít đổi tới hay đổi.** COPY . . rồi mới RUN npm ci nghĩa là mọi lần sửa mã đều làm hỏng khoá của npm ci, và mỗi lần sửa tốn vài phút. Chép riêng hai tệp khai báo, cài thư viện, rồi mới COPY . . thì sửa CSS chỉ dựng lại từ bước chép mã; thư viện chỉ cài lại khi tệp khai báo đổi.\n**Giới hạn: RUN được so bằng chữ, không bằng kết quả.** Docker không chạy lại RUN apt-get update hay RUN curl ... để xem kết quả có khác không; dòng lệnh giữ nguyên thì lớp cũ được dùng mãi, kể cả khi trên mạng đã có bản mới. Muốn lấy mới thì dựng với --no-cache hoặc đổi chính dòng lệnh. Còn máy CI dùng máy mới cho mỗi lần chạy thì không có bộ nhớ đệm cục bộ nào: phải xuất và nạp bộ nhớ đệm (docker buildx build --cache-to, --cache-from) thì thứ tự tốt mới có tác dụng ở đó."
      },
      {
        "type": "heading",
        "text": "Bốn dòng hay viết sai, mỗi dòng sai vì một lý do riêng"
      },
      {
        "type": "paragraph",
        "text": "**Gộp apt-get update với install.** RUN apt-get update đứng riêng một dòng thì lớp của nó được dùng lại mãi, vì dòng lệnh không đổi. Vài tháng sau bạn thêm một gói vào dòng install: dòng đó dựng lại nhưng đọc danh sách gói cũ, và có thể không tìm thấy phiên bản cần. Viết RUN apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/* để hai việc luôn dựng lại cùng nhau, và danh sách gói không nằm lại trong lớp.\n**npm ci thay cho npm install.** npm ci cài đúng từng phiên bản ghi trong package-lock.json và báo lỗi nếu tệp khoá lệch với package.json, nên hai lần dựng từ cùng mã cho cùng thư viện; npm install thì được phép cập nhật tệp khoá.\n**.dockerignore quyết định COPY . . chép những gì.** Khi dựng, Docker gửi cả thư mục - ngữ cảnh dựng (build context) - cho bộ dựng. Không loại node_modules, .git, logs, thư mục bản dựng thì mỗi thay đổi ở đó làm hỏng bộ nhớ đệm của COPY . ., còn .env lọt vào là bí mật đi theo image tới mọi nơi.\n**CMD dạng mảng, và ENTRYPOINT.** CMD node server.js (dạng chuỗi) được bọc thành /bin/sh -c \"node server.js\"; tuỳ shell, tiến trình số 1 có thể là shell, SIGTERM của docker stop dừng ở đó, và Docker chờ mười giây rồi giết cứng. CMD [\"node\", \"server.js\"] chạy thẳng node làm tiến trình số 1; ứng dụng vẫn phải tự bắt SIGTERM, vì nhân bỏ qua tín hiệu này với tiến trình số 1 không đăng ký xử lý. ENTRYPOINT là chương trình cố định, CMD là tham số mặc định: ENTRYPOINT [\"node\"] cộng CMD [\"server.js\"] chạy node server.js, còn docker run app migrate.js thay CMD và chạy node migrate.js. Cả hai chạy lúc container khởi động; thứ chạy lúc dựng là RUN."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Bước nào sẽ dựng lại",
        "task": "Mỗi bước có tên và danh sách tệp đầu vào. canDungLai(buoc, tepDoi) trả về tên các bước phải dựng lại khi những tệp trong tepDoi thay đổi: bước đầu tiên dùng một tệp đã đổi, và mọi bước sau nó. Sau khi hàm đúng, sắp lại mảng buocTot để sửa server.js chỉ dựng lại 2 bước (chép mã và build) thay vì 3 như bản xấu - tức bước cài thư viện không còn bị kéo theo. EXPOSE và CMD không có trong danh sách vì với BuildKit chúng chỉ là cấu hình, không phải bước dựng.",
        "starter": "const buocXau = [\n  { ten: \"FROM node:22-slim\", vao: [] },\n  { ten: \"COPY . .\", vao: [\"package.json\", \"server.js\", \"style.css\"] },\n  { ten: \"RUN npm ci\", vao: [] },\n  { ten: \"RUN npm run build\", vao: [] },\n];\nconst buocTot = [\n  { ten: \"FROM node:22-slim\", vao: [] },\n  { ten: \"COPY . .\", vao: [\"package.json\", \"server.js\", \"style.css\"] },\n  { ten: \"RUN npm ci\", vao: [] },\n  { ten: \"COPY package.json\", vao: [\"package.json\"] },\n  { ten: \"RUN npm run build\", vao: [] },\n];\n\nfunction canDungLai(buoc, tepDoi) {\n  return buoc.filter((b) => b.vao.some((t) => tepDoi.includes(t))).map((b) => b.ten);\n}\n\nfor (const [ten, ds] of [[\"xấu\", buocXau], [\"tốt\", buocTot]]) {\n  console.log(ten + \" | sửa server.js: \" + canDungLai(ds, [\"server.js\"]).length + \" bước | thêm thư viện: \" + canDungLai(ds, [\"package.json\"]).length + \" bước\");\n}",
        "solution": "const buocXau = [\n  { ten: \"FROM node:22-slim\", vao: [] },\n  { ten: \"COPY . .\", vao: [\"package.json\", \"server.js\", \"style.css\"] },\n  { ten: \"RUN npm ci\", vao: [] },\n  { ten: \"RUN npm run build\", vao: [] },\n];\nconst buocTot = [\n  { ten: \"FROM node:22-slim\", vao: [] },\n  { ten: \"COPY package.json\", vao: [\"package.json\"] },\n  { ten: \"RUN npm ci\", vao: [] },\n  { ten: \"COPY . .\", vao: [\"package.json\", \"server.js\", \"style.css\"] },\n  { ten: \"RUN npm run build\", vao: [] },\n];\n\nfunction canDungLai(buoc, tepDoi) {\n  const i = buoc.findIndex((b) => b.vao.some((t) => tepDoi.includes(t)));\n  return i < 0 ? [] : buoc.slice(i).map((b) => b.ten);\n}\n\nfor (const [ten, ds] of [[\"xấu\", buocXau], [\"tốt\", buocTot]]) {\n  console.log(ten + \" | sửa server.js: \" + canDungLai(ds, [\"server.js\"]).length + \" bước | thêm thư viện: \" + canDungLai(ds, [\"package.json\"]).length + \" bước\");\n}",
        "hints": [
          "Một bước bị dựng lại thì MỌI bước sau nó cũng vậy, kể cả những bước không dùng tệp nào - tìm chỉ số đầu tiên rồi slice.",
          "Trong buocTot, đưa COPY package.json và RUN npm ci lên trước COPY . ."
        ],
        "expectedOutput": "xấu | sửa server.js: 3 bước | thêm thư viện: 3 bước\ntốt | sửa server.js: 2 bước | thêm thư viện: 4 bước",
        "explanation": "Mã khởi đầu chỉ lấy những bước tự dùng tệp đã đổi, nên bỏ sót đúng cơ chế quan trọng nhất: bước sau nằm trên lớp vừa đổi nên khoá của nó cũng đổi, dù nó không đọc tệp nào. Với hàm đúng, bản xấu dựng lại 3 bước cho mọi thay đổi, kể cả sửa một dòng mã. Bản tốt chỉ dựng lại 2 bước khi sửa mã và trả 4 bước khi thêm thư viện - đúng như mong muốn, vì thư viện đổi thì phải cài lại."
      },
      {
        "type": "closing",
        "lines": [
          "Thứ tự các dòng là quyết định hiệu năng lớn nhất trong một Dockerfile: xếp từ ít đổi tới hay đổi, và giữ ngoài ngữ cảnh dựng mọi thứ không thuộc về image.",
          "Bài sau làm image nhỏ và an toàn hơn."
        ]
      }
    ]
  },
  {
    "id": 1922,
    "slug": "image-nho-va-an-toan",
    "title": "Docker, Bài 3: Image nhỏ và an toàn",
    "subtitle": "Trình biên dịch, bí mật và quyền root không có lý do gì để đi theo image lên máy chủ.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🛡️",
    "track": "professional",
    "whyItMatters": "Image là thứ bạn đẩy lên kho và chạy trên máy chủ. Mọi thứ nằm trong nó - trình biên dịch, công cụ gỡ lỗi, tệp .env vô tình chép vào - đều đi cùng tới đó, làm image nặng, kéo chậm, và cho kẻ tấn công thêm công cụ. Dựng nhiều giai đoạn, chạy bằng người dùng thường và ghim phiên bản là ba thói quen rẻ chặn được phần lớn rủi ro.",
    "openingQuestion": "Một bước RUN ghi khoá API vào tệp, bước RUN sau xoá tệp đó. Khoá còn nằm trong image không?",
    "openingOptions": [
      "Không, vì tệp đã bị xoá trước khi image được dựng xong hoàn toàn",
      "Không, nếu image được dựng với tuỳ chọn không dùng bộ nhớ đệm",
      "Chỉ còn trong bộ nhớ đệm trên máy dựng, không đi theo image được đẩy lên",
      "Có, vì lớp của bước đầu vẫn chứa tệp, lớp sau chỉ đánh dấu nó đã xoá"
    ],
    "correctOption": 3,
    "explanation": "Mỗi lớp là một bản ghi thay đổi, và các lớp chỉ được chồng lên chứ không bị sửa. Xoá tệp ở bước sau chỉ thêm một dấu \"đã xoá\" ở lớp mới; lớp cũ vẫn nằm nguyên trong image và ai tải image về cũng giải nén được nó. Cách đúng là không bao giờ ghi bí mật vào lớp: dùng bí mật khi dựng (build secret) được gắn tạm, hoặc truyền lúc chạy qua biến môi trường.",
    "diagram": [
      {
        "label": "Giai đoạn dựng: đủ công cụ biên dịch",
        "arrow": true
      },
      {
        "label": "Chỉ chép thành phẩm sang giai đoạn chạy",
        "arrow": true
      },
      {
        "label": "Image nền tối giản, ghim phiên bản",
        "arrow": true
      },
      {
        "label": "Chạy bằng người dùng thường, không có bí mật bên trong"
      }
    ],
    "realWorldExample": {
      "company": "Kho image công khai (tình huống minh hoạ)",
      "description": "Một nhóm đẩy image lên kho công khai để khách hàng tự triển khai. Vài tuần sau, khoá truy cập dịch vụ đám mây của họ bị dùng để chạy máy đào tiền mã hoá. Khoá nằm trong một lớp giữa của image: được chép vào để cài một gói riêng, rồi \"xoá\" ở dòng sau."
    },
    "quiz": [
      {
        "question": "Giai đoạn dung chạy COPY .npmrc ./ (tệp chứa token npm) rồi RUN npm ci. Giai đoạn chạy bắt đầu bằng FROM node:22.9-slim và chỉ có COPY --from=dung /app/dist ./dist. Token có nằm trong image cuối được đẩy lên kho không?",
        "options": [
          "Có - mọi lớp của mọi giai đoạn đều được đẩy lên kho cùng với image cuối",
          "Không - lớp chứa .npmrc thuộc giai đoạn dung, không thuộc image cuối",
          "Có - COPY --from chép sang cả lịch sử lớp của giai đoạn nguồn",
          "Không, nhưng chỉ khi giai đoạn dung có thêm RUN rm .npmrc ở cuối"
        ],
        "correct": 1,
        "explanation": "Mỗi FROM bắt đầu một chồng lớp mới. Image cuối gồm các lớp của nền cộng lớp do COPY --from tạo ra, và lớp đó chỉ chứa thư mục dist - COPY --from chép tệp, không chép lịch sử lớp. Lớp chứa .npmrc chỉ thuộc giai đoạn dung, nên không được đẩy đi, và RUN rm là thừa. Token vẫn còn trong bộ nhớ đệm dựng trên máy CI, nên cách sạch nhất vẫn là build secret: nó không bao giờ vào lớp nào."
      },
      {
        "question": "Vì sao nên chạy ứng dụng trong container bằng người dùng thường thay vì root?",
        "options": [
          "Vì người dùng thường được cấp nhiều bộ nhớ hơn theo mặc định của Docker",
          "Vì Docker từ chối chạy image có quyền root trên các máy chủ Linux hiện đại",
          "Kẻ chiếm được ứng dụng sẽ có ít quyền hơn nếu tìm được đường thoát ra",
          "Vì ứng dụng chạy bằng root không mở được cổng mạng bên trong container"
        ],
        "correct": 2,
        "explanation": "Ba lý do kia đều sai về Docker: nó không cấp bộ nhớ theo người dùng, không từ chối image chạy root - root vẫn là mặc định, chính vì vậy phải tự thêm USER - và root trong container mở cổng bình thường. Lý do thật là giới hạn thiệt hại: kẻ chiếm được tiến trình mang theo đúng quyền của tiến trình đó khi tìm đường thoát ra. Kiểm bằng docker run <image> whoami."
      },
      {
        "question": "FROM node:latest có vấn đề gì trong image chạy thật?",
        "options": [
          "Thẻ latest luôn là bản thử nghiệm chưa ổn định nên không dùng được",
          "latest chỉ tồn tại trên máy cá nhân, không kéo được từ kho image",
          "Image dựng từ latest không được phép đẩy lên kho image riêng của công ty",
          "Mỗi lần dựng có thể lấy một phiên bản khác, nên hai lần dựng không giống nhau"
        ],
        "correct": 3,
        "explanation": "latest chỉ là một thẻ trỏ vào bản mới nhất lúc bạn kéo. Nó không phải bản thử nghiệm: node:latest trỏ vào bản phát hành chính thức mới nhất, chỉ chưa chắc là bản hỗ trợ dài hạn (LTS). Nó kéo được từ mọi kho và đẩy lên kho riêng bình thường. Vấn đề duy nhất là không lặp lại được: tháng sau thẻ ấy có thể trỏ sang bản lớn tiếp theo, và cùng một Dockerfile dựng ra image khác. Ghim node:22.9-slim, chắc nhất thì ghim @sha256."
      },
      {
        "question": "Bí mật cần cho lúc CHẠY, như chuỗi kết nối cơ sở dữ liệu, nên đưa vào container thế nào?",
        "options": [
          "Truyền lúc chạy qua biến môi trường hoặc tệp gắn vào, không nằm trong image",
          "Ghi vào Dockerfile bằng lệnh ENV để mọi container dựng từ image đều có sẵn giá trị đó",
          "Chép tệp .env vào image rồi đặt quyền chỉ đọc cho người dùng ứng dụng",
          "Mã hoá bằng base64 rồi ghi vào image để người khác không đọc được"
        ],
        "correct": 0,
        "explanation": "Một image dùng cho mọi môi trường (bài sau nói kỹ): cấu hình và bí mật đến từ bên ngoài lúc chạy. ENV trong Dockerfile và tệp chép vào đều thành một phần của image. base64 chỉ là mã hoá ký tự (encoding), không phải mã hoá bảo mật (encryption): không có khoá nào cả, ai cũng giải ngược được bằng một lệnh."
      },
      {
        "question": "Image nền kiểu slim hay distroless đổi lại điều gì so với image đầy đủ?",
        "options": [
          "Nhỏ hơn, nhưng ứng dụng chạy chậm hơn vì thiếu thư viện tối ưu của bản đầy đủ",
          "Nhỏ và ít lỗ hổng hơn, nhưng thiếu công cụ gỡ lỗi (distroless thiếu cả shell)",
          "Chạy nhanh hơn nhưng chỉ hỗ trợ ứng dụng viết bằng ngôn ngữ biên dịch",
          "Nhỏ hơn nhưng không được cập nhật bản vá bảo mật thường xuyên như bản đầy đủ"
        ],
        "correct": 1,
        "explanation": "Nền nhỏ không làm ứng dụng chậm đi: node trong bản slim là cùng một chương trình node, chỉ thiếu các gói hệ thống ứng dụng không dùng. Distroless có bản cho Node, Python, Java, không chỉ cho ngôn ngữ biên dịch. Và các bản slim chính thức được dựng lại khi có bản vá như bản đầy đủ. Cái giá thật chỉ hiện ra lúc gỡ lỗi: không có curl, với distroless không có cả shell."
      }
    ],
    "keyTakeaways": [
      "Lớp chỉ chồng lên, không bị sửa: bí mật đã vào một lớp thì nằm trong image mãi.",
      "Dựng nhiều giai đoạn: công cụ dựng ở lại, chỉ thành phẩm đi tiếp.",
      "USER để chạy ứng dụng bằng người dùng thường.",
      "Ghim phiên bản image nền; latest làm hai lần dựng khác nhau.",
      "Bí mật lúc chạy đến từ bên ngoài, không nằm trong image."
    ],
    "practicePrompt": {
      "question": "Image của bạn nặng 1,2 GB, gồm cả trình biên dịch và mã nguồn TypeScript. Ứng dụng chỉ cần thư mục dist đã biên dịch. Bước đầu tiên nên làm?",
      "options": [
        "Nén image bằng công cụ bên ngoài trước khi đẩy lên kho image",
        "Tách thành hai giai đoạn: biên dịch ở giai đoạn đầu, chỉ chép dist sang giai đoạn chạy",
        "Xoá trình biên dịch và mã TypeScript bằng một dòng RUN ở cuối Dockerfile hiện tại cho gọn",
        "Chuyển sang image nền latest vì các phiên bản mới thường nhẹ hơn"
      ],
      "correct": 1,
      "explanation": "Xoá ở dòng cuối không làm image nhỏ đi: lớp chứa trình biên dịch vẫn nằm đó. Dựng nhiều giai đoạn thì giai đoạn chạy không bao giờ chứa trình biên dịch ngay từ đầu. Thường giảm từ hơn một GB xuống vài trăm MB."
    },
    "summary": {
      "keyIdea": "Image chạy chỉ nên chứa đúng thứ cần để chạy, không hơn.",
      "formula": "Image tốt = nhiều giai đoạn + nền tối giản đã ghim + USER thường + không bí mật + .dockerignore.",
      "commonMistake": "\"Xoá\" tệp nhạy cảm ở dòng sau và tưởng nó đã biến mất khỏi image.",
      "action": "Chạy docker history trên image của bạn và tìm lớp lớn nhất."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy docker history --no-trunc <image> và đọc từng lớp: lớp nào lớn bất thường, lớp nào chép tệp mà bạn không muốn đi theo image? Rồi thêm USER vào Dockerfile và kiểm lại bằng docker run <image> whoami.",
      "secondary": "Bài sau: dữ liệu và cấu hình - thứ không được nằm trong image."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Image chạy được mới là nửa đường. Nửa còn lại là nó mang theo những gì: một image 1 GB chứa trình biên dịch, shell, và đôi khi cả tệp .env, là một image vừa chậm vừa nguy hiểm. Muốn biết thứ gì lọt vào image, phải nhìn cách image được dựng.\n**Mỗi lệnh RUN, COPY hay ADD tạo ra một lớp (layer)**: bản ghi những tệp được thêm, sửa hoặc xoá so với lớp ngay dưới. Image là chồng các lớp ấy, và lớp đã ghi thì không bao giờ bị sửa lại - lệnh sau chỉ có thể đặt thêm một lớp mới lên trên. Container chạy lên thì thấy kết quả cuối của cả chồng, nhưng khi đẩy lên kho image, từng lớp được đẩy đi nguyên vẹn.\nHệ quả thứ nhất: **xoá ở bước sau không xoá được gì**. RUN rm khoa.txt chỉ thêm một dấu \"đã xoá\" ở lớp mới; tệp vẫn nằm trong lớp cũ, image không nhẹ đi một byte, và ai kéo image về cũng giải nén lớp đó ra đọc được. ENV còn lộ hơn: giá trị nằm thẳng trong cấu hình image, docker inspect là thấy. Nên thứ không được đi theo image phải không bao giờ được ghi vào nó: bí mật cần lúc dựng thì dùng build secret (RUN --mount=type=secret), chỉ được gắn tạm trong lúc lệnh chạy; bí mật cần lúc chạy thì truyền vào qua biến môi trường; còn .dockerignore chặn .env và .git ngay từ ngữ cảnh dựng.\nHệ quả thứ hai là lý do **dựng nhiều giai đoạn (multi-stage build)** hoạt động. Mỗi FROM bắt đầu một chồng lớp mới từ image nền. Giai đoạn đầu cài đủ công cụ và biên dịch; giai đoạn cuối bắt đầu lại từ nền sạch và COPY --from chỉ những thành phẩm được nêu tên. Trình biên dịch không có trong image cuối không phải vì đã bị xoá, mà vì nó chưa bao giờ thuộc chồng lớp đó."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Image cuối chỉ gồm các lớp của nền node:22.9-slim cộng các lớp của giai đoạn 2, trong đó ba lớp COPY mang package.json, node_modules đã prune và dist. docker history trên nó không có lớp nào chứa trình biên dịch, devDependencies hay mã nguồn - chúng chỉ nằm trong chồng lớp của giai đoạn dung, thứ không được đẩy đi. Dockerfile chỉ coi # là chú thích khi nó đứng đầu dòng, nên mọi chú thích ở đây nằm trên một dòng riêng.",
        "code": "# Giai đoạn 1: đủ công cụ để biên dịch. Ghim phiên bản, không dùng latest.\nFROM node:22.9-slim AS dung\nWORKDIR /app\n# Chép tệp khoá trước: lớp npm ci được dùng lại khi chỉ mã nguồn đổi.\nCOPY package.json package-lock.json ./\nRUN npm ci\n# .dockerignore chặn .env và .git, nên dòng này không chép được chúng.\nCOPY . .\n# dist/ là thành phẩm; prune bỏ devDependencies như trình biên dịch TypeScript.\nRUN npm run build && npm prune --omit=dev\n\n# Giai đoạn 2: FROM mới = chồng lớp mới, bắt đầu từ nền sạch.\nFROM node:22.9-slim\nWORKDIR /app\n# Chỉ những gì được nêu tên mới sang được đây.\nCOPY --from=dung /app/package.json ./\nCOPY --from=dung /app/node_modules ./node_modules\nCOPY --from=dung /app/dist ./dist\n# Người dùng thường có sẵn trong image node; phải viết ở giai đoạn này.\nUSER node\n# Dạng mảng: chạy node trực tiếp, không qua /bin/sh -c.\nCMD [\"node\", \"dist/server.js\"]"
      },
      {
        "type": "heading",
        "text": "Nhỏ rồi, còn phải ít quyền và dựng lại được y hệt"
      },
      {
        "type": "paragraph",
        "text": "**Ghim phiên bản image nền.** latest chỉ là một thẻ trỏ vào bản mới nhất lúc bạn kéo: hôm nay là Node 22, tháng sau có thể là bản lớn tiếp theo với thay đổi không tương thích, và cùng một Dockerfile cho ra hai image khác nhau. FROM node không ghi thẻ cũng chính là latest. Ghi node:22.9-slim thì nâng cấp thành một thay đổi có chủ đích, đi qua kiểm thử như mọi thay đổi khác; muốn chắc tuyệt đối thì ghim theo mã băm @sha256.\n**Chạy bằng người dùng thường.** Container dùng chung nhân hệ điều hành với máy chủ. Nếu ứng dụng bị chiếm và kẻ tấn công tìm được lỗ hổng để thoát ra, root trong container nhiều khả năng thành root trên máy chủ. Một dòng USER thu hẹp thiệt hại đó, và nó chỉ có hiệu lực trong giai đoạn nó được viết: USER đặt ở giai đoạn dựng không theo sang giai đoạn chạy.\n**Chọn nền nhỏ, và biết cái giá.** Nền slim bỏ phần lớn công cụ, distroless bỏ luôn cả shell. Ít gói hơn nghĩa là ít lỗ hổng phải vá và ít công cụ cho kẻ đã vào được. Đổi lại, khi cần gỡ lỗi thì bên trong không có curl, có khi không có cả shell; cách thường dùng là gắn một container gỡ lỗi riêng vào cùng không gian tiến trình, thay vì cài công cụ vào image chạy."
      },
      {
        "type": "callout",
        "label": "Quét lỗ hổng",
        "text": "Công cụ quét image đối chiếu tên và phiên bản các gói trong image với cơ sở dữ liệu lỗ hổng đã công bố. Chạy nó trong CI (chặng sau) để một gói có lỗ hổng nghiêm trọng chặn việc phát hành, thay vì được phát hiện sau khi đã chạy trên máy chủ nhiều tháng.\nGiới hạn của nó: nó chỉ biết lỗ hổng đã được công bố, trong những gói nó nhận ra; lỗi trong mã của chính bạn thì không. Đây cũng là lý do thứ hai để giữ nền nhỏ - ít gói hơn thì báo cáo ngắn hơn, và cảnh báo còn lại là về thứ ứng dụng thật sự dùng."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Rà một Dockerfile tìm năm lỗi thường gặp",
        "task": "Viết kiemTra(dockerfile, dockerignore) trả về danh sách cảnh báo theo thứ tự: \"latest\" (FROM dùng thẻ latest hoặc không ghi thẻ), \"bí mật trong ENV\" (dòng ENV có tên chứa KEY, SECRET, TOKEN hoặc PASSWORD), \"chạy bằng root\" (không có dòng USER nào sau dòng FROM cuối cùng), \"COPY . . thiếu .dockerignore cho .env\", \"CMD dạng chuỗi\". Mã hiện chỉ kiểm được thẻ latest, và kiểm sai cả nó.",
        "starter": "const dfXau = `FROM node\nWORKDIR /app\nCOPY . .\nENV API_KEY=sk_live_123\nRUN npm ci\nCMD node server.js`;\nconst dfTot = `FROM node:22.9-slim AS dung\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nFROM node:22.9-slim\nCOPY --from=dung /app/dist ./dist\nENV NODE_ENV=production\nUSER node\nCMD [\"node\", \"dist/server.js\"]`;\nconst dfNham = `FROM node:22.9-slim AS dung\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nUSER node\nFROM node:22.9-slim\nCOPY --from=dung /app/dist ./dist\nCMD [\"node\", \"dist/server.js\"]`;\n\nfunction kiemTra(df, ignore) {\n  const canh = [];\n  if (df.includes(\":latest\")) canh.push(\"latest\");\n  return canh;\n}\n\nconsole.log(\"xấu: \" + (kiemTra(dfXau, [\"node_modules\"]).join(\" | \") || \"không có cảnh báo\"));\nconsole.log(\"tốt: \" + (kiemTra(dfTot, [\"node_modules\", \".env\", \".git\"]).join(\" | \") || \"không có cảnh báo\"));\nconsole.log(\"USER sai giai đoạn: \" + (kiemTra(dfNham, [\"node_modules\", \".env\", \".git\"]).join(\" | \") || \"không có cảnh báo\"));",
        "solution": "const dfXau = `FROM node\nWORKDIR /app\nCOPY . .\nENV API_KEY=sk_live_123\nRUN npm ci\nCMD node server.js`;\nconst dfTot = `FROM node:22.9-slim AS dung\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nFROM node:22.9-slim\nCOPY --from=dung /app/dist ./dist\nENV NODE_ENV=production\nUSER node\nCMD [\"node\", \"dist/server.js\"]`;\nconst dfNham = `FROM node:22.9-slim AS dung\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nUSER node\nFROM node:22.9-slim\nCOPY --from=dung /app/dist ./dist\nCMD [\"node\", \"dist/server.js\"]`;\n\nfunction kiemTra(df, ignore) {\n  const dong = df.split(\"\\n\").map((d) => d.trim());\n  const canh = [];\n  const from = dong.filter((d) => d.startsWith(\"FROM \"));\n  if (from.some((d) => { const img = d.split(/\\s+/)[1]; return !img.includes(\":\") || img.endsWith(\":latest\"); })) canh.push(\"latest\");\n  if (dong.some((d) => d.startsWith(\"ENV \") && /KEY|SECRET|TOKEN|PASSWORD/.test(d.split(\"=\")[0]))) canh.push(\"bí mật trong ENV\");\n  const cuoiFrom = dong.map((d) => d.startsWith(\"FROM \")).lastIndexOf(true);\n  if (!dong.slice(cuoiFrom).some((d) => d.startsWith(\"USER \"))) canh.push(\"chạy bằng root\");\n  if (dong.includes(\"COPY . .\") && !ignore.includes(\".env\")) canh.push(\"COPY . . thiếu .dockerignore cho .env\");\n  if (dong.some((d) => d.startsWith(\"CMD \") && !d.slice(4).trim().startsWith(\"[\"))) canh.push(\"CMD dạng chuỗi\");\n  return canh;\n}\n\nconsole.log(\"xấu: \" + (kiemTra(dfXau, [\"node_modules\"]).join(\" | \") || \"không có cảnh báo\"));\nconsole.log(\"tốt: \" + (kiemTra(dfTot, [\"node_modules\", \".env\", \".git\"]).join(\" | \") || \"không có cảnh báo\"));\nconsole.log(\"USER sai giai đoạn: \" + (kiemTra(dfNham, [\"node_modules\", \".env\", \".git\"]).join(\" | \") || \"không có cảnh báo\"));",
        "hints": [
          "\"FROM node\" không ghi thẻ nào cũng là latest: tách tên image và kiểm có dấu hai chấm không.",
          "USER chỉ tính nếu nằm sau dòng FROM CUỐI: USER ở giai đoạn dựng không theo sang giai đoạn chạy."
        ],
        "expectedOutput": "xấu: latest | bí mật trong ENV | chạy bằng root | COPY . . thiếu .dockerignore cho .env | CMD dạng chuỗi\ntốt: không có cảnh báo\nUSER sai giai đoạn: chạy bằng root",
        "explanation": "Mã khởi đầu tìm chuỗi \":latest\", nên bỏ sót đúng trường hợp hay gặp nhất: FROM node không ghi thẻ, mà Docker hiểu là latest. Quy tắc khó nhất là USER: chỉ những dòng sau FROM cuối cùng thuộc về image chạy, vì mỗi FROM bắt đầu lại cả chồng lớp lẫn cấu hình. dfNham có USER node, nhưng ở giai đoạn dựng, nên image cuối vẫn chạy bằng root - một lời giải chỉ kiểm \"có dòng USER ở đâu đó\" sẽ in \"không có cảnh báo\" cho nó và trượt."
      },
      {
        "type": "closing",
        "lines": [
          "Nhỏ hơn, ít quyền hơn, không bí mật: ba đặc tính này rẻ để có từ đầu và đắt để thêm sau.",
          "Bài sau đưa dữ liệu và cấu hình ra khỏi image."
        ]
      }
    ]
  },
  {
    "id": 1923,
    "slug": "volume-bien-moi-truong-va-container-phu-du",
    "title": "Docker, Bài 4: Volume, biến môi trường và container phù du",
    "subtitle": "Container nên dùng xong là vứt được - nên dữ liệu và cấu hình phải sống ở chỗ khác.",
    "duration": "11 phút",
    "difficulty": "Trung bình",
    "emoji": "💾",
    "track": "professional",
    "whyItMatters": "Sức mạnh của container là thay thế được bất cứ lúc nào, và điều đó chỉ đúng khi container không giữ thứ gì không thể mất. Người mới thường mất dữ liệu lần đầu tiên chạy cơ sở dữ liệu trong container, chính vì chưa biết dữ liệu ấy đang nằm ở đâu: trong lớp ghi, trong một volume có tên, hay trong một volume vô danh không ai gắn lại.",
    "openingQuestion": "Ứng dụng của bạn lưu dữ liệu vào tệp SQLite /app/data/app.db bên trong container, không gắn volume nào. Bạn nâng image lên bản mới bằng cách xoá container cũ và chạy container mới. Dữ liệu ở đâu?",
    "openingOptions": [
      "Đã chuyển sang container mới, vì Docker tự chép dữ liệu khi cùng tên",
      "Vẫn còn trong image cũ, và có thể khôi phục bằng lệnh docker commit",
      "Đã mất, vì nó nằm trong lớp ghi của container cũ vừa bị xoá",
      "Nằm trong thư mục tạm của máy chủ và tự xoá sau hai mươi bốn giờ"
    ],
    "correctOption": 2,
    "explanation": "Không có điểm gắn nào ở /app/data, ứng dụng ghi vào lớp ghi của container. Xoá container là xoá lớp đó cùng tệp app.db; image không bao giờ chứa tệp này, nên docker commit cũng không còn gì để cứu sau khi container đã bị xoá. Volume là vùng lưu trữ nằm ngoài vòng đời container, gắn vào một đường dẫn bên trong: gắn một volume vào /app/data thì container mới gắn cùng volume thấy nguyên dữ liệu cũ.",
    "diagram": [
      {
        "label": "Image: mã và thư viện, giống nhau ở mọi môi trường",
        "arrow": true
      },
      {
        "label": "Biến môi trường: cấu hình và bí mật của từng môi trường",
        "arrow": true
      },
      {
        "label": "Volume: dữ liệu sống qua mọi lần thay container",
        "arrow": true
      },
      {
        "label": "Container: thay được bất cứ lúc nào"
      }
    ],
    "realWorldExample": {
      "company": "Image postgres chính thức trên Docker Hub",
      "description": "Dockerfile của image postgres khai báo VOLUME cho thư mục dữ liệu (với postgres:16.4 mà bài này dùng là /var/lib/postgresql/data). Vì vậy kể cả khi bạn quên -v, Docker vẫn tự tạo một volume vô danh, tên là một chuỗi băm dài, và dữ liệu nằm trong đó chứ không trong lớp ghi. Bẫy nằm ở bước sau: xoá container rồi docker run lại thì container mới nhận một volume vô danh MỚI và rỗng, Postgres khởi tạo lại từ đầu, còn dữ liệu cũ nằm trong một volume không ai gắn - chỉ tìm lại được qua docker volume ls, và chỉ cho tới khi docker volume prune dọn nó đi. Image đã cố cứu dữ liệu của bạn; đặt tên cho volume mới là phần việc của bạn."
    },
    "quiz": [
      {
        "question": "Named volume và bind mount khác nhau ở điểm nào?",
        "options": [
          "Named volume do Docker quản lý vị trí; bind mount gắn một thư mục cụ thể của máy chủ",
          "Named volume chỉ đọc được, còn bind mount cho phép cả đọc lẫn ghi dữ liệu",
          "Bind mount chỉ dùng được trên Linux, còn named volume dùng được ở mọi nơi",
          "Named volume mất theo khi container bị xoá, còn bind mount thì vẫn được giữ lại trên máy chủ"
        ],
        "correct": 0,
        "explanation": "Named volume (-v du_lieu:/var/lib/postgresql/data) để Docker lo nơi lưu, hợp cho dữ liệu của dịch vụ. Bind mount (-v ./src:/app/src) gắn đúng thư mục bạn chỉ định, hợp cho lúc phát triển: sửa mã trên máy, container thấy ngay. Cả hai đều sống qua lần xoá container."
      },
      {
        "question": "Vì sao một image nên dùng cho mọi môi trường, còn khác biệt đi qua biến môi trường?",
        "options": [
          "Vì biến môi trường được mã hoá nên an toàn hơn so với ghi vào image",
          "Vì bản đã kiểm thử ở môi trường thử chính là bản chạy ở môi trường thật",
          "Vì Docker giới hạn mỗi dự án chỉ được lưu một image trên kho",
          "Vì dựng image riêng cho từng môi trường làm lãng phí dung lượng ổ đĩa"
        ],
        "correct": 1,
        "explanation": "Dựng lại image cho môi trường thật nghĩa là thứ lên production chưa từng được kiểm thử - có thể khác thư viện, khác bản vá. Một image, nhiều bộ cấu hình, thì thứ bạn đã thử đúng là thứ bạn chạy. Đây là cùng nguyên tắc ở bài cấu hình và bí mật của chặng triển khai."
      },
      {
        "question": "Ứng dụng trong container ghi nhật ký ra tệp /app/app.log. Có vấn đề gì?",
        "options": [
          "Không có vấn đề gì nếu tệp nhật ký được xoay vòng mỗi ngày bằng một công cụ chạy định kỳ",
          "Container không được phép ghi tệp vào thư mục của chính ứng dụng",
          "Nhật ký làm lớp ghi phình to và mất khi thay container; nên ghi ra đầu ra chuẩn",
          "Tệp nhật ký sẽ bị chép vào image ở lần dựng tiếp theo của Dockerfile"
        ],
        "correct": 2,
        "explanation": "Quy ước của container là ghi nhật ký ra stdout và stderr. Docker hay nền tảng điều phối thu gom đầu ra đó, xoay vòng và chuyển tới hệ thống nhật ký. Ghi ra tệp bên trong thì docker logs không thấy, lớp ghi phình dần, và nhật ký biến mất đúng lúc cần xem - khi container vừa chết và bị thay."
      },
      {
        "question": "Chạy lúc phát triển với bind mount -v .:/app, thư mục node_modules trên máy chủ lại ghi đè node_modules đã cài trong image. Cách khắc phục phổ biến?",
        "options": [
          "Xoá node_modules trên máy chủ rồi cài lại toàn bộ bằng quyền quản trị cao nhất",
          "Bỏ hẳn bind mount và dựng lại image sau mỗi lần sửa một dòng mã",
          "Chuyển toàn bộ dự án sang dùng một trình quản lý gói khác",
          "Gắn thêm một volume riêng vào /app/node_modules để che thư mục của máy chủ"
        ],
        "correct": 3,
        "explanation": "Bind mount che toàn bộ /app bằng thư mục của máy chủ, kể cả node_modules. Nếu máy bạn là Mac còn container là Linux, thư viện có phần biên dịch sẽ không chạy. Gắn một volume vô danh vào /app/node_modules thì đường dẫn đó dùng bản trong container, còn phần còn lại vẫn là mã trên máy bạn."
      },
      {
        "question": "Ba lệnh chạy nối tiếp nhau:\n```\n$ docker run --name a -v du_lieu:/data alpine sh -c 'echo 1 > /data/x; echo 2 > /tmp/y'\n$ docker rm a\n$ docker run --rm -v du_lieu:/data alpine cat /data/x /tmp/y\n```\nLệnh cuối in ra gì?",
        "options": [
          "In 1, rồi báo không mở được /tmp/y, vì tệp đó nằm trong lớp ghi của a",
          "In 1 rồi 2, vì cả hai tệp được ghi bởi cùng một lệnh trong cùng container",
          "Báo lỗi cả hai tệp, vì docker rm a đã xoá luôn volume gắn vào container",
          "Báo lỗi cả hai tệp, vì volume chỉ gắn được vào container đã tạo ra nó"
        ],
        "correct": 0,
        "explanation": "/data nằm dưới điểm gắn của volume du_lieu, nên x được ghi vào volume - một đối tượng riêng mà docker rm không động tới (docker rm -v cũng chỉ xoá volume vô danh, không xoá volume có tên). /tmp không có điểm gắn nào, nên y nằm trong lớp ghi của container a và đi theo nó. Volume không thuộc về container nào: container mới gắn lại du_lieu thì thấy x ngay."
      }
    ],
    "keyTakeaways": [
      "Lớp ghi mất theo container; dữ liệu phải ở volume.",
      "Named volume cho dữ liệu dịch vụ, bind mount cho mã lúc phát triển.",
      "Một image, nhiều bộ cấu hình qua biến môi trường.",
      "Nhật ký ra stdout và stderr, không ra tệp bên trong.",
      "Phù du nghĩa là xoá được bất cứ lúc nào mà không mất gì."
    ],
    "practicePrompt": {
      "question": "Ứng dụng lưu ảnh người dùng tải lên vào /app/uploads trong container. Bạn sắp chạy ba bản sao sau bộ cân bằng tải. Rủi ro là gì?",
      "options": [
        "Ảnh nằm ở container nào nhận yêu cầu tải lên, hai bản kia không thấy, và mất khi thay",
        "Mỗi ảnh bị ghi ba lần, vì lớp ghi được đồng bộ giữa ba bản sao cùng image",
        "Bộ cân bằng tải không chuyển được yêu cầu có tệp đính kèm lớn tới container",
        "Không có rủi ro, vì ba container dựng từ cùng một image nên thấy cùng các tệp"
      ],
      "correct": 0,
      "explanation": "Lớp ghi là riêng của từng container. Ảnh tải lên bản sao A thì yêu cầu xem ảnh rơi vào B sẽ báo không tìm thấy, và mọi ảnh biến mất ở lần triển khai kế tiếp. Tệp người dùng thuộc về một kho lưu trữ đối tượng dùng chung, hoặc ít nhất một volume dùng chung."
    },
    "summary": {
      "keyIdea": "Tách ba thứ: mã trong image, cấu hình trong biến môi trường, dữ liệu trong volume.",
      "formula": "Container phù du = image bất biến + cấu hình từ ngoài + dữ liệu ngoài vòng đời container.",
      "commonMistake": "Chạy cơ sở dữ liệu trong container mà không gắn volume vào thư mục dữ liệu.",
      "action": "Liệt kê mọi đường dẫn mà ứng dụng của bạn ghi vào, và kiểm từng đường dẫn nằm ở đâu."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy docker inspect <container> --format '{{json .Mounts}}' cho từng container giữ dữ liệu. Mounts rỗng nghĩa là dữ liệu đang nằm trong lớp ghi. Một mount có Type là volume mà Name là chuỗi băm dài là volume vô danh: dữ liệu sống qua lần xoá container, nhưng container thay thế sẽ không tự gắn lại nó - đổi sang volume có tên ngay hôm nay.",
      "secondary": "Bài sau: chạy nhiều dịch vụ cùng nhau bằng Compose."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Container được thiết kế để thay được: nâng phiên bản, dời sang máy khác, chạy thêm bản sao đều là xoá container cũ và chạy cái mới. Thứ gì bạn để trong container thì cũng bị thay theo nó. Một container là phù du (ephemeral) khi xoá nó đi không mất gì đáng giữ - kể cả khi nó đã chạy nhiều tháng.\nBài này trả lời: mỗi thứ ứng dụng ghi ra - một dòng trong cơ sở dữ liệu, một ảnh tải lên, một dòng nhật ký - và mỗi thứ nó cần đọc vào - chuỗi kết nối, mật khẩu - phải nằm ở đâu để điều đó đúng."
      },
      {
        "type": "heading",
        "text": "Một tệp sống hay chết theo container tuỳ vào việc nó nằm dưới điểm gắn nào"
      },
      {
        "type": "paragraph",
        "text": "**Lớp ghi: riêng, và chết cùng container.** Khi container chạy, Docker đặt một lớp ghi mỏng lên trên các lớp chỉ đọc của image. Tệp mới được ghi thẳng vào lớp này; sửa một tệp có sẵn trong image thì tệp được chép lên lớp ghi rồi mới sửa (copy-on-write). Lớp ghi thuộc đúng một container: bản sao khác không thấy, docker rm xoá nó. Nó cũng chậm hơn volume khi ghi nhiều, vì mọi lần ghi đi qua storage driver.\n**Volume: một điểm gắn thay chỗ cho cả thư mục.** -v du_lieu:/data gắn một vùng lưu trữ vào /data; mọi thứ ghi dưới đường dẫn đó đi thẳng vào volume, không chạm lớp ghi. Volume là đối tượng riêng: docker rm không xoá nó, container khác gắn lại được. Volume có tên (named volume) mang tên bạn đặt. Volume vô danh (anonymous volume) mang tên là một chuỗi băm, sinh ra khi bạn viết -v /data không kèm tên hoặc khi image khai báo VOLUME; dữ liệu trong nó sống qua docker rm, nhưng container thay thế không tự gắn lại nó, và docker rm -v hay docker run --rm xoá nó cùng container.\n**Bind mount: một thư mục cụ thể của máy bạn.** -v \"$PWD\":/app đặt thư mục dự án lên /app: sửa mã trên máy, container thấy ngay. Nó che toàn bộ những gì image có ở /app, kể cả node_modules đã cài cho Linux. Mẹo -v /app/node_modules gắn thêm một volume vô danh đúng ở đường dẫn đó; volume mới rỗng được Docker chép sẵn nội dung của image vào, nên container giữ bản node_modules của mình. Bind mount hợp lúc phát triển; trên máy chủ, nó buộc container vào cấu trúc thư mục của đúng một máy.\n**Biến môi trường: cấu hình đến lúc chạy.** Một image cho mọi môi trường, khác biệt đi qua -e hay --env-file, nên thứ đã kiểm thử là đúng thứ được chạy. Bí mật trong biến môi trường không nằm trong image, nhưng cũng không vô hình: docker inspect in nguyên văn, và tiến trình con thừa hưởng nó. Nhiều image chính thức như postgres nhận thêm POSTGRES_PASSWORD_FILE để đọc mật khẩu từ một tệp được gắn vào.\n**Nhật ký: ra stdout và stderr, không ra tệp.** Docker thu đầu ra chuẩn, docker logs đọc được nó, nền tảng chuyển nó đi. Nhật ký ghi ra tệp bên trong thì làm phình lớp ghi và mất đúng lúc cần xem: khi container vừa chết và bị thay."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "docker diff liệt kê nội dung lớp ghi của một container (A là thêm, C là đổi), và docker rm xoá lớp đó. Volume du_lieu thì đi qua hai container --rm khác nhau mà vẫn giữ 120. Với khối 3, docker inspect pg in POSTGRES_PASSWORD nguyên văn trong Config.Env: biến môi trường giữ bí mật khỏi image, không giữ nó khỏi người chạy được lệnh docker. Về dọn dẹp: docker system prune xoá container đã dừng, mạng không dùng, image treo và bộ nhớ đệm dựng, nhưng không đụng tới volume; thêm --volumes thì nó xoá cả volume không còn container nào dùng - từ Docker Engine 23 mặc định chỉ volume vô danh.",
        "code": "# 1. Không điểm gắn: tệp nằm trong lớp ghi của container\n$ docker run --name thu alpine sh -c 'echo 120 > /don.txt'\n$ docker diff thu\nA /don.txt\n$ docker rm thu\n\n# 2. Volume có tên: sống qua lần xoá container\n$ docker volume create du_lieu\n$ docker run --rm -v du_lieu:/data alpine sh -c 'echo 120 > /data/don.txt'\n$ docker run --rm -v du_lieu:/data alpine cat /data/don.txt\n120\n\n# 3. Postgres: volume có tên cho thư mục dữ liệu, mật khẩu đưa vào lúc chạy\n$ docker run -d --name pg -e POSTGRES_PASSWORD=\"$PG_MAT_KHAU\" \\\n    -v du_lieu_pg:/var/lib/postgresql/data postgres:16.4\n\n# 4. Phát triển: bind mount mã nguồn, volume vô danh giữ node_modules của image\n$ docker run -v \"$PWD\":/app -v /app/node_modules -p 3000:3000 app-dev"
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Dữ liệu nào sống qua một lần thay container",
        "task": "Mô phỏng: container có lớp ghi riêng (một Map), volume gắn vào các đường dẫn. ghi(c, duong, noiDung) phải ghi vào volume nếu duong nằm dưới một điểm gắn, ngược lại vào lớp ghi. thayContainer tạo container mới cùng điểm gắn (lớp ghi mới rỗng). Sửa hàm ghi và hàm doc, rồi thêm điểm gắn cần thiết vào cauHinh để cơ sở dữ liệu và ảnh tải lên sống sót, còn tệp tạm thì không cần.",
        "starter": "const volume = { du_lieu_pg: new Map(), anh: new Map() };\nconst cauHinh = { gan: { \"/var/lib/postgresql/data\": \"du_lieu_pg\" } };\n\nconst taoContainer = () => ({ lopGhi: new Map(), gan: cauHinh.gan });\nfunction ghi(c, duong, nd) { c.lopGhi.set(duong, nd); }\nfunction doc(c, duong) { return c.lopGhi.get(duong) ?? \"(mất)\"; }\n\nlet c = taoContainer();\nghi(c, \"/var/lib/postgresql/data/bang_don\", \"120 đơn\");\nghi(c, \"/app/uploads/anh1.png\", \"ảnh\");\nghi(c, \"/tmp/cache\", \"tạm\");\nc = taoContainer();\nfor (const d of [\"/var/lib/postgresql/data/bang_don\", \"/app/uploads/anh1.png\", \"/tmp/cache\"]) console.log(d + \": \" + doc(c, d));",
        "solution": "const volume = { du_lieu_pg: new Map(), anh: new Map() };\nconst cauHinh = { gan: { \"/var/lib/postgresql/data\": \"du_lieu_pg\", \"/app/uploads\": \"anh\" } };\n\nconst taoContainer = () => ({ lopGhi: new Map(), gan: cauHinh.gan });\nconst noiLuu = (c, duong) => {\n  const diem = Object.keys(c.gan).find((g) => duong === g || duong.startsWith(g + \"/\"));\n  return diem ? volume[c.gan[diem]] : c.lopGhi;\n};\nfunction ghi(c, duong, nd) { noiLuu(c, duong).set(duong, nd); }\nfunction doc(c, duong) { return noiLuu(c, duong).get(duong) ?? \"(mất)\"; }\n\nlet c = taoContainer();\nghi(c, \"/var/lib/postgresql/data/bang_don\", \"120 đơn\");\nghi(c, \"/app/uploads/anh1.png\", \"ảnh\");\nghi(c, \"/tmp/cache\", \"tạm\");\nc = taoContainer();\nfor (const d of [\"/var/lib/postgresql/data/bang_don\", \"/app/uploads/anh1.png\", \"/tmp/cache\"]) console.log(d + \": \" + doc(c, d));",
        "hints": [
          "Tìm điểm gắn mà đường dẫn nằm dưới nó (bằng đúng điểm gắn, hoặc bắt đầu bằng điểm gắn cộng dấu /); có thì dùng volume, không thì dùng lớp ghi.",
          "Ảnh tải lên cần một điểm gắn cho /app/uploads."
        ],
        "expectedOutput": "/var/lib/postgresql/data/bang_don: 120 đơn\n/app/uploads/anh1.png: ảnh\n/tmp/cache: (mất)",
        "explanation": "Mã khởi đầu ghi mọi thứ vào lớp ghi, nên container mới thấy mất hết - đúng điều xảy ra với ứng dụng không gắn volume. Điểm mấu chốt là so theo đường dẫn: một tệp vào volume khi đường dẫn của nó bằng hoặc nằm dưới một điểm gắn. Vì vậy ảnh tải lên cần điểm gắn riêng cho /app/uploads, còn /tmp/cache để trong lớp ghi là đúng: mất nó không sao, và giữ nó lại chỉ làm volume đầy rác."
      },
      {
        "type": "closing",
        "lines": [
          "Trước khi xoá một container, hỏi: thứ gì của nó nằm ngoài mọi điểm gắn? Câu trả lời phải là \"không có gì đáng giữ\" - đó là định nghĩa phù du.",
          "Bài sau ghép nhiều container thành một hệ thống bằng Compose."
        ]
      }
    ]
  },
  {
    "id": 1924,
    "slug": "nhieu-dich-vu-voi-compose",
    "title": "Docker, Bài 5: Nhiều dịch vụ với Compose",
    "subtitle": "Ứng dụng, cơ sở dữ liệu, bộ đệm: một tệp mô tả, một lệnh dựng cả hệ thống.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🧩",
    "track": "professional",
    "whyItMatters": "Ứng dụng thật hiếm khi là một container: có cơ sở dữ liệu, bộ đệm, hàng đợi, tiến trình chạy nền. Compose mô tả cả hệ thống trong một tệp để ai cũng dựng được bằng một lệnh. Hai lỗi kinh điển của người mới - kết nối tới localhost và ứng dụng khởi động trước cơ sở dữ liệu - đều đến từ việc chưa hiểu mạng và thứ tự khởi động của nó.",
    "openingQuestion": "Trong Compose, container app kết nối cơ sở dữ liệu bằng chuỗi postgres://localhost:5432. Chuyện gì xảy ra?",
    "openingOptions": [
      "Kết nối thành công, vì mọi container trong Compose đều chung địa chỉ localhost",
      "Kết nối thành công nếu cổng 5432 đã được mở ra máy chủ bằng mục ports",
      "Báo lỗi xác thực, vì localhost không được phép đăng nhập vào Postgres",
      "Kết nối bị từ chối, vì localhost trong container app là chính container app"
    ],
    "correctOption": 3,
    "explanation": "Mỗi container có không gian mạng riêng, nên localhost bên trong app là chính app - nơi không có Postgres nào đang nghe. Compose tạo một mạng chung và cho mỗi dịch vụ một tên DNS bằng đúng tên dịch vụ: app kết nối tới postgres://db:5432. Mục ports chỉ mở cổng ra máy chủ cho bạn truy cập từ bên ngoài; giữa các container thì không cần.",
    "diagram": [
      {
        "label": "compose.yaml mô tả các dịch vụ",
        "arrow": true
      },
      {
        "label": "Compose tạo một mạng chung",
        "arrow": true
      },
      {
        "label": "Mỗi dịch vụ gọi nhau bằng tên dịch vụ",
        "arrow": true
      },
      {
        "label": "depends_on và healthcheck quyết định thứ tự sẵn sàng"
      }
    ],
    "realWorldExample": {
      "company": "Sentry - bản tự lưu trữ (self-hosted)",
      "description": "Sentry phát hành bản tự lưu trữ của mình dưới dạng một kho mã (getsentry/self-hosted) chứa tệp Compose với vài chục dịch vụ: Postgres, Redis, Kafka, ClickHouse cùng các worker của chính Sentry. Người cài chạy tập lệnh install.sh rồi khởi động cả hệ thống bằng docker compose, thay vì tự dựng và nối từng thành phần. Ở quy mô ấy, hai bài học của bài này không còn là lý thuyết: mọi dịch vụ tìm nhau bằng tên trong mạng của Compose, và các dịch vụ phía sau phải chờ hạ tầng báo khoẻ bằng healthcheck, vì Kafka hay ClickHouse cần lâu hơn nhiều so với một tiến trình vừa bắt đầu."
    },
    "quiz": [
      {
        "question": "depends_on: [db] đảm bảo điều gì?",
        "options": [
          "Container db được khởi động trước, nhưng không đảm bảo Postgres đã sẵn sàng nhận kết nối",
          "Ứng dụng chỉ được khởi động sau khi cơ sở dữ liệu đã chạy xong toàn bộ các migration đang chờ",
          "Nếu db dừng thì Compose tự dừng luôn ứng dụng để tránh lỗi dây chuyền",
          "Ứng dụng và cơ sở dữ liệu luôn được đặt trên cùng một máy chủ vật lý"
        ],
        "correct": 0,
        "explanation": "Container đã chạy khác với dịch vụ đã sẵn sàng: Postgres cần vài giây để khởi tạo trước khi nhận kết nối. depends_on dạng ngắn chỉ chờ container được khởi động. Muốn chờ sẵn sàng thì cần healthcheck cho db và depends_on với condition: service_healthy."
      },
      {
        "question": "Mục ports: [\"5432:5432\"] trên dịch vụ db để làm gì?",
        "options": [
          "Để container app trong cùng Compose kết nối được tới cơ sở dữ liệu",
          "Để máy chủ và mọi thứ ngoài mạng Compose truy cập được cổng đó",
          "Để Postgres biết phải lắng nghe trên cổng nào bên trong container",
          "Để giới hạn chỉ cho phép đúng một kết nối cùng lúc tới cơ sở dữ liệu"
        ],
        "correct": 1,
        "explanation": "Giữa các container cùng mạng Compose, app gọi db:5432 mà không cần ports. ports mở cổng ra máy chủ - tiện khi bạn muốn dùng công cụ quản trị trên máy mình, nhưng trên máy chủ thật nó có thể mở cơ sở dữ liệu ra Internet. Chỉ mở những cổng cần truy cập từ ngoài."
      },
      {
        "question": "Ứng dụng khởi động lúc db chưa sẵn sàng và thoát với lỗi kết nối. Ngoài healthcheck, ứng dụng nên tự làm gì?",
        "options": [
          "Không làm gì, vì việc chờ đợi hoàn toàn là trách nhiệm của Compose",
          "Tăng thời gian chờ kết nối lên vài phút cho mỗi lần thử duy nhất",
          "Thử kết nối lại có lùi dần trong một khoảng, rồi mới báo lỗi và thoát",
          "Khởi động mà không cần cơ sở dữ liệu và bỏ qua mọi lỗi kết nối"
        ],
        "correct": 2,
        "explanation": "Trên máy chủ thật, cơ sở dữ liệu có thể khởi động lại bất cứ lúc nào, không chỉ lúc đầu. Ứng dụng tự thử lại có lùi dần (bài giới hạn tần suất ở chặng API) thì chịu được cả hai trường hợp. healthcheck giúp lúc khởi động, thử lại giúp suốt đời chạy."
      },
      {
        "question": "Vì sao không nên ghi mật khẩu cơ sở dữ liệu trực tiếp trong compose.yaml được commit?",
        "options": [
          "Vì Compose không đọc được giá trị có ký tự đặc biệt trong tệp yaml",
          "Vì mật khẩu trong yaml làm các container khởi động chậm hơn đáng kể",
          "Vì Compose chỉ nhận mật khẩu từ một tệp riêng có tên là password.txt",
          "Vì tệp đó nằm trong lịch sử Git, ai có quyền đọc kho mã cũng thấy"
        ],
        "correct": 3,
        "explanation": "Compose đọc biến từ tệp .env cạnh compose.yaml, nên viết POSTGRES_PASSWORD: ${PG_MAT_KHAU} và để .env ngoài Git. Mật khẩu đã commit thì xoá ở commit sau vẫn còn trong lịch sử - phải đổi mật khẩu, không chỉ xoá dòng."
      },
      {
        "question": "Cả hai dịch vụ đều lên, nhưng thỉnh thoảng app chết ngay lần khởi động đầu vì không kết nối được db:\n```\nservices:\n  app:\n    build: .\n    depends_on: [db]\n  db:\n    image: postgres:16.4\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -h localhost -U app\"]\n      interval: 2s\n      retries: 15\n```\nSửa chỗ nào?",
        "options": [
          "Đổi depends_on của app thành db: { condition: service_healthy }",
          "Tăng retries lên 50, vì depends_on đang chờ healthcheck mà thử chưa đủ lần",
          "Thêm ports: [\"5432:5432\"] cho db để app thấy cổng 5432",
          "Viết db lên trước app, vì Compose khởi động dịch vụ theo thứ tự trong tệp"
        ],
        "correct": 0,
        "explanation": "Dạng ngắn depends_on: [db] chỉ chờ container db được khởi động; healthcheck đã khai báo nhưng không ai chờ nó. condition: service_healthy mới bắt app chờ tới khi pg_isready báo khoẻ. Tăng retries không đổi gì vì dạng ngắn không đọc healthcheck; ports chỉ mở cổng ra máy chủ, giữa hai container thì không cần; còn thứ tự viết trong tệp không quyết định thứ tự khởi động - depends_on mới quyết định."
      }
    ],
    "keyTakeaways": [
      "Mỗi dịch vụ gọi nhau bằng tên dịch vụ trên mạng chung; localhost là chính container đó.",
      "ports mở ra máy chủ; giữa các container không cần.",
      "depends_on chỉ chờ khởi động; chờ sẵn sàng cần healthcheck và service_healthy.",
      "Ứng dụng vẫn nên tự thử lại kết nối có lùi dần.",
      "Bí mật qua biến từ .env, không ghi thẳng vào compose.yaml."
    ],
    "practicePrompt": {
      "question": "docker compose up chạy tốt trên máy bạn nhưng trên máy đồng nghiệp app báo \"connection refused\" ngay lần đầu, chạy lại thì được. Nguyên nhân khả dĩ nhất?",
      "options": [
        "Máy đồng nghiệp thiếu bộ nhớ nên Compose từ chối khởi động cơ sở dữ liệu",
        "App khởi động trước khi db sẵn sàng; máy bạn nhanh nên tình cờ kịp",
        "Hai phiên bản Compose khác nhau đọc cùng tệp yaml theo hai cách khác nhau",
        "Tường lửa trên máy đồng nghiệp chặn kết nối nội bộ giữa các container"
      ],
      "correct": 1,
      "explanation": "Lỗi chỉ ở lần đầu và biến mất khi chạy lại là dấu hiệu tranh chấp về thời gian: lần hai db đã khởi tạo xong. Máy nhanh che lỗi này đi. Sửa bằng healthcheck cho db, depends_on với service_healthy, và thử lại có lùi dần trong ứng dụng."
    },
    "summary": {
      "keyIdea": "Compose biến \"cài năm thứ theo hướng dẫn ba trang\" thành một tệp và một lệnh.",
      "formula": "Gọi nhau bằng tên dịch vụ + healthcheck + depends_on service_healthy + bí mật từ .env.",
      "commonMistake": "Kết nối tới localhost giữa hai container, hoặc tin depends_on nghĩa là đã sẵn sàng.",
      "action": "Viết compose.yaml cho dự án của bạn và thử dựng nó trên một máy sạch."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy docker compose down -v rồi docker compose up trên dự án của bạn - dựng từ số không, như một người mới. Nếu cần bất kỳ bước tay nào ngoài hai lệnh đó, ghi nó vào compose.yaml hoặc vào tập lệnh khởi tạo.",
      "secondary": "Bài sau: dự án đóng gói trọn một ứng dụng."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Một container là một dịch vụ. Ứng dụng thật thì cần vài dịch vụ - ứng dụng, cơ sở dữ liệu, bộ đệm - nói chuyện với nhau, khởi động đúng thứ tự, và dựng lại được trên máy bất kỳ bằng một lệnh. Docker Compose mô tả cả hệ thống ấy trong một tệp compose.yaml.\nBài này trả lời hai câu hỏi nằm ở chỗ nối giữa các container: app tìm thấy cơ sở dữ liệu bằng cách nào, và làm sao nó biết cơ sở dữ liệu đã sẵn sàng nhận kết nối."
      },
      {
        "type": "heading",
        "text": "Trong Compose, các dịch vụ tìm nhau bằng tên chứ không bằng localhost"
      },
      {
        "type": "paragraph",
        "text": "**localhost là chính container đó.** Nhớ Bài 1: mỗi container có network namespace riêng, với card mạng và localhost riêng. localhost trong app là app, nơi không có Postgres nào đang nghe.\n**Compose dựng một mạng và một bộ phân giải tên.** docker compose up tạo một mạng riêng cho dự án (tên mặc định là <tên dự án>_default) và gắn mọi dịch vụ vào đó. Docker chạy sẵn một máy chủ DNS cho mạng này, nên trong app, tên db phân giải ra địa chỉ hiện tại của container db. Địa chỉ IP đổi khi container được tạo lại; tên thì không - vì vậy chuỗi kết nối viết db:5432 và đúng trên mọi máy.\n**ports là cửa ra máy chủ, không phải cửa giữa các container.** Giữa hai dịch vụ cùng mạng, mọi cổng mà container đang nghe đều gọi được bằng tên. ports: [\"5432:5432\"] chỉ mở cổng ra máy chủ, tiện để dùng công cụ quản trị trên máy bạn; trên máy chủ thật, nó có thể mở cơ sở dữ liệu ra Internet.\n**Đã khởi động chưa phải đã sẵn sàng.** depends_on dạng ngắn chỉ chờ container kia được khởi động, trong khi Postgres cần vài giây khởi tạo trước khi nhận kết nối. healthcheck là một lệnh mà Docker Engine chạy định kỳ bên trong container (ở đây là pg_isready) - Compose chỉ khai báo nó và đọc trạng thái; trạng thái chuyển từ starting sang healthy khi lệnh thành công, và chỉ condition: service_healthy mới chờ trạng thái đó.\n**Giới hạn: depends_on chỉ có tác dụng lúc khởi động.** db khởi động lại giữa chừng thì không ai chờ hộ app, nên app vẫn phải tự thử kết nối lại có lùi dần. Compose cũng chỉ điều khiển một máy; chạy trên nhiều máy, tự thay container chết và mở rộng theo tải là việc của nền tảng điều phối."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Chỉ app có ports, vì chỉ app cần mở ra máy chủ. ${PG_MAT_KHAU} được Compose thay bằng giá trị trong tệp .env cùng thư mục, và .env nằm trong .gitignore - mật khẩu đã commit thì xoá ở commit sau vẫn còn trong lịch sử Git. Sau docker compose up -d, docker compose ps cho thấy db ở trạng thái Up (healthy), và app chỉ được khởi động sau khi db đạt trạng thái đó.",
        "code": "services:\n  app:\n    build: .\n    ports: [\"3000:3000\"]\n    environment:\n      # Tên dịch vụ db, không phải localhost\n      DATABASE_URL: postgres://app:${PG_MAT_KHAU}@db:5432/app\n      REDIS_URL: redis://cache:6379\n    depends_on:\n      # Chờ db báo khoẻ, không chỉ chờ nó bắt đầu\n      db: { condition: service_healthy }\n      cache: { condition: service_started }\n  db:\n    image: postgres:16.4\n    environment:\n      POSTGRES_USER: app\n      # Compose thay bằng giá trị trong tệp .env\n      POSTGRES_PASSWORD: ${PG_MAT_KHAU}\n    volumes: [\"du_lieu_pg:/var/lib/postgresql/data\"]\n    # Không có ports: app gọi db qua mạng của Compose\n    healthcheck:\n      # -h localhost: kiểm qua TCP, đúng đường app sẽ kết nối\n      test: [\"CMD-SHELL\", \"pg_isready -h localhost -U app\"]\n      interval: 2s\n      retries: 15\n  cache:\n    image: redis:7.4\nvolumes:\n  du_lieu_pg:"
      },
      {
        "type": "comparison",
        "left": {
          "label": "Đã khởi động",
          "text": "Tiến trình postgres đã chạy nhưng còn đang khởi tạo thư mục dữ liệu, chưa nhận kết nối. depends_on dạng ngắn (condition: service_started) chỉ chờ tới đây."
        },
        "right": {
          "label": "Đã sẵn sàng",
          "text": "pg_isready trả về thành công và Docker đánh dấu db là healthy. condition: service_healthy chờ tới đây, nên lần kết nối đầu tiên của app thành công."
        }
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Thứ tự khởi động và thời điểm sẵn sàng",
        "task": "Mỗi dịch vụ có thời gian khởi động (giây), phụ thuộc, và kiểu chờ: \"khoi_dong\" (chỉ chờ dịch vụ kia bắt đầu) hoặc \"san_sang\" (chờ nó khởi động xong). Viết tinh(dv) trả về mốc bắt đầu và mốc sẵn sàng của từng dịch vụ. Rồi đổi kiểu chờ trong cauHinh để app không bao giờ bắt đầu trước khi db sẵn sàng. Mã hiện cho mọi dịch vụ bắt đầu ở giây 0.",
        "starter": "const cauHinh = {\n  db: { khoiDong: 6, phuThuoc: {} },\n  cache: { khoiDong: 1, phuThuoc: {} },\n  migrate: { khoiDong: 2, phuThuoc: { db: \"khoi_dong\" } },\n  app: { khoiDong: 2, phuThuoc: { db: \"khoi_dong\", cache: \"khoi_dong\", migrate: \"san_sang\" } },\n};\n\nfunction tinh(dv) {\n  const kq = {};\n  for (const ten of Object.keys(dv)) kq[ten] = { batDau: 0, sanSang: dv[ten].khoiDong };\n  return kq;\n}\n\nconst kq = tinh(cauHinh);\nfor (const [ten, t] of Object.entries(kq)) console.log(ten + \": bắt đầu \" + t.batDau + \"s, sẵn sàng \" + t.sanSang + \"s\");\nconsole.log(\"app bắt đầu trước khi db sẵn sàng: \" + (kq.app.batDau < kq.db.sanSang));\nconsole.log(\"migrate bắt đầu trước khi db sẵn sàng: \" + (kq.migrate.batDau < kq.db.sanSang));",
        "solution": "const cauHinh = {\n  db: { khoiDong: 6, phuThuoc: {} },\n  cache: { khoiDong: 1, phuThuoc: {} },\n  migrate: { khoiDong: 2, phuThuoc: { db: \"san_sang\" } },\n  app: { khoiDong: 2, phuThuoc: { db: \"san_sang\", cache: \"khoi_dong\", migrate: \"san_sang\" } },\n};\n\nfunction tinh(dv) {\n  const kq = {};\n  const giai = (ten) => {\n    if (kq[ten]) return kq[ten];\n    let batDau = 0;\n    for (const [pt, kieu] of Object.entries(dv[ten].phuThuoc)) {\n      const t = giai(pt);\n      batDau = Math.max(batDau, kieu === \"san_sang\" ? t.sanSang : t.batDau);\n    }\n    return (kq[ten] = { batDau, sanSang: batDau + dv[ten].khoiDong });\n  };\n  for (const ten of Object.keys(dv)) giai(ten);\n  return kq;\n}\n\nconst kq = tinh(cauHinh);\nfor (const [ten, t] of Object.entries(kq)) console.log(ten + \": bắt đầu \" + t.batDau + \"s, sẵn sàng \" + t.sanSang + \"s\");\nconsole.log(\"app bắt đầu trước khi db sẵn sàng: \" + (kq.app.batDau < kq.db.sanSang));\nconsole.log(\"migrate bắt đầu trước khi db sẵn sàng: \" + (kq.migrate.batDau < kq.db.sanSang));",
        "hints": [
          "Mốc bắt đầu của một dịch vụ = lớn nhất trong các mốc nó phải chờ: mốc bắt đầu (chờ khởi động) hoặc mốc sẵn sàng (chờ sẵn sàng) của từng phụ thuộc. Tính đệ quy.",
          "migrate chạy lệnh vào db nên cũng phải chờ db sẵn sàng, không chỉ app."
        ],
        "expectedOutput": "db: bắt đầu 0s, sẵn sàng 6s\ncache: bắt đầu 0s, sẵn sàng 1s\nmigrate: bắt đầu 6s, sẵn sàng 8s\napp: bắt đầu 8s, sẵn sàng 10s\napp bắt đầu trước khi db sẵn sàng: false\nmigrate bắt đầu trước khi db sẵn sàng: false",
        "explanation": "Mã khởi đầu cho mọi dịch vụ bắt đầu ở giây 0, như thể không ai chờ ai. Với hàm đúng, cấu hình cũ lộ ra hai chỗ hỏng chứ không phải một: migrate - thứ chạy lệnh vào db - bắt đầu ở giây 0, và app chỉ chờ migrate nên bắt đầu ở giây 2, khi db còn 4 giây nữa mới sẵn sàng. Sửa app mà quên migrate thì migrate vẫn chạy vào một cơ sở dữ liệu chưa nhận kết nối, và cả chuỗi phía sau hỏng theo."
      },
      {
        "type": "closing",
        "lines": [
          "Localhost, ports, chờ sẵn sàng: ba lỗi chính của bài đều nằm ở chỗ nối giữa hai container, không ở trong container nào. Khi một hệ Compose hỏng, đọc docker compose ps và nhật ký của dịch vụ mà nó phụ thuộc trước khi sửa dịch vụ đang báo lỗi.",
          "Bài sau gom cả chặng vào một dự án."
        ]
      }
    ]
  },
  {
    "id": 1925,
    "slug": "du-an-dong-goi-mot-ung-dung",
    "title": "Docker, Bài 6: Dự án - đóng gói trọn một ứng dụng",
    "subtitle": "Từ \"chạy trên máy tôi\" tới một image nhỏ, an toàn, dựng lại trong vài giây.",
    "duration": "15 phút",
    "difficulty": "Khó",
    "emoji": "🚢",
    "track": "professional",
    "whyItMatters": "Từng kỹ thuật trong chặng này dễ hiểu riêng lẻ; khó là giữ tất cả cùng lúc trong một image thật. Bài này đi trọn một vòng: Dockerfile nhiều giai đoạn, .dockerignore, quyền người dùng, healthcheck, chạy thử ở trạng thái sạch và gắn thẻ theo commit - một danh sách kiểm trước khi đẩy image lên kho mà bạn sẽ dùng lại ở chặng CI/CD ngay sau.",
    "openingQuestion": "Image dựng xong, chạy được trên máy bạn. Việc nào nên làm trước khi đẩy lên kho image?",
    "openingOptions": [
      "Chạy thử image ở trạng thái sạch, không bind mount và không biến môi trường từ máy bạn",
      "Nén image lại bằng một công cụ nén bên ngoài để tải lên nhanh hơn",
      "Gắn thẻ latest để mọi môi trường tự động kéo về và dùng đúng bản mới nhất vừa dựng xong",
      "Chạy docker system prune để dọn bộ nhớ đệm trước khi đẩy image đi"
    ],
    "correctOption": 0,
    "explanation": "Trên máy bạn, bind mount có thể che đi việc image thiếu tệp, và biến môi trường của shell có thể che đi việc image thiếu cấu hình mặc định. Chạy image đúng như máy chủ sẽ chạy - không gắn gì từ máy bạn, chỉ các biến môi trường được khai báo - là cách rẻ nhất để bắt lỗi \"chạy trên máy tôi\" trước khi nó lên production. Thẻ latest làm mất dấu phiên bản, và nén thêm không có tác dụng vì các lớp đã được nén.",
    "diagram": [
      {
        "label": "Dockerfile nhiều giai đoạn và .dockerignore",
        "arrow": true
      },
      {
        "label": "Dựng, rồi chạy thử ở trạng thái sạch",
        "arrow": true
      },
      {
        "label": "Kiểm kích thước, người dùng, bí mật, lỗ hổng",
        "arrow": true
      },
      {
        "label": "Gắn thẻ theo phiên bản và đẩy lên kho"
      }
    ],
    "realWorldExample": {
      "company": "Codecov, sự cố chuỗi cung ứng năm 2021",
      "description": "Tháng 4/2021, Codecov công bố rằng từ cuối tháng 1, kẻ tấn công đã sửa tập lệnh Bash Uploader mà pipeline CI của nhiều khách hàng tải về và chạy, để gửi biến môi trường của họ - thường chứa khoá và token - ra ngoài. Theo báo cáo của chính Codecov, cửa vào là một lỗi trong quy trình dựng image Docker của họ, cho phép trích ra thông tin xác thực cần để sửa tập lệnh đó. Một bí mật nằm trong image không chỉ hại chủ của image: nó trở thành lối vào hệ thống của mọi người dùng phía sau."
    },
    "quiz": [
      {
        "question": "Nên gắn thẻ image thế nào để biết chính xác thứ đang chạy trên máy chủ?",
        "options": [
          "Luôn gắn thẻ latest để các máy chủ tự kéo phiên bản mới nhất",
          "Gắn thẻ theo mã commit Git (và số phiên bản nếu có), không ghi đè thẻ cũ",
          "Gắn thẻ theo ngày dựng, ví dụ 2026-09-29, để dễ sắp xếp theo thời gian",
          "Không cần gắn thẻ, vì kho image tự đánh số cho mỗi lần đẩy lên"
        ],
        "correct": 1,
        "explanation": "Thẻ theo mã commit nối thẳng image với mã nguồn tạo ra nó: thấy lỗi trên máy chủ là biết ngay commit nào. Thẻ ngày có thể trùng khi dựng hai lần một ngày, và latest thì đổi nghĩa sau mỗi lần đẩy. Đây là điều kiện để quay lại phiên bản trước một cách chắc chắn ở chặng CI/CD."
      },
      {
        "question": "Kiểm tra sức khoẻ (HEALTHCHECK) trong Dockerfile nên kiểm cái gì?",
        "options": [
          "Tiến trình ứng dụng có còn nằm trong danh sách tiến trình của container hay không",
          "Dung lượng ổ đĩa còn trống trên máy chủ đang chạy container, để tránh đầy đĩa",
          "Ứng dụng trả lời được một yêu cầu thật, như gọi tới đường dẫn kiểm tra sức khoẻ",
          "Số người dùng đang truy cập ứng dụng, để biết lúc nào cần chạy thêm bản sao"
        ],
        "correct": 2,
        "explanation": "Tiến trình còn sống không có nghĩa là nó còn phục vụ được: có thể đang treo, hoặc mất kết nối cơ sở dữ liệu. Gọi thẳng tới /health (bài kiểm tra sức khoẻ ở chặng triển khai) mới kiểm đúng thứ người dùng cần. Dung lượng đĩa của máy chủ và lượng người dùng là việc của hệ thống giám sát, không phải của từng container: một healthcheck báo hỏng vì máy đông khách sẽ khiến container lành bị đánh dấu unhealthy."
      },
      {
        "question": "Giai đoạn chạy của một Dockerfile nhiều giai đoạn dừng ở dòng RUN với lỗi mkdir: cannot create directory '/app/tmp': Permission denied.\n```\nFROM node:22.9-slim\nWORKDIR /app\nCOPY --from=dung /app/dist ./dist\nUSER node\nRUN mkdir -p /app/tmp\nCMD [\"node\", \"dist/server.js\"]\n```\nSửa thế nào là đúng?",
        "options": [
          "Thêm RUN chmod 777 /app ngay trên dòng mkdir, để node ghi được vào /app",
          "Chuyển USER node xuống dưới RUN mkdir; thư mục tạo lúc dựng thì ai cũng ghi được",
          "Thêm --chown=node:node vào dòng COPY dist, vì quyền đó áp dụng cho cả /app",
          "Đưa RUN mkdir lên trước USER node, kèm chown node:node cho riêng /app/tmp"
        ],
        "correct": 3,
        "explanation": "USER đổi người chạy cho mọi RUN phía sau, nên mkdir đang chạy bằng node trong /app thuộc root. Tạo và chown /app/tmp khi còn là root, rồi mới USER node: lần dựng qua, và lúc chạy node ghi được đúng thư mục đó. Chỉ dời USER xuống thì lần dựng qua nhưng /app/tmp thuộc root, nên ứng dụng lại báo Permission denied lúc chạy. chmod đặt sau USER cũng chạy bằng node nên thất bại (và 777 cho cả /app cho phép sửa luôn mã), còn --chown ở COPY chỉ đổi chủ của các tệp được chép, không đổi chủ của /app."
      },
      {
        "question": "Kích thước image giảm từ 1,5 GB xuống 180 MB mang lại lợi ích thực tế nào lớn nhất?",
        "options": [
          "Kéo image lên máy mới nhanh hơn, nên mở rộng và khôi phục sau sự cố nhanh hơn",
          "Ứng dụng xử lý từng yêu cầu nhanh hơn hẳn, vì có ít tệp hơn phải đọc mỗi lần chạy",
          "Tốn ít RAM hơn, vì cả image được nạp vào bộ nhớ lúc container khởi động",
          "Mọi lần dựng lại đều nhanh hơn, kể cả khi thêm thư viện, vì có ít lớp hơn"
        ],
        "correct": 0,
        "explanation": "Khi một máy chết hay tải tăng đột ngột, máy mới phải kéo image về trước khi chạy được. 180 MB là vài giây, 1,5 GB có thể là vài phút - đúng những phút bạn đang có sự cố. Tốc độ chạy và bộ nhớ của ứng dụng gần như không đổi: image không được nạp cả vào RAM, tiến trình chỉ đọc những tệp nó dùng. Tốc độ dựng phụ thuộc vào thứ tự lớp và bộ nhớ đệm (Bài 2), không phụ thuộc vào kích thước image cuối."
      },
      {
        "question": "Công cụ quét báo một lỗ hổng nghiêm trọng trong gói của image nền. Bước đầu tiên nên làm?",
        "options": [
          "Bỏ qua cảnh báo, vì lỗ hổng trong image nền không phải trách nhiệm của đội",
          "Kiểm image nền đã có bản vá chưa và nâng phiên bản đã ghim lên bản đó",
          "Xoá gói đó bằng một dòng RUN ở cuối Dockerfile để công cụ quét ngừng báo",
          "Chuyển sang dùng thẻ latest để luôn có bản vá mới nhất một cách tự động"
        ],
        "correct": 1,
        "explanation": "Image nền được vá thường xuyên; ghim phiên bản nghĩa là bạn chủ động nâng khi có bản vá, rồi dựng và kiểm thử lại. Xoá ở dòng cuối không bỏ được gói khỏi lớp cũ, và latest đổi lấy tính tái lập để được vá tự động - hai điều bạn đều cần."
      }
    ],
    "keyTakeaways": [
      "Chạy thử image ở trạng thái sạch trước khi đẩy lên kho.",
      "Gắn thẻ theo mã commit, không ghi đè thẻ cũ.",
      "HEALTHCHECK gọi yêu cầu thật, không chỉ kiểm tiến trình còn sống.",
      "Cấp quyền đúng thư mục cho người dùng thường, không quay về root.",
      "Ghim image nền và nâng có chủ đích khi có bản vá."
    ],
    "practicePrompt": {
      "question": "Image chạy tốt khi bạn chạy thử, nhưng trên máy chủ báo không tìm thấy tệp cấu hình mặc định. Nguyên nhân khả dĩ nhất?",
      "options": [
        "Máy chủ dùng phiên bản Docker cũ hơn nên không đọc được tệp cấu hình",
        "Khi chạy thử bạn có bind mount thư mục dự án, che đi việc image thiếu tệp đó",
        "Tệp cấu hình quá lớn nên bị kho image tự động loại bỏ khi đẩy lên",
        "Người dùng thường trong container không được phép đọc tệp cấu hình"
      ],
      "correct": 1,
      "explanation": "Bind mount thư mục dự án đặt mọi tệp trên máy bạn vào container, nên image thiếu tệp vẫn chạy được. Thường tệp bị loại bởi .dockerignore hoặc bị bỏ sót ở bước COPY --from. Đó chính là lý do chạy thử ở trạng thái sạch trước khi đẩy."
    },
    "summary": {
      "keyIdea": "Image sẵn sàng đẩy lên là image đã chạy thử sạch, nhỏ, không root, không bí mật, có thẻ truy được về commit.",
      "formula": "Sẵn sàng = dựng nhiều giai đoạn + chạy sạch + healthcheck + USER + quét lỗ hổng + thẻ theo commit.",
      "commonMistake": "Chỉ chạy thử với bind mount, rồi phát hiện image thiếu tệp khi đã lên máy chủ.",
      "action": "Đi qua danh sách kiểm trong bài với image của dự án bạn đang làm."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy image của bạn bằng docker run --rm -e CHỈ_CÁC_BIẾN_CẦN_THIẾT <image>, không có -v nào. Rồi docker run --rm <image> whoami và docker image ls để ghi lại người dùng và kích thước. Đó là điểm xuất phát để đo cải thiện.",
      "secondary": "Chặng sau: đưa toàn bộ việc dựng, kiểm và đẩy image này vào CI/CD."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Bài này ghép các bài trước vào một Dockerfile cho một dịch vụ API viết bằng Node, và một quy trình để biết khi nào image ấy sẵn sàng đưa lên kho.\n\"Chạy được trên máy tôi\" chưa phải tiêu chuẩn: trên máy bạn có bind mount, có biến môi trường trong shell, có thói quen chạy bằng root. Câu hỏi của bài là image có còn chạy đúng không khi những thứ đó bị lấy đi."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Mỗi dòng ở đây có lý do từ một bài trước; phần dưới đi qua những lý do chưa nói. dist/healthcheck.js là một tệp nhỏ của chính ứng dụng: gọi http://localhost:3000/health rồi thoát mã 0 khi nhận 200, mã 1 khi lỗi hoặc quá hạn - Docker chỉ đọc mã thoát đó. Dòng # syntax phải đứng đầu tệp, trước mọi chú thích khác.",
        "code": "# syntax=docker/dockerfile:1\n# Giai đoạn dựng: thư viện trước, mã sau (Bài 2)\nFROM node:22.9-slim AS dung\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\n# Biên dịch, rồi bỏ devDependencies trước khi chép sang\nRUN npm run build && npm prune --omit=dev\n\n# Giai đoạn chạy: nền sạch, chỉ nhận thành phẩm (Bài 3)\nFROM node:22.9-slim\nWORKDIR /app\nENV NODE_ENV=production\n# Không --chown: mã thuộc root, người dùng node chỉ đọc được\nCOPY --from=dung /app/node_modules ./node_modules\nCOPY --from=dung /app/dist ./dist\n# Thư mục ghi được duy nhất; tạo khi còn là root, trước USER\nRUN mkdir -p /app/tmp && chown node:node /app/tmp\nUSER node\nEXPOSE 3000\n# Image slim không có curl: kiểm sức khoẻ bằng một tệp node\nHEALTHCHECK --interval=10s --timeout=3s CMD node dist/healthcheck.js\nCMD [\"node\", \"dist/server.js\"]"
      },
      {
        "type": "heading",
        "text": "Image sẵn sàng là image vẫn đúng khi máy của bạn bị lấy đi"
      },
      {
        "type": "paragraph",
        "text": "**Chỉ một thư mục ghi được.** USER node áp dụng cho mọi RUN, CMD và ENTRYPOINT đứng sau nó, nên mkdir và chown phải đứng trước, khi bộ dựng còn chạy bằng root. COPY thì khác: tệp được chép luôn thuộc root, trừ khi ghi --chown. Ở đây mã trong dist và node_modules để nguyên cho root, người dùng node chỉ đọc được; kẻ chiếm được ứng dụng ghi được vào /app/tmp nhưng không sửa được chính mã đang chạy. chmod 777 cho cả /app thì mất đúng điều đó.\n**HEALTHCHECK hỏi ứng dụng còn phục vụ được không.** Tiến trình còn sống chưa chắc còn trả lời: nó có thể đang treo, hoặc mất kết nối cơ sở dữ liệu. Docker chạy lệnh kiểm định kỳ, thất bại đủ số lần liên tiếp thì đánh dấu container là unhealthy, và Compose dùng chính trạng thái này cho condition: service_healthy (Bài 5). Giới hạn: Kubernetes bỏ qua HEALTHCHECK trong image và dùng probe khai báo riêng.\n**Chạy sạch trước khi tin.** Trên máy bạn, bind mount có thể che việc image thiếu một tệp - bị .dockerignore loại, hoặc quên COPY --from - và biến môi trường trong shell có thể che việc thiếu cấu hình. Chạy image không có -v, chỉ với các biến đã khai báo, là cách rẻ nhất để gặp lỗi đó trên máy mình thay vì trên máy chủ.\n**Thẻ theo commit, không ghi đè.** api:3f2a1c9 trỏ thẳng về mã nguồn đã tạo ra nó: thấy lỗi trên máy chủ là biết commit nào, và quay về bản trước là chạy lại một thẻ đã có. latest đổi nghĩa sau mỗi lần đẩy nên không làm được việc nào trong hai việc đó.\n**Quét và soát lớp rồi mới đẩy.** docker history cho thấy từng lớp và lệnh đã tạo ra nó - chỗ tìm bí mật lỡ chép vào. Công cụ quét đối chiếu các gói trong image với cơ sở dữ liệu lỗ hổng đã công bố; lỗ hổng nằm ở image nền thì nâng phiên bản đã ghim lên bản đã vá rồi dựng lại, vì xoá gói ở một dòng RUN cuối không gỡ được nó khỏi lớp cũ."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "whoami in node chứ không phải root: USER đã có tác dụng. 180MB là số minh hoạ cho một API Node nhỏ; điều đáng nhìn là nó nhỏ hơn nhiều lần image dựng một giai đoạn. Nếu lệnh chạy sạch báo thiếu tệp hay thiếu biến, đó là lỗi bạn vừa bắt được trên máy mình thay vì trên máy chủ.",
        "code": "# .dockerignore: những thứ không bao giờ vào ngữ cảnh dựng\n$ cat .dockerignore\nnode_modules\n.git\n.env\ndist\nlogs\n\n# Dựng, gắn thẻ bằng mã commit ngắn\n$ docker build -t api:$(git rev-parse --short HEAD) .\n# Chạy sạch: không -v, chỉ các biến đã khai báo (Ctrl+C để dừng)\n$ docker run --rm -e DATABASE_URL=postgres://... -p 3000:3000 api:3f2a1c9\n# Kiểm người dùng, kích thước và các lớp\n$ docker run --rm api:3f2a1c9 whoami\nnode\n$ docker image ls api\nREPOSITORY   TAG       IMAGE ID       CREATED          SIZE\napi          3f2a1c9   8b1e0c2d4a6f   20 seconds ago   180MB\n$ docker history api:3f2a1c9\n# Đẩy lên kho\n$ docker tag api:3f2a1c9 registry.vi-du.vn/api:3f2a1c9\n$ docker push registry.vi-du.vn/api:3f2a1c9"
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Tính kích thước image cuối cùng",
        "task": "Mỗi lớp có giai đoạn, lệnh và kích thước (MB, số liệu minh hoạ). Image cuối chỉ gồm các lớp của giai đoạn CUỐI CÙNG; lệnh COPY --from=X mang theo kích thước của đường dẫn được chép (tra trong bảng thanhPham). Mã hiện cộng mọi lớp của mọi giai đoạn, kể cả hai image nền. In kích thước image cuối và phần trăm tiết kiệm so với dựng một giai đoạn (chỉ các lớp của giai đoạn dung, 1.555 MB), làm tròn tới số nguyên.",
        "starter": "const lop = [\n  { gd: \"dung\", lenh: \"FROM node:22.9\", mb: 1100 },\n  { gd: \"dung\", lenh: \"RUN npm ci\", mb: 420 },\n  { gd: \"dung\", lenh: \"RUN npm run build\", mb: 35 },\n  { gd: \"chay\", lenh: \"FROM node:22.9-slim\", mb: 150 },\n  { gd: \"chay\", lenh: \"COPY --from=dung /app/node_modules\", mb: 0 },\n  { gd: \"chay\", lenh: \"COPY --from=dung /app/dist\", mb: 0 },\n];\nconst thanhPham = { \"/app/node_modules\": 24, \"/app/dist\": 6 };\n\nfunction kichThuoc(lop) {\n  return lop.reduce((s, l) => s + l.mb, 0);\n}\n\n// Mốc so sánh: dựng một giai đoạn = image node đầy đủ + thư viện + bản dựng\nconst motGiaiDoan = lop.filter((l) => l.gd === \"dung\").reduce((s, l) => s + l.mb, 0);\nconst cuoi = kichThuoc(lop);\nconsole.log(\"Image cuối: \" + cuoi + \" MB\");\nconsole.log(\"Tiết kiệm so với một giai đoạn: \" + Math.round((1 - cuoi / motGiaiDoan) * 100) + \"%\");",
        "solution": "const lop = [\n  { gd: \"dung\", lenh: \"FROM node:22.9\", mb: 1100 },\n  { gd: \"dung\", lenh: \"RUN npm ci\", mb: 420 },\n  { gd: \"dung\", lenh: \"RUN npm run build\", mb: 35 },\n  { gd: \"chay\", lenh: \"FROM node:22.9-slim\", mb: 150 },\n  { gd: \"chay\", lenh: \"COPY --from=dung /app/node_modules\", mb: 0 },\n  { gd: \"chay\", lenh: \"COPY --from=dung /app/dist\", mb: 0 },\n];\nconst thanhPham = { \"/app/node_modules\": 24, \"/app/dist\": 6 };\n\nfunction kichThuoc(lop) {\n  const gdCuoi = lop[lop.length - 1].gd;\n  return lop\n    .filter((l) => l.gd === gdCuoi)\n    .reduce((s, l) => {\n      const m = l.lenh.match(/^COPY --from=\\S+ (\\S+)/);\n      return s + (m ? thanhPham[m[1]] : l.mb);\n    }, 0);\n}\n\n// Mốc so sánh: dựng một giai đoạn = image node đầy đủ + thư viện + bản dựng\nconst motGiaiDoan = lop.filter((l) => l.gd === \"dung\").reduce((s, l) => s + l.mb, 0);\nconst cuoi = kichThuoc(lop);\nconsole.log(\"Image cuối: \" + cuoi + \" MB\");\nconsole.log(\"Tiết kiệm so với một giai đoạn: \" + Math.round((1 - cuoi / motGiaiDoan) * 100) + \"%\");",
        "hints": [
          "Chỉ giữ các lớp có gd bằng giai đoạn của lớp cuối cùng.",
          "Lớp COPY --from có mb bằng 0 trong bảng: tra kích thước thật của đường dẫn trong thanhPham."
        ],
        "expectedOutput": "Image cuối: 180 MB\nTiết kiệm so với một giai đoạn: 88%",
        "explanation": "Mã khởi đầu cộng mọi lớp như thể image cuối mang theo cả giai đoạn dựng, lại còn tính COPY --from là 0 MB: ra 1.705 MB, to hơn cả bản dựng một giai đoạn, nên phần trăm tiết kiệm thành số âm. Image cuối chỉ là chồng lớp của giai đoạn cuối: nền slim cộng đúng những gì được chép sang, 150 + 24 + 6 = 180 MB, so với 1.100 + 420 + 35 = 1.555 MB nếu dựng một giai đoạn. 1.100 MB của image node đầy đủ và 420 MB thư viện kèm devDependencies ở lại giai đoạn dựng, không bao giờ được đẩy đi."
      },
      {
        "type": "closing",
        "lines": [
          "Một image sẵn sàng là image bạn tin được: nhỏ, không root, không bí mật, truy được về đúng commit.",
          "Chặng sau đưa toàn bộ quy trình này vào CI/CD, để không ai phải nhớ làm tay."
        ]
      }
    ]
  }
];
