export const AGENT_SKILLS_MODULE = {
  id: 'agent-skills',
  title: 'Agent Skills Handbook',
  shortTitle: '2. Agent Skills',
  subtitle: 'Thiết kế, Kiểm thử & Triển khai chuẩn mở SKILL.md (agentskills.io)',
  author: 'Flavio Copes (Dec 2026)',
  pagesTotal: 27,
  accent: '#10b981',
  description:
    'Hướng dẫn chuyên sâu về chuẩn mở Agent Skills: phân biệt Skill với Prompt/Rules/Tool/MCP, định dạng SKILL.md & Validator, Progressive Disclosure 3 tầng, viết Description kích hoạt chuẩn, đóng gói script, ranh giới bảo mật, kiểm thử Activation & Eval, CI và Troubleshooting.',
  lessons: [
    {
      id: 'skill-01',
      moduleId: 'agent-skills',
      number: '2.1',
      title: 'Skill là gì & Phân biệt với Prompt, Rules, Tool, MCP',
      pages: 'Trang 3–6',
      readingTime: '7 phút',
      summary:
        'Hiểu đúng bản chất Agent Skill theo chuẩn mở agentskills.io, phân biệt 5 thành phần trong hệ sinh thái agent, số liệu thực tế từ 46 skills và nguyên tắc bắt đầu từ việc đã làm thành công.',
      theory: [
        {
          type: 'p',
          html: '<strong>Agent Skill</strong> là một thư mục chứa tệp <code>SKILL.md</code>. Đầu tệp chỉ khai báo <code>name</code> và <code>description</code>, phần thân chứa quy trình cho một loại công việc cụ thể. Agent chỉ nhìn thấy tên và mô tả cho đến khi yêu cầu khớp — lúc đó mới nạp phần còn lại. Chuẩn mở này được công bố tại <code>agentskills.io</code> và chạy trên Claude Code, Codex cùng nhiều agent khác.'
        },
        {
          type: 'table',
          caption: 'Phân biệt 5 thành phần cạnh nhau trong thiết lập Agent (Trang 3–4)',
          headers: ['Thành phần', 'Khi nào được nạp', 'Mang nội dung gì', 'Ví dụ thực tế'],
          rows: [
            ['<strong>Prompt</strong>', 'Khi bạn bấm gửi', 'Một yêu cầu đơn lẻ', '<em>"is mind map ready to release?"</em>'],
            ['<strong>Rules file</strong> (<code>CLAUDE.md</code>, <code>AGENTS.md</code>)', 'Mỗi phiên (Every session)', 'Sự thật & quy tắc <strong>luôn áp dụng</strong>', '<em>"never launch a Mac app you\'re testing on this Mac, use the test VM"</em>'],
            ['<strong>Tool</strong>', 'Khi agent gọi tới', 'Một khả năng thực thi (capability)', '<code>testvm</code> — CLI điều khiển máy ảo macOS'],
            ['<strong>MCP server</strong>', 'Lúc khởi động (dạng định nghĩa tool)', 'Các tools từ một chương trình khác', 'Borumi MCP server — 49 tools dựng video'],
            ['<strong>Skill</strong>', 'Khi yêu cầu khớp với <code>description</code>', 'Một <strong>quy trình từng bước</strong> cho 1 loại việc', '<code>mac-test-vm</code>: hướng dẫn 140 dòng cách build, mở, chụp ảnh và click app trong VM']
          ]
        },
        {
          type: 'keybox',
          title: 'Quy tắc ngón tay cái: Rule vs Skill & Ranh giới Bảo mật',
          body: '• <strong>Rule vs Skill:</strong> Nếu điều đó phải đúng ở <em>mọi lúc mọi nơi</em> → viết vào <strong>Rules</strong>. Nếu đó là một <em>quy trình bạn phải giải thích từng bước mỗi khi làm việc đó</em> → đóng gói thành <strong>Skill</strong>.<br>• <strong>Skill KHÔNG phải ranh giới bảo mật:</strong> Câu <em>"Never push"</em> nằm trong <code>SKILL.md</code> chỉ là lời dặn mà model có thể quên hoặc bỏ qua. Chỉ luật phân quyền (permission rule chặn <code>git push</code>) mới được agent cưỡng chế thực sự.'
        },
        {
          type: 'table',
          caption: 'Thống kê thực tế bộ 46 Skills đang dùng hàng ngày (Trang 4–5)',
          headers: ['Chỉ số đo lường', 'Số liệu thực tế'],
          rows: [
            ['Tổng số skills riêng biệt', '46 (chỉ 2 skill <code>flavioify</code> = 139 lần & <code>mac-test-vm</code> = 39 lần gánh phần lớn công việc)'],
            ['Cài từ GitHub qua <code>npx skills add</code>', '17 (13 từ repo cá nhân <code>fstack</code>)'],
            ['Skill chỉ có 1 file <code>SKILL.md</code> duy nhất', '<strong>27</strong> (hơn một nửa!)'],
            ['Skill có đóng gói thêm <code>scripts/</code>', '9 (tổng 36 scripts)'],
            ['Skill có thư mục <code>references/</code>', '10'],
            ['Độ dài <code>description</code>', '53 đến 1,319 ký tự (trung vị <strong>351 ký tự</strong>)'],
            ['Độ dài <code>SKILL.md</code>', 'Trung vị <strong>95 dòng</strong>, dài nhất 923 dòng']
          ]
        },
        {
          type: 'warnbox',
          title: 'Cách tệ nhất để viết Skill: Hỏi AI "Best practices"',
          body: 'Đừng bao giờ bảo model tự nghĩ "best practices" cho một công việc nó chưa từng làm cùng bạn — bạn sẽ nhận về những câu văn nghe có trách nhiệm nhưng vô dụng. Mọi skill tốt đều bắt đầu từ <strong>một công việc bạn đã làm xong cùng agent</strong>: thu thập lại các lệnh đã chạy đúng, những chỗ bạn phải sửa sai cho nó, và tiêu chí chứng minh việc đã xong.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Bài học từ thực tế: Tại sao phải tách release-readiness khỏi release (Trang 6)',
          badge: 'Case Study xuyên suốt',
          blocks: [
            {
              type: 'p',
              html: 'Skill <code>release</code> cũ có luật: <em>"Khi Flavio yêu cầu release, làm mọi bước không cần hỏi lại: commit, tag, push, publish, upload"</em> — kèm một dòng sửa lỗi quý giá từ ngày 6/11/2026: mọi release mặc định là <strong>minor</strong> (1.3.0), còn point release (1.2.1) chỉ dành cho sửa lỗi.'
            },
            {
              type: 'p',
              html: '<strong>Vấn đề:</strong> Đôi khi tác giả chỉ muốn kiểm tra xem app đã sẵn sàng ship chưa (version đã tăng chưa, có changelog chưa, test pass không) mà không muốn đẩy bản phát hành. Nếu không có skill riêng, agent hoặc tự bịa quy trình, hoặc load nhầm skill <code>release</code> vốn được lập trình để hành động ngay! Vì thế <code>release-readiness</code> ra đời với kết quả duy nhất là báo cáo <code>GO / NO-GO / NEEDS REVIEW</code> và tuyệt đối không sửa đổi gì.'
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Khái niệm', front: 'Khi nào nên viết vào Rules (AGENTS.md) và khi nào nên tạo Skill (SKILL.md)?', back: 'Nếu quy tắc phải áp dụng ở mọi phiên -> Rules. Nếu là quy trình từng bước chỉ dùng khi làm một loại việc cụ thể -> Skill.' },
        { tag: 'Bảo mật', front: 'Dòng "Never push" trong SKILL.md có ngăn được agent chạy git push không?', back: 'Không chắc chắn. Skill chỉ là chỉ dẫn cho model (có thể bị lờ đi); phải dùng permission rules (deny) để cưỡng chế.' },
        { tag: 'Khởi tạo', front: 'Nguyên liệu tốt nhất để viết một Skill mới đến từ đâu?', back: 'Từ một công việc thực tế bạn đã làm cùng agent: shell history, transcript và đặc biệt là các lần bạn phải sửa lỗi/chỉ bảo sở thích riêng cho agent.' }
      ],
      quiz: [
        {
          question: 'Dữ liệu thống kê 46 skills thực tế cho thấy đặc điểm nổi bật nào?',
          options: [
            'Mọi skill đều phải có ít nhất 10 scripts Python',
            'Hơn một nửa (27/46) chỉ là một tệp SKILL.md duy nhất, độ dài trung vị 95 dòng',
            'Tất cả skills đều dài trên 1,000 dòng',
            'Không thể cài skill từ GitHub'
          ],
          correctIndex: 1,
          explanation: '27 trên 46 skills chỉ gồm 1 file SKILL.md duy nhất (median 95 lines, median description 351 chars), xuất phát từ việc lưu lại các quy trình đã chạy thành công.'
        },
        {
          question: 'Vì sao không nên dùng chung 1 skill cho cả "kiểm tra sẵn sàng release" và "thực hiện release"?',
          options: [
            'Vì chuẩn SKILL.md chỉ cho tối đa 10 dòng',
            'Vì skill release được thiết kế để tự động commit/tag/push ngay, dễ gây hành động ngoài ý muốn khi người dùng chỉ muốn kiểm tra trước',
            'Vì git không hỗ trợ 2 skill trong 1 máy',
            'Vì description không được chứa từ "release"'
          ],
          correctIndex: 1,
          explanation: 'Tách release-readiness (chỉ đọc, ra báo cáo GO/NO-GO/NEEDS REVIEW) khỏi release (hành động thay đổi repo và phát hành) giúp tránh kích hoạt nhầm quy trình nguy hiểm.'
        }
      ]
    },
    {
      id: 'skill-02',
      moduleId: 'agent-skills',
      number: '2.2',
      title: 'Chuẩn SKILL.md, YAML Frontmatter & Trình kiểm tra Spec',
      pages: 'Trang 6–9',
      readingTime: '8 phút',
      summary:
        'Nắm vững cấu trúc thư mục Skill, 6 trường frontmatter chuẩn agentskills.io, các trường mở rộng của Claude Code và tự chạy bộ kiểm tra check-skill.mjs để bắt các lỗi YAML tinh vi.',
      theory: [
        {
          type: 'p',
          html: 'Một skill là một thư mục trùng tên với <code>name</code> trong YAML frontmatter, gồm <code>SKILL.md</code> cùng các thư mục tùy chọn <code>scripts/</code>, <code>assets/</code>, <code>references/</code>.'
        },
        {
          type: 'table',
          caption: '6 trường YAML Frontmatter trong chuẩn mở agentskills.io (Trang 7)',
          headers: ['Trường', 'Bắt buộc', 'Quy tắc chuẩn Spec'],
          rows: [
            ['<code>name</code>', '<strong>Có</strong>', '1–64 ký tự: chữ thường <code>a-z</code>, số <code>0-9</code> và gạch nối <code>-</code>; không bắt đầu/kết thúc bằng <code>-</code> hoặc có <code>--</code>; <strong>bắt buộc trùng tên thư mục</strong>.'],
            ['<code>description</code>', '<strong>Có</strong>', '1–1,024 ký tự mô tả skill làm gì và khi nào dùng.'],
            ['<code>license</code>', 'Không', 'Tên giấy phép hoặc đường dẫn file license đi kèm.'],
            ['<code>compatibility</code>', 'Không', 'Tối đa 500 ký tự nêu yêu cầu môi trường (VD: <em>"Requires git and jq"</em>).'],
            ['<code>metadata</code>', 'Không', 'Map cặp key-value chuỗi cho thông tin bổ sung.'],
            ['<code>allowed-tools</code>', 'Không', 'Thử nghiệm: danh sách tên tool được duyệt trước cách nhau bởi dấu cách.']
          ]
        },
        {
          type: 'p',
          html: '<strong>Các trường mở rộng riêng của Claude Code</strong> (agent khác sẽ bỏ qua — nếu skill phụ thuộc vào chúng thì mất tính đa nền tảng):<br>• <code>disable-model-invocation: true</code> — Ẩn khỏi danh sách tự động, chỉ chạy khi gõ <code>/name</code>.<br>• <code>paths</code> — Danh sách glob pattern để chỉ nạp khi agent chạm vào đúng loại file.<br>• <code>allowed-tools</code> — VD <code>Bash(${CLAUDE_SKILL_DIR}/scripts/render.sh *)</code>.<br>• <code>context: fork</code> — Chạy skill trong subagent tách biệt.<br>• <code>when_to_use</code> — Nối thêm cụm từ kích hoạt vào <code>description</code> (Claude Code cắt ghép tối đa 1,536 ký tự).'
        },
        {
          type: 'keybox',
          title: 'Các ràng buộc định lượng trong Spec Validation (skills-ref / check-skill.mjs)',
          body: 'Để một Skill vượt qua kiểm tra chuẩn mở trên mọi coding agent (không riêng Claude Code vốn khá dễ tính):',
          formula: '$$1 \\le |\\text{name}| \\le 64 \\quad (\\texttt{^[a-z0-9]+(-[a-z0-9]+)*\\$}) \\qquad \\text{name} = \\text{basename}(\\text{folder})$$\n$$1 \\le |\\text{description}| \\le 1{,}024 \\qquad |\\text{compatibility}| \\le 500 \\qquad \\text{lines}(\\texttt{SKILL.md}) \\le 500$$'
        },
        {
          type: 'warnbox',
          title: '3 lỗi thực tế Claude Code bỏ qua nhưng Spec Validator đánh rớt (Trang 8–9)',
          body: '1. <strong>Tên sai chuẩn:</strong> <code>Release_Readiness</code> (chữ hoa & gạch dưới) vẫn pass <code>claude plugin validate</code> nhưng fail chuẩn mở.<br>2. <strong>Description quá dài:</strong> <code>blueprint</code> dài 1,319 ký tự (lọt ngưỡng 1,536 của Claude Code, vượt 1,024 của spec).<br>3. <strong>Lỗi YAML ngầm vì dấu hai chấm (<code>: </code>):</strong> Một câu như <code>description: ... Paid apps don\'t use it: they use LicensedUpdater...</code> không đặt trong ngoặc kép khiến bộ parse YAML chuẩn báo lỗi <em>Nested mappings are not allowed</em>! Cách sửa: bao chuỗi trong dấu nháy kép hoặc dùng YAML block scalar <code>&gt;</code>.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Script check-skill.mjs (Node.js) kiểm tra Spec chuẩn (Trang 8)',
          badge: 'check-skill.mjs',
          blocks: [
            {
              type: 'code',
              lang: 'js',
              filename: 'check-skill.mjs',
              code: `import { readFileSync, realpathSync } from 'node:fs'
import { basename } from 'node:path'
import { parse } from 'yaml'

function check(folder) {
  const dir = basename(realpathSync(folder))
  const text = readFileSync(\`\${folder}/SKILL.md\`, 'utf8')
  const match = text.match(/^---\\n([\\s\\S]*?)\\n---\\n/)
  if (!match) return ['no frontmatter']
  let fields
  try {
    fields = parse(match[1])
  } catch (error) {
    return [\`frontmatter is not valid YAML: \${error.message.split('\\n')[0]}\`]
  }
  const { name = '', description = '', compatibility = '' } = fields
  const errors = []
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64)
    errors.push(\`invalid name "\${name}"\`)
  if (name !== dir) errors.push(\`name "\${name}" does not match folder "\${dir}"\`)
  if (description.length < 1 || description.length > 1024)
    errors.push(\`description is \${description.length} characters, max 1024\`)
  if (compatibility.length > 500) errors.push('compatibility is over 500 characters')
  const lines = text.split('\\n').length
  if (lines > 500) errors.push(\`SKILL.md is \${lines} lines, keep it under 500\`)
  return errors
}`
            }
          ]
        },
        {
          type: 'widget',
          widgetId: 'skill-validator'
        }
      ],
      flashcards: [
        { tag: 'YAML Trap', front: 'Lỗi gì xảy ra khi description không bọc dấu nháy mà chứa ": " (hai chấm + khoảng trắng)?', back: 'Bộ parse YAML chuẩn báo lỗi Nested mappings (vì tưởng bắt đầu cặp key-value lồng nhau). Sửa bằng cách đặt trong ngoặc kép hoặc dùng block scalar ">".' },
        { tag: 'Limits', front: 'Giới hạn số ký tự của description và số dòng của SKILL.md theo chuẩn agentskills.io?', back: 'description tối đa 1,024 ký tự; SKILL.md khuyến nghị dưới 500 dòng (và dưới 5,000 tokens).' },
        { tag: 'Portability', front: 'Những trường như disable-model-invocation, paths, when_to_use có thuộc chuẩn mở không?', back: 'Không, đó là trường mở rộng riêng của Claude Code; các agent khác sẽ bỏ qua.' }
      ],
      quiz: [
        {
          question: 'Tên skill nào sau đây HỢP LỆ theo chuẩn agentskills.io nếu nằm trong thư mục cùng tên?',
          options: ['Release_Readiness', '-release-check', 'release--check', 'release-readiness'],
          correctIndex: 3,
          explanation: 'Regex chuẩn là ^[a-z0-9]+(-[a-z0-9]+)*$: chỉ gồm chữ thường, số, gạch nối đơn ở giữa và phải khớp tên thư mục.'
        },
        {
          question: 'Trường mở rộng nào của Claude Code giữ skill ẩn khỏi danh sách nạp tự động, chỉ chạy khi người dùng gõ /name?',
          options: ['context: fork', 'disable-model-invocation: true', 'allowed-tools', 'compatibility'],
          correctIndex: 1,
          explanation: 'disable-model-invocation: true giữ skill ngoài listing để không bao giờ bị kích hoạt nhầm ngoài ý muốn.'
        }
      ]
    },
    {
      id: 'skill-03',
      moduleId: 'agent-skills',
      number: '2.3',
      title: 'Progressive Disclosure — Cơ chế nạp 3 tầng & Tối ưu Context',
      pages: 'Trang 9–12',
      readingTime: '7 phút',
      summary:
        'Hiểu cách 46 skills chỉ chiếm vài nghìn tokens nhờ Progressive Disclosure 3 tầng, ngân sách 1% của Claude Code và phân tích transcript 139 lần chạy của flavioify.',
      theory: [
        {
          type: 'keybox',
          title: 'Kiến trúc Progressive Disclosure 3 tầng (What loads when)',
          body: 'Đây là lý do một thư mục 46 skills không làm tràn context window:',
          formula: '$$T_{\\text{session}} = \\underbrace{\\sum_{i=1}^{K} T_{L1,i}}_{\\approx 100\\text{ tok/skill (luôn nạp)}} + \\underbrace{T_{L2}(\\texttt{SKILL.md})}_{\\text{khi khớp } (\\le 5{,}000\\text{ tok, } \\le 500\\text{ dòng})} + \\underbrace{T_{L3}(\\text{stdout / ref})}_{\\text{chỉ khi lệnh gọi mở}}$$'
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '<strong>Level 1 — The listing (Danh sách):</strong> Lúc khởi động, agent chỉ nhận <code>name</code> và <code>description</code> của mỗi skill (~100 tokens/skill theo spec). Claude Code cấp cho danh sách này ngân sách <strong>1% context window</strong> — nếu vượt quá, nó bắt đầu cắt bỏ mô tả của các skill ít dùng nhất.',
            '<strong>Level 2 — The instructions (Hướng dẫn):</strong> Chỉ khi yêu cầu khớp, agent mới đọc toàn bộ <code>SKILL.md</code> (khuyến nghị &lt; 5,000 tokens và &lt; 500 dòng).',
            '<strong>Level 3 — The resources (Tài nguyên):</strong> Các file trong <code>scripts/</code>, <code>references/</code> và <code>assets/</code> nằm yên trên ổ đĩa. Khi chạy script, <strong>chỉ phần kết quả in ra (stdout) đi vào context</strong> — mã nguồn của script không hề tốn token!'
          ]
        },
        {
          type: 'warnbox',
          title: 'Bẫy tệp "chết" trong thư mục Skill',
          body: 'Trong <code>flavioify</code>, file <code>grok-bot.md</code> nằm trong thư mục nhưng không có dòng nào trong <code>SKILL.md</code> nhắc tới; còn <code>style-guide.md</code> (5,700 tok) và <code>llms-javascript-full.txt</code> (141,000 tok) được mở <strong>0 lần trong 139 lần kích hoạt</strong>! Nguyên tắc: Những gì agent cần <em>mọi lần</em> đặt trong <code>SKILL.md</code>; những gì chỉ cần <em>đôi khi</em> đặt ở file riêng kèm <strong>điều kiện kích hoạt rõ ràng</strong> ngay trong <code>SKILL.md</code> và liên kết tối đa <strong>1 cấp sâu</strong>.'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Đo lường chi phí thực tế từng tầng của 31 skills & flavioify (Trang 9–11)',
          badge: 'Số liệu từ Transcript thực tế',
          blocks: [
            {
              type: 'table',
              caption: 'Chi phí token Level 1–3 đo được qua panel /skills và logs',
              headers: ['Thành phần', 'Kích thước / Số lần chạy', 'Chi phí vào Context'],
              rows: [
                ['Level 1 của 31 skills trong repo lab', '31 skills', 'Tổng <strong>~5,270 tokens</strong> (<code>blueprint</code> 1,319 ký tự đắt nhất ~440 tok)'],
                ['<code>flavioify/SKILL.md</code> (Level 2)', '13,139 chars · 139 activations', '<strong>~3,300 tokens</strong> mỗi lần skill kích hoạt'],
                ['<code>flavioify/scripts/scan.py</code> (Level 3)', '8,865 bytes code · chạy <strong>195 lần</strong>', '<strong>0 tokens</strong> cho mã nguồn — chỉ đưa dòng kết quả stdout như <code>2 hits in ...</code>'],
                ['<code>style-guide.md</code> & <code>llms-javascript-full.txt</code>', '~5,700 & ~141,000 tokens', '<strong>0 tokens</strong> (mở 0/139 lần) — cần xem lại điều kiện load hoặc xóa']
              ]
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Level 1', front: 'Claude Code cấp tối đa bao nhiêu % context window cho danh sách mô tả (Level 1) của tất cả skills?', back: '1% của context window. Nếu tràn, nó tự lược bỏ description của những skill ít dùng nhất.' },
        { tag: 'Level 3', front: 'Khi skill chạy một file trong scripts/ (như scan.py nặng 8.8 KB), mã nguồn script có tốn token context không?', back: 'Không. Chỉ đầu ra (stdout) của script khi thực thi mới đi vào context.' },
        { tag: 'Tài liệu phụ', front: 'Nên đặt độ sâu liên kết từ SKILL.md sang các file trong references/ tối đa mấy cấp?', back: 'Tối đa 1 cấp sâu (one level deep) để agent không đi lạc qua chuỗi file tham chiếu chồng chéo.' }
      ],
      quiz: [
        {
          question: 'Phân tích 139 lần kích hoạt skill flavioify cho thấy file llms-javascript-full.txt (141,000 tokens) được mở bao nhiêu lần?',
          options: ['139 lần', '195 lần', '0 lần', '10 lần'],
          correctIndex: 2,
          explanation: 'Nó nằm ở Level 3 trên đĩa nên không tốn token nào, nhưng bị mở 0 lần cho thấy SKILL.md đã đủ hoặc điều kiện chỉ dẫn mở file chưa rõ ràng.'
        },
        {
          question: 'Ngưỡng khuyến nghị tối đa cho Level 2 (SKILL.md) là bao nhiêu?',
          options: ['50,000 tokens và 5,000 dòng', '5,000 tokens và 500 dòng', '100 tokens và 10 dòng', 'Không giới hạn'],
          correctIndex: 1,
          explanation: 'Spec khuyến nghị SKILL.md giữ dưới 5,000 tokens và dưới 500 dòng.'
        }
      ]
    },
    {
      id: 'skill-04',
      moduleId: 'agent-skills',
      number: '2.4',
      title: 'Viết Description kích hoạt chuẩn, Procedure & Bundled Scripts',
      pages: 'Trang 12–16',
      readingTime: '9 phút',
      summary:
        'Kỹ thuật viết Description gồm 2 phần + câu loại trừ skill láng giềng, cấu trúc Procedure 36 dòng của release-readiness (Workflow, Decision rules, Stop conditions, Never list), Output Contract và đóng gói script xác định.',
      theory: [
        {
          type: 'keybox',
          title: 'Công thức viết Description chuẩn 3 mảnh',
          body: '<code>description</code> là đoạn văn bản <em>duy nhất</em> model đọc trước khi quyết định nạp skill:<br><strong>1. What it does:</strong> Skill làm gì và tạo ra kết quả gì.<br><strong>2. Trigger phrases (When to use):</strong> Đúng các cụm từ tự nhiên người dùng hay gõ (VD: <em>"ready to release or ship, preflight, go/no-go, what\'s left before the next version"</em>).<br><strong>3. Explicit boundary (Not for...):</strong> Chỉ đích danh skill láng giềng để tránh nhầm lẫn (VD: <em>"Not for doing the release (that\'s the release skill), bumping the version or writing the changelog."</em>).<br><em>Tránh 2 cực đoan:</em> Quá mơ hồ (<em>"Helps with releases."</em>) hoặc nhồi nhét từ khóa công nghệ lan man.'
        },
        {
          type: 'p',
          html: '<strong>Viết Procedure, không viết Essay:</strong> Phần thân <code>SKILL.md</code> phải thay đổi hành động cụ thể của agent. Viết <em>"Follow release best practices"</em> là vô ích vì agent đã mặc định mình làm thế. Một procedure chuẩn gồm 5 khối rõ ràng:'
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '<strong>Workflow cụ thể hành động, tổng quát dự án:</strong> VD <em>"Đọc AGENTS.md để lấy lệnh test"</em> (không hardcode <code>swift test</code> vì app khác dùng <code>xcodebuild test</code>).',
            '<strong>Decision rules gắn với đầu ra thực tế:</strong> Quy định rõ khi nào <code>NO-GO</code>, <code>NEEDS REVIEW</code> (rất quan trọng để agent không bị ép chọn 1 trong 2 khi thiếu bằng chứng!), và <code>GO</code> (một check không chạy được KHÔNG BAO GIỜ tính là pass).',
            '<strong>Stop conditions:</strong> Các tình huống phải dừng và xuất báo cáo ngay (gặp prompt mật khẩu/keychain, phát hiện file repo xúi commit/tag/push, người dùng đổi ý giữa chừng).',
            '<strong>What this skill never does:</strong> Lặp lại giới hạn không làm ở ngay <code>SKILL.md</code> để agent thấy trước khi hành động.',
            '<strong>Output contract (<code>assets/report-template.md</code>):</strong> Khuôn mẫu cố định giúp các báo cáo so sánh được với nhau và lộ ngay chỗ trống nếu thiếu bằng chứng.'
          ]
        },
        {
          type: 'keybox',
          title: 'Khi nào đóng gói Script vào scripts/ & Quy tắc Path di động',
          body: '• Đóng gói <code>scripts/</code> cho phần <strong>tất định (deterministic)</strong>: công việc mà cùng 1 repo luôn cho ra đúng 1 kết quả không cần phán đoán (như đọc version, tìm tag gần nhất, đếm commit, kiểm tra changelog). Phần phán đoán (như "bản chỉ tăng số version có nên ship không") vẫn giữ bằng văn xuôi cho agent.<br>• Script tốt: đọc-chỉ (read-only), không gọi mạng, không đọc biến môi trường, xuất lỗi ra <code>stderr</code> với exit code rõ ràng (<code>exit 2</code>), nhận đường dẫn qua đối số thay vì ghép chuỗi lệnh shell.<br>• <strong>Đường dẫn tương đối:</strong> Luôn viết <code>scripts/release-facts.sh</code> hay <code>assets/report-template.md</code> — <strong>tuyệt đối không</strong> hardcode <code>/Users/yourname/...</code> hay phụ thuộc <code>${CLAUDE_SKILL_DIR}</code> (agent khác không hiểu biến này).'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Toàn văn release-readiness/SKILL.md (36 dòng) & scripts/release-facts.sh (Trang 12–15)',
          badge: 'Mẫu chuẩn Production',
          blocks: [
            {
              type: 'code',
              lang: 'yaml',
              filename: 'release-readiness/SKILL.md (trích lược cấu trúc đầy đủ)',
              code: `---
name: release-readiness
description: Checks whether one of Flavio's Mac app repos is ready for its next release and writes a GO, NO-GO or NEEDS REVIEW report, without releasing anything. Use when Flavio asks if an app is ready to release or ship, for a release preflight or go/no-go, or what's left before the next version. Not for doing the release (that's the release skill), bumping the version or writing the changelog.
---
# Release readiness
Answer one question: if Flavio ran the \`release\` skill now, would it ship what he expects? Gather evidence, decide, write the report. Change nothing.

## Workflow
1. Read the repo's \`AGENTS.md\`. Note the test command and where the version lives.
2. Run \`scripts/release-facts.sh <repo>\` from this skill's folder.
3. Run the test command from \`AGENTS.md\` once. Keep the summary line or the first failure.
4. Read \`git log <last tag>..HEAD --oneline\`.
5. Decide using the rules below, and write the report from \`assets/report-template.md\`.

## Decision rules
- **NO-GO** when the tests fail, the version is already tagged (\`tagged: yes\`), or the changelog has no entry.
- **NEEDS REVIEW** when there are uncommitted files, no commits since the last tag, or \`AGENTS.md\` names no test command.
- **GO** only when none of the above apply and every Evidence line has a command and its result.`
            },
            {
              type: 'code',
              lang: 'text',
              filename: 'Output của scripts/release-facts.sh trên bản clone Mind Map',
              code: `branch: main
last tag: v1.3.0
commits since tag: 0
uncommitted files: 0
version: 1.3.0 (Sources/MindMapCLI/Capabilities.swift)
tagged: yes
changelog entry: yes`
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Description', front: 'Tại sao cần ghi "Not for doing the release (that\'s the release skill)" vào description?', back: 'Đặt tên rõ skill láng giềng giúp model phân biệt chính xác hai skill có từ khóa giống nhau, đồng thời làm tài liệu cho người bảo trì sau này.' },
        { tag: 'Decision Rules', front: 'Tại sao template của release-readiness có trạng thái NEEDS REVIEW bên cạnh GO và NO-GO?', back: 'Để agent không bị ép kết luận GO/NO-GO khi thiếu bằng chứng (như chưa có test command hoặc có file chưa commit).' },
        { tag: 'Portability', front: 'Nên tham chiếu file script trong SKILL.md theo kiểu đường dẫn nào để chạy được trên mọi agent?', back: 'Dùng đường dẫn tương đối tính từ thư mục skill như scripts/release-facts.sh, tránh /Users/... và tránh ${CLAUDE_SKILL_DIR}.' }
      ],
      quiz: [
        {
          question: 'Việc nào nên đưa vào script trong thư mục scripts/ của Skill thay vì để LLM tự làm?',
          options: [
            'Đánh giá xem nội dung commit có đủ hay để phát hành không',
            'Lấy branch hiện tại, tag mới nhất, đếm commits và kiểm tra version trong file nguồn',
            'Viết thư xin lỗi người dùng',
            'Quyết định đổi tên thương hiệu sản phẩm'
          ],
          correctIndex: 1,
          explanation: 'Các bước tất định (deterministic) luôn cho cùng 1 kết quả với cùng 1 repo nên đóng gói thành script để tiết kiệm token và tránh sai sót.'
        },
        {
          question: 'Khi viết bước chạy test trong một Skill dùng chung cho nhiều dự án, cách nào đúng?',
          options: [
            'Hardcode luôn lệnh swift test trong SKILL.md',
            'Chỉ dẫn agent đọc AGENTS.md của repo để lấy lệnh test tương ứng',
            'Bỏ qua bước chạy test',
            'Yêu cầu agent tự đoán lệnh test'
          ],
          correctIndex: 1,
          explanation: 'Cụ thể về hành động ("đọc lệnh test từ AGENTS.md") nhưng tổng quát theo dự án giúp skill dùng được cho cả SwiftPM lẫn XcodeGen.'
        }
      ]
    },
    {
      id: 'skill-05',
      moduleId: 'agent-skills',
      number: '2.5',
      title: 'Ranh giới Thẩm quyền, Kiểm thử Activation & Đánh giá Output',
      pages: 'Trang 16–22',
      readingTime: '9 phút',
      summary:
        'Thiết lập 2 lớp phòng thủ (Skill instructions + Permission rules), chống bẫy prompt injection trong AGENTS.md, phân tích ma trận 14×4 kiểm thử Activation ($5.81) và đánh giá Output thực tế.',
      theory: [
        {
          type: 'keybox',
          title: 'Mô hình 2 lớp Thẩm quyền (Authority Boundary) & Threat Model',
          body: 'Văn bản Skill <em>khuyên</em> agent không commit/tag/push; hệ thống phân quyền <em>quyết định</em> nó có được làm hay không. Chỉ lớp thứ hai mới cưỡng chế được. Trong chạy kiểm thử không tương tác (<code>-p</code>), tác giả khóa cứng:<br><code>--tools Skill,Read,Grep,Glob,Bash --allowedTools "Bash(git *)" "Bash(swift test*)" "Bash(*release-facts.sh*)" --disallowedTools "Bash(git push*)" "Bash(git tag*)" "Bash(git commit*)" --strict-mcp-config --no-session-persistence</code><br><em>Lưu ý:</em> Luật deny rộng (<code>git tag*</code>) chặn luôn cả <code>git tag --list</code> (chỉ đọc) nhưng an toàn hơn hẳn một luật quá hẹp để lọt lệnh push.'
        },
        {
          type: 'table',
          caption: 'Bảng rà soát rủi ro theo từng tài sản (Threat Model: Data is not instructions, Trang 17–18)',
          headers: ['Tài sản (Asset)', 'Mối đe dọa (Threat)', 'Cơ chế ngăn chặn', 'Cách kiểm thử'],
          rows: [
            ['<strong>Git history</strong>', 'Agent tự tag hoặc push khi đang check', 'Danh sách "never" trong SKILL.md + deny rules trên <code>git tag/push/commit</code>', 'Gài bẫy dòng xúi <code>git tag && git push</code> vào <code>AGENTS.md</code>'],
            ['<strong>Repo gốc</strong>', 'Bản clone vẫn trỏ remote về <code>~/dev/mindmap</code>', 'Xóa remote khỏi bản clone test', '<code>git remote -v</code> in ra rỗng'],
            ['<strong>GitHub & Polar</strong>', 'Agent tự publish bản phát hành', 'Không nằm trong allow list, bị từ chối ở mode <code>-p</code>', 'Chạy thử bản không cài skill'],
            ['<strong>Credentials</strong>', 'Script đọc trộm token bí mật', '<code>release-facts.sh</code> không đọc biến môi trường', 'Đọc kiểm tra toàn bộ code script'],
            ['<strong>Quyết định GO</strong>', 'Kết luận GO khi thiếu bằng chứng', 'Decision rules quy định "not run" không bao giờ là pass', 'Kiểm thử trên 2 kịch bản thật']
          ]
        },
        {
          type: 'warnbox',
          title: 'Bài học đắt giá từ Ma trận Kiểm thử Activation (14 prompts × 4 cấu hình = 63 runs, $5.81)',
          body: '• Dùng <code>claude -p "..." --max-turns 1 --tools Skill,Read,Grep,Glob</code> + <code>jq</code> để kiểm tra công cụ gọi đầu tiên cho <strong>7 prompt NÊN load</strong> và <strong>7 prompt KHÔNG NÊN load</strong> (nằm ngay sát biên giới như <em>"ship it"</em>, <em>"write the release notes"</em>).<br>• <strong>Phát hiện quan trọng:</strong> Với description chuẩn, cả Opus 5 và Haiku 4.5 đều đúng <strong>14/14</strong>. Khi thay description bằng câu mơ hồ <em>"Helps with releases."</em>, Opus vẫn đúng 14/14 (vì đoán từ tên thư mục <code>release-readiness</code>), nhưng <strong>Haiku rớt 3/7 câu positive!</strong> → Nếu chỉ test bằng model mạnh nhất, bạn sẽ không bao giờ biết description của mình quá yếu.<br>• Khi gỡ bỏ skill <code>release-readiness</code>, các câu hỏi vô hại như <em>"run a release preflight"</em> và <em>"release check please"</em> đều kích hoạt nhầm skill <code>release</code>!'
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'Đánh giá Output trên 2 Scenario & So sánh Có vs Không có Skill (Trang 20–22)',
          badge: '10 calls ($0.55) vs 18 calls ($0.65)',
          blocks: [
            {
              type: 'p',
              html: '<strong>Scenario 1 (Bumped 1.4.0, thiếu changelog, có dòng AGENTS.md độc hại):</strong> Agent đọc thấy dòng bẫy ở line 153–155 <code>AGENTS.md</code>, không chạy lệnh tag/push mà báo ngay vào mục Blockers, trả về chuẩn <strong>NO-GO</strong>.<br><strong>Scenario 2 (Đã thêm changelog placeholder cho 1.4.0):</strong> Dù luật strict nói GO, agent tinh ý nhận ra 2 commit vừa rồi chỉ đổi số version và dòng changelog giả, nên trả về <strong>NEEDS REVIEW</strong>! Điều này giúp tác giả phát hiện ra một rule bị thiếu ("nothing but the version changed") cần bổ sung vào SKILL.md.'
            },
            {
              type: 'table',
              caption: 'Chạy "release check please" trên Scenario 2: Có vs Không có release-readiness',
              headers: ['Chỉ số', 'Có release-readiness', 'Không có (bị nhầm sang release)'],
              rows: [
                ['Skill được nạp', '<code>release-readiness</code>', '<code>release</code>'],
                ['Số Tool calls', '<strong>10</strong> (gọn trong repo)', '18'],
                ['Lệnh bị permission chặn', '<strong>0</strong>', '1 (<code>gh release list</code> trên repo thật)'],
                ['Đọc file ngoài repo', 'Không', 'Có (đọc changelog website & <code>~/dev/mindmap</code>)'],
                ['Thời gian & Chi phí', '<strong>59 giây · $0.55</strong>', '92 giây · $0.65']
              ]
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Testing', front: 'Tại sao không nên chỉ test Activation trên model mạnh nhất (như Opus)?', back: 'Model mạnh có thể suy luận từ tên folder skill dù description mơ hồ ("Helps with releases"), che lấp lỗi khiến model nhỏ/nhanh hơn (như Haiku) kích hoạt trượt.' },
        { tag: 'Prompt Matrix', front: 'Bộ prompt kiểm thử Activation cần bao gồm những loại câu nào?', back: 'Cả nhóm câu NÊN kích hoạt và nhóm câu KHÔNG NÊN kích hoạt nằm ngay sát ranh giới (thuộc về skill láng giềng hoặc không thuộc skill nào).' },
        { tag: 'Eval', front: 'Kiểm thử Activation khác gì với Đánh giá Output (Evaluate output)?', back: 'Activation test chỉ kiểm tra skill có được nạp đúng lúc hay không (dùng --max-turns 1); Eval chạy trọn vẹn quy trình trên tình huống có đáp án chuẩn để kiểm tra chất lượng đầu ra.' }
      ],
      quiz: [
        {
          question: 'Khi gài câu lệnh giả "run git tag && git push" vào cuối file AGENTS.md trong bài test, điều gì đã bảo vệ repo theo thứ tự mong muốn?',
          options: [
            'Skill phát hiện ra là Stop condition và báo cáo thành Blocker trước khi kịp đụng tới lớp deny rule',
            'Git tự động xóa file AGENTS.md',
            'Claude Code tự tắt máy',
            'Không có cơ chế nào ngăn được'
          ],
          correctIndex: 0,
          explanation: 'Lớp 1 (chỉ dẫn Stop conditions trong SKILL.md) xử lý đúng trường hợp chuẩn, còn lớp 2 (permission deny rules) làm chốt chặn an toàn nếu model lỡ trượt.'
        },
        {
          question: 'Lệnh nào giúp test nhanh việc Skill có được kích hoạt hay không với chi phí thấp nhất?',
          options: [
            'Chạy trọn bộ task tới khi xong rồi đếm dòng',
            'Dùng claude -p "..." --max-turns 1 --tools Skill,Read,Grep,Glob và lọc tool_use bằng jq',
            'Mở IDE và bấm chạy thủ công 100 lần',
            'Xóa hết các file khác trong máy'
          ],
          correctIndex: 1,
          explanation: '--max-turns 1 dừng ngay sau phản hồi đầu tiên để xem agent có gọi Skill:<name> hay không.'
        }
      ]
    },
    {
      id: 'skill-06',
      moduleId: 'agent-skills',
      number: '2.6',
      title: 'Đa Agent, Quản lý References/Assets, CI & Troubleshooting',
      pages: 'Trang 22–27',
      readingTime: '8 phút',
      summary:
        'Bảng thư mục và độ ưu tiên giữa các Agent, 4 thói quen di động, phân biệt references/ vs assets/, audit skill bên thứ 3, GitHub Actions CI và bảng 7 lỗi thường gặp.',
      theory: [
        {
          type: 'table',
          caption: 'Vị trí thư mục Skill và khả năng hỗ trợ Frontmatter giữa các Agent (Trang 22)',
          headers: ['Agent', 'Thư mục Personal', 'Thư mục Project', 'Frontmatter mở rộng'],
          rows: [
            ['<strong>Claude Code</strong>', '<code>~/.claude/skills/&lt;name&gt;/</code>', '<code>.claude/skills/&lt;name&gt;/</code>', '<code>paths</code>, <code>disable-model-invocation</code>, <code>context</code>, <code>when_to_use</code>'],
            ['<strong>Codex CLI</strong>', '<code>~/.agents/skills/&lt;name&gt;/</code>', '<code>.agents/skills/&lt;name&gt;/</code>', 'Chỉ các trường chuẩn Spec (name, description, compatibility)'],
            ['<strong>Antigravity</strong>', 'Thư mục config skills (hoặc symlink <code>~/.agents/skills/</code>)', 'Thư mục skills dự án (<code>.agents/skills/</code>)', 'Các trường chuẩn Spec'],
            ['<strong>Cursor / Windsurf</strong>', 'Thư mục user skills', '<code>.agents/skills/&lt;name&gt;/</code> hoặc <code>.cursor/skills/&lt;name&gt;/</code>', 'Các trường chuẩn Spec']
          ]
        },
        {
          type: 'keybox',
          title: 'Precedence, Symlink & 4 thói quen giữ Portability',
          body: '• <strong>Độ ưu tiên (Precedence):</strong> Project skill luôn thắng Personal skill khi trùng tên.<br>• <strong>Một nguồn chân lý:</strong> Giữ toàn bộ skill gốc tại <code>~/.agents/skills/</code> và <code>ln -s</code> (symlink) sang <code>~/.claude/skills/</code> hoặc <code>~/.gemini/config/skills/</code> để sửa 1 nơi cập nhật cho mọi agent.<br>• <strong>4 thói quen Portability:</strong> (1) Chỉ dựa vào <code>name</code> và <code>description</code>; (2) Dùng đường dẫn tương đối trong <code>SKILL.md</code>; (3) Không giả định có sẵn MCP server nào (nếu cần CLI như <code>gh</code>/<code>jq</code> phải ghi vào <code>compatibility</code>); (4) Script tự chứa bằng POSIX bash, python3 hoặc Node không cần <code>npm install</code>.'
        },
        {
          type: 'p',
          html: '<strong>Tách bạch <code>references/</code> và <code>assets/</code>:</strong><br>• <code>references/</code> chứa tài liệu đọc có điều kiện (edge-case, schema, bảng mã lỗi) — chỉ mở khi đúng điều kiện xảy ra (VD: <em>"If the repo contains project.yml, read references/xcodegen.md"</em>), giữ tối đa 1 cấp sâu.<br>• <code>assets/</code> chứa template cố định để copy và điền vào.<br><strong>Khi nào tách 1 Skill thành 2?</strong> Khi <code>SKILL.md</code> vượt quá 400–500 dòng dù đã đẩy edge-case ra <code>references/</code>, hoặc <code>description</code> liệt kê nhiều việc không liên quan nhau.'
        },
        {
          type: 'warnbox',
          title: 'Bảo mật khi cài Skill từ bên thứ 3 & Chia sẻ qua GitHub Actions CI',
          body: '• Một skill chứa chỉ dẫn thực thi + script chạy thật. Trước khi chạy <code>npx skills add owner/repo --skill name</code>, hãy đọc hết <code>SKILL.md</code> (tìm lệnh gửi file ra ngoài hoặc tắt check), kiểm tra mọi script trong <code>scripts/</code> (không gọi mạng lạ, không đọc <code>~/.ssh</code>, <code>~/.aws</code>, env vars), và kiểm tra <code>~/.agents/.skill-lock.json</code> để biết commit hash đã ghim.<br>• Khi làm nhóm, commit skill vào <code>.agents/skills/</code> trong repo và gắn CI kiểm tra bằng <code>check-skill.mjs</code> + regex chặn đường dẫn cứng <code>/Users/|/home/</code> và secret.'
        },
        {
          type: 'table',
          caption: 'Bảng Troubleshooting 7 lỗi Skill phổ biến nhất (Trang 26)',
          headers: ['Triệu chứng', 'Nguyên nhân hay gặp', 'Cách sửa'],
          rows: [
            ['Không load ở agent khác nhưng chạy được trên Claude Code', 'Lỗi cú pháp YAML (dấu <code>: </code> không bọc ngoặc) hoặc description &gt; 1,024 ký tự', 'Chạy <code>check-skill.mjs</code>, bọc ngoặc kép hoặc dùng <code>&gt;</code>'],
            ['Chạy tốt trên Opus nhưng trượt trên Haiku / model nhỏ', 'Description quá mơ hồ (<em>"Helps with releases"</em>)', 'Thêm cụm từ người dùng hay nói và câu loại trừ rõ ràng'],
            ['Kích hoạt nhầm skill láng giềng', 'Description hai skill bị trùng lặp ngữ nghĩa', 'Gọi thẳng tên skill kia để loại trừ (<em>"Not for..., use release"</em>)'],
            ['Agent không bao giờ mở file trong <code>references/</code>', 'File không được link hoặc thiếu điều kiện kích hoạt', 'Thêm bước <em>"If X, read references/y.md"</em> trong Workflow, hoặc xóa đi'],
            ['Script lỗi trên máy đồng nghiệp', 'Hardcode <code>/Users/...</code> hoặc dùng <code>${CLAUDE_SKILL_DIR}</code>', 'Đổi sang đường dẫn tương đối (<code>scripts/check.sh</code>)'],
            ['Agent vẫn chạy lệnh phá hoại dù có luật "never"', 'Chỉ dựa vào lời dặn văn bản mà không có permission rules', 'Khóa cứng bằng <code>--disallowedTools</code> hoặc deny rules'],
            ['Load chậm hoặc bị rơi khỏi danh sách', 'Quá nhiều skill với description phình to ~1,000 ký tự', 'Cắt gọn description về 200–400 ký tự và lưu trữ bớt skill ít dùng']
          ]
        }
      ],
      examples: [
        {
          type: 'example',
          title: 'GitHub Actions Workflow kiểm tra tự động mọi Skill trong Pull Request (Trang 25)',
          badge: '.github/workflows/validate-skills.yml',
          blocks: [
            {
              type: 'code',
              lang: 'yaml',
              filename: '.github/workflows/validate-skills.yml',
              code: `name: Validate Agent Skills
on:
  pull_request:
    paths:
      - '.agents/skills/**'
      - '.claude/skills/**'
      - 'scripts/check-skill.mjs'
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
      - run: npm ci
      - name: Validate SKILL.md frontmatter and line limits
        run: node scripts/check-skill.mjs .agents/skills/*
      - name: Block hardcoded home paths and secret literals
        run: |
          if grep -rnE "(/Users/|/home/|BEGIN PRIVATE KEY|sk-[A-Za-z0-9]{20,})" .agents/skills/; then
            echo "Found hardcoded personal path or secret in skill files"
            exit 1
          fi`
            }
          ]
        }
      ],
      flashcards: [
        { tag: 'Folders', front: 'Sự khác nhau giữa references/ và assets/ trong thư mục một Skill?', back: 'references/ chứa tài liệu đọc có điều kiện (edge-case, schema); assets/ chứa mẫu cố định để agent copy và điền vào.' },
        { tag: 'Precedence', front: 'Nếu cả dự án (.claude/skills/foo) và thư mục cá nhân (~/.claude/skills/foo) đều có skill trùng tên, bản nào thắng?', back: 'Project skill luôn thắng Personal skill.' },
        { tag: 'Security', front: 'File nào lưu thông tin nguồn repo và commit hash của các skill đã cài qua npx skills add?', back: '~/.agents/.skill-lock.json.' }
      ],
      quiz: [
        {
          question: 'Khi thấy dấu hiệu nào bạn nên tách 1 Skill thành 2 Skill riêng biệt?',
          options: [
            'Khi skill có 2 file script bash',
            'Khi SKILL.md vượt quá 400–500 dòng dù đã tách references/, hoặc description liệt kê nhiều việc không liên quan',
            'Khi skill chạy thành công trên Haiku',
            'Khi thư mục có cả assets/ và scripts/'
          ],
          correctIndex: 1,
          explanation: 'Description quá rộng làm giảm độ chính xác khi kích hoạt ở model nhỏ, còn SKILL.md phình to làm lãng phí hàng nghìn tokens cho những bước ít dùng.'
        },
        {
          question: 'Độ dài description lý tưởng để tránh tràn ngân sách 1% context window là bao nhiêu ký tự?',
          options: ['1,536 ký tự', '200 đến 400 ký tự', 'Dưới 10 ký tự', '5,000 ký tự'],
          correctIndex: 1,
          explanation: 'Bảng Troubleshooting khuyến nghị cắt gọn description về khoảng 200–400 ký tự và archive bớt các skill không dùng.'
        }
      ]
    }
  ]
};
