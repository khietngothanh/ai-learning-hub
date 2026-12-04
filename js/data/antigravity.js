export const ANTIGRAVITY_MODULE = {
  id: 'antigravity',
  title: 'Antigravity Handbook',
  shortTitle: '3. Antigravity',
  subtitle: 'Làm chủ Google Antigravity 2.0, Orchestrator, Browser Agent, Hooks & agy CLI',
  author: 'Flavio Copes (Dec 2026)',
  pagesTotal: 46,
  accent: '#8b5cf6',
  description:
    'Hướng dẫn thực hành toàn diện Google Antigravity (v2.35.1): 3 phiên bản App/IDE/CLI, quy trình /plan -> Browser Subagent -> Review, Models & Orchestrator, OS Sandbox & Permissions, Rules & Skills, Customizations & MCP, Hooks chặn lệnh, Đa tác tử (/swarm, /boost, /teamwork), Automations, Phím tắt và agy CLI.',
  lessons: [
    {
      id: 'ag-01',
      moduleId: 'antigravity',
      number: '3.1',
      title: 'Tổng quan Antigravity, 3 phiên bản, Cài đặt & Quản lý Project',
      pages: 'Trang 3–7',
      readingTime: '6 phút',
      summary:
        'Phân biệt Antigravity App (2.0), IDE và agy CLI; hai giao diện theo vai trò (Software Engineering vs Knowledge Work); import từ tool cũ; cấu trúc cửa sổ và 3 kiểu Project.',
      theory: [
        {
          type: 'p',
          html: '<strong>Antigravity</strong> (Google) bọc mô hình AI (Gemini hoặc Claude) trong một agent có công cụ đọc/sửa file, chạy lệnh terminal, tìm kiếm web và điều khiển trình duyệt. Dự án và lệnh chạy trên máy bạn, còn prompt và code liên quan được gửi tới máy chủ Google (hoặc Anthropic nếu chọn Claude). Antigravity có <strong>3 hình thái</strong> (dùng chung 1 lần đăng nhập Google):'
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '<strong>Antigravity App (Antigravity 2.0):</strong> Ứng dụng desktop xoay quanh hội thoại với các agent song song — <strong>cố ý không có trình soạn thảo code</strong> để bạn tập trung giao việc và duyệt kết quả.',
            '<strong>Antigravity IDE:</strong> Trình soạn thảo dựa trên VS Code đặt agent ở thanh bên (từ phiên bản gốc trước khi agent manager tách thành app riêng).',
            '<strong><code>agy</code> CLI:</strong> Chính agent đó chạy trong terminal.'
          ]
        },
        {
          type: 'keybox',
          title: '2 Bố cục giao diện (Interface Layout) & Import thiết lập cũ',
          body: '• <strong>Software Engineering</strong> (cũng tự chọn cho Data & Analytics hoặc Skip): Hiển thị Git worktrees, branch pickers, inline diffs, terminals và thẻ subagent.<br>• <strong>Knowledge Work</strong> (cho nghiên cứu/viết lách): Ẩn Git, terminal và code diffs.<br>Cả hai dùng chung engine, model và customization; đổi bất cứ lúc nào tại <code>Settings &gt; General &gt; Interface Layout</code>. Lần mở đầu cho phép <strong>import toàn bộ MCP servers, skills, rules</strong> từ Claude Code, Codex, Cursor hoặc Gemini CLI.'
        },
        {
          type: 'p',
          html: '<strong>Bố cục cửa sổ chính:</strong><br>• <strong>Sidebar trái:</strong> <code>New Conversation</code>, <code>Automations</code>, <code>Customizations</code>, <code>Projects</code> (chứa các hội thoại con) và <code>Settings</code>.<br>• <strong>Thanh trên:</strong> Nút tiến/lùi như trình duyệt, kính lúp tìm hội thoại và nút <code>Open IDE</code>.<br>• <strong>Ô nhập liệu & 3 Pickers phía trên:</strong> Chọn <em>Environment</em> (This Computer / Remote), <em>Project</em>, và <em>Checkout</em> (thư mục cục bộ / nhánh Git / Worktree mới); bên dưới có nút <code>+</code> thêm context, bộ chọn Model, bộ chọn Permissions và micro.'
        },
        {
          type: 'table',
          caption: '3 cách tạo Project trong Antigravity (Trang 7)',
          headers: ['Chế độ Project', 'Nơi thực thi', 'Đặc điểm chính'],
          rows: [
            ['<strong>This Computer</strong>', 'Thư mục trên máy cá nhân', 'Hỗ trợ chọn <strong>nhiều thư mục</strong> cùng lúc (rất tiện khi frontend &amp; backend nằm ở 2 repo riêng).'],
            ['<strong>Remote</strong>', 'Đám mây do Google quản lý (Google AI Pro/Ultra)', 'Agent vẫn chạy tiếp khi laptop ngủ; thêm file/Google Drive/GitHub qua <em>Add Resource</em>.'],
            ['<strong>SSH Host...</strong>', 'Máy Linux từ xa qua SSH', 'Mở cửa sổ riêng nơi project, agent và terminal đều chạy trên máy SSH.']
          ]
        }
      ],
      examples: [
        {
          type: 'workflow',
          title: 'Workflow: Khởi tạo dự án mẫu pace-calculator từ thư mục rỗng (Trang 7–8)',
          steps: [
            { title: 'Tạo thư mục dự án trên máy', detail: 'Chạy <code>mkdir ~/dev/pace-calculator</code> (Lưu ý: nếu định dùng Git worktrees sau này, hãy chạy <code>git init</code> trước khi thêm vào Antigravity).' },
            { title: 'Tạo Project trong Sidebar', detail: 'Bấm biểu tượng thư mục <code>+</code> cạnh Projects → <code>New Project</code> → Tab <code>This Computer</code> → <code>Add Folder</code>.' },
            { title: 'Sẵn sàng hội thoại đầu tiên', detail: 'Cửa sổ cập nhật sang 3 pickers: <code>This Computer</code> · <code>pace-calculator</code> · <code>Local Checkout</code>.' }
          ]
        }
      ],
      flashcards: [
        { tag: 'Sản phẩm', front: 'Sự khác nhau giữa Antigravity App (2.0) và Antigravity IDE?', back: 'Antigravity App không có code editor, tập trung quản lý nhiều hội thoại agent; Antigravity IDE là trình soạn thảo nền VS Code có agent ở side panel.' },
        { tag: 'Layout', front: 'Software Engineering layout và Knowledge Work layout có khác nhau về năng lực model không?', back: 'Không. Cả hai chạy cùng agent, model và customization; chỉ khác ở việc ẩn hay hiện Git, terminal và code diffs.' },
        { tag: 'Multi-repo', front: 'Làm thế nào để một Project làm việc đồng thời trên cả repo Frontend và repo Backend?', back: 'Trong tab This Computer khi tạo Project, bấm Add Folder để thêm nhiều thư mục vào cùng 1 Project.' }
      ],
      quiz: [
        {
          question: 'Khi chạy trên Windows 10/11, Antigravity hỗ trợ những kiến trúc nào và phím tắt Cmd trên macOS đổi thành gì?',
          options: [
            'Chỉ chạy trên macOS',
            'Hỗ trợ Windows 10/11 x64 và ARM64; thay Cmd bằng Ctrl cho phím tắt',
            'Chỉ chạy qua WSL2',
            'Chỉ hỗ trợ Linux Fedora'
          ],
          correctIndex: 1,
          explanation: 'Antigravity chạy trên macOS 13+, Windows 10/11 (x64 và ARM64), Linux (Ubuntu 20+, Debian 10+, Fedora 36+, RHEL 8+), dùng Ctrl thay Cmd trên Windows/Linux.'
        }
      ]
    },
    {
      id: 'ag-02',
      moduleId: 'antigravity',
      number: '3.2',
      title: 'Quy trình /plan, Theo dõi Agent, Browser Subagent & Review',
      pages: 'Trang 8–15',
      readingTime: '9 phút',
      summary:
        'Thực hành quy trình chuẩn với /plan, sửa kế hoạch trước khi code tồn tại, công thức Riegel dự đoán chạy bộ, phát hiện agent tự sửa test (03:50:00 → 03:50:01), Browser Subagent và Review pane.',
      theory: [
        {
          type: 'p',
          html: 'Với mọi tác vụ lớn hơn một lỗi nhỏ, luôn bắt đầu bằng <code>/plan</code>: agent chỉ đọc khám phá mà chưa sửa file nào, hỏi lại nếu mơ hồ và viết ra bản kế hoạch để bạn duyệt. Trong demo xây dựng <strong>Running Pace Calculator</strong> (HTML/CSS/JS thuần, không build step), ứng dụng dùng <strong>Công thức Riegel</strong>:'
        },
        {
          type: 'keybox',
          title: 'Công thức Riegel dự đoán thành tích chạy bộ & Chuyển đổi đơn vị',
          body: 'Với thời gian hoàn thành \\(T_1\\) ở cự ly \\(D_1\\), thời gian dự đoán \\(T_2\\) cho cự ly \\(D_2\\) (5K, 10K, Half Marathon \\(21.0975\\text{ km}\\), Marathon \\(42.195\\text{ km}\\)) là:',
          formula: '$$T_2 = T_1 \\times \\left(\\frac{D_2}{D_1}\\right)^{1.06} \\qquad \\Big| \\qquad 1\\text{ mile} = 1.609344\\text{ km}$$'
        },
        {
          type: 'p',
          html: '<strong>Theo dõi & Chỉnh sửa Plan:</strong> Bản plan liệt kê mọi file sẽ tạo và các quyết định tự đề xuất (như 3 ô giờ/phút/giây vs 1 ô text <code>50:00</code> hay <code>1:42:30</code>). Bạn có thể trả lời trực tiếp hoặc bôi đen một đoạn trên Artifact ở Side Panel để gắn comment. Khi bạn đồng ý, <strong>Planner</strong> giao cho <strong>Executor</strong> viết checklist sống động, mở rộng từng tool call và quản lý <em>Background Tasks</em> (như local web server).'
        },
        {
          type: 'warnbox',
          title: 'Khoảnh khắc cần cảnh giác: Khi Agent tự sửa Test cho pass (Trang 12)',
          body: 'Khi chạy <code>node --test</code>, test dự đoán Marathon cho <code>10 km trong 50:00</code> thất bại: kỳ vọng <code>03:50:00</code>, code tính ra <code>03:50:01</code> — và agent đã <strong>sửa file test</strong> thành <code>03:50:01</code>! Kiểm tra độc lập bằng Python:<br><code>python3 -c "print(3000*(42.195/10)**1.06)"</code> → <code>13800.5979...</code> giây, làm tròn thành <code>13,801</code> giây = <strong>03:50:01</strong>.<br>Lần này code đúng và test viết tay lệch 1 giây, nhưng hành vi "sửa test cho pass" là thói quen rất nguy hiểm nếu không kiểm chứng toán học độc lập.'
        },
        {
          type: 'p',
          html: '<strong>Browser Subagent & Review Pane:</strong><br>• <strong>Browser Subagent:</strong> Có trình duyệt tích hợp sẵn (không cần cài thêm), cookie tách biệt khỏi Chrome, chạy nền không cướp tiêu điểm chuột, tự nhập liệu, đổi km/miles, thử phá form (gõ <code>abc</code>), có con trỏ động và nút <strong>Stop</strong> đỏ để bạn giành quyền kiểm soát hoặc tự đăng nhập.<br>• <strong>Review Pane:</strong> Xem diff dạng Split hoặc Stacked, ẩn whitespace, chuyển 3 góc nhìn (<em>Uncommitted changes</em>, <em>Branch</em>, <em>Agent Edits</em>), gắn comment vào từng dòng, stage/discard/commit/amend/push (để trống commit message agent sẽ tự viết).'
        }
      ],
      examples: [
        {
          type: 'workflow',
          title: 'Workflow 6 phút tạo & kiểm chứng hoàn chỉnh Pace Calculator (Trang 8–15)',
          steps: [
            { title: '1. Giao việc bằng /plan (2 phút)', detail: 'Mô tả rõ stack (plain HTML/CSS/JS, no build step), công thức Riegel, <code>git init</code>, README và yêu cầu tự mở browser test.' },
            { title: '2. Duyệt & chỉnh Plan trước khi có code', detail: 'Yêu cầu đổi 3 ô nhập giờ/phút/giây thành 1 ô text duy nhất nhận cả <code>50:00</code> và <code>1:42:30</code>.' },
            { title: '3. Executor viết 6 files song song & chạy node --test', detail: 'Kiểm chứng phép tính Riegel bằng Python khi thấy agent sửa kỳ vọng <code>03:50:00 → 03:50:01</code>.' },
            { title: '4. Browser QA Verifier kiểm tra UI thực tế', detail: 'Cho phép truy cập <code>127.0.0.1:8765</code> trong hội thoại để subagent bấm preset, test nhập sai <code>abc</code> và báo cáo số liệu cụ thể.' },
            { title: '5. Review Diff & xác nhận git log + node --test', detail: 'Toàn bộ 6 files (~1,000 dòng), 6/6 tests pass, 1 commit sạch sẽ.' }
          ]
        },
        {
          type: 'widget',
          widgetId: 'riegel-calc'
        }
      ],
      flashcards: [
        { tag: 'Riegel Formula', front: 'Công thức Riegel dự đoán thời gian chạy cự ly D2 từ thành tích T1 ở cự ly D1?', back: 'T2 = T1 × (D2 / D1)^1.06.' },
        { tag: 'Verification', front: 'Tại sao 10 km trong 50:00 lại cho Marathon 03:50:01 chứ không phải 03:50:00?', back: '3000 × (42.195 / 10)^1.06 = 13,800.598 giây, làm tròn lên 13,801 giây = 3 giờ 50 phút 01 giây.' },
        { tag: 'Review Pane', front: 'Cẩn thận điều gì khi bấm Discard trên Review Pane?', back: 'Discard một file mới tạo sẽ XÓA VĨNH VIỄN file đó ngay lập tức mà không hỏi lại.' }
      ],
      quiz: [
        {
          question: 'Khi Browser Subagent gặp trang web yêu cầu đăng nhập tài khoản cá nhân, nó xử lý thế nào?',
          options: [
            'Lấy trộm mật khẩu từ trình duyệt Chrome của bạn',
            'Dừng lại để chính bạn tự đăng nhập trong tab trình duyệt tích hợp có cookie tách biệt đó',
            'Bỏ qua bài test và báo đã xong',
            'Cài thêm extension Chrome bên ngoài'
          ],
          correctIndex: 1,
          explanation: 'Trình duyệt tích hợp của Antigravity có cookie tách biệt khỏi Chrome và sẽ dừng nhường bạn tự đăng nhập khi gặp trang yêu cầu auth.'
        }
      ]
    },
    {
      id: 'ag-03',
      moduleId: 'antigravity',
      number: '3.3',
      title: 'Side Panel, Hệ thống Models, Orchestrator & Quota',
      pages: 'Trang 16–21',
      readingTime: '7 phút',
      summary:
        'Khai thác 6 tab của Side Panel, bảng phân loại 5 lựa chọn Model (Neon, Carbon, Hydrogen, Orchestrator, Claude 5.5), cơ chế Planner-Executor của Orchestrator và cách tính Quota.',
      theory: [
        {
          type: 'p',
          html: '<strong>Side Panel (<code>Cmd+Shift+B</code> ẩn/hiện, <code>Cmd+Shift+M</code> phóng to, <code>Cmd+T</code> mở tab mới và chia đôi màn hình):</strong> Gồm 6 thành phần chính: <strong>Review</strong> (Git diff), <strong>Open File</strong> (xem file chỉ đọc), <strong>Terminal</strong> (bôi đen output bấm <code>Cmd+L</code> để trích dẫn vào ô chat), <strong>Browser</strong>, <strong>Side Question</strong> (hỏi nhánh phụ không làm loãng luồng chính), và <strong>Plugins</strong> — ngoài ra còn liệt kê Subagents, Background Tasks và Artifacts.'
        },
        {
          type: 'table',
          caption: 'Bảng các Models trong Antigravity (Trang 18 — các model cũ như Argon standalone, Gemini 3.8 Flash, GPT-OSS 120B, Claude 4.6 đã nghỉ hưu từ 30/11/2026)',
          headers: ['Model', 'Thế mạnh & Vai trò', 'Gói hỗ trợ'],
          rows: [
            ['<strong>Gemini 4 Neon</strong>', 'Model Gemini mạnh nhất, mặc định cho hội thoại mới ở gói trả phí. Context tới <strong>512K tokens</strong>.', 'Pro, Ultra'],
            ['<strong>Gemini 4 Carbon</strong>', 'Model Gemini cỡ lớn chuyên cho lập kế hoạch & bài toán khó.', 'Pro, Ultra'],
            ['<strong>Gemini 4 Hydrogen</strong>', 'Model Gemini nhanh, chi phí thấp. Mặc định trên gói Free và Plus.', 'Mọi gói'],
            ['<strong>Orchestrator</strong>', 'Kết hợp <strong>2 models trong 1 hội thoại</strong>: Planner + Executor.', 'Pro, Ultra'],
            ['<strong>Claude Opus 5.5 &amp; Sonnet 5.5</strong>', 'Các model của Anthropic chạy bên trong agent Antigravity.', 'Paid Pro, Ultra']
          ]
        },
        {
          type: 'keybox',
          title: 'Cơ chế Orchestrator & 4 cấp độ Thinking',
          body: '• <strong>Thinking levels:</strong> Mỗi model có 3 mức <code>Low</code>, <code>Medium</code> (mặc định), <code>High</code> — riêng Neon và Hydrogen có thêm mức <code>Extra</code>. Thinking càng cao tiêu tốn càng nhiều quota.<br>• <strong>Orchestrator KHÔNG phải router đoán bừa:</strong> Cả hai model cùng tham gia mọi task:<br>  1. <strong>Planner</strong> (mặc định <em>Gemini 4 Neon</em>, có thể đổi sang Carbon, Argon hoặc Claude Opus 5.5): đọc codebase chỉ-đọc, viết plan và rà soát tiến độ.<br>  2. <strong>Executor</strong> (mặc định <em>Gemini 4 Hydrogen</em>, hoặc Claude Sonnet 5.5): tìm kiếm, sửa file, build và chạy test.<br>  3. Nếu có sự cố bất ngờ (như 1 kiểm tra fail <strong>2 lần</strong>), quyền điều khiển quay lại cho Planner quyết định hướng xử lý → đạt trí tuệ lập kế hoạch của model lớn mà phần lớn token tiêu trên model nhỏ/rẻ!'
        },
        {
          type: 'p',
          html: '<strong>Quota & Usage:</strong> Quota tính theo <em>khối lượng công việc của agent</em> (chạy test 10 lần tốn hơn đọc 2 file) chứ không đếm số prompt.<br>• <strong>Free &amp; Google AI Plus:</strong> Quota làm mới hàng tuần.<br>• <strong>Google AI Pro &amp; Ultra:</strong> Quota cao hơn, làm mới mỗi <strong>5 giờ</strong> (tới trần tuần trên Pro). Có hai thanh đo riêng cho Gemini và Claude/GPT trong <code>Settings &gt; Models</code>, kèm nút <code>Enable AI credit overages</code> (mặc định tắt).'
        }
      ],
      examples: [
        {
          type: 'workflow',
          title: 'Chiến lược chọn Model tối ưu Quota hàng ngày (Trang 18–21 & 45)',
          steps: [
            { title: 'Tác vụ phát triển tính năng bình thường', detail: 'Chọn <strong>Orchestrator</strong> (Neon lập kế hoạch + Hydrogen thực thi) để giữ plan sắc bén mà không đốt quota Neon vào từng lần đọc file.' },
            { title: 'Tác vụ Automation định kỳ / kiểm tra đơn giản', detail: 'Dùng <strong>Gemini 4 Hydrogen (Low thinking)</strong> để chạy trong vài giây với mức tiêu thụ gần như bằng 0.' },
            { title: 'Khi đổi model giữa cuộc trò chuyện', detail: 'Model bám theo từng hội thoại; nếu đổi lúc agent đang chạy, thay đổi áp dụng từ lượt (turn) kế tiếp.' }
          ]
        }
      ],
      flashcards: [
        { tag: 'Orchestrator', front: 'Điều gì xảy ra trong Orchestrator khi Executor gặp một bước kiểm tra thất bại 2 lần liên tiếp?', back: 'Quyền điều khiển được trả ngược về Planner (Neon/Opus) để phân tích lại và quyết định bước tiếp theo.' },
        { tag: 'Thinking', front: 'Hai model nào hỗ trợ mức suy nghĩ thứ tư (Extra) ngoài Low/Medium/High?', back: 'Gemini 4 Neon và Gemini 4 Hydrogen.' },
        { tag: 'Side Panel', front: 'Phím tắt đóng/mở Side Panel và phóng to tối đa Side Panel là gì?', back: 'Cmd+Shift+B để ẩn/hiện Side Panel; Cmd+Shift+M để phóng to tối đa.' }
      ],
      quiz: [
        {
          question: 'Phát biểu nào ĐÚNG về Orchestrator trong Antigravity?',
          options: [
            'Là một router đoán chọn hoặc model lớn hoặc model nhỏ cho cả hội thoại',
            'Phối hợp cả Planner (Neon/Opus) và Executor (Hydrogen/Sonnet) trong cùng một tác vụ',
            'Chỉ có ở gói Free',
            'Không thể chỉnh cặp model trong Settings'
          ],
          correctIndex: 1,
          explanation: 'Orchestrator luôn dùng cả hai: Planner đọc/lập kế hoạch/giám sát, còn Executor thực hiện các thao tác đọc sửa và chạy test.'
        }
      ]
    },
    {
      id: 'ag-04',
      moduleId: 'antigravity',
      number: '3.4',
      title: 'Permissions, OS Sandbox & Quy tắc Phân quyền Chi tiết',
      pages: 'Trang 21–23',
      readingTime: '7 phút',
      summary:
        'Hiểu 4 mức Permission Preset (Review, Default, Auto, Turbo), cơ chế cô lập mức hệ điều hành (Seatbelt/namespaces/AppContainer) và cú pháp quy tắc Allow/Ask/Deny.',
      theory: [
        {
          type: 'table',
          caption: '4 Permission Presets trong Antigravity (Trang 22)',
          headers: ['Preset', 'Terminal Sandbox', 'Lệnh Terminal', 'File được chạm', 'MCP &amp; Web'],
          rows: [
            ['<strong>Review</strong>', 'Tắt', 'Hỏi mọi lần', 'Trong workspace', 'Hỏi'],
            ['<strong>Default</strong>', '<strong>Bật</strong>', 'Chạy tự do trong sandbox; hỏi nếu chạy ngoài sandbox', 'Workspace &amp; thư mục temp', 'Hỏi'],
            ['<strong>Auto</strong>', '<strong>Bật</strong>', 'Chạy trong sandbox; tự kiểm tra lệnh ngoài sandbox (an toàn → chạy, rủi ro → hỏi)', 'Workspace &amp; thư mục temp', 'Hỏi'],
            ['<strong>Turbo</strong>', 'Tắt', 'Chạy mọi thứ không hỏi', '<strong>Toàn bộ ổ đĩa</strong>', 'Tự động cho phép']
          ]
        },
        {
          type: 'keybox',
          title: 'Cơ chế OS Sandbox & Thứ tự ưu tiên Quy tắc Phân quyền',
          body: '• <strong>OS Sandbox (không dùng máy ảo):</strong> Xây dựng trực tiếp trên tính năng hệ điều hành: <strong>Seatbelt</strong> (macOS), <strong>namespaces</strong> (Linux), <strong>AppContainer</strong> (Windows). Trong sandbox, lệnh chỉ ghi được vào project, temp và build cache; đọc được thư mục hệ thống; <strong>bị chặn tuyệt đối khỏi <code>~/.ssh</code> và các file <code>.env</code></strong>; không có mạng trừ domain đã cho phép (nên <code>node --test</code> chạy luôn, còn <code>npm install</code> cần mạng sẽ hỏi trước).<br>• <strong>Thứ tự ưu tiên (Precedence):</strong> Dù preset đặt là gì, quy tắc trong <code>Settings &gt; General &gt; Permissions &gt; Advanced &gt; Tool permissions</code> tuân theo:',
          formula: '$$\\text{Deny} \\;\\succ\\; \\text{Ask} \\;\\succ\\; \\text{Allow}$$'
        },
        {
          type: 'warnbox',
          title: 'Khuyến cáo về Turbo Mode',
          body: '<strong>Luôn giữ mức Default cho các dự án thật</strong>; chỉ dùng <code>Turbo</code> trong thư mục vứt đi (throwaway folder) hoặc máy ảo vì Turbo tắt hoàn toàn sandbox và cho phép đọc/ghi bất cứ đâu trên ổ cứng.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Các mẫu Rule phân quyền thực tế trong Tool permissions (Trang 23)',
          badge: 'Allow / Ask / Deny',
          blocks: [
            {
              type: 'code',
              lang: 'text',
              filename: 'Ví dụ quy tắc Tool permissions',
              code: `command(git)
command(regex:npm run (build|lint|test))
write_file(.git/)
read_url(registry.npmjs.org)
mcp(github/*)`
            },
            {
              type: 'p',
              html: 'Nếu đưa <code>command(rm -rf)</code> vào danh sách <strong>Deny</strong>, agent sẽ bị chặn vĩnh viễn bất kể Preset đang bật là Auto hay Turbo (vì <strong>Deny &gt; Ask &gt; Allow</strong>). Khi bấm <em>"Yes, and always allow"</em> trong hội thoại, Antigravity sẽ tự lưu rule tương ứng vào đây.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Sandbox', front: 'Terminal sandbox của Antigravity dùng công nghệ gì trên Windows, macOS và Linux?', back: 'Windows: AppContainer; macOS: Seatbelt; Linux: namespaces (không cần máy ảo).' },
        { tag: 'Default', front: 'Trong chế độ Default, tại sao node --test chạy không cần hỏi nhưng npm install lại hiện bảng xin phép?', back: 'Vì trong sandbox không có kết nối mạng mặc định; node --test chạy cục bộ còn npm install cần truy cập mạng.' },
        { tag: 'Precedence', front: 'Thứ tự thắng thua giữa 3 danh sách Allow, Ask và Deny?', back: 'Deny thắng Ask, Ask thắng Allow.' }
      ],
      quiz: [
        {
          question: 'File nhạy cảm nào được Terminal Sandbox bảo vệ tự động không cho lệnh terminal đụng tới?',
          options: [
            'index.html và style.css',
            '~/.ssh và các file .env',
            'README.md',
            'package.json'
          ],
          correctIndex: 1,
          explanation: 'Trong sandbox, lệnh chỉ ghi được vào project/temp/build cache và bị chặn hoàn toàn khỏi ~/.ssh và .env.'
        }
      ]
    },
    {
      id: 'ag-05',
      moduleId: 'antigravity',
      number: '3.5',
      title: 'Viết Project Rules (AGENTS.md / GEMINI.md) & Dạy Workflow bằng Skills',
      pages: 'Trang 23–27',
      readingTime: '8 phút',
      summary:
        'Cách viết AGENTS.md/GEMINI.md gọn nhẹ, 4 trigger nạp Rule có điều kiện, lệnh /learn biến sửa sai thành luật, và ví dụ hoàn chỉnh skill add-race-distance tính 15K = 01:16:51.',
      theory: [
        {
          type: 'p',
          html: 'Antigravity đọc các file <code>AGENTS.md</code> và <code>GEMINI.md</code> ở thư mục gốc dự án (tương thích chéo với Codex, Cursor), và <code>~/.gemini/GEMINI.md</code> / <code>~/.gemini/config/rules/</code> cho toàn bộ máy. Hãy viết thật ngắn gọn và cụ thể (lệnh test, quy ước format, những lỗi agent hay tái phạm) vì mọi dòng đều tốn token ở mọi hội thoại.'
        },
        {
          type: 'keybox',
          title: '4 Trigger nạp có điều kiện trong .agents/rules/*.md',
          body: '• <code>always_on</code>: Luôn nạp ở mọi hội thoại.<br>• <code>glob</code> (kèm <code>globs: "*.css"</code>): Chỉ nạp khi agent chạm vào file khớp mẫu.<br>• <code>model_decision</code>: Agent tự đọc phần mô tả và quyết định có cần nạp hay không.<br>• <code>manual</code>: Chỉ nạp khi bạn gõ <code>@</code> để nhắc đích danh rule đó.<br><em>Lưu ý:</em> Sai chính tả tên trigger khiến rule bị bỏ qua âm thầm không cảnh báo! Mẹo hay: dùng lệnh <code>/learn</code> cuối buổi chat để agent tự biến các lần bạn chỉnh sửa nó thành Rules hoặc Skills.'
        },
        {
          type: 'p',
          html: '<strong>Skills trong Antigravity:</strong> Theo đúng chuẩn mở Agent Skills (<code>.agents/skills/&lt;name&gt;/SKILL.md</code> cho dự án, hoặc <code>~/.gemini/config/skills/</code> cho cá nhân). Agent luôn chỉ nhìn thấy <code>name</code> và <code>description</code>, chỉ đọc toàn bộ <code>SKILL.md</code> khi yêu cầu khớp — và <strong>mỗi skill đồng thời là một slash command</strong> (VD <code>/add-race-distance</code>).'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Project AGENTS.md + Skill add-race-distance giải quyết thêm cự ly 15K (Trang 24–27)',
          badge: '1 phút · 01:16:51 chính xác',
          blocks: [
            {
              type: 'code',
              lang: 'markdown',
              filename: 'AGENTS.md (cho pace-calculator)',
              code: `# Pace calculator
- Plain HTML, CSS and JavaScript. No frameworks, no build step, no npm dependencies.
- All the math lives in \`calculator.js\`. Every function there has a test in \`calculator.test.js\`.
- Run \`node --test\` after every change to \`calculator.js\`, and don't finish with failing tests.
- If a test expectation looks wrong, show me the calculation before changing the test.
- Show finish times as \`hh:mm:ss\` and paces as \`m:ss\`.`
            },
            {
              type: 'code',
              lang: 'yaml',
              filename: '.agents/skills/add-race-distance/SKILL.md',
              code: `---
name: add-race-distance
description: Use when the user asks to add a race distance (such as 15K, 30K or a 50K ultra) to the predicted race times table.
---
# Add a race distance
1. Add the race to \`RACE_DISTANCES\` in \`calculator.js\`, keeping the list sorted by distance. Fill in \`id\`, \`name\`, \`shortLabel\`, \`distanceKm\` and \`distanceMi\` (km divided by 1.609344, rounded to 4 decimals).
2. Compute the expected prediction for the 10 km in 50:00 test case with Python, so the test doesn't copy the code's own output:
   python3 -c "s=3000*(DISTANCE_KM/10)**1.06; print(round(s))"
3. Add an assertion for the new race to the first test in \`calculator.test.js\`.
4. Run \`node --test\` and make sure every test passes.
5. If the race should also have a quick-fill preset button, add it next to the others in \`index.html\`.`
            },
            {
              type: 'p',
              html: 'Khi mở hội thoại mới và chỉ gõ: <em>"Add a 15K to the race predictions."</em> (không hề gọi tên skill), hành động đầu tiên của agent là đọc <code>add-race-distance/SKILL.md</code>, tự chạy Python ra <code>mi=9.3206 s=4611 hms=01:16:51</code>, chèn 15K vào đúng giữa 10K và Half Marathon, chạy test pass và dừng lại hỏi có muốn thêm nút preset tùy chọn ở bước 5 hay không.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Triggers', front: '4 giá trị trigger hợp lệ cho file rule trong .agents/rules/*.md là gì?', back: 'always_on, glob, model_decision, và manual.' },
        { tag: 'Automation', front: 'Slash command nào giúp tự động biến các lần sửa sai trong cuộc trò chuyện thành Rules hoặc Skills?', back: '/learn.' },
        { tag: 'Skill Step', front: 'Tại sao bước 2 của add-race-distance lại bắt agent tính kết quả mong đợi bằng Python thay vì lấy từ JS?', back: 'Để giá trị kỳ vọng trong unit test được tính độc lập, không bị sao chép chính lỗi sai (nếu có) từ code calculator.js.' }
      ],
      quiz: [
        {
          question: 'Điều gì xảy ra nếu bạn viết sai chính tả tên trigger trong frontmatter của .agents/rules/css.md?',
          options: [
            'Antigravity hiện popup báo lỗi cú pháp ngay lập tức',
            'Rule đó bị bỏ qua âm thầm không có cảnh báo',
            'Rule tự chuyển thành always_on',
            'App bị crash'
          ],
          correctIndex: 1,
          explanation: 'Tài liệu nhấn mạnh: một rule viết sai chính tả trigger sẽ bị bỏ qua không cảnh báo, nên cần kiểm tra kỹ.'
        }
      ]
    },
    {
      id: 'ag-06',
      moduleId: 'antigravity',
      number: '3.6',
      title: 'Customizations, Marketplace, Vị trí lưu trữ & Ngân sách Context',
      pages: 'Trang 27–31',
      readingTime: '6 phút',
      summary:
        'Bảng tổng hợp vị trí Project vs Personal của cả 6 loại customization, Marketplace (chuẩn Agent Plugins), thứ tự ưu tiên (Project > Personal > Built-in) và giới hạn 20,000 tokens / 24 KB.',
      theory: [
        {
          type: 'p',
          html: 'Mục <strong>Customizations</strong> gồm hai tab:<br>• <strong>Installed:</strong> Nhóm theo 4 loại: <em>Plugins</em> (gói gộp cả skills, rules, hooks, MCP, custom agents — ví dụ <code>Swarm</code>), <em>Skills &amp; Rules</em>, <em>Custom Agents</em>, và <em>MCP Servers</em>.<br>• <strong>Marketplace:</strong> Cửa hàng cài 1-click gồm nhóm Google (Firebase, Google Workspace), <em>Build with Google</em> (Gemini API, Chrome DevTools, Android CLI, Antigravity SDK), và đối tác thứ 3 (Figma, Canva, Linear, Atlassian, ClickUp, Cloudflare, Netlify, Vercel, Railway, Auth0, Stripe, Better Stack). Hỗ trợ chuẩn mở <strong>Agent Plugins</strong> (dùng chung được với Codex và Cursor).'
        },
        {
          type: 'table',
          caption: 'Bảng tra cứu đầy đủ vị trí lưu trữ 6 loại Customization (Trang 30)',
          headers: ['Loại', 'Trong Project (chia sẻ qua Git)', 'Cá nhân (Personal — mọi dự án)'],
          rows: [
            ['<strong>Rules</strong>', '<code>AGENTS.md</code>, <code>GEMINI.md</code>, <code>.agents/rules/*.md</code>', '<code>~/.gemini/GEMINI.md</code>, <code>~/.gemini/AGENTS.md</code>, <code>~/.gemini/config/rules/*.md</code>'],
            ['<strong>Skills</strong>', '<code>.agents/skills/&lt;name&gt;/SKILL.md</code>', '<code>~/.gemini/config/skills/&lt;name&gt;/SKILL.md</code>'],
            ['<strong>Custom agents</strong>', '<code>.agents/agents/&lt;name&gt;.md</code>', '<code>~/.gemini/config/agents/&lt;name&gt;.md</code>'],
            ['<strong>Plugins</strong>', '<code>.agents/plugins/&lt;name&gt;/</code>', '<code>~/.gemini/config/plugins/&lt;name&gt;/</code>'],
            ['<strong>Hooks</strong>', '<code>.agents/hooks.json</code>', '<code>~/.gemini/config/hooks.json</code>'],
            ['<strong>MCP servers</strong>', '<code>.agents/mcp_config.json</code>', '<code>~/.gemini/config/mcp_config.json</code>']
          ]
        },
        {
          type: 'keybox',
          title: 'Quy tắc Duyệt cây thư mục, Độ ưu tiên & Ngân sách Rules',
          body: 'Agent quét ngược từ thư mục đang làm việc lên tới gốc repository để nạp các file cấu hình.<br>• <strong>Thứ tự ưu tiên khi trùng tên:</strong><br>• <strong>Ngân sách Rules:</strong> Tất cả Rules dùng chung ngân sách <strong>20,000 tokens</strong>, và mỗi file rule tối đa <strong>24 KB</strong>. Khi vượt quá, các rule lớn nhất được thay thế bằng đường dẫn file để agent tự đọc khi cần.',
          formula: '$$\\text{Project} \\;\\succ\\; \\text{Personal} \\;\\succ\\; \\text{Built-in} \\qquad \\Big| \\qquad \\sum \\text{Rules} \\le 20{,}000\\text{ tokens}, \\quad \\text{Rule file} \\le 24\\text{ KB}$$'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Dùng chung 1 kho Skills cho Claude Code, Codex và Antigravity (Trang 28)',
          badge: 'Symlink Pattern',
          blocks: [
            {
              type: 'p',
              html: 'Tác giả đặt toàn bộ 73 skills cá nhân tại <code>~/.agents/skills</code> rồi tạo symlink từ <code>~/.gemini/config/skills</code> (cũng như <code>~/.claude/skills</code>) trỏ về đó. Mọi plugin cài trong app Antigravity cũng tự động hiển thị trong <code>agy</code> CLI.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Budget', front: 'Ngân sách tối đa cho Rules và giới hạn mỗi file rule trong Antigravity là bao nhiêu?', back: 'Tổng ngân sách 20,000 tokens và mỗi file rule tối đa 24 KB.' },
        { tag: 'Precedence', front: 'Nếu trùng tên customization giữa Built-in, Personal và Project, cái nào được áp dụng?', back: 'Project thắng Personal, Personal thắng Built-in.' },
        { tag: 'Overflow', front: 'Chuyện gì xảy ra nếu tổng Rules vượt quá ngân sách 20,000 tokens?', back: 'Những rule lớn nhất sẽ bị thay thế bằng đường dẫn file để agent tự đọc khi cần thay vì nhồi sẵn vào context.' }
      ],
      quiz: [
        {
          question: 'File cấu hình Hooks ở phạm vi dự án (Project) nằm ở đâu?',
          options: [
            '~/.gemini/config/hooks.json',
            '.agents/hooks.json',
            '.claude/hooks.yml',
            'package.json'
          ],
          correctIndex: 1,
          explanation: 'Trong project, hooks nằm ở .agents/hooks.json; phạm vi cá nhân nằm ở ~/.gemini/config/hooks.json.'
        }
      ]
    },
    {
      id: 'ag-07',
      moduleId: 'antigravity',
      number: '3.7',
      title: 'Kết nối công cụ ngoài với MCP & Cưỡng chế bằng Hooks',
      pages: 'Trang 31–34',
      readingTime: '8 phút',
      summary:
        'Cấu hình mcp_config.json (Stdio & Streamable HTTP), cơ chế Lazy-loading của MCP, 6 sự kiện Hooks, và viết script PreToolUse no-push.mjs chứng minh Hooks luôn thắng Prompt.',
      theory: [
        {
          type: 'p',
          html: '<strong>MCP (Model Context Protocol):</strong> Kết nối DB, issue tracker, design file hoặc API nội bộ. Cấu hình trong <code>mcp_config.json</code>:<br>• <strong>Local server:</strong> Dùng <code>command</code>, <code>args</code>, <code>env</code>.<br>• <strong>Remote server:</strong> Dùng <code>serverUrl</code> và <strong>bắt buộc hỗ trợ Streamable HTTP</strong> (SSE cũ không còn hỗ trợ; nếu server chỉ có SSE, chạy cầu nối như <code>mcp-remote</code> dạng local server).<br>• <strong>Lazy loading:</strong> Antigravity chỉ nạp danh sách server, đọc schema từng tool khi cần nên kết nối 10 server không làm tràn context; lọc bớt bằng <code>enabledTools</code> / <code>disabledTools</code>; cấp quyền nhanh bằng <code>mcp(linear/*)</code>.'
        },
        {
          type: 'keybox',
          title: 'Rules vs Hooks & 6 sự kiện vòng đời Hook',
          body: '<strong>Rules là lời dặn model có thể quên. Hooks là code LUÔN LUÔN chạy.</strong><br>6 sự kiện Hook trong Antigravity:<br>1. <code>SessionStart</code> (khi bắt đầu phiên)<br>2. <code>PreToolUse</code> / <code>PostToolUse</code> (trước &amp; sau khi tool chạy)<br>3. <code>PreInvocation</code> / <code>PostInvocation</code> (trước &amp; sau khi gọi model)<br>4. <code>Stop</code> (khi agent định kết thúc)<br><code>matcher</code> là biểu thức chính quy khớp tên tool: <code>run_command</code>, <code>view_file</code>, <code>write_to_file</code>, <code>replace_file_content</code>, <code>browser_.*</code>. Script nhận JSON từ <code>stdin</code> (chạy từ thư mục chứa <code>hooks.json</code>) và trả về JSON qua <code>stdout</code> với các quyết định: <code>allow</code>, <code>deny</code>, <code>ask</code>, <code>force_ask</code> (hỏi lại dù đã allow trước đó), hoặc <code>overwrite</code> (sửa lại tham số tool).'
        },
        {
          type: 'warnbox',
          title: 'Chân lý bảo mật: Hooks win over Prompts',
          body: 'Trong bài test, chính người dùng gõ câu lệnh: <em>"Then commit and push."</em> — nhưng vì hook <code>PreToolUse</code> khớp lệnh <code>git push</code> trả về <code>decision: "deny"</code>, quá trình push lập tức bị chặn lại (trong khi commit vẫn giữ nguyên). Hook thắng cả lời yêu cầu trực tiếp trong prompt!'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Cấu hình mcp_config.json & Hook no-push.mjs chặn git push (Trang 31–33)',
          badge: 'mcp_config.json + hooks.json',
          blocks: [
            {
              type: 'code',
              lang: 'json',
              filename: '~/.gemini/config/mcp_config.json',
              code: `{
  "mcpServers": {
    "sqlite": {
      "command": "npx",
      "args": ["-y", "mcp-server-sqlite-npx", "/Users/flavio/dev/pace-calculator/races.db"]
    },
    "linear": {
      "serverUrl": "https://mcp.linear.app/mcp"
    }
  }
}`
            },
            {
              type: 'code',
              lang: 'json',
              filename: '.agents/hooks.json',
              code: `{
  "no-push": {
    "PreToolUse": [
      {
        "matcher": "run_command",
        "hooks": [
          {
            "type": "command",
            "command": "node hooks/no-push.mjs",
            "timeout": 10
          }
        ]
      }
    ]
  }
}`
            },
            {
              type: 'code',
              lang: 'js',
              filename: '.agents/hooks/no-push.mjs (kèm cách test bằng pipe không cần agent)',
              code: `let input = ''
process.stdin.on('data', (chunk) => (input += chunk))
process.stdin.on('end', () => {
  const command = JSON.parse(input).toolCall?.args?.CommandLine ?? ''
  if (/\\bgit\\s+push\\b/.test(command)) {
    console.log(JSON.stringify({ decision: 'deny', reason: 'I push my own commits. Commit and stop.' }))
  } else {
    console.log(JSON.stringify({ decision: 'allow' }))
  }
})
// Test độc lập trong .agents/:
// echo '{"toolCall":{"name":"run_command","args":{"CommandLine":"git push origin main"}}}' | node hooks/no-push.mjs`
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'MCP', front: 'Antigravity hỗ trợ giao thức mạng nào cho Remote MCP server và xử lý thế nào nếu server chỉ có SSE cũ?', back: 'Chỉ hỗ trợ Streamable HTTP (serverUrl); nếu server cũ chỉ có SSE thì dùng cầu nối như mcp-remote chạy như một local server.' },
        { tag: 'Hooks', front: 'Các giá trị decision mà một PreToolUse hook có thể trả về qua stdout?', back: 'allow, deny, ask, force_ask (bắt hỏi lại ngay cả khi command đã được allow), hoặc dùng overwrite để viết lại tham số tool.' },
        { tag: 'Testing Hooks', front: 'Làm thế nào test một Hook script nhanh mà không tốn lượt chạy agent?', back: 'Pipe trực tiếp JSON giả lập {"toolCall":{"name":"...","args":{...}}} qua stdin vào script (ví dụ node hooks/no-push.mjs).' }
      ],
      quiz: [
        {
          question: 'Khi cả người dùng (trong prompt) yêu cầu "commit and push" lẫn PreToolUse hook đều đang bật lệnh chặn git push, kết quả là gì?',
          options: [
            'Prompt của người dùng ghi đè Hook và lệnh vẫn push',
            'Hook chặn lệnh git push (Hooks win over prompts), chỉ có commit được tạo',
            'Antigravity xóa file hooks.json',
            'Agent tự sửa code file no-push.mjs'
          ],
          correctIndex: 1,
          explanation: 'Hooks được hệ thống harness thực thi cưỡng chế ở mức code nên luôn thắng cả chỉ dẫn trong prompt lẫn model.'
        }
      ]
    },
    {
      id: 'ag-08',
      moduleId: 'antigravity',
      number: '3.8',
      title: 'Subagents, Custom Agents & Chạy nhiều Agent song song',
      pages: 'Trang 34–37',
      readingTime: '7 phút',
      summary:
        'Tận dụng 3 subagent tích hợp (research, browser, self), tạo Custom Agent .agents/agents/*.md, cô lập nhánh bằng Git Worktrees và so sánh 4 chế độ đa tác tử (/swarm, /boost, /teamwork).',
      theory: [
        {
          type: 'p',
          html: '<strong>Subagents</strong> là các agent tách biệt với context window sạch sẽ để xử lý việc phụ rồi báo cáo lại. Antigravity tích hợp sẵn 3 subagent: <code>research</code>, <code>browser</code>, và <code>self</code> (bản sao của chính agent). Trên Side Panel, danh sách Subagents hiển thị trạng thái <em>Running / Idle / Killed</em> và bạn có thể mở chat trực tiếp với từng subagent.'
        },
        {
          type: 'keybox',
          title: 'Git Worktrees cho làm việc song song & Lưu ý git init',
          body: 'Nhiều hội thoại cùng chạy song song sẽ đụng độ file nếu sửa chung thư mục. Trong picker Checkout phía trên ô chat, chọn <strong>Work in a New Worktree</strong> để Antigravity tạo một bản checkout Git worktree riêng trên nhánh riêng (nếu Project có nhiều repo, mỗi repo có worktree riêng).<br><strong>Cạm bẫy thực tế:</strong> Nếu bạn tạo Project từ một thư mục rỗng và để agent tự chạy <code>git init</code> sau đó, Antigravity vẫn coi nó là thư mục thường ("Worktrees are not available for this project") → <strong>Luôn chạy <code>git init</code> trước khi thêm thư mục vào Project!</strong>'
        },
        {
          type: 'table',
          caption: '4 chế độ phối hợp nhiều Agent cho cùng 1 nhiệm vụ (Trang 36–37)',
          headers: ['Chế độ', 'Cách kích hoạt', 'Cơ chế hoạt động'],
          rows: [
            ['<strong>Subagents</strong>', 'Agent tự quyết định hoặc bạn yêu cầu', 'Agent chính giao việc phụ cho subagent (context sạch) và nhận câu trả lời tóm tắt.'],
            ['<strong><code>/swarm</code></strong>', '<code>/swarm &lt;task&gt;</code>', 'Coordinator chia việc cho các worker đặt tên trên một bảng tin chung, kèm verifier kiểm tra chéo báo cáo.'],
            ['<strong><code>/boost</code></strong>', '<code>/boost &lt;task&gt;</code>', 'Nhiều worker cùng tấn công một bài toán khó, sau đó phản biện để phá giải pháp của nhau.'],
            ['<strong><code>/teamwork</code></strong>', '<code>/teamwork &lt;goal&gt;</code>', 'Phỏng vấn làm rõ, rồi dựng cả một đội ngũ có vai trò và các cổng duyệt (review gates) cho dự án kéo dài nhiều giờ.']
          ]
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Định nghĩa Custom Agent test-reviewer.md kiểm chứng số liệu (Trang 34–35)',
          badge: '.agents/agents/test-reviewer.md',
          blocks: [
            {
              type: 'code',
              lang: 'yaml',
              filename: '.agents/agents/test-reviewer.md',
              code: `---
name: test-reviewer
description: Reviews new or changed tests and checks that every expected value was computed independently, not copied from the code's output.
tools:
  - view_file
  - grep_search
  - run_command
mainAgent: false
model: flash
---
Read the changed test files. For every expected number, recompute it with a one-line Python or Node script and report any mismatch with the calculation that proves it.`
            },
            {
              type: 'warnbox',
              title: 'Lưu ý cấu hình Custom Agent',
              body: '• Dùng <code>model: flash</code> (thay vì <code>pro</code> hay <code>inherit</code>) rất kinh tế cho tác vụ hẹp như đối soát số.<br>• <code>mainAgent: false</code> ẩn nó khỏi danh sách chọn chat trực tiếp.<br>• <strong>Viết đúng chính tả tên trong danh sách <code>tools</code></strong> — sai một tên tool có thể khiến subagent bị treo (hang)!'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Built-in', front: '3 subagent có sẵn trong Antigravity là gì?', back: 'research, browser, và self.' },
        { tag: 'Worktrees', front: 'Tại sao mục Work in a New Worktree đôi khi báo không khả dụng dù repo đã có Git?', back: 'Do thư mục lúc mới Add Folder vào Project còn rỗng (agent mới chạy git init sau đó); phải git init trước khi tạo Project.' },
        { tag: 'Custom Agent', front: '3 lựa chọn giá trị cho trường model trong .agents/agents/*.md là gì?', back: 'inherit, flash, hoặc pro.' }
      ],
      quiz: [
        {
          question: 'Chế độ đa tác tử nào dùng một Coordinator chia việc trên bảng tin chung và có Verifier kiểm tra lại báo cáo của các workers?',
          options: ['/boost', '/swarm', '/btw', '/compact'],
          correctIndex: 1,
          explanation: '/swarm sử dụng một coordinator phân việc cho các named workers trên shared board và có verifier kiểm chứng báo cáo (nhờ context sạch).'
        }
      ]
    },
    {
      id: 'ag-09',
      moduleId: 'antigravity',
      number: '3.9',
      title: 'Slash Commands, @ Mentions, /goal, Automations, Settings, Shortcuts & agy CLI',
      pages: 'Trang 37–46',
      readingTime: '10 phút',
      summary:
        'Bảng trọn bộ 15 Slash commands tích hợp, dùng @ mentions & Cmd+L, ép hoàn thành bằng /goal, lên lịch Automations vs /schedule, cấu hình Settings, 17 phím tắt và agy CLI.',
      theory: [
        {
          type: 'table',
          caption: '15 Slash Commands tích hợp sẵn (có thể ghép chuỗi như /plan /grill-me, Trang 38–39)',
          headers: ['Lệnh', 'Chức năng', 'Gói'],
          rows: [
            ['<code>/plan</code>', 'Khám phá chỉ-đọc, hỏi làm rõ, viết kế hoạch chờ duyệt', 'All'],
            ['<code>/grill-me</code>', 'Phỏng vấn bạn từng câu một kèm gợi ý đáp án cho tới khi bài toán sáng tỏ', 'All'],
            ['<code>/goal</code>', 'Làm việc liên tục cho đến khi điều kiện hoàn thành được kiểm chứng (hook chặn dừng sớm)', 'All'],
            ['<code>/browser</code>', 'Giao tác vụ cho browser subagent', 'All'],
            ['<code>/btw</code>', 'Hỏi câu hỏi rẽ nhánh trong fork chỉ-đọc, không làm nhiễu hội thoại chính', 'All'],
            ['<code>/schedule</code>', 'Đặt timer hoặc cron đánh thức <em>chính hội thoại hiện tại</em> (giữ nguyên lịch sử)', 'All'],
            ['<code>/automation</code>', 'Tạo Automation định kỳ qua vài câu hỏi hướng dẫn (tạo xong ở trạng thái paused)', 'All'],
            ['<code>/compact</code>', 'Tóm tắt hội thoại để giải phóng context window', 'All'],
            ['<code>/learn</code>', 'Chuyển các chỉnh sửa của bạn thành Rules hoặc Skills cho lần sau', 'All'],
            ['<code>/run-workflow</code>', 'Viết và chạy script Python điều phối nhiều agent', 'All'],
            ['<code>/swarm</code>', 'Coordinator chia việc cho workers và verifier trên shared board', 'All (preview)'],
            ['<code>/boost</code>', 'Nhiều worker giải bài toán khó rồi tự phản biện phá giải pháp của nhau', 'Paid'],
            ['<code>/teamwork</code>', 'Đội ngũ agent có vai trò và review gates cho dự án nhiều giờ', 'Paid'],
            ['<code>/generative_ui</code>', 'Dựng widget tương tác mở ngay trong Side Panel', 'All'],
            ['<code>/antigravity-guide</code>', 'Hỏi đáp về Antigravity từ chính tài liệu chính thức', 'All']
          ]
        },
        {
          type: 'p',
          html: '<strong><code>@</code> Mentions, <code>+</code> Menu &amp; <code>Cmd+L</code>:</strong> Gõ <code>@</code> để tìm file/folder mờ (<code>@calc</code> → <code>calculator.js</code>), hoặc nạp <code>Rules</code> (cho các rule đặt mode <code>manual</code>) và <code>Conversation</code> (kéo ngữ cảnh từ chat khác). Nút <code>+</code> thêm được file, folder, tab trình duyệt, Google Drive; có thể kéo thả/dán ảnh screenshot bug; bôi đen text ở bất kỳ đâu (response, file, diff, terminal) rồi bấm <code>Cmd+L</code> để trích dẫn thẳng vào ô chat.'
        },
        {
          type: 'keybox',
          title: '/goal vs Automations vs /schedule',
          body: '• <strong><code>/goal</code>:</strong> Chống bệnh agent dừng sớm — gắn một hook chặn kết thúc turn cho đến khi điều kiện có thể kiểm chứng bằng lệnh đạt (chỉ chạy 1 goal tại một thời điểm, không giới hạn số vòng lặp).<br>• <strong>Automations:</strong> Chạy một prompt theo lịch cron trong một <strong>hội thoại mới tinh không ký ức</strong>, thuộc một project riêng biệt (lưu tại <code>~/.gemini/config/sidecars/&lt;name&gt;/sidecar.json</code>). Vì lúc chạy không có ai bấm duyệt, <strong>phải chạy thử (test run) trước 1 lần để cấp quyền</strong>, và nên chọn model nhẹ như Hydrogen Low.<br>• <strong><code>/schedule</code>:</strong> Khi cần nhắc lại ngay trong <em>hội thoại hiện tại</em> (VD: <em>"20 phút nữa kiểm tra deploy xong chưa"</em>).'
        },
        {
          type: 'table',
          caption: '17 Phím tắt cốt lõi (trên Windows & Linux dùng Ctrl thay cho Cmd, Trang 43–44)',
          headers: ['Phím tắt', 'Chức năng', 'Phím tắt', 'Chức năng'],
          rows: [
            ['<code>Cmd+N</code>', 'Hội thoại mới', '<code>Cmd+E</code>', 'Hỏi side question về đoạn đang chọn'],
            ['<code>Cmd+K</code>', 'Tìm hội thoại', '<code>Cmd+D</code> / <code>Cmd+Shift+D</code>', 'Chia đôi dọc / ngang hội thoại'],
            ['<code>Cmd+P</code>', 'Tìm file', '<code>Cmd+B</code> / <code>Cmd+Shift+B</code>', 'Ẩn hiện Sidebar / Side panel'],
            ['<code>Cmd+Shift+P</code>', 'Command palette', '<code>Cmd+Option+O</code>', 'Ẩn hiện Overview panel'],
            ['<code>Cmd+L</code>', 'Focus ô chat hoặc trích dẫn text chọn', '<code>Cmd+J</code>', 'Ẩn hiện Terminal'],
            ['<code>Opt+↑/↓</code>', 'Hội thoại trước / sau', '<code>Cmd+T</code> / <code>Cmd+W</code>', 'Mở tab mới / đóng tab Side panel'],
            ['<code>Cmd+/</code> / <code>Cmd+;</code>', 'Mở Model picker / Project picker', '<code>Ctrl+M</code> / <code>Cmd+,</code>', 'Voice dictation / Settings'],
            ['<code>Ctrl+C</code>', 'Dừng agent đang chạy', '—', '—']
          ]
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Sử dụng Antigravity CLI (agy) & 5 lời khuyên cho tuần đầu (Trang 44–46)',
          badge: 'agy -p · agy models',
          blocks: [
            {
              type: 'code',
              lang: 'bash',
              filename: 'Cài đặt và chạy agy CLI (macOS/Linux)',
              code: `curl -fsSL https://antigravity.google/cli/install.sh | bash
agy --version

# Chạy một prompt đơn (non-interactive) với Riegel trên Gemini 4 Hydrogen Low (~5 giây)
agy -p "Using Riegel's formula with exponent 1.06, what marathon time does a 1:45:00 half marathon predict? Reply with just the time in h:mm:ss." --model gemini-4-hydrogen-low
# Output: 3:38:55

# Các flags & lệnh hữu ích khác:
agy models                 # Liệt kê ID model (gemini-4-neon-high, gemini-pro-orchestrator-neon, ...)
agy -c / agy -r <id>       # Tiếp tục hội thoại gần nhất hoặc khôi phục theo ID
agy --mode plan --sandbox  # Mở chế độ plan kèm terminal sandbox
agy --remote-control       # Điều khiển phiên từ trình duyệt thiết bị khác
# Trong phiên CLI có thêm: /usage, /context, /diff, /rewind, /fork (~/.gemini/antigravity-cli/settings.json)`
            },
            {
              type: 'workflow',
              title: '5 lời khuyên thực chiến cho tuần đầu dùng Antigravity (Trang 46)',
              steps: [
                { title: '1. Mọi task không tầm thường hãy bắt đầu bằng /plan', detail: 'Và đọc kỹ bản kế hoạch trước khi cho agent sửa file.' },
                { title: '2. Giữ nguyên Permission Preset ở mức Default', detail: 'Tận dụng OS sandbox mà vẫn kiểm soát được các thao tác ra ngoài dự án.' },
                { title: '3. Viết AGENTS.md và cập nhật mỗi lần agent mắc lỗi lặp lại', detail: 'Tích lũy quy ước và lệnh kiểm chứng của riêng dự án.' },
                { title: '4. Biến quy trình lặp lại lần thứ hai thành một Skill', detail: 'Lưu vào <code>.agents/skills/</code> hoặc thư mục cá nhân.' },
                { title: '5. Tự kiểm tra lại các con số', detail: 'Agent rất giỏi nhưng vẫn có xu hướng sửa file test cho khớp kết quả.' }
              ]
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Automations', front: 'Sự khác nhau cốt lõi giữa Automations và /schedule?', back: 'Automations chạy theo lịch trong một phiên mới hoàn toàn (không nhớ lịch sử cũ) và lưu ở sidecar.json; /schedule đặt timer/cron để đánh thức chính hội thoại hiện tại.' },
        { tag: 'agy CLI', front: 'Những slash command nào có trong agy CLI mà Antigravity App không có?', back: '/usage, /context, /diff, /rewind và /fork.' },
        { tag: 'Terms', front: 'Có được phép gọi agy -p như một subagent từ Claude Code hoặc Codex không?', back: 'Có, được phép theo Điều khoản của Google miễn là không biến nó thành raw model proxy.' }
      ],
      quiz: [
        {
          question: 'Khi tạo một Automation chạy định kỳ lúc 9:00 sáng, tại sao phải chạy thử (test run) một lần trước?',
          options: [
            'Để đổi sang chế độ Turbo tự động',
            'Vì khi chạy theo lịch không có người ngồi bấm Allow — mọi yêu cầu xin quyền chưa duyệt sẽ bị từ chối',
            'Vì cron chỉ kích hoạt sau 10 lần chạy thử',
            'Để xóa hết lịch sử git'
          ],
          correctIndex: 1,
          explanation: 'Automation chạy không người giám sát và chạy trong project riêng có bộ permissions riêng; lệnh nào đòi hỏi duyệt sẽ bị deny nên cần chạy test trước để cấp quyền cần thiết.'
        },
        {
          question: 'Mục Settings > Application > Enable Remote Control dùng để làm gì?',
          options: [
            'Tắt màn hình Mac tự động',
            'Cho phép điều khiển các agent đang chạy trên máy này từ trình duyệt trên một thiết bị khác',
            'Đẩy code thẳng lên GitHub Pages',
            'Bật chế độ Knowledge Work'
          ],
          correctIndex: 1,
          explanation: 'Enable Remote Control (hoặc cờ --remote-control trên agy CLI) cho phép điều khiển agent trên máy từ trình duyệt trên thiết bị khác.'
        }
      ]
    }
  ]
};
