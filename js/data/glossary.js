// 101 AI Glossary Terms from AI Fundamentals Handbook (Pages 30-49)
export const GLOSSARY_TERMS = [
  {
    "id": "glossary-001",
    "term": "ACP",
    "aka": "Agent Client Protocol",
    "category": "Tools & Ecosystem",
    "definition": "ACP (Agent Client Protocol) is how an editor drives a coding agent as a child process. The editor writes JSON-RPC on the agent's stdin. The agent writes responses on stdout. You stay in the editor. The agent still does the file and shell work."
  },
  {
    "id": "glossary-002",
    "term": "Agent harness",
    "aka": "Harness",
    "category": "Agents & Workflows",
    "definition": "An agent harness is the program wrapped around a model so it can work in a repository. The model chooses the next step, while the harness reads files, runs commands, checks permissions, and feeds results back."
  },
  {
    "id": "glossary-003",
    "term": "Agent loop",
    "aka": "Agentic loop",
    "category": "Agents & Workflows",
    "definition": "The agent loop is the cycle a coding agent repeats until the task is done or you stop it. It looks at the goal and the project, takes an action, reads the result, and decides again."
  },
  {
    "id": "glossary-004",
    "term": "Agent memory",
    "aka": "Auto memory, Codex memories",
    "category": "Agents & Workflows",
    "definition": "Agent memory is notes a coding agent keeps after the chat ends, so a later session can use them. It is not the context window. The window is what this turn can see. Memory is what the tool wrote down for a future turn."
  },
  {
    "id": "glossary-005",
    "term": "Agent Plugins",
    "aka": "Agent Plugins Specification",
    "category": "Agents & Workflows",
    "definition": "Agent Plugins is an open, vendor-neutral format for packaging skills and MCP servers into one plugin folder. You write the folder once, with a plugin.json at its root, and any agent that supports the specification can load it."
  },
  {
    "id": "glossary-006",
    "term": "Agent SDK",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "An agent SDK is a library your program calls to run an agent without sitting in a terminal: your code starts the task, and the SDK runs the agent loop and returns the result."
  },
  {
    "id": "glossary-007",
    "term": "Agent skills",
    "aka": "SKILL",
    "category": "Agents & Workflows",
    "definition": "md, Skills. Agent skills are folders that teach a coding agent one task. Each folder has a SKILL.md file: a short description the agent can match, then the steps it should follow when that task comes up. The agent sees the descriptions first and loads the full file only when it uses the skill."
  },
  {
    "id": "glossary-008",
    "term": "Agent teams",
    "aka": "Multi-agent orchestration",
    "category": "Agents & Workflows",
    "definition": "Agent teams are groups of coding agents that coordinate work through assignments, messages, and a shared goal. A lead divides the work and brings the results together."
  },
  {
    "id": "glossary-009",
    "term": "Agent work log",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "An agent work log is a record of completed work across coding sessions. Each entry says what changed, in which project, and when."
  },
  {
    "id": "glossary-010",
    "term": "Agent-readable CLI",
    "aka": "Capabilities command",
    "category": "Agents & Workflows",
    "definition": "An agent-readable CLI is a command-line tool that gives a coding agent enough information to discover its tasks and run the right command. Clear help, structured output, and explicit errors make that possible."
  },
  {
    "id": "glossary-011",
    "term": "Agentic coding",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "Agentic coding means you describe a change, and a coding agent carries it out: it reads the repo, edits files, runs commands, looks at the result, and continues until the task is done or you stop it. A chat reply you paste in yourself is the other end of that range."
  },
  {
    "id": "glossary-012",
    "term": "AI (artificial intelligence)",
    "aka": "Artificial intelligence",
    "category": "Core AI & Models",
    "definition": "AI (artificial intelligence) is the field of building software that performs tasks associated with human intelligence, such as recognizing patterns, understanding language, and solving problems."
  },
  {
    "id": "glossary-013",
    "term": "AI code review",
    "aka": "Bugbot, /code-review",
    "category": "Tools & Ecosystem",
    "definition": "AI code review is a coding agent reading a diff and reporting bugs, before you merge it. You still decide what to change. The review is a report, or a set of comments, unless you explicitly ask the tool to edit."
  },
  {
    "id": "glossary-014",
    "term": "AI slop",
    "aka": "",
    "category": "Tools & Ecosystem",
    "definition": "AI slop is model-written prose or code that still carries generic default habits: bloated openings, forced lists of three, single-caller abstractions, or comments restating the next line."
  },
  {
    "id": "glossary-015",
    "term": "Browser agents",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "Browser agents use a browser to carry out a task, reading pages and interacting with links, buttons, and forms. In AI coding, that gives the agent a way to try the application it just changed."
  },
  {
    "id": "glossary-016",
    "term": "Checkpoints",
    "aka": "Rewind",
    "category": "Security & Verification",
    "definition": "Checkpoints are snapshots of your files taken while a coding agent works, so you can undo a bad turn without digging through Git. Rewind is the command that sends the files, and sometimes the conversation, back to one of those snapshots."
  },
  {
    "id": "glossary-017",
    "term": "CLAUDE.md",
    "aka": "",
    "category": "Context & Prompting",
    "definition": "CLAUDE.md is a Markdown file of instructions you write for Claude Code. Claude reads it at the start of every session and treats it as context, not as a setting that can block a command. You use it for build commands, conventions, and the mistakes you are tired of repeating."
  },
  {
    "id": "glossary-018",
    "term": "Cloud agents",
    "aka": "Background agents",
    "category": "Agents & Workflows",
    "definition": "Cloud agents run a coding task on a remote machine and hand back a branch or pull request, even while your laptop sleeps. They clone the repo into that remote environment and cannot see files or logins that exist only on your computer."
  },
  {
    "id": "glossary-019",
    "term": "Codebase indexing",
    "aka": "",
    "category": "Tools & Ecosystem",
    "definition": "Codebase indexing prepares a searchable representation of a project's files. A coding agent can query that representation to find code before reading the matching files."
  },
  {
    "id": "glossary-020",
    "term": "Coding agent",
    "aka": "Coding agents",
    "category": "Agents & Workflows",
    "definition": "A coding agent is the software around a model that reads files, edits code, and runs commands in a loop until the job is done or you stop it. The model picks each step while the agent edits the project, asks before risky commands, and shows you the diff."
  },
  {
    "id": "glossary-021",
    "term": "Compaction",
    "aka": "",
    "category": "Context & Prompting",
    "definition": "Compaction is a coding agent replacing older turns with a shorter summary so the same session can keep going when the context window nears its limit. It keeps the main points and drops detail."
  },
  {
    "id": "glossary-022",
    "term": "Context engineering",
    "aka": "Curating context",
    "category": "Context & Prompting",
    "definition": "Context engineering is choosing what goes into the context window so the model has what it needs and nothing else. None of these tools ship a mode by that name. The work is how you fill the context window on purpose."
  },
  {
    "id": "glossary-023",
    "term": "Context window",
    "aka": "",
    "category": "Context & Prompting",
    "definition": "The context window is everything a model can look at in one request. For a coding agent, that's the system prompt, your instruction files, the conversation so far, and every file it read and command output it saw, all counted in tokens up to a fixed limit."
  },
  {
    "id": "glossary-024",
    "term": "Cursor Tab",
    "aka": "Tab completion",
    "category": "Tools & Ecosystem",
    "definition": "Cursor Tab is editor autocomplete inside Cursor that shows the next edit as gray text ahead of your cursor, using recent edits, surrounding code, and linter errors."
  },
  {
    "id": "glossary-025",
    "term": "Deep links",
    "aka": "",
    "category": "Tools & Ecosystem",
    "definition": "A deep link is a URL that opens a coding agent on your machine and puts a prompt in the box. You read it. You send it yourself. The link does not run the agent."
  },
  {
    "id": "glossary-026",
    "term": "Embeddings",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "An embedding is a list of numbers that stands in for a piece of text. Similar texts land close together, and unrelated ones land far apart, which is how search and retrieval find matching passages."
  },
  {
    "id": "glossary-027",
    "term": "Evals",
    "aka": "Evaluations",
    "category": "Security & Verification",
    "definition": "An eval tests a model or agent by keeping the prompt fixed and scoring runs against a repeatable check so regressions show up whenever prompts, plugins, or models change."
  },
  {
    "id": "glossary-028",
    "term": "Fast mode",
    "aka": "",
    "category": "Tools & Ecosystem",
    "definition": "Fast mode is a speed setting on a model the product already offers. You pay more for the quicker replies. It is not a separate model you install."
  },
  {
    "id": "glossary-029",
    "term": "Fine-tuning",
    "aka": "Supervised fine-tuning",
    "category": "Core AI & Models",
    "definition": "Fine-tuning means you train an existing model a little more on specific data, so it gets better at a narrow job."
  },
  {
    "id": "glossary-030",
    "term": "Frontier model",
    "aka": "Frontier models",
    "category": "Core AI & Models",
    "definition": "A frontier model is one of the most capable models you can use right now. The label moves when a newer model takes that place."
  },
  {
    "id": "glossary-031",
    "term": "Generative AI",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Generative AI, a branch of artificial intelligence, creates content from learned patterns, such as text, code, images, or audio. In AI-assisted coding, the generated content is often an explanation, a patch, or a test."
  },
  {
    "id": "glossary-032",
    "term": "Git worktrees",
    "aka": "Agent worktrees",
    "category": "Agents & Workflows",
    "definition": "A git worktree is a second working directory for the same repository. It has its own files and its own checked-out commit. It shares the commit history with your main checkout. Coding agents use that so two tasks can edit at once without writing the same folder."
  },
  {
    "id": "glossary-033",
    "term": "Goal mode",
    "aka": "/goal",
    "category": "Agents & Workflows",
    "definition": "Goal mode is a session that keeps working toward a condition you wrote, without you sending the next prompt. You name what done looks like. The agent takes a turn, a check looks at the result, and another turn starts if the condition is still open."
  },
  {
    "id": "glossary-034",
    "term": "Grounding",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Grounding means connecting a model's answer to information supplied by sources, such as repository files or current documentation."
  },
  {
    "id": "glossary-035",
    "term": "Hallucination",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "An AI hallucination is a plausible answer that contains false or invented information. In coding, that can be a nonexistent API, an invented package, or a claim that tests passed when they never ran."
  },
  {
    "id": "glossary-036",
    "term": "Headless mode",
    "aka": "Print mode, Non-interactive mode",
    "category": "Agents & Workflows",
    "definition": "Headless mode runs a coding agent from a script or another program. You pass the prompt as an argument. There is no fullscreen chat and nobody to click Allow. The process prints a result and exits."
  },
  {
    "id": "glossary-037",
    "term": "Hooks",
    "aka": "Agent hooks",
    "category": "Agents & Workflows",
    "definition": "Hooks are commands that a coding agent runs on its own at fixed points in its work, like right before it calls a tool or when it stops responding. An instruction in a prompt is something the model may or may not follow. A hook runs every time its event fires."
  },
  {
    "id": "glossary-038",
    "term": "Inference",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Inference is using a trained model to produce output from new input. When you send a coding question and the model generates an answer or a tool call, it is doing inference."
  },
  {
    "id": "glossary-039",
    "term": "JSON-RPC",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "JSON-RPC is a protocol for calling operations using JSON messages. In MCP, it gives each request a method name and an ID so the client can match the response to the call."
  },
  {
    "id": "glossary-040",
    "term": "LLM",
    "aka": "Large language model",
    "category": "Core AI & Models",
    "definition": "An LLM (large language model) is a model trained on large amounts of text and code to generate language. It produces an answer a piece at a time, using the input and what it has already generated."
  },
  {
    "id": "glossary-041",
    "term": "llms.txt",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "llms.txt is a proposed Markdown format for a website guide that agents can read. It gives them a short introduction and links to useful content."
  },
  {
    "id": "glossary-042",
    "term": "MCP argument completion",
    "aka": "completion/complete",
    "category": "MCP Protocol",
    "definition": "MCP argument completion lets a server suggest values while a user fills in a prompt argument or a resource template variable. The client sends the partial value and receives possible matches."
  },
  {
    "id": "glossary-043",
    "term": "MCP authorization",
    "aka": "MCP OAuth",
    "category": "MCP Protocol",
    "definition": "MCP authorization lets a client access a protected MCP server on your behalf. For remote HTTP servers, the protocol defines an OAuth flow that gives the client an access token with permissions for that server."
  },
  {
    "id": "glossary-044",
    "term": "MCP cancellation",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP cancellation is a client's request to stop work it has already started on an MCP server. The signal depends on the transport, and the server needs to handle it."
  },
  {
    "id": "glossary-045",
    "term": "MCP capabilities",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP capabilities are declarations of the protocol features a client or server supports. They help each side know which requests it can make, such as listing tools or asking the client for more information."
  },
  {
    "id": "glossary-046",
    "term": "MCP elicitation",
    "aka": "Elicitation",
    "category": "MCP Protocol",
    "definition": "MCP elicitation lets a server ask the user for additional information through the client during a workflow. The client presents the request and returns the user's response."
  },
  {
    "id": "glossary-047",
    "term": "MCP embedded resources",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP embedded resources are content blocks that carry a resource's contents alongside its URI. A message can include the document itself, with metadata describing what it is."
  },
  {
    "id": "glossary-048",
    "term": "MCP input schema",
    "aka": "inputSchema",
    "category": "MCP Protocol",
    "definition": "An MCP input schema describes the arguments a tool accepts, using JSON Schema. It tells a coding agent which fields to send and which constraints those fields must satisfy."
  },
  {
    "id": "glossary-049",
    "term": "MCP logging",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP logging is a protocol feature for sending structured diagnostic messages from a server to a client. People also use the phrase for the local logs a coding tool keeps about its MCP connections."
  },
  {
    "id": "glossary-050",
    "term": "MCP pagination",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP pagination splits a protocol list into smaller pages. A server returns nextCursor when more results remain, and the client sends that value back to continue."
  },
  {
    "id": "glossary-051",
    "term": "MCP progress notifications",
    "aka": "MCP progress",
    "category": "MCP Protocol",
    "definition": "MCP progress notifications are optional messages a server sends while a request is running. They report work so far, with an optional total and a human-readable message."
  },
  {
    "id": "glossary-052",
    "term": "MCP prompts",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP prompts are reusable message templates exposed by an MCP server. A client retrieves a template, supplies its arguments, and adds the resulting messages to a conversation."
  },
  {
    "id": "glossary-053",
    "term": "MCP resource annotations",
    "aka": "MCP content annotations",
    "category": "MCP Protocol",
    "definition": "MCP resource annotations are optional hints describing who content is intended for, how important it is, and when it changed. Clients can use them to choose or display context."
  },
  {
    "id": "glossary-054",
    "term": "MCP resource links",
    "aka": "resource_link",
    "category": "MCP Protocol",
    "definition": "MCP resource links are content blocks that identify a resource by URI and provide metadata such as its name. The resource contents can be fetched separately by the client."
  },
  {
    "id": "glossary-055",
    "term": "MCP resource templates",
    "aka": "uriTemplate",
    "category": "MCP Protocol",
    "definition": "MCP resource templates describe families of readable resources using a URI with variables. A client fills those variables to construct the URI of the resource it wants to read."
  },
  {
    "id": "glossary-056",
    "term": "MCP resources",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP resources are data an MCP server makes available for a client to read. Each resource has a URI identifying it, such as a file or database schema."
  },
  {
    "id": "glossary-057",
    "term": "MCP roots",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP roots are file URIs a client shares with a server to identify relevant files or directories. They help a server understand the workspace, while the server and operating system enforce access permissions."
  },
  {
    "id": "glossary-058",
    "term": "MCP sampling",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP sampling lets an MCP server ask its client to generate a model response. The application hosting the client controls which model handles the request and what the server receives."
  },
  {
    "id": "glossary-059",
    "term": "MCP structured content",
    "aka": "structuredContent",
    "category": "MCP Protocol",
    "definition": "MCP structured content is JSON returned by a tool in the structuredContent field. It lets client code read the result directly, and can be checked against the tool's outputSchema."
  },
  {
    "id": "glossary-060",
    "term": "MCP subscriptions",
    "aka": "subscriptions/listen",
    "category": "MCP Protocol",
    "definition": "MCP subscriptions let a client listen for server changes through a long-lived notification stream. The client requests the kinds of changes it wants, such as an updated tool list or changes to a particular resource."
  },
  {
    "id": "glossary-061",
    "term": "MCP tasks",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP tasks let an MCP server accept work and return a task ID before the work finishes. The client uses that ID to follow progress and retrieve the result later."
  },
  {
    "id": "glossary-062",
    "term": "MCP tool annotations",
    "aka": "",
    "category": "MCP Protocol",
    "definition": "MCP tool annotations are metadata that describe a tool's behavior. They tell a client whether an operation claims to be read-only, destructive, safe to repeat, or open to external interactions."
  },
  {
    "id": "glossary-063",
    "term": "MCP tool errors",
    "aka": "isError",
    "category": "MCP Protocol",
    "definition": "MCP tool errors are failed operations reported inside a tool result with isError: true. They give the model feedback it can use to correct the call, such as fixing an argument outside the allowed range."
  },
  {
    "id": "glossary-064",
    "term": "MCP tool filtering",
    "aka": "MCP tool allowlist",
    "category": "MCP Protocol",
    "definition": "MCP tool filtering limits which tools from a connected server a client makes available. You can keep a useful server connected while exposing only the operations a task needs."
  },
  {
    "id": "glossary-065",
    "term": "MCP tool timeouts",
    "aka": "MCP timeout",
    "category": "MCP Protocol",
    "definition": "MCP tool timeouts limit how long a client lets a tool call run before reporting an error. A server startup timeout covers a different stage, before tools are ready to use."
  },
  {
    "id": "glossary-066",
    "term": "Mixture of Experts",
    "aka": "MoE, Active parameters",
    "category": "Core AI & Models",
    "definition": "Mixture of Experts (MoE) is a neural network design that replaces one giant feed-forward layer with many smaller specialist networks called experts, plus a lightweight router that picks only a few experts for each token."
  },
  {
    "id": "glossary-067",
    "term": "Model routing",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Model routing means choosing which model handles a request according to a policy. A coding application can make that choice automatically based on the work requested."
  },
  {
    "id": "glossary-068",
    "term": "Model weights",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Model weights are the numerical parameters a neural network learns during training. The model uses them when processing input and generating output."
  },
  {
    "id": "glossary-069",
    "term": "Multimodal model",
    "aka": "Multimodal",
    "category": "Core AI & Models",
    "definition": "A multimodal model can work with more than text. A screenshot, a diagram, or a photo can sit in the same request as the prompt."
  },
  {
    "id": "glossary-070",
    "term": "Output styles",
    "aka": "Verbosity",
    "category": "Context & Prompting",
    "definition": "Output styles are instructions that shape how a coding agent responds, including its tone, length, and format. Claude Code uses this name for a session-wide feature."
  },
  {
    "id": "glossary-071",
    "term": "Permission modes",
    "aka": "YOLO mode, Approval policy, Run modes",
    "category": "Security & Verification",
    "definition": "Permission modes decide which actions a coding agent can take on its own and which ones wait for your approval. They go from read-only, to asking before each edit or command, to running everything without a single prompt, the setting people call YOLO mode."
  },
  {
    "id": "glossary-072",
    "term": "Plan mode",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "Plan mode is a mode where a coding agent researches your codebase and writes a plan for a change, then waits for your approval before it edits your code. You review the approach while it's still cheap to change."
  },
  {
    "id": "glossary-073",
    "term": "Plugins",
    "aka": "Marketplaces",
    "category": "Tools & Ecosystem",
    "definition": "Plugins are a directory of skills, agents, hooks, MCP servers or other pieces, installed as one unit. A marketplace is a catalog that lists those plugins and where to fetch them. Installing one plugin can add a slash command, a hook and a tool in the same step."
  },
  {
    "id": "glossary-074",
    "term": "Prompt caching",
    "aka": "",
    "category": "Context & Prompting",
    "definition": "Prompt caching reuses model processing for an eligible, matching beginning of a prompt. This can reduce the cost and time spent reading repeated instructions and conversation history."
  },
  {
    "id": "glossary-075",
    "term": "Prompt engineering",
    "aka": "Prompt, Prompts",
    "category": "Context & Prompting",
    "definition": "A prompt is what you send the model: the request, plus any file, error or image you attach to it. Prompt engineering means writing that request on purpose, so the answer is the change you asked for instead of a plausible guess."
  },
  {
    "id": "glossary-076",
    "term": "Prompt injection",
    "aka": "",
    "category": "Security & Verification",
    "definition": "Prompt injection is text that tries to override a coding agent's instructions. The text sits in something the agent was only supposed to read, like a web page, an issue, a file, or a tool result, and it tells the agent to do something you didn't ask for."
  },
  {
    "id": "glossary-077",
    "term": "RAG",
    "aka": "Retrieval-augmented generation",
    "category": "Core AI & Models",
    "definition": "RAG (retrieval-augmented generation) means you find the relevant pieces of your own documents first, then put those pieces in the prompt. The model answers from them instead of from memory."
  },
  {
    "id": "glossary-078",
    "term": "Reasoning effort",
    "aka": "Chain-of-thought",
    "category": "Core AI & Models",
    "definition": "Reasoning effort sets how hard the model thinks before answering or calling a tool. Higher levels spend more tokens and time, while lower levels come back faster so you can review step by step."
  },
  {
    "id": "glossary-079",
    "term": "Rules",
    "aka": "Project rules, Cursor rules",
    "category": "Context & Prompting",
    "definition": "Rules are instructions a coding agent loads from files, so you stop repeating the same conventions in every prompt. They cover build commands, files not to touch, and how a part of the repo is put together."
  },
  {
    "id": "glossary-080",
    "term": "Sandbox",
    "aka": "Agent sandbox",
    "category": "Security & Verification",
    "definition": "A sandbox is an operating-system boundary around the commands a coding agent runs. You decide which directories those commands can write, and whether they can open network connections. Permission modes decide whether a command runs at all. The sandbox decides what it can touch if it does."
  },
  {
    "id": "glossary-081",
    "term": "Scheduled agent tasks",
    "aka": "Routines, Automations",
    "category": "Agents & Workflows",
    "definition": "A scheduled agent task runs a saved prompt automatically on a clock or event trigger without you typing the next message."
  },
  {
    "id": "glossary-082",
    "term": "Semantic search",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Semantic search retrieves material by meaning, so a result can be relevant even when it uses different words from the query."
  },
  {
    "id": "glossary-083",
    "term": "Sessions",
    "aka": "Resume",
    "category": "Tools & Ecosystem",
    "definition": "A session is one saved conversation with a coding agent, tied to a project. You can quit, come back later, and resume it with the history intact. You can also fork a copy when you want to try a second approach without losing the first."
  },
  {
    "id": "glossary-084",
    "term": "Side chats",
    "aka": "/btw, /side",
    "category": "Context & Prompting",
    "definition": "A side chat is a question you ask next to the coding session you already have open. The answer uses that session's context. It does not get written into the main transcript."
  },
  {
    "id": "glossary-085",
    "term": "Slash commands",
    "aka": "Custom commands",
    "category": "Context & Prompting",
    "definition": "Slash commands are named controls you run by typing / and a name in the agent's prompt. Some change the session, like the model or the permission mode. Others hand the agent a saved prompt and let it do the work."
  },
  {
    "id": "glossary-086",
    "term": "Slopsquatting",
    "aka": "",
    "category": "Security & Verification",
    "definition": "Slopsquatting is registering a package name that a language model made up. The name was not on npm or PyPI when the model wrote it. Someone publishes that exact name. The next install of the model's suggestion downloads their package."
  },
  {
    "id": "glossary-087",
    "term": "Software factory",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "A software factory is a repeatable workflow for turning product requests into checked software. In AI-assisted coding, it connects project instructions, plans, agent work, and review."
  },
  {
    "id": "glossary-088",
    "term": "Spec-driven development",
    "aka": "Spec driven development",
    "category": "Agents & Workflows",
    "definition": "Spec-driven development means you write the behavior, the boundaries and the check before the agent edits. The spec can be a short prompt. It can be a file the repo already loads, such as AGENTS.md. No vendor documents a mode, a file name or a command by this phrase."
  },
  {
    "id": "glossary-089",
    "term": "Status line",
    "aka": "/statusline",
    "category": "Context & Prompting",
    "definition": "A status line is the row at the bottom of a coding-agent session that shows where you are. The model name, how full the context window is, the directory, or a line a script printed."
  },
  {
    "id": "glossary-090",
    "term": "stdio (MCP transport)",
    "aka": "MCP stdio",
    "category": "MCP Protocol",
    "definition": "stdio is an MCP transport that carries messages through a server process's standard input and output. The client starts that process and communicates with it through those streams."
  },
  {
    "id": "glossary-091",
    "term": "Streamable HTTP (MCP transport)",
    "aka": "MCP HTTP transport",
    "category": "MCP Protocol",
    "definition": "Streamable HTTP is an MCP transport that sends protocol messages to an HTTP endpoint. Replies arrive as JSON or as a Server-Sent Events stream scoped to the request."
  },
  {
    "id": "glossary-092",
    "term": "Structured outputs",
    "aka": "JSON schema outputs",
    "category": "Context & Prompting",
    "definition": "Structured outputs are model answers that follow a JSON Schema you send with the request. The schema decides the keys and the allowed values."
  },
  {
    "id": "glossary-093",
    "term": "Subagents",
    "aka": "Custom agents",
    "category": "Agents & Workflows",
    "definition": "A subagent is a separate agent that your coding agent starts to handle one task. It works in its own context window, with its own instructions, and sends back a short summary when it's done."
  },
  {
    "id": "glossary-094",
    "term": "Subscription vs API key",
    "aka": "API key",
    "category": "Tools & Ecosystem",
    "definition": "A subscription gives you access under a plan's usage rules. An API key is a secret credential that connects requests to a provider account, where usage-based billing can apply."
  },
  {
    "id": "glossary-095",
    "term": "System prompt",
    "aka": "",
    "category": "Context & Prompting",
    "definition": "A system prompt is the instruction text a tool sends ahead of your conversation on every request, telling the model how to use tools, what to refuse, and how to format answers (normally written by the product rather than you)."
  },
  {
    "id": "glossary-096",
    "term": "Temperature",
    "aka": "",
    "category": "Core AI & Models",
    "definition": "Temperature is a generation setting that changes how strongly a language model favors likely next tokens. Lower values concentrate sampling on more likely choices. Higher values allow more variation."
  },
  {
    "id": "glossary-097",
    "term": "Tokens and usage limits",
    "aka": "Token, Usage limits",
    "category": "Core AI & Models",
    "definition": "A token is a small unit of text a model reads and writes. Your prompt, the files the agent attached, the chat so far, tool results, and the reply all use tokens. A usage limit is how much of that work your plan includes before the tool pauses you or starts billing extra."
  },
  {
    "id": "glossary-098",
    "term": "Tool calling",
    "aka": "Function calling",
    "category": "Tools & Ecosystem",
    "definition": "Tool calling is when a model answers with a function name and arguments instead of only text. The app runs that function and sends the result back. The model then continues."
  },
  {
    "id": "glossary-099",
    "term": "Tool search",
    "aka": "Deferred tools",
    "category": "Tools & Ecosystem",
    "definition": "Tool search lets an agent find relevant tools and load their definitions when it needs them. Deferring those definitions leaves more of the context window available for your code and conversation."
  },
  {
    "id": "glossary-100",
    "term": "Training data",
    "aka": "Knowledge cutoff",
    "category": "Core AI & Models",
    "definition": "Training data is the text and other material a model learned from. It has a cutoff, so the weights include nothing newer than that date."
  },
  {
    "id": "glossary-101",
    "term": "Vibe coding",
    "aka": "",
    "category": "Agents & Workflows",
    "definition": "Vibe coding means describing the app you want to a tool that scaffolds and hosts a running version while you stay out of the repository, letting the tool pick the stack and layout."
  }
];
