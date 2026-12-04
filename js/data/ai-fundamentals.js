export const AI_FUNDAMENTALS_MODULE = {
  id: 'ai-fundamentals',
  title: 'AI Fundamentals Handbook',
  shortTitle: '1. AI Fundamentals',
  subtitle: 'Nền tảng Mô hình Ngôn ngữ, Tokens, Context, RAG & Agent Loop',
  author: 'Flavio Copes (Dec 2026)',
  pagesTotal: 49,
  accent: '#3b82f6',
  description:
    'Giải thích toàn diện cách hoạt động của LLM, cơ chế Tokenizer, Context Window, Hallucination, Reasoning, chọn Model & Quantization, RAG với EmbeddingGemma, vòng lặp Agent, Verify & Secrets (kèm Từ điển 101 thuật ngữ).',
  lessons: [
    {
      id: 'ai-01',
      moduleId: 'ai-fundamentals',
      number: '1.1',
      title: 'Thuật ngữ nền tảng, 3 cách dùng AI & Vòng lặp Next-Token',
      pages: 'Trang 3–6',
      readingTime: '8 phút',
      summary:
        'Phân biệt 8 thuật ngữ AI phổ biến, so sánh 3 hình thức sử dụng (Chat app, API, Coding agent) và quan sát vòng lặp dự đoán từng token kèm xác suất logprobs và temperature.',
      theory: [
        {
          type: 'p',
          html: 'Môi trường thực nghiệm xuyên suốt tài liệu sử dụng máy Mac M4 Pro (48 GB RAM), <code>Ollama 0.40.14</code> cho mô hình cục bộ (local models) và <code>Claude Code 2.1.247</code> cho coding agent.'
        },
        {
          type: 'table',
          caption: '8 thuật ngữ nền tảng từ tổng quát đến chuyên biệt (Trang 3–4)',
          headers: ['Thuật ngữ', 'Ý nghĩa thực tế'],
          rows: [
            ['<strong>Artificial intelligence (AI)</strong>', 'Toàn bộ lĩnh vực làm máy tính thực hiện các tác vụ cần trí thông minh. Năm 2026, khi nói AI thường là nói tới language model.'],
            ['<strong>Machine learning</strong>', 'Chương trình học mẫu (patterns) từ ví dụ thay vì tuân theo các luật do con người viết sẵn.'],
            ['<strong>Generative AI</strong>', 'Các mô hình tạo ra nội dung mới như văn bản, hình ảnh, âm thanh hoặc mã nguồn.'],
            ['<strong>Large language model (LLM)</strong>', 'Mô hình được huấn luyện trên lượng văn bản khổng lồ để dự đoán mảnh văn bản tiếp theo. Các họ tiêu biểu: GPT, Claude, Gemini, Gemma, Qwen.'],
            ['<strong>Model</strong>', 'Tệp chứa các con số đã huấn luyện kèm mã chạy nó. Ví dụ <code>gemma3:4b</code> là tệp nặng <code>3.3 GB</code>.'],
            ['<strong>Open weights</strong>', 'Bạn có thể tải tệp trọng số về tự chạy (như Gemma, Qwen). Ngược lại, GPT và Claude chỉ chạy trên máy chủ của hãng.'],
            ['<strong>Chatbot</strong>', 'Ứng dụng nơi bạn trò chuyện với model. ChatGPT là app, GPT là họ model; Claude là tên của cả app lẫn model.'],
            ['<strong>Agent</strong>', 'Model sử dụng công cụ (đọc file, chạy lệnh) trong một vòng lặp cho đến khi hoàn thành nhiệm vụ.']
          ]
        },
        {
          type: 'table',
          caption: 'So sánh 3 cách sử dụng một Language Model (Trang 4)',
          headers: ['Tiêu chí', 'Chat app', 'API', 'Coding agent'],
          rows: [
            ['<strong>Ví dụ</strong>', 'ChatGPT, Claude, Gemini', 'OpenAI API, Claude API, Ollama trên máy bạn', 'Claude Code, Codex, Cursor'],
            ['<strong>Cách dùng</strong>', 'Gõ vào ô chat', 'Code của bạn gửi HTTP request', 'Mô tả tác vụ trong terminal hoặc editor'],
            ['<strong>Model nhìn thấy gì</strong>', 'Nội dung bạn dán/tải lên + web search', 'Những gì code của bạn gửi vào request', 'Toàn bộ file dự án & kết quả chạy lệnh'],
            ['<strong>Cách tính phí</strong>', 'Gói miễn phí hoặc thuê bao tháng', 'Theo từng token (Per token)', 'Thuê bao tháng hoặc theo token'],
            ['<strong>Phù hợp nhất</strong>', 'Hỏi đáp, giải thích, viết lách', 'Tích hợp tính năng AI vào ứng dụng riêng', 'Chỉnh sửa mã nguồn trực tiếp trong dự án']
          ]
        },
        {
          type: 'keybox',
          title: 'Định lý cốt lõi: Vòng lặp Sinh văn bản (Next-Token Generation Loop)',
          body: 'Bên dưới cả Chat app, API và Coding agent đều là một cơ chế duy nhất: văn bản đi vào và văn bản đi ra. Ở mỗi bước \\(k\\), mô hình tính phân phối xác suất cho <em>mọi token</em> trong từ điển của nó, chọn ra một token \\(t_k\\), nối vào cuối văn bản, rồi lặp lại quy trình đó hàng trăm lần:',
          formula: '$$P(t_k \\mid t_1, t_2, \\dots, t_{k-1}) \\quad \\xrightarrow{\\text{chọn token theo } T} \\quad t_k \\quad \\xrightarrow{\\text{nối đuôi}} \\quad [t_1, \\dots, t_{k-1}, t_k]$$'
        },
        {
          type: 'p',
          html: 'Tham số <strong>Temperature (\\(T\\))</strong> quyết định độ ngẫu nhiên khi chọn token tiếp theo:<br>• Khi \\(T = 0\\): Runtime luôn chọn token có xác suất cao nhất (deterministic / lặp lại giống nhau).<br>• Khi \\(T > 0\\) (mặc định của các app chat và coding tools): Cho phép các token ít xác suất hơn có cơ hội được chọn, khiến hai lần hỏi giống nhau có thể ra hai câu trả lời khác nhau — chỉ cần một token rẽ nhánh sớm là cả phần trả lời phía sau đi theo hướng khác.'
        },
        {
          type: 'warnbox',
          title: 'Cảnh báo: Khớp văn bản (Plausible Continuation) ≠ Kiểm chứng sự thật',
          body: 'Không có bước nào trong vòng lặp sinh token đối chiếu phát biểu với thế giới thực. Mô hình chỉ sinh ra những gì hợp ngữ cảnh văn bản đã học: <code>8080</code> đứng sau cụm "dev server listens on port" trong vô số tài liệu, nên mô hình tự tin viết ra dù câu trả lời đúng là <code>4321</code>.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Thực nghiệm Ollama API với gemma3:4b (Trang 5–6)',
          badge: 'HTTP API · port 11434',
          blocks: [
            {
              type: 'p',
              html: 'Gửi câu chưa hoàn chỉnh về port mặc định của Astro dev server tới Ollama API ở chế độ <code>raw: true</code>, <code>temperature: 0</code> và bật <code>logprobs: true</code> để xem top 5 ứng viên mỗi token:'
            },
            {
              type: 'code',
              lang: 'bash',
              filename: 'ollama-generate.sh',
              code: `curl -s localhost:11434/api/generate -d '{
  "model": "gemma3:4b",
  "prompt": "By default, the Astro dev server listens on port",
  "raw": true,
  "stream": false,
  "logprobs": true,
  "top_logprobs": 5,
  "options": { "num_predict": 6, "temperature": 0 }
}'`
            },
            {
              type: 'p',
              html: 'Kết quả model trả về từng token ghép lại thành: <code>8080.</code>. Ở chữ số đầu tiên, token <code>8</code> chiếm xác suất <strong>96.3%</strong> trong khi chữ số đúng <code>4</code> chỉ đạt <strong>0.03%</strong>. Sự thật trong <code>node_modules/astro/dist/core/config/schemas/defaults.js</code> là cổng <strong>4321</strong>.'
            }
          ]
        },
        {
          type: 'workflow',
          title: 'Workflow: Kiểm tra bản chất sinh token trên máy cá nhân',
          steps: [
            { title: 'Cài đặt Ollama & chạy dịch vụ cục bộ', detail: 'Ollama mở HTTP API mặc định tại <code>localhost:11434</code> cho các open-weights model.' },
            { title: 'Thử nghiệm với temperature = 0 và logprobs = true', detail: 'Đặt <code>"raw": true</code> để bỏ qua chat template, quan sát model hoàn tất câu dựa trên thống kê văn bản.' },
            { title: 'Đối chiếu thực tế từ mã nguồn', detail: 'Luôn kiểm tra lại các thông số cấu hình mặc định (port, flag, export) trong <code>node_modules</code> hoặc docs chính thức thay vì tin vào xác suất cao của LLM.' }
          ]
        }
      ],
      flashcards: [
        { tag: 'Thuật ngữ', front: 'Open weights khác gì với mô hình đóng (GPT, Claude)?', back: 'Open weights (như Gemma, Qwen) cho phép tải tệp trọng số về tự chạy trên máy cá nhân; mô hình đóng chỉ chạy trên server của hãng.' },
        { tag: 'Cơ chế', front: 'Vòng lặp sinh văn bản của LLM hoạt động thế nào?', back: 'Tính xác suất cho mọi token tiếp theo P(t_k | t_1..t_{k-1}), chọn 1 token, nối vào chuỗi và lặp lại quy trình đó.' },
        { tag: 'Tham số', front: 'Temperature = 0 làm thay đổi hành vi chọn token ra sao?', back: 'Runtime luôn chọn token có xác suất cao nhất (argmax), trong khi T > 0 cho phép token xác suất thấp hơn thắng đôi khi.' },
        { tag: 'Thực nghiệm', front: 'Vì sao gemma3:4b trả lời port 8080 thay vì 4321 cho Astro?', back: 'Vì port 8080 xuất hiện phổ biến cạnh cụm "dev server listens on port" trong dữ liệu huấn luyện (token "8" đạt 96.3% vs "4" đạt 0.03%).' }
      ],
      quiz: [
        {
          question: 'Phát biểu nào mô tả đúng nhất sự khác biệt giữa Chatbot và Agent theo tài liệu?',
          options: [
            'Chatbot dùng open weights còn Agent chỉ dùng API đám mây',
            'Chatbot trả lời rồi dừng, còn Agent là model gọi công cụ (đọc file, chạy lệnh) trong một vòng lặp tới khi xong việc',
            'Agent không sử dụng token mà chạy trực tiếp trên CPU',
            'Chatbot luôn có temperature = 0 còn Agent dùng temperature = 1'
          ],
          correctIndex: 1,
          explanation: 'Agent là một model sử dụng tools (như đọc file, chạy lệnh) trong một vòng lặp cho đến khi nhiệm vụ hoàn tất, trong khi chatbot chỉ trả lời và dừng.'
        },
        {
          question: 'Trong thử nghiệm Ollama với gemma3:4b (raw: true, temperature: 0), điều gì chứng minh model không kiểm chứng thực tế?',
          options: [
            'Nó tự động mở trình duyệt kiểm tra localhost:4321',
            'Nó chọn chữ số "8" với xác suất 96.3% để ra 8080 dù mặc định của Astro là 4321',
            'Nó từ chối trả lời khi không thấy file defaults.js',
            'Nó trả về lỗi JSON SyntaxError'
          ],
          correctIndex: 1,
          explanation: 'Model chọn "8" ở mức 96.3% (và "4" chỉ 0.03%) vì 8080 khớp với mẫu câu về dev server, hoàn toàn không có bước kiểm tra thế giới thực.'
        }
      ]
    },
    {
      id: 'ai-02',
      moduleId: 'ai-fundamentals',
      number: '1.2',
      title: 'Cấu tạo Model, Training vs Inference & Chat Template',
      pages: 'Trang 6–8',
      readingTime: '7 phút',
      summary:
        'Hiểu tệp trọng số (parameters/weights), hai giai đoạn Pre-training & Post-training, tính chất tĩnh khi Inference, và cách Chat Template biến hội thoại thành một văn bản duy nhất.',
      theory: [
        {
          type: 'p',
          html: 'Một mô hình AI thực chất là một tệp khổng lồ chứa các con số gọi là <strong>parameters (tham số)</strong> hay <strong>weights (trọng số)</strong>. Ví dụ <code>gemma3:4b</code> chứa <code>4.3B</code> (4.3 tỷ) con số trong tệp <code>3.3 GB</code>.'
        },
        {
          type: 'code',
          lang: 'text',
          filename: 'ollama show gemma3:4b',
          code: `Model
  architecture        gemma3
  parameters          4.3B
  context length      131072
  embedding length    2560
  quantization        Q4_K_M
  template source     go_template
Capabilities
  completion
  vision`
        },
        {
          type: 'keybox',
          title: 'Quy trình 3 giai đoạn vòng đời một Language Model',
          body: '<strong>1. Pre-training (Base model):</strong> Hàng tỷ trọng số khởi đầu ngẫu nhiên, được huấn luyện qua nhiều tháng trên hàng nghìn GPU bằng web, sách, code; mỗi lần đoán sai token tiếp theo trọng số được nhích nhẹ. Kết quả là <em>base model</em> chỉ biết viết tiếp văn bản mà chưa biết trả lời câu hỏi.<br><strong>2. Post-training (Instruction-tuned):</strong> Hãng huấn luyện tiếp base model trên các hội thoại mẫu và phản hồi ưu tiên của con người (ví dụ hậu tố <code>-it</code> như <code>gemma3:1b-it-fp16</code>) để biến thành trợ lý biết trả lời, làm theo chỉ dẫn và gọi tool.<br><strong>3. Inference (Suy luận):</strong> Xảy ra mỗi lần bạn gửi tin nhắn — trọng số không thay đổi và model <strong>không học thêm bất kỳ kiến thức mới nào</strong> vượt quá ngày cắt dữ liệu huấn luyện (training cutoff).'
        },
        {
          type: 'p',
          html: '<strong>Hội thoại thực chất cũng là một chuỗi văn bản duy nhất:</strong> Vì model chỉ biết viết tiếp text, chương trình chạy nó (như Ollama hoặc Chat API) dùng một <strong>Chat Template</strong> để ghép toàn bộ lịch sử hội thoại kèm các thẻ đánh dấu vai trò (markers).'
        },
        {
          type: 'code',
          lang: 'text',
          filename: 'Template của gemma3:4b (ollama show gemma3:4b --template)',
          code: `<start_of_turn>user
Which port does a new Astro project use for its dev server?<end_of_turn>
<start_of_turn>model`
        },
        {
          type: 'p',
          html: 'Văn bản dừng đúng ngay sau <code>&lt;start_of_turn&gt;model</code> để phần tiếp theo có xác suất cao nhất chính là câu trả lời. Khi model sinh ra token <code>&lt;end_of_turn&gt;</code>, Ollama dừng sinh văn bản. Đối với <strong>System message</strong> (chỉ dẫn cho cả hội thoại), Gemma không có slot riêng mà template nhét system message vào bên trong lượt của <code>user</code>.'
        },
        {
          type: 'warnbox',
          title: 'Cảnh báo: Điều gì xảy ra nếu gửi câu hỏi ở Raw Mode (thiếu markers)?',
          body: 'Khi gửi <code>What is the capital of Italy?</code> ở raw mode không có thẻ đánh dấu turn, model trả lời <em>"Rome is the capital of Italy."</em> rồi tự động viết tiếp bài trắc nghiệm địa lý (Everest, sông dài nhất...) vì thói quen của base model là tiếp tục một trang tài liệu có dạng bộ câu hỏi.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Chứng minh Chat API chính là Wrapper dựng Template (Trang 7–8)',
          badge: 'Raw Mode vs Chat Endpoint',
          blocks: [
            {
              type: 'p',
              html: 'Tác giả gửi chính xác chuỗi có thẻ <code>&lt;start_of_turn&gt;user ... &lt;start_of_turn&gt;model</code> qua chế độ <code>raw: true</code> (bỏ qua template), sau đó gửi câu hỏi thuần túy qua endpoint chat của Ollama ở <code>temperature: 0</code>.'
            },
            {
              type: 'p',
              html: '<strong>Kết quả:</strong> Hai câu trả lời giống hệt nhau <strong>từng ký tự một</strong>, và cả hai request đều đếm chính xác <strong>23 input tokens</strong>. Điều này chứng minh Chat API tự động dựng văn bản theo đúng Chat Template trước khi đưa vào model.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Cấu tạo', front: 'Model 4.3B trong gemma3:4b có nghĩa là gì?', back: 'Là tệp chứa 4.3 tỷ con số (parameters/weights), ở lượng tử hóa Q4_K_M nặng 3.3 GB với context length tối đa 131,072.' },
        { tag: 'Huấn luyện', front: 'Sự khác biệt giữa Base model và Instruction-tuned (-it) model?', back: 'Base model (sau pre-training) chỉ biết viết tiếp văn bản; Instruction-tuned model (sau post-training) biết trả lời hội thoại, tuân theo chỉ dẫn và gọi tools.' },
        { tag: 'Inference', front: 'Model có học thêm kiến thức mới vào trọng số trong lúc Inference không?', back: 'Không. Khi inference, trọng số đứng yên và model không biết gì sau training cutoff (dù nhà cung cấp có thể lưu chat để train bản sau tùy gói).' },
        { tag: 'Template', front: 'Gemma 3 xử lý System message như thế nào?', back: 'Gemma không có slot system riêng; template của nó đặt system message vào bên trong lượt <start_of_turn>user.' }
      ],
      quiz: [
        {
          question: 'Khi chạy câu hỏi trong Ollama raw mode không có chat template (<start_of_turn>), điều gì thường xảy ra?',
          options: [
            'Model báo lỗi không thể chạy inference',
            'Model có thể tự viết tiếp các câu hỏi và đáp án mới giống một bài quiz vì bản chất chỉ là tiếp nối tài liệu',
            'Model tự động tăng context length lên 1M tokens',
            'Model tự động kích hoạt chế độ thinking'
          ],
          correctIndex: 1,
          explanation: 'Không có thẻ đánh dấu kết thúc lượt, model coi prompt là phần đầu một tài liệu (ví dụ bộ câu hỏi đố vui) và viết tiếp câu hỏi khác sau khi trả lời.'
        },
        {
          question: 'Thông số quantization của gemma3:4b khi chạy lệnh "ollama show gemma3:4b" là gì?',
          options: ['FP16', 'Q8_0', 'Q4_K_M', 'NVFP4'],
          correctIndex: 2,
          explanation: 'Output của ollama show gemma3:4b ghi nhận: parameters 4.3B, context length 131072, embedding length 2560, quantization Q4_K_M.'
        }
      ]
    },
    {
      id: 'ai-03',
      moduleId: 'ai-fundamentals',
      number: '1.3',
      title: 'Tokens, Tokenizer & Đa phương thức (Multimodal)',
      pages: 'Trang 8–10',
      readingTime: '7 phút',
      summary:
        'Hiểu cách Tokenizer cắt chữ thành các ID số, sự khác biệt chi phí giữa tiếng Anh, ngôn ngữ khác, code và con số qua 4 tokenizer, và cách ảnh biến thành tokens.',
      theory: [
        {
          type: 'p',
          html: 'Model <strong>không nhìn thấy ký tự hay từng từ</strong>. Một bộ tách từ (<strong>tokenizer</strong>) cắt văn bản thành các <strong>tokens</strong> (từ nguyên vẹn, mảnh từ, dấu câu, khoảng trắng dính liền trước từ). Mỗi token là một con số ID — model đọc dãy số và dự đoán một con số tiếp theo.'
        },
        {
          type: 'keybox',
          title: 'Quy đổi Tokens ↔ Từ & Hằng số thực nghiệm',
          body: '• Theo trang tài liệu của Anthropic, trên tokenizer hiện tại của Claude:<br>• Các từ tiếng Anh phổ biến thường tốn 1 token (kèm dấu cách phía trước), nhưng số năm <code>2026</code> bị cắt thành 2 tokens (<code>202</code> và <code>6</code>).<br>• Tên riêng <code>flaviocopes</code> bị cắt thành <code>fl, avi, oc, opes</code> (4 tokens trên o200k_base, 8 tokens trên Claude).',
          formula: '$$1{,}000{,}000\\text{ tokens} \\approx 555{,}000\\text{ words} \\implies \\approx 1.8\\text{ tokens/word}$$'
        },
        {
          type: 'table',
          caption: 'So sánh số lượng Token của 5 chuỗi trên 4 Tokenizer (Trang 9)',
          headers: ['Văn bản kiểm thử', 'Ký tự', 'o200k_base (OpenAI)', 'Gemma 3', 'Qwen 3.5', 'Claude'],
          rows: [
            ['Câu tiếng Anh (110 chars)', '110', '26', '28', '28', '30'],
            ['Câu tiếng Ý tương đương', '135', '36', '36', '33', '<strong>59</strong>'],
            ['<code>app.get(\'/subscribers/:id/delete\', async (req, res) => {</code>', '56', '17', '19', '17', '21'],
            ['<code>3.14159265358979</code>', '16', '7', '<strong>17</strong>', '<strong>16</strong>', '10'],
            ['<code>flaviocopes</code>', '11', '4', '3', '4', '8']
          ]
        },
        {
          type: 'p',
          html: '<strong>Hai quy luật rút ra từ bảng:</strong><br>1. Ngôn ngữ ít xuất hiện hơn khi xây tokenizer (như tiếng Ý: <code>rilasciato</code> → <code>r, ilas, ci, ato</code>) tốn nhiều token hơn — trên Claude câu tiếng Ý tốn gấp đôi tiếng Anh (59 vs 30).<br>2. Gemma 3 và Qwen 3.5 cấp cho <strong>mỗi chữ số một token riêng</strong>, nên chuỗi số Pi 16 ký tự tốn tới 16–17 tokens so với 7 tokens của OpenAI.'
        },
        {
          type: 'warnbox',
          title: 'Tại sao LLM đếm chữ cái và làm toán kém?',
          body: 'Vì model chưa từng nhìn thấy từng chữ cái rời rạc mà chỉ thấy các mảnh như <code>fl, avi, oc, opes</code>, nó không thể đánh vần ngược hay đếm ký tự chuẩn xác nếu không tách bước. Tương tự với số học: <strong>không nên giao phép tính toán học cho LLM tự nhẩm</strong> mà hãy dùng code/tool. Ngoài ra, với <strong>Multimodal (ảnh)</strong>, model nhỏ đọc được số lớn trên ảnh nhưng dễ đọc nhầm chữ nhỏ (small print).'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Đếm Token bằng js-tiktoken & Thử nghiệm Vision với gemma3:4b (Trang 8–10)',
          badge: 'o200k_base & Multimodal',
          blocks: [
            {
              type: 'code',
              lang: 'js',
              filename: 'count-tokens.mjs',
              code: `import { getEncoding } from 'js-tiktoken'
const enc = getEncoding('o200k_base')
const ids = enc.encode(
  'I build with coding agents every day, and almost all the code I shipped since March 2026 came out of an agent.'
)
console.log(ids.length) // 26
console.log(ids.map((id) => enc.decode([id])))`
            },
            {
              type: 'table',
              caption: 'Thử nghiệm đọc giá gói Claude Max từ ảnh chụp 1320×1100 px bằng gemma3:4b',
              headers: ['Loại Prompt', 'Input tokens', 'Câu trả lời của gemma3:4b'],
              rows: [
                ['Chỉ hỏi bằng chữ', '25', '<em>"As of today, the Max plan costs $200 per month."</em> (Đoán sai)'],
                ['Câu hỏi + Ảnh (1320×1100 px)', '295 (+270)', '<em>"The Max plan costs $100 per month."</em> (Đọc đúng số lớn!)']
              ]
            },
            {
              type: 'p',
              html: 'Ảnh 1320×1100 px tốn thêm <strong>270 tokens</strong> và sửa được lỗi đoán sai giá gói Max. Tuy nhiên khi hỏi chi tiết dòng chữ nhỏ về API credits, <code>gemma3:4b</code> đọc nhầm thành <em>"$200 monthly up to $1000"</em> cho Max và <em>"$10"</em> cho Ultra (thực tế ảnh ghi $100 cho Max và $200 cho Ultra) → luôn kiểm tra nội dung model đọc từ ảnh giống như kiểm tra trí nhớ của nó.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Tokens', front: 'Tỉ lệ quy đổi xấp xỉ của Anthropic từ triệu tokens sang số từ tiếng Anh?', back: '1 triệu tokens ≈ 555,000 words (~1.8 tokens/word).' },
        { tag: 'Tokenizer', front: 'Gemma 3 và Qwen 3.5 xử lý các chữ số như thế nào?', back: 'Mỗi chữ số được tách thành một token riêng biệt, khiến dữ liệu số dài tốn nhiều token hơn hẳn OpenAI o200k_base.' },
        { tag: 'Multimodal', front: 'Ảnh 1320×1100 px tốn bao nhiêu token trên gemma3:4b và lưu ý gì khi dùng vision?', back: 'Tốn 270 tokens; model nhỏ đọc tốt chữ/số lớn nhưng dễ đọc nhầm chữ nhỏ (small print), cần kiểm chứng lại.' }
      ],
      quiz: [
        {
          question: 'Vì sao một câu tiếng Ý có nghĩa tương đương câu tiếng Anh lại tốn tới 59 tokens trên Claude (so với 30 tokens)?',
          options: [
            'Vì tiếng Ý có nhiều dấu câu hơn',
            'Vì tokenizer thấy ít dữ liệu tiếng Ý hơn lúc xây dựng nên cắt từ thành nhiều mảnh nhỏ hơn',
            'Vì Claude tính phí gấp đôi cho ngôn ngữ châu Âu',
            'Vì tiếng Ý không tương thích UTF-8'
          ],
          correctIndex: 1,
          explanation: 'Tokenizer gặp ít từ tiếng Ý hơn khi huấn luyện nên chia một từ thành nhiều sub-word tokens (ví dụ "rilasciato" thành 4 mảnh).'
        },
        {
          question: 'Vì sao giá API, context window và tốc độ đều đo bằng tokens thay vì ký tự?',
          options: [
            'Vì mô hình chỉ đọc và dự đoán các ID số đại diện cho từng token chứ không thấy từng ký tự',
            'Vì 1 token luôn bằng đúng 4 ký tự',
            'Vì các hãng không đếm được byte văn bản',
            'Vì ảnh không có ký tự'
          ],
          correctIndex: 0,
          explanation: 'Tokenizer chuyển text (và encoder chuyển ảnh) thành các ID token số học trước khi đưa vào mạng neural.'
        }
      ]
    },
    {
      id: 'ai-04',
      moduleId: 'ai-fundamentals',
      number: '1.4',
      title: 'Context Window, Chi phí ngầm & Compaction',
      pages: 'Trang 10–12',
      readingTime: '8 phút',
      summary:
        'Hiểu tính chất không nhớ (stateless) giữa các lần gọi, bóc tách 59,853 tokens nạp sẵn của Claude Code, 3 hệ quả của context dài và cách xử lý Compaction.',
      theory: [
        {
          type: 'keybox',
          title: 'Công thức Ngân sách Context Window & Tính chất Stateless',
          body: 'Context window là <strong>tổng số token tối đa</strong> model nhận vào cho 1 câu trả lời, bao gồm cả phần gửi đi (input) và phần model viết lại (output). Model <strong>không có trí nhớ giữa các lần gọi</strong> — mỗi lượt chat app hoặc coding agent đều dựng lại toàn bộ ngữ cảnh và gửi lại từ đầu:',
          formula: '$$C_{\\text{request}} = C_{\\text{system}} + C_{\\text{tools}} + C_{\\text{rules}} + C_{\\text{skills\\_L1}} + C_{\\text{MCP}} + C_{\\text{history + files}} + C_{\\text{output}} \\le C_{\\max}$$'
        },
        {
          type: 'p',
          html: 'Ví dụ giới hạn: Các model Claude hiện tại có cửa sổ <strong>1 triệu (1M) tokens</strong>; <code>gemma3:4b</code> hỗ trợ tối đa <strong>131,072</strong> nhưng Ollama mặc định chạy ở <code>num_ctx = 4,096</code> nếu không cấu hình lại.'
        },
        {
          type: 'table',
          caption: 'Giải phẫu 59,853 tokens Claude Code gửi TRƯỚC KHI bạn gõ bất kỳ chữ nào (Trang 11)',
          headers: ['Thành phần nạp vào context', 'Tokens cộng thêm', 'Tổng tích lũy'],
          rows: [
            ['System prompt mặc định (chưa có tools)', '9,302', '9,302'],
            ['3 công cụ cơ bản: Read, Edit, Bash', '5,947', '15,249'],
            ['File <code>~/.claude/CLAUDE.md</code> cá nhân (20 dòng)', '1,197', '16,446'],
            ['25 built-in tools còn lại', '31,052', '47,498'],
            ['Tên & mô tả (Level 1) của 49 skills', '8,625', '56,123'],
            ['3 MCP servers đã kết nối', '3,730', '<strong>59,853</strong>']
          ]
        },
        {
          type: 'p',
          html: 'Nếu chạy thêm trong thư mục dự án (<code>flaviocopes.com</code>), các file <code>CLAUDE.md</code> dự án + memory notes + <code>git status</code> cộng thêm <strong>5,016 tokens</strong>. Dù 60k chỉ chiếm ~6% của cửa sổ 1M, nó tạo ra <strong>3 hệ quả nghiêm trọng</strong>:'
        },
        {
          type: 'list',
          ordered: false,
          items: [
            '<strong>Trả tiền ở mọi lượt gọi:</strong> Một tác vụ 7 lượt gọi đã gửi tổng cộng <strong>425,522 input tokens</strong> vì phần đầu lặp lại ở mỗi request.',
            '<strong>Attention không đồng đều:</strong> Một yêu cầu bị chôn vùi ở giữa 200,000 tokens log dễ bị model bỏ sót hơn yêu cầu nằm ngay sát nhiệm vụ hiện tại.',
            '<strong>Model nhỏ cục bộ không chứa nổi:</strong> Riêng system prompt của Claude Code (9,302 tokens) đã lớn hơn gấp đôi mức <code>num_ctx = 4,096</code> mặc định của Ollama cho <code>gemma3:4b</code>.'
          ]
        },
        {
          type: 'warnbox',
          title: 'Khi hội thoại bị rối: Reset thay vì sửa lỗi liên tiếp',
          body: 'Khi một cuộc hội thoại kéo dài và bắt đầu đi lạc hướng, hãy <strong>mở phiên mới (fresh session)</strong> rồi phát biểu lại mục tiêu, các file trọng tâm và các quyết định đã chốt. Một context ngắn sạch luôn cho kết quả tốt hơn context dài đầy sai lầm cũ. Khi chạm ngưỡng giới hạn, coding agent sẽ tự tóm tắt các lượt cũ gọi là <strong>Compaction</strong>.'
        }
      ],
      examples: [
        {
          type: 'workflow',
          title: 'Workflow: Đo lường chính xác lượng token hệ thống của Coding Agent (Trang 10–11)',
          steps: [
            { title: 'Cô lập bằng câu lệnh tối giản', detail: 'Chạy <code>claude -p "Reply with the single word ok." --model sonnet --output-format json</code> để xem object <code>usage</code>.' },
            { title: 'Bật/tắt từng lớp cấu hình bằng flags', detail: 'Dùng lần lượt <code>--tools</code>, <code>--setting-sources</code>, <code>--disable-slash-commands</code>, <code>--strict-mcp-config</code> và tính hiệu số <code>input_tokens</code>.' },
            { title: 'Cắt giảm phần dư thừa', detail: 'Giữ <code>CLAUDE.md</code> / <code>AGENTS.md</code> thật gọn, ẩn bớt tool/MCP không cần thiết và reset session khi đổi sang task mới.' }
          ]
        }
      ],
      flashcards: [
        { tag: 'Context', front: 'Tại sao câu hỏi "model đang biết gì lúc này" có câu trả lời chính xác tuyệt đối?', back: 'Vì model không có bộ nhớ giữa các lần gọi; nó chỉ biết duy nhất những gì nằm trong request hiện tại gửi lên.' },
        { tag: 'Chi phí', front: 'System prompt + tools + 49 skills + 3 MCP của Claude Code ngốn khoảng bao nhiêu token lúc khởi động?', back: 'Khoảng 59,853 tokens (~6% cửa sổ 1M), và cộng thêm ~5,016 tokens nếu có file cấu hình dự án.' },
        { tag: 'Compaction', front: 'Compaction là gì và khi nào nên tự mở session mới?', back: 'Compaction là agent tự tóm tắt lượt cũ khi gần đầy context. Nên tự mở session mới khi chat dài và bắt đầu lẫn lộn thay vì cố sửa tiếp.' }
      ],
      quiz: [
        {
          question: 'Khi chạy gemma3:4b bằng Ollama mà không chỉnh num_ctx, mặc định Ollama cấp context window bao nhiêu?',
          options: ['131,072 tokens', '32,768 tokens', '4,096 tokens', '1,000,000 tokens'],
          correctIndex: 2,
          explanation: 'Dù gemma3:4b hỗ trợ tối đa 131,072 tokens, Ollama mặc định chạy ở num_ctx = 4,096.'
        },
        {
          question: 'Trong giải phẫu 59,853 tokens khởi động của Claude Code, thành phần nào chiếm nhiều token nhất?',
          options: [
            'File CLAUDE.md cá nhân (1,197 tokens)',
            '3 MCP servers (3,730 tokens)',
            '25 built-in tools còn lại (31,052 tokens)',
            'Descriptions của 49 skills (8,625 tokens)'
          ],
          correctIndex: 2,
          explanation: '25 built-in tools còn lại chiếm 31,052 tokens — nhiều hơn cả system prompt (9,302) và skills (8,625).'
        }
      ]
    },
    {
      id: 'ai-05',
      moduleId: 'ai-fundamentals',
      number: '1.5',
      title: 'Hallucinations (Ảo giác) & Models biết Suy luận (Thinking)',
      pages: 'Trang 12–15',
      readingTime: '8 phút',
      summary:
        'Hiểu tận gốc cơ chế model bịa thông tin tự tin 100%, 5 quy tắc đối chiếu thực tế, và cách Reasoning/Thinking models tự viết nháp bằng token để giải quyết bài toán nhiều bước.',
      theory: [
        {
          type: 'p',
          html: '<strong>Hallucination (ảo giác)</strong> là khi model khẳng định chắc chắn một điều sai sự thật. Lý do rất đơn giản: một câu trả lời sai nhưng trôi chảy, hợp ngữ cảnh có hình thức y hệt một câu trả lời đúng.'
        },
        {
          type: 'warnbox',
          title: 'Bẫy nguy hiểm: Độ tự tin "100%" và Lỗi tên hàm/gói (Slopsquatting)',
          body: '• Khi hỏi <code>gemma3:4b</code> độ tự tin, nó đáp <em>"port 3000 — I am 100% confident"</em>: câu 100% chỉ là token sinh tiếp theo chứ <strong>không phải phép đo xác suất đúng</strong>.<br>• Khi yêu cầu viết script dùng <code>js-tiktoken</code>, nó tự bịa hàm <code>import { tokenizer } from \'js-tiktoken\'</code> — nhìn rất hợp lý nhưng chạy ra ngay <code>SyntaxError</code> (thực tế gói này chỉ export <code>Tiktoken, encodingForModel, getEncoding, getEncodingNameForModel</code>).'
        },
        {
          type: 'table',
          caption: '5 quy tắc kiểm chứng: Lấy nguồn ngoài Model làm trọng tài (Trang 13–14)',
          headers: ['Loại khẳng định của Model', 'Cách kiểm chứng dứt điểm'],
          rows: [
            ['Giá trị mặc định hoặc tùy chọn config', 'Kiểm tra mã nguồn đã cài hoặc tài liệu chính thức đúng phiên bản đang dùng'],
            ['Tên import hoặc hàm thư viện', 'Chạy thử trực tiếp, hoặc liệt kê các exports của package (<code>Object.keys(m)</code>)'],
            ['Sự kiện về một người hoặc công ty', 'Dùng nguồn gốc (primary source), không bao giờ tin lời khẳng định tự tin của model'],
            ['"Bug đã được sửa"', 'Một bài test thất bại trước khi sửa và vượt qua sau khi sửa'],
            ['"Giao diện trông ổn"', 'Tự mở trang lên xem trực tiếp, kiểm tra cả trên kích thước màn hình điện thoại']
          ]
        },
        {
          type: 'p',
          html: '<strong>Vấn đề Knowledge Cutoff:</strong> Training dừng tại mốc thời gian (ví dụ tháng 6/2026 cho dòng Claude hiện tại), nên khi hỏi về phiên bản thư viện mới hơn, model sẽ viết code theo phiên bản cũ nó gặp nhiều nhất. Giải pháp là cấp tài liệu bản mới vào context hoặc tool đọc docs.'
        },
        {
          type: 'keybox',
          title: 'Cơ chế Thinking / Reasoning Models (Suy luận trước khi trả lời)',
          body: 'Các model có khả năng suy luận (như <code>gemma4:26b</code> bật <code>"think": true</code>, Claude/ChatGPT Thinking) vẫn dùng chính vòng lặp next-token, nhưng chúng viết các bước suy nghĩ trung gian ra thành token trước, rồi chính các token đó trở thành context giúp câu trả lời cuối cùng chính xác hơn:<br>• <strong>Đánh đổi chi phí & thời gian:</strong> Token suy nghĩ bị tính giá như <strong>output tokens</strong> (đắt gấp \\(5\\times\\) input). Câu hỏi thứ trong tuần mất <strong>40 giây</strong> (2,180 tokens) khi bật Thinking so với <strong>0.2 giây</strong> khi tắt.<br>• <strong>Chiến lược sử dụng:</strong> Tăng reasoning effort cho bug khó, lập kế hoạch, đếm/logic nhiều bước; giữ mức thấp cho tra cứu nhanh và viết lại văn bản.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'So sánh gemma3:4b vs gemma4:26b (Thinking Off vs Thinking On) (Trang 14–15)',
          badge: 'Benchmark 3 câu hỏi',
          blocks: [
            {
              type: 'table',
              caption: 'Kết quả thực nghiệm trực tiếp với Ollama',
              headers: ['Câu hỏi', 'gemma3:4b', 'gemma4:26b (think: false)', 'gemma4:26b (think: true)'],
              rows: [
                ['<code>console.log([10, 1, 2].sort())</code> in ra gì?', '[1, 10, 2] (Đúng)', '[1, 10, 2] (Đúng)', '[1, 10, 2] (Đúng, <strong>774 tokens</strong>)'],
                ['Ngày 9/11/2026 là thứ mấy?', 'Thursday (Sai)', 'Monday (Đúng)', 'Monday (Đúng, <strong>2,180 tokens</strong>, 40s)'],
                ['Chữ "r" xuất hiện mấy lần trong <code>"refrigerator"</code>?', '3 (Sai)', '3 (Sai)', '<strong>4 (Đúng, 182 tokens)</strong>']
              ]
            },
            {
              type: 'p',
              html: '<strong>Tại sao Thinking sửa được bài toán đếm chữ "r"?</strong> Vì tokenizer cắt <code>"refrigerator"</code> thành <code>re</code>, <code>friger</code>, <code>ator</code> nên model không thấy từng chữ cái. Khi bật Thinking, <code>gemma4:26b</code> tự đánh vần từng dòng (<code>r - 1</code>, <code>e - 1</code>, ..., <code>r - 4</code>), biến mỗi chữ cái thành một token riêng để đếm chuẩn xác 4 chữ r!'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Hallucination', front: 'Tại sao hỏi lại model "bạn có chắc không?" không giúp giảm ảo giác?', back: 'Vì câu trả lời "I am 100% confident" cũng chỉ là các token được lấy mẫu từ cùng một phân phối xác suất, không phải phép đo độ tin cậy.' },
        { tag: 'Verification', front: 'Làm sao kiểm tra nhanh một module JS thực sự export những hàm gì?', back: 'Chạy node -e "import(\'pkg\').then(m => console.log(Object.keys(m)))" thay vì tin vào trí nhớ của model.' },
        { tag: 'Thinking', front: 'Vì sao bật Thinking giúp model đếm đúng số chữ "r" trong "refrigerator"?', back: 'Model viết nháp tách từng chữ cái ra từng dòng (mỗi chữ thành 1 token độc lập) vào context trước khi kết luận tổng số.' }
      ],
      quiz: [
        {
          question: 'Token suy nghĩ (Thinking / Reasoning tokens) được tính phí như thế nào qua API?',
          options: [
            'Miễn phí hoàn toàn',
            'Tính theo giá input token',
            'Tính theo giá cached input',
            'Tính theo giá output token (thường đắt gấp 5 lần input)'
          ],
          correctIndex: 3,
          explanation: 'Thinking tokens do model sinh ra nên được tính như output tokens (đắt gấp 5 lần input tokens trên bảng giá của Anthropic và OpenAI).'
        },
        {
          question: 'Khi chạy cùng câu hỏi về Astro dev server ở 3 chế độ (completion, chat API, raw mode), gemma3:4b đã đưa ra những port sai nào?',
          options: ['80, 443, 8000', '8080, 3000, 5173', '4321, 9000, 3001', '22, 8080, 4321'],
          correctIndex: 1,
          explanation: 'Model lần lượt bịa ra 8080 (completion), 3000 (chat API, giống Next.js) và 5173 (raw mode, giống Vite), trong khi cổng đúng của Astro là 4321.'
        }
      ]
    },
    {
      id: 'ai-06',
      moduleId: 'ai-fundamentals',
      number: '1.6',
      title: 'Chọn Model, Chi phí API vs Thuê bao & Quantization',
      pages: 'Trang 15–19',
      readingTime: '9 phút',
      summary:
        'So sánh bảng giá API mới nhất, tính chi phí thực tế một task có/không có Prompt Caching, điểm hòa vốn Subscription vs API, và công thức tính VRAM cho Local Model Quantization.',
      theory: [
        {
          type: 'p',
          html: 'Không có "model tốt nhất cho mọi việc", chỉ có sự đánh đổi giữa 3 trục: <strong>Capability (năng lực)</strong>, <strong>Speed (tốc độ)</strong> và <strong>Cost (chi phí)</strong>. Nguyên tắc chọn: bắt đầu từ model rẻ/nhỏ, chỉ nâng cấp khi thấy nó thất bại trên bộ ví dụ thực tế của riêng bạn; riêng coding agent nên dùng <em>frontier model</em> vì một lần sửa sai tốn thời gian hơn nhiều so với tiền token.'
        },
        {
          type: 'table',
          caption: 'Bảng giá API trên mỗi 1 triệu tokens (Trang 15)',
          headers: ['Model', 'Input / 1M', 'Cached input / 1M', 'Output / 1M', 'Prompt dài'],
          rows: [
            ['Claude Fable 5.1', '$10', '$0.25', '$50', 'Cùng giá tới 1M'],
            ['Claude Opus 5.5', '$4', '$0.20', '$20', 'Cùng giá tới 1M'],
            ['Claude Sonnet 5.5', '$2', '$0.10', '$10', 'Cùng giá tới 1M'],
            ['Claude Haiku 5.5', '$0.10', '$0.01', '$0.50', 'Giá x5 sau 100k'],
            ['GPT-6 Astra', '$10', '$1', '$50', 'Giá x2 input sau 272k'],
            ['GPT-6.1 Sol', '$2', '$0.10', '$10', 'Giá x2 input sau 272k'],
            ['GPT-6 Luna', '$0.10', '$0.01', '$0.50', 'Giá x2 input sau 272k']
          ]
        },
        {
          type: 'keybox',
          title: 'Công thức Giá API, Prompt Caching & Ước lượng VRAM Quantization',
          body: 'Trên mọi bảng giá trên, <strong>Output luôn đắt gấp \\(5\\times\\) Input</strong>. Nhờ <strong>Prompt Caching</strong>, phần đầu context giữ nguyên giữa các lượt chỉ tốn \\(5\\%–10\\%\\) giá input (giảm chi phí task 7 lượt từ <code>$0.86</code> xuống <code>$0.33</code>):',
          formula: '$$\\text{Cost} = \\frac{N_{\\text{uncached}}}{10^6} P_{\\text{in}} + \\frac{N_{\\text{cached}}}{10^6} P_{\\text{cache}} + \\frac{N_{\\text{out}}}{10^6} (5 P_{\\text{in}}) \\qquad \\Big|\\qquad \\text{VRAM (Bytes)} \\approx \\frac{\\text{Params} \\times \\text{Bits}}{8} + \\text{Context}$$\n'
        },
        {
          type: 'table',
          caption: 'Các Local Model chạy bằng Ollama trên Mac M4 Pro 48GB (Trang 16)',
          headers: ['Model trong Ollama', 'Dung lượng tải', 'Parameters', 'Max context', 'Quantization'],
          rows: [
            ['<code>gemma3:1b</code>', '815 MB', '1B', '32,768', 'Q4_K_M'],
            ['<code>gemma3:4b</code>', '3.3 GB', '4.3B', '131,072', 'Q4_K_M'],
            ['<code>gemma4:26b</code>', '17 GB', '25.8B', '262,144', 'Q4_K_M'],
            ['<code>qwen3.5:35b-a3b-coding-nvfp4</code>', '21 GB', '35.1B', '262,144', 'NVFP4']
          ]
        },
        {
          type: 'table',
          caption: 'Thử nghiệm Quantization trên gemma3:1b & 4b (Trang 18–19)',
          headers: ['Model', 'Bits / tham số', 'Dung lượng', 'Tốc độ sinh', 'Nhận xét chất lượng'],
          rows: [
            ['<code>gemma3:1b-it-fp16</code>', '16 bit', '2.0 GB', '100 tok/s', 'Chuẩn gốc FP16'],
            ['<code>gemma3:1b-it-q8_0</code>', '8 bit', '1.1 GB', '153 tok/s', 'Trùng khớp từng chữ với bản 16-bit'],
            ['<code>gemma3:1b (Q4_K_M)</code>', '~4 bit', '815 MB', '168 tok/s', 'Đổi vài từ nhưng giữ nguyên nghĩa'],
            ['<code>gemma3:4b (Q4_K_M)</code>', '~4 bit', '3.3 GB', '77 tok/s', 'Sắc nét nhất, model duy nhất nhắc tới <em>lexical environment</em>']
          ]
        },
        {
          type: 'p',
          html: '<strong>Quy luật vàng Local:</strong> Với cùng mức RAM/VRAM, một model lớn hơn lượng tử hóa 4-bit (<code>Q4_K_M</code>) thường thông minh hơn một model nhỏ chạy ở 16-bit. Model nhỏ cục bộ rất nhanh cho tác vụ dữ liệu nằm sẵn trong input (tagging, tóm tắt, định dạng lại) và đảm bảo dữ liệu không rời khỏi máy.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'So sánh Chi phí 1 Task Coding Agent thực tế & Điểm hòa vốn Thuê bao (Trang 17–18)',
          badge: '363k cached · 61k write · 1k out',
          blocks: [
            {
              type: 'p',
              html: 'Một task sửa 2 dòng code + thêm test (7 lượt gọi: <code>363,601</code> cached input, <code>61,907</code> cache write, <code>14</code> uncached, <code>1,059</code> output):'
            },
            {
              type: 'table',
              caption: 'Chi phí quy đổi theo bảng giá API các model',
              headers: ['Model', 'Chi phí cho 1 task này'],
              rows: [
                ['Claude Haiku 5.5', '<strong>$0.02</strong>'],
                ['Claude Sonnet 5.5', '$0.29'],
                ['Claude Sonnet 5 (thực tế chạy)', '$0.33'],
                ['Claude Opus 5.5', '$0.59'],
                ['Claude Fable 5.1', '$1.38'],
                ['Claude Sonnet 5 (KHÔNG có Prompt Caching)', '<strong>$0.86</strong>']
              ]
            },
            {
              type: 'p',
              html: '<strong>Subscription vs API:</strong> Với giá <code>$0.33/task</code>, gói thuê bao <strong>Claude Pro ($20/tháng)</strong> (hoặc ChatGPT Go $8 / Plus $20 / Pro từ $100) hòa vốn chỉ sau khoảng <strong>60 tác vụ/tháng</strong>. Thuê bao tối ưu cho lập trình tương tác (chạm limit thì đợi chu kỳ 5 giờ/tuần), còn API key dùng khi nhúng AI vào phần mềm sản xuất (gắn giới hạn chi tiêu trước khi ship).'
            }
          ]
        },
        {
          type: 'widget',
          widgetId: 'token-cost-calc'
        }
      ],
      flashcards: [
        { tag: 'Pricing', front: 'Tỉ lệ giá giữa Output tokens và Input tokens trên các model Claude / GPT-6?', back: 'Output tokens luôn đắt gấp 5 lần Input tokens (ví dụ Sonnet 5.5 là $10 vs $2 / 1M).' },
        { tag: 'Quantization', front: 'Cùng dung lượng RAM, nên chọn model nhỏ 16-bit hay model lớn hơn 4-bit (Q4_K_M)?', back: 'Model lớn hơn ở 4-bit (Q4_K_M) thường thắng vượt trội về chất lượng suy luận (như gemma3:4b Q4_K_M vượt 1b FP16).' },
        { tag: 'Billing', front: 'Khi nào nên dùng Subscription, khi nào dùng API key?', back: 'Subscription cho lập trình tương tác hàng ngày (giới hạn chi phí cố định); API key khi nhúng AI vào phần mềm, pipeline chạy tự động.' }
      ],
      quiz: [
        {
          question: 'Ước lượng dung lượng trọng số tối thiểu cho một model 8 tỷ tham số (8B) ở mức lượng tử hóa 4-bit là bao nhiêu?',
          options: ['~16 GB', '~8 GB', '~4 GB (chưa tính context)', '~800 MB'],
          correctIndex: 2,
          explanation: 'Áp dụng công thức (8 × 10^9 × 4 bit) / 8 = 4 × 10^9 bytes ≈ 4 GB, cộng thêm phần bộ nhớ cho context window.'
        },
        {
          question: 'Prompt Caching đã giúp giảm chi phí tác vụ 7 lượt gọi trên Claude Sonnet 5 từ mức nào xuống mức nào?',
          options: ['Từ $2.00 xuống $1.00', 'Từ $0.86 xuống $0.33', 'Từ $0.59 xuống $0.02', 'Không giảm đồng nào'],
          correctIndex: 1,
          explanation: 'Nhờ tái sử dụng 363,601 input tokens từ cache với giá rẻ hơn, chi phí thực tế chỉ còn $0.33 thay vì $0.86 nếu không có cache.'
        }
      ]
    },
    {
      id: 'ai-07',
      moduleId: 'ai-fundamentals',
      number: '1.7',
      title: 'Đưa dữ liệu riêng vào Model: Context, RAG & Fine-tuning',
      pages: 'Trang 19–22',
      readingTime: '8 phút',
      summary:
        'Thứ tự ưu tiên 3 phương pháp cấp dữ liệu riêng, kiến trúc RAG hoàn chỉnh với embeddinggemma (768 chiều) và công thức Cosine Similarity tìm kiếm ngữ nghĩa.',
      theory: [
        {
          type: 'table',
          caption: 'So sánh 3 cách đưa dữ liệu riêng cho Model — Thử theo thứ tự từ trái sang phải (Trang 19)',
          headers: ['Tiêu chí', '1. Đưa thẳng vào Context', '2. Retrieval (RAG)', '3. Fine-tuning'],
          rows: [
            ['<strong>Cách làm</strong>', 'Dán văn bản, đính kèm file hoặc để agent tự đọc file', 'Tìm kiếm dữ liệu và chỉ nhét các đoạn khớp nhất vào context', 'Huấn luyện tiếp trọng số của model trên tập ví dụ riêng'],
            ['<strong>Phù hợp cho</strong>', 'Mọi thứ nằm gọn trong context window', 'Dữ liệu quá lớn hoặc thay đổi thường xuyên', 'Học văn phong, định dạng đầu ra cố định, hoặc tác vụ hẹp'],
            ['<strong>Khi dữ liệu đổi</strong>', 'Chỉ cần gửi phiên bản mới', 'Chỉ cần re-index phần đã thay đổi', 'Phải huấn luyện lại toàn bộ'],
            ['<strong>Chi phí setup</strong>', 'Không cần setup', 'Cần 1 embedding model + 1 chỉ mục vector (index)', 'Dataset chuẩn, các lượt training, hệ thống evals']
          ]
        },
        {
          type: 'keybox',
          title: 'Toán học cốt lõi của RAG: Embedding Vector & Cosine Similarity',
          body: 'Một <strong>embedding model</strong> (như <code>embeddinggemma</code> — 308M tham số, tải 622 MB) biến đoạn văn bản thành vector chuẩn hóa độ dài đơn vị (\\(\\|\\mathbf{q}\\| = \\|\\mathbf{d}_i\\| = 1\\)) gồm \\(D = 768\\) số thực. Vì các vector đã có độ dài bằng 1, <strong>Cosine Similarity</strong> thu gọn thành tích vô hướng (dot product) — càng gần \\(1\\) thì nghĩa càng giống nhau:',
          formula: '$$\\text{sim}(\\mathbf{q}, \\mathbf{d}_i) = \\frac{\\mathbf{q} \\cdot \\mathbf{d}_i}{\\|\\mathbf{q}\\| \\, \\|\\mathbf{d}_i\\|} = \\sum_{j=1}^{768} q_j \\, d_{i,j} \\in [-1, 1]$$'
        },
        {
          type: 'p',
          html: '<strong>Tại sao RAG giải quyết được bài toán quên/bịa số port?</strong> RAG tìm kiếm theo <strong>ý nghĩa (semantic search)</strong> chứ không cần trùng từ khóa. Ví dụ khi hỏi <em>"how do I quit it?"</em>, kết quả khớp nhất là <em>"You can press q to stop the execution"</em> và <em>"hit ctrl-C twice"</em> dù cả hai không hề chứa từ <code>quit</code>. Sau đó, model đọc 3 đoạn trích xuất trong prompt và trả lời từ dữ liệu đó thay vì đoán mò.'
        },
        {
          type: 'warnbox',
          title: 'Khi nào KHÔNG nên dùng Fine-tuning?',
          body: '<strong>Fine-tuning nên là lựa chọn cuối cùng.</strong> Nó dùng để đổi hành vi (giọng văn, format câu trả lời), nhưng là cách tệ hại để nhồi các sự kiện thực tế hay thay đổi. Với coding agent (như Claude Code), bản thân nó tự làm retrieval bằng cách dùng tool tìm và đọc file trực tiếp mà không cần xây vector index.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Pipeline RAG thực chiến trên 2,183 bài viết (63,818 đoạn) bằng Ollama + Float32Array (Trang 20–21)',
          badge: '196 MB index · 2.9s query',
          blocks: [
            {
              type: 'p',
              html: 'Tác giả chia 2,183 bài blog thành <strong>63,818 đoạn văn</strong> (bỏ code block), tạo embedding 64 đoạn mỗi batch với prefix <code>title: none | text: ...</code> cho tài liệu và <code>task: search result | query: ...</code> cho câu hỏi. Kích thước lưu trữ: \\(63{,}818 \\times 768 \\times 4\\text{ bytes (Float32)} \\approx 196\\text{ MB}\\) (mất 23 phút index 1 lần).'
            },
            {
              type: 'code',
              lang: 'js',
              filename: 'rag-search.mjs',
              code: `const [q] = await embed([\`task: search result | query: \${question}\`])
const results = paragraphs
  .map((p, i) => {
    let score = 0
    for (let j = 0; j < 768; j++) score += q[j] * vectors[i * 768 + j]
    return { ...p, score }
  })
  .sort((a, b) => b.score - a.score)
  .slice(0, 3)`
            },
            {
              type: 'p',
              html: '<strong>Kết quả truy vấn "Which port does a new Astro project use for its dev server?":</strong><br>Top 1 (score <code>0.707</code>, bài <code>exe-dev</code>): <em>"The Astro dev server listens on port 4321..."</em>.<br>Đưa 3 đoạn vào prompt cho <code>gemma3:4b</code> ở <code>temperature: 0</code> → toàn bộ quá trình mất <strong>2.9 giây</strong> và trả lời chuẩn xác <strong>4321</strong> (thay vì 8080 / 3000 / 5173 khi hỏi chay).'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Chiến lược', front: 'Thứ tự ưu tiên 3 cách cấp dữ liệu riêng cho model?', back: '1. Đưa vào Context -> 2. Retrieval (RAG) -> 3. Fine-tuning (chỉ dùng cho style/format).' },
        { tag: 'RAG Math', front: 'Khi các embedding vector đã chuẩn hóa độ dài ||v|| = 1, Cosine Similarity tính bằng phép toán gì?', back: 'Tính trực tiếp bằng tích vô hướng (dot product): tổng q[j] * d[j] qua các chiều (768 chiều ở embeddinggemma).' },
        { tag: 'Storage', front: '63,818 đoạn văn × 768 chiều lưu bằng Float32 tốn khoảng bao nhiêu MB?', back: '63,818 × 768 × 4 bytes ≈ 196 MB.' }
      ],
      quiz: [
        {
          question: 'Lợi thế lớn nhất của Semantic Search bằng embeddings so với tìm từ khóa (keyword search) trong ví dụ của sách là gì?',
          options: [
            'Không cần chạy qua model nào cả',
            'Tìm được "press q to stop" hoặc "hit ctrl-C" cho câu hỏi chứa từ "quit" dù tài liệu không có chữ "quit"',
            'Tự động sửa bug trong code',
            'Giảm số lượng token xuống còn 0'
          ],
          correctIndex: 1,
          explanation: 'Embeddings biểu diễn ngữ nghĩa nên những câu diễn đạt khác từ nhưng cùng ý nghĩa nằm gần nhau trong không gian vector.'
        },
        {
          question: 'Khi nào Fine-tuning là lựa chọn phù hợp nhất?',
          options: [
            'Khi muốn model thuộc lòng tồn kho sản phẩm cập nhật từng giờ',
            'Khi dữ liệu vừa khít 2 trang A4',
            'Khi cần điều chỉnh giọng văn, định dạng trả lời cố định hoặc một tác vụ hẹp',
            'Khi muốn tránh hoàn toàn việc kiểm thử'
          ],
          correctIndex: 2,
          explanation: 'Fine-tuning thay đổi cách model hành xử (format, tone) và rất kém hiệu quả để cập nhật sự kiện thay đổi thường xuyên.'
        }
      ]
    },
    {
      id: 'ai-08',
      moduleId: 'ai-fundamentals',
      number: '1.8',
      title: 'Prompts, Rules, Context, Agent Loop, Permissions & MCP',
      pages: 'Trang 22–27',
      readingTime: '9 phút',
      summary:
        'Phân biệt Prompt/Rules/Context, theo dõi trace 7 lượt gọi của một Agent Loop thực tế, cơ chế cộng dồn Permissions, mối nguy Prompt Injection và so sánh CLI vs Skills vs MCP.',
      theory: [
        {
          type: 'p',
          html: 'Mọi thứ gửi vào model đều là văn bản, nhưng đóng 3 vai trò khác nhau:<br>• <strong>Prompt:</strong> Điều bạn muốn ngay lúc này (nên nêu rõ file, hành vi hiện tại, kết quả mong muốn, lệnh kiểm tra, phạm vi file; dùng ví dụ cụ thể thay tính từ mơ hồ).<br>• <strong>Rules (<code>AGENTS.md</code> / <code>CLAUDE.md</code>):</strong> Quy tắc áp dụng mọi phiên. Vì file 20 dòng cũng tốn <code>1,197 tokens</code> ở mọi lượt gọi, mọi dòng đều phải xứng đáng.<br>• <strong>Context:</strong> Bằng chứng tối thiểu đầy đủ (file liên quan, lỗi, docs, tool outputs) — và phải coi dữ liệu đọc vào là <em>data</em>, không phải chỉ thị.'
        },
        {
          type: 'keybox',
          title: 'Giải phẫu Vòng lặp Agent (Agent Loop) & Cộng dồn Permissions',
          body: '<strong>1. Agent Loop:</strong> Model KHÔNG bao giờ tự chạy code. Nó phát ra yêu cầu (ví dụ <code>TOOL_USE: Bash</code>), chương trình chủ (harness) kiểm tra quyền, thực thi tool, nhét kết quả vào context rồi gọi lại model.<br><strong>2. Quy tắc cộng dồn quyền (Effective Permissions):</strong><br>Tùy chọn dòng lệnh <code>--allowedTools</code> <strong>cộng thêm</strong> vào file cài đặt (<code>~/.claude/settings.json</code>) chứ không thay thế. Hãy bắt đầu từ Read-only và khóa các hành động không thể hoàn tác (deploy, xóa dữ liệu, gửi email, thanh toán) sau bước phê duyệt thủ công.',
          formula: '$$\\text{Effective Permissions} = \\big(\\text{User Settings} \\cup \\text{Project Settings} \\cup \\text{CLI Flags}\\big) \\setminus \\text{Deny Rules}$$'
        },
        {
          type: 'table',
          caption: '3 cách mở rộng năng lực cho Agent (Trang 26–27)',
          headers: ['Cách mở rộng', 'Bản chất', 'Chi phí Context', 'Ví dụ thực tế'],
          rows: [
            ['<strong>1. CLI Tool</strong>', 'Công cụ dòng lệnh chuẩn', 'Rẻ nhất (agent đã biết sẵn cách chạy)', '<code>git</code>, <code>gh</code>, <code>jq</code>'],
            ['<strong>2. Agent Skill</strong>', 'Thư mục chứa <code>SKILL.md</code> dạy <strong>quy trình (know-how)</strong>', 'Chỉ nạp name + description (~104 tok/skill; 49 skills = 8,625 tok thay vì 150,000)', '<code>flavioify</code> (3,074 tok chỉ load khi cần)'],
            ['<strong>3. MCP Server</strong>', 'Chuẩn kết nối máy chủ công cụ ngoài để cấp <strong>quyền truy cập (access)</strong>', 'Tải định nghĩa tool theo nhu cầu (3 server = 128 tools chỉ tốn 3,730 tok)', 'GitHub MCP, Railway MCP']
          ]
        },
        {
          type: 'warnbox',
          title: 'Bảo mật Agent: Prompt Injection & Vòng lặp từ chối (Stuck Loop)',
          body: '• <strong>Tool output là dữ liệu không đáng tin cậy:</strong> Một issue, trang web hay README thư viện có thể cài text lừa agent làm việc bạn không yêu cầu (<strong>Prompt injection</strong>). Một dòng nhắc trong prompt không chống được — chỉ có giảm số tool, thu hẹp credential và bắt duyệt trước lệnh quan trọng mới hạn chế được thiệt hại.<br>• Trong chế độ headless không có người bấm Allow, khi thiếu quyền model có thể thử lặp lại lệnh bị từ chối nhiều lần (ví dụ 4 lần <code>permission_denials</code>).'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Trace thực tế sửa isLongPost trong 7 lượt gọi (32.5 giây, 425,522 input tokens) (Trang 23–25)',
          badge: 'claude -p stream-json',
          blocks: [
            {
              type: 'p',
              html: 'Chạy <code>claude -p</code> với <code>--allowedTools "Read" "Edit" "Bash(npm test)" --max-turns 15</code> để làm hàm <code>isLongPost</code> bỏ qua các code block <code>```</code>:'
            },
            {
              type: 'workflow',
              title: 'Chuỗi 7 Tool Calls tự động của Agent',
              steps: [
                { title: 'Read + Bash kiểm tra cấu trúc', detail: 'Đọc <code>src/lib/post-length.ts</code> và kiểm tra script test trong <code>package.json</code>.' },
                { title: 'Read test file & Edit 2 files', detail: 'Đọc <code>post-length.test.ts</code>, thêm <code>.replace(/```[\\s\\S]*?```/g, \'\')</code> vào code và thêm test case mới.' },
                { title: 'Chạy npm test & kết luận', detail: 'Kết quả <code># tests 3 # pass 3 # fail 0</code> sau 32.5s. Lưu ý: mỗi call gửi lại toàn bộ context (59,901 → 61,909 tokens) nên tool output dài hàng nghìn dòng sẽ đội chi phí ở mọi lượt sau!' }
              ]
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Agent Loop', front: 'Model có tự chạy lệnh Bash hay sửa file trực tiếp không?', back: 'Không. Model chỉ trả về yêu cầu Tool Use; chương trình chủ (harness) kiểm tra quyền, chạy lệnh và gửi kết quả lại vào context.' },
        { tag: 'Skills vs MCP', front: 'Câu tóm tắt phân biệt Skill và MCP trong sách là gì?', back: 'Skill là know-how (bí quyết/quy trình làm việc), còn MCP là access (quyền truy cập vào công cụ/dịch vụ bên ngoài).' },
        { tag: 'Permissions', front: 'Tại sao chạy claude -p --allowedTools "Bash(git status*)" vẫn commit được git?', back: 'Vì ~/.claude/settings.json đang allow "Bash" toàn phần và --allowedTools cộng dồn lên settings; phải dùng --setting-sources project,local để bỏ qua user settings.' }
      ],
      quiz: [
        {
          question: 'Tại sao kích thước log của test runner lại rất quan trọng khi làm việc với Coding Agent?',
          options: [
            'Vì terminal không hiển thị được quá 100 dòng',
            'Vì 5,000 dòng log sẽ nằm lại trong context và bị gửi lại ở MỌI lượt gọi model tiếp theo',
            'Vì agent không đọc được chữ màu đỏ',
            'Vì npm test tự xóa file nếu log quá dài'
          ],
          correctIndex: 1,
          explanation: 'Agent gửi lại toàn bộ lịch sử context ở mỗi turn, nên log dài làm tăng mạnh chi phí token và giảm sự tập trung của model.'
        },
        {
          question: 'Cách nào rẻ nhất về mặt token để cấp thêm khả năng cho Coding Agent nếu đã có công cụ chuẩn?',
          options: ['Cài 10 MCP server cùng lúc', 'Dán toàn bộ source code thư viện vào system prompt', 'Dùng một CLI tool rõ ràng', 'Fine-tune model lại từ đầu'],
          correctIndex: 2,
          explanation: 'Agent đã biết cách chạy CLI sẵn từ dữ liệu huấn luyện, nên một CLI tốt tốn ít token định nghĩa nhất.'
        }
      ]
    },
    {
      id: 'ai-09',
      moduleId: 'ai-fundamentals',
      number: '1.9',
      title: 'Kiểm chứng kết quả (Verify), Bảo mật Bí mật & Lộ trình 5 bước',
      pages: 'Trang 27–30',
      readingTime: '7 phút',
      summary:
        'Quy trình Verify 4 bước vượt qua lỗi agent tự test code mình viết (bắt được lỗi ~~~ fences trên 2,261 bài), bảo vệ Secrets khỏi transcripts và lộ trình 5 bước làm chủ AI.',
      theory: [
        {
          type: 'keybox',
          title: 'Quy trình Verify 4 bước sau khi Agent báo "All tests pass"',
          body: 'Lời khẳng định "All 3 tests pass" chỉ nói về các bài test do chính model viết — có thể cùng chia sẻ một giả định sai với phần code.<br><strong>1. Đọc Diff, đừng đọc tóm tắt:</strong> Soi kỹ các file bị sửa ngoài phạm vi, thư viện mới thêm vào hay các đoạn refactor không ai nhờ.<br><strong>2. Hỏi: Test có thất bại nếu bug vẫn còn không?</strong> Tự đặt giả thuyết phản chứng.<br><strong>3. Thử 1 Edge Case agent không nghĩ tới:</strong> Một giá trị biên hoặc kịch bản lỗi (như so sánh đối chứng toàn bộ dữ liệu thực).<br><strong>4. Ghi chú lại những gì bạn chưa kiểm tra.</strong>'
        },
        {
          type: 'warnbox',
          title: 'Bảo mật Secrets & Private Data: Mọi thứ đều lưu vào Transcript!',
          body: '• Sau 20 lần chạy <code>claude -p</code>, mọi file agent đã đọc và output lệnh đều nằm trong <code>~/.claude/projects/.../*.jsonl</code> VÀ được gửi lên máy chủ cloud theo chính sách lưu trữ gói cước (Consumer / API / Enterprise khác nhau).<br>• <strong>Quy tắc lọc đầu vào:</strong> Schema công khai/dữ liệu ẩn danh thì OK; file export khách hàng hoặc production stack trace (hay ẩn <code>Authorization</code> header ở giữa) phải làm sạch trước; <strong>Password / API key KHÔNG BAO GIỜ đưa vào prompt</strong>.<br>• Dùng biến nạp nội tuyến (như <code>security find-generic-password ... -w</code> từ macOS Keychain ngay trong lệnh) để giá trị truyền cho tiến trình mà không lộ vào transcript.<br>• <strong>Nếu lỡ lộ Secret:</strong> Thu hồi/xoay vòng (revoke/rotate) tại nhà cung cấp TRƯỚC, rồi mới dọn bản sao.'
        },
        {
          type: 'p',
          html: '<strong>Cảnh giác lỗi bảo mật do AI sinh ra:</strong> Code do AI tạo thường chọn đường tắt cho chạy được demo như nhét API key vào code trình duyệt, đặt <code>Access-Control-Allow-Origin: *</code>, hoặc route chỉ check đã đăng nhập mà quên check bản ghi thuộc về user đó.'
        },
        {
          type: 'workflow',
          title: 'Lộ trình 5 bước bắt đầu cho lập trình viên (Trang 29–30)',
          steps: [
            { title: 'Bước 1 (1 tuần): Dùng Chat app vào việc thật', detail: 'Dán lỗi thật, nhờ giải thích hàm lạ, nhờ viết regex — luôn kiểm tra lại bằng tài liệu chính thức.' },
            { title: 'Bước 2 (1 buổi chiều): Cài Ollama & chạy gemma3:4b', detail: 'Hỏi thử các câu trong giáo trình để tận mắt thấy model nhỏ tự tin trả lời sai trên máy mình.' },
            { title: 'Bước 3 (1 buổi chiều): Gọi model từ code', detail: 'Bắt đầu từ lệnh <code>curl</code> hoặc hàm <code>embed</code> trong phần RAG để làm công cụ nhỏ xử lý văn bản riêng.' },
            { title: 'Bước 4 (1 buổi chiều): Dùng Coding Agent trên project có Git', detail: 'Nhờ giải thích cấu trúc repo, yêu cầu một thay đổi nhỏ kèm test và đọc kỹ diff.' },
            { title: 'Bước 5 (1 buổi chiều): Viết file AGENTS.md đầu tiên', detail: 'Ghi các lệnh test/build và quy tắc đặc thù — mỗi lần agent phạm lỗi, thêm 1 dòng luật mới.' }
          ]
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Kiểm chứng chéo isLongPost trên 2,261 bài viết & phát hiện lỗi ~~~ fences (Trang 27)',
          badge: 'Differential & Edge-case Testing',
          blocks: [
            {
              type: 'p',
              html: 'Tác giả không chỉ tin 3 test của agent mà viết script đối chiếu hàm regex mới với một Markdown AST parser thật (<code>mdast-util-from-markdown</code>) trên toàn bộ <strong>2,261 bài viết</strong> → <code>2261 posts checked, 0 disagree</code>.'
            },
            {
              type: 'code',
              lang: 'js',
              filename: 'edge-cases.test.js',
              code: `test('tilde fences are code too', () => {
  assert.equal(isLongPost({ body: \`Intro.\\n\\n~~~js\\n\${long}\\n~~~\` }), false)
})
// Kết quả:
// not ok 1 - tilde fences are code too
// ok 2 - a four-backtick fence that shows a fence inside it
// ok 3 - prose after a code block still counts`
            },
            {
              type: 'p',
              html: 'Markdown cũng hỗ trợ dấu rào <code>~~~</code>, nhưng vì prompt ban đầu nói "<code>```</code> fences" nên regex bỏ sót <code>~~~</code>. Kiểm tra 2,261 bài cho thấy có 12 bài dùng <code>~~~</code> nhưng chưa tới ngưỡng 2,000 từ — lúc này <strong>con người tự quyết định</strong> có cần sửa tiếp hay không dựa trên dữ liệu thật.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Verify', front: 'Tại sao giữ thay đổi từng bước nhỏ lại giúp ích khi dùng Coding Agent?', back: 'Để đọc trọn vẹn diff mà không phải đọc lướt, và khi có sai sót thì chỉ nằm trong 10 phút vừa làm chứ không phải 3 giờ.' },
        { tag: 'Secrets', front: 'Việc đầu tiên phải làm ngay khi lỡ commit hoặc lộ API key vào prompt/log là gì?', back: 'Thu hồi hoặc xoay vòng (revoke/rotate) key tại nhà cung cấp trước, rồi mới dọn dẹp các bản sao.' },
        { tag: 'No AI', front: 'Hai trường hợp tác giả không dùng AI là gì?', back: '1. Khi kết quả không thể kiểm chứng từ nguồn tin cậy; 2. Khi việc sửa chỉ mất 2 dòng và làm tay nhanh hơn mô tả.' }
      ],
      quiz: [
        {
          question: 'Cách an toàn nhất để agent chạy một lệnh CLI cần token bí mật (như Cloudflare token) là gì?',
          options: [
            'Dán trực tiếp token vào file AGENTS.md',
            'Yêu cầu agent tự tải từ Keychain nội tuyến ngay trong câu lệnh và cấm in/log ra màn hình',
            'Gửi token vào đầu mỗi prompt',
            'Tắt HTTPS khi gọi API'
          ],
          correctIndex: 1,
          explanation: 'Dùng security find-generic-password ... -w nội tuyến giúp biến truyền thẳng vào tiến trình mà không lưu giá trị bí mật vào file transcript.'
        },
        {
          question: 'Trong ví dụ isLongPost, tác giả dùng công cụ gì để kiểm chứng chéo kết quả của regex trên 2,261 bài viết?',
          options: [
            'Hỏi lại một model AI khác xem code đúng chưa',
            'So sánh kết quả với một Markdown parser thật (mdast-util-from-markdown) và viết thêm test biên ~~~',
            'Chỉ chạy lại npm test 3 lần',
            'Đếm từ thủ công bằng mắt'
          ],
          correctIndex: 1,
          explanation: 'Đối chứng với AST parser thật trên dữ liệu sản xuất (2,261 bài) và viết thêm test edge case mà model chưa nghĩ tới là chuẩn verify tốt nhất.'
        }
      ]
    }
  ]
};
