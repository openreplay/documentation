/**
 * Strings for the <AgentPrompt kind="…" /> box on SDK / MCP setup pages.
 * The prompt itself stays in English for every locale (agents read it, and the
 * linked guides are English); the box chrome is translated per page language.
 */

const GH = 'https://github.com/openreplay/openreplay/blob/dev/';

export const AGENT_PROMPTS = {
	tracker: `Install and set up the OpenReplay tracker (@openreplay/tracker) in this project by following ${GH}tracker/tracker/docs/usage.md`,
	rn: `Install and set up the OpenReplay React Native SDK (@openreplay/react-native) in this app by following ${GH}tracker/tracker-reactnative/docs/usage.md`,
	mcp: `Install and set up the OpenReplay MCP server for me by following ${GH}mcp_app/docs/INSTALL.md`,
} as const;

export type AgentPromptKind = keyof typeof AGENT_PROMPTS;

interface AgentPromptUI {
	title: string;
	/** Intro for SDK pages: the agent installs a package into the user's project. */
	introInstall: string;
	/** Intro for the MCP page: the agent sets the server up for the user. */
	introSetup: string;
	copy: string;
	copied: string;
}

export const AGENT_PROMPT_UI: Record<string, AgentPromptUI> = {
	en: {
		title: 'Install with an AI agent',
		introInstall: 'Using an AI agent like Claude, Gemini or ChatGPT Codex? Copy this prompt to it:',
		introSetup: 'Want an AI agent like Claude, Gemini or ChatGPT Codex to set it up for you? Copy this prompt to it:',
		copy: 'Copy',
		copied: 'Copied',
	},
	de: {
		title: 'Mit einem KI-Agenten installieren',
		introInstall: 'Sie nutzen einen KI-Agenten wie Claude, Gemini oder ChatGPT Codex? Kopieren Sie ihm diesen Prompt:',
		introSetup: 'Soll ein KI-Agent wie Claude, Gemini oder ChatGPT Codex die Einrichtung übernehmen? Kopieren Sie ihm diesen Prompt:',
		copy: 'Kopieren',
		copied: 'Kopiert',
	},
	fr: {
		title: 'Installer avec un agent IA',
		introInstall: 'Vous utilisez un agent IA comme Claude, Gemini ou ChatGPT Codex ? Copiez-lui ce prompt :',
		introSetup: "Vous voulez qu'un agent IA comme Claude, Gemini ou ChatGPT Codex s'en charge ? Copiez-lui ce prompt :",
		copy: 'Copier',
		copied: 'Copié',
	},
	es: {
		title: 'Instalar con un agente de IA',
		introInstall: '¿Usas un agente de IA como Claude, Gemini o ChatGPT Codex? Cópiale este prompt:',
		introSetup: '¿Quieres que un agente de IA como Claude, Gemini o ChatGPT Codex lo configure por ti? Cópiale este prompt:',
		copy: 'Copiar',
		copied: 'Copiado',
	},
	it: {
		title: 'Installa con un agente IA',
		introInstall: 'Usi un agente IA come Claude, Gemini o ChatGPT Codex? Copiagli questo prompt:',
		introSetup: 'Vuoi che sia un agente IA come Claude, Gemini o ChatGPT Codex a configurarlo? Copiagli questo prompt:',
		copy: 'Copia',
		copied: 'Copiato',
	},
	pt: {
		title: 'Instalar com um agente de IA',
		introInstall: 'Usa um agente de IA como Claude, Gemini ou ChatGPT Codex? Copie este prompt para ele:',
		introSetup: 'Quer que um agente de IA como Claude, Gemini ou ChatGPT Codex faça a configuração? Copie este prompt para ele:',
		copy: 'Copiar',
		copied: 'Copiado',
	},
	ru: {
		title: 'Установка с помощью ИИ-агента',
		introInstall: 'Используете ИИ-агента, например Claude, Gemini или ChatGPT Codex? Скопируйте ему этот промпт:',
		introSetup: 'Хотите, чтобы ИИ-агент, например Claude, Gemini или ChatGPT Codex, всё настроил за вас? Скопируйте ему этот промпт:',
		copy: 'Копировать',
		copied: 'Скопировано',
	},
	zh: {
		title: '使用 AI 智能体安装',
		introInstall: '正在使用 Claude、Gemini 或 ChatGPT Codex 等 AI 智能体？将以下提示复制给它：',
		introSetup: '想让 Claude、Gemini 或 ChatGPT Codex 等 AI 智能体帮你完成设置？将以下提示复制给它：',
		copy: '复制',
		copied: '已复制',
	},
	ja: {
		title: 'AI エージェントでインストール',
		introInstall: 'Claude、Gemini、ChatGPT Codex などの AI エージェントをお使いですか？このプロンプトをコピーして渡してください：',
		introSetup: 'Claude、Gemini、ChatGPT Codex などの AI エージェントにセットアップを任せたい場合は、このプロンプトをコピーして渡してください：',
		copy: 'コピー',
		copied: 'コピーしました',
	},
	ko: {
		title: 'AI 에이전트로 설치하기',
		introInstall: 'Claude, Gemini, ChatGPT Codex 같은 AI 에이전트를 사용 중이신가요? 이 프롬프트를 복사해 전달하세요:',
		introSetup: 'Claude, Gemini, ChatGPT Codex 같은 AI 에이전트에게 설정을 맡기고 싶으신가요? 이 프롬프트를 복사해 전달하세요:',
		copy: '복사',
		copied: '복사됨',
	},
	'ar-ae': {
		title: 'التثبيت باستخدام وكيل ذكاء اصطناعي',
		introInstall: 'هل تستخدم وكيل ذكاء اصطناعي مثل Claude أو Gemini أو ChatGPT Codex؟ انسخ له هذه التعليمات:',
		introSetup: 'هل تريد أن يتولى وكيل ذكاء اصطناعي مثل Claude أو Gemini أو ChatGPT Codex الإعداد نيابةً عنك؟ انسخ له هذه التعليمات:',
		copy: 'نسخ',
		copied: 'تم النسخ',
	},
};

/** Which intro each prompt uses. */
export const AGENT_PROMPT_INTRO: Record<AgentPromptKind, 'introInstall' | 'introSetup'> = {
	tracker: 'introInstall',
	rn: 'introInstall',
	mcp: 'introSetup',
};
