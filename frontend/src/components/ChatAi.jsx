import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Lightbulb, ListChecks, Timer } from 'lucide-react';
import axiosClient from '../utils/axiosClient';

const suggestions = [
    { label: 'Give me a hint', Icon: Lightbulb, question: 'Give me a first hint without revealing the solution.' },
    { label: 'Walk through an example', Icon: ListChecks, question: 'Walk me through one example step by step.' },
    { label: 'Explain complexity', Icon: Timer, question: 'Explain the time and space complexity of an efficient approach.' }
];

function AssistantReply({ text }) {
    return text.split(/(?:^|\n)```/).map((part, index) => {
        if (index % 2 === 0) {
            return <div key={index} className="whitespace-pre-wrap [overflow-wrap:anywhere]">{part.split(/(\*\*[^*]+\*\*|`[^`\n]+`)/g).map((token, i) => {
                if (token.startsWith('**') && token.endsWith('**')) return <strong key={i}>{token.slice(2, -2)}</strong>;
                if (token.startsWith('`') && token.endsWith('`')) return <code key={i} className="rounded bg-base-300 px-1">{token.slice(1, -1)}</code>;
                return token;
            })}</div>;
        }
        const newline = part.indexOf('\n');
        return <pre key={index} className="my-3 overflow-x-auto rounded-xl bg-neutral p-4 text-sm text-neutral-content"><code>{newline < 0 ? part : part.slice(newline + 1)}</code></pre>;
    });
}

export default function ChatAi({ problem }) {
    const [messages, setMessages] = useState([]);
    const [draft, setDraft] = useState('');
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const listRef = useRef(null);

    useEffect(() => {
        const list = listRef.current;
        list.scrollTop = list.scrollHeight;
    }, [messages, pending, error]);

    async function sendMessage(message) {
        const text = message.trim();
        if (!text || pending) return;

        const conversation = [...messages, { role: 'user', parts: [{ text }] }];
        setMessages(conversation);
        setDraft('');
        setError('');
        setPending(true);
        try {
            const { data } = await axiosClient.post('/ai/chat', {
                messages: conversation,
                title: problem.title,
                description: problem.description,
                testCases: problem.visibleTestCases,
                startCode: problem.startCode
            });
            if (!data.message?.trim()) throw new Error('Empty reply');
            setMessages([...conversation, { role: 'model', parts: [{ text: data.message }] }]);
        } catch (err) {
            setMessages(messages);
            setDraft(text);
            setError(err.response?.status === 401 ? 'Sign in again to use ChatAI.'
                : err.response?.data?.message || 'Could not get a reply. Please try again.');
        } finally {
            setPending(false);
        }
    }

    return (
        <section aria-label="ChatAI" className="flex h-full min-h-0 flex-col bg-base-100">
            <header className="flex items-center gap-3 border-b border-base-300 px-4 py-3 sm:px-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-950 text-lime-200">
                    <Sparkles size={21} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                    <h2 className="font-semibold tracking-tight">ChatAI</h2>
                    <p className="truncate text-sm text-base-content/70" title={problem.title}>{problem.title}</p>
                </div>
            </header>

            <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                {!messages.length && !error && (
                    <div className="mx-auto flex min-h-full max-w-lg flex-col items-start justify-center py-3">
                        <h3 className="mb-4 text-xl font-semibold tracking-tight">Where would you like to start?</h3>
                        <div className="flex flex-wrap gap-2">
                            {suggestions.map(({ label, Icon, question }) => (
                                <button key={label} type="button" onClick={() => sendMessage(question)}
                                    className="flex items-center gap-2 rounded-xl border border-base-300 bg-base-200/50 px-3 py-2 text-left text-sm hover:bg-base-200">
                                    <Icon size={16} className="shrink-0" aria-hidden="true" />{label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                <div role="log" aria-label="Conversation" className="mx-auto max-w-2xl space-y-5">
                    {messages.map((msg, index) => (
                        msg.role === 'user'
                            ? <div key={index} className="ml-auto w-fit max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-emerald-950 px-4 py-2.5 text-emerald-50 [overflow-wrap:anywhere]">{msg.parts[0].text}</div>
                            : <div key={index} className="leading-relaxed">
                                <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Sparkles size={15} aria-hidden="true" />ChatAI</div>
                                <AssistantReply text={msg.parts[0].text} />
                            </div>
                    ))}
                    {pending && <p role="status" className="flex items-center gap-2 text-sm text-base-content/70"><span className="loading loading-dots loading-xs" />Thinking…</p>}
                    {error && <p role="alert" className="rounded-lg bg-error/10 p-3 text-sm text-base-content">{error}</p>}
                </div>
            </div>

            <form onSubmit={event => { event.preventDefault(); sendMessage(draft); }} className="border-t border-base-300 p-3 sm:p-4">
                <div className="flex items-end gap-2 rounded-2xl border border-base-300 bg-base-200/50 p-2 focus-within:border-emerald-500">
                    <textarea rows={2} aria-label="Question about this problem" placeholder="Ask about this problem…"
                        className="min-w-0 flex-1 resize-none bg-transparent px-2 py-1 outline-none" value={draft}
                        disabled={pending} onChange={event => setDraft(event.target.value)}
                        onKeyDown={event => {
                            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                event.preventDefault();
                                event.currentTarget.form.requestSubmit();
                            }
                        }} />
                    <button type="submit" aria-label="Send message" title="Send message"
                        className="btn btn-square rounded-xl border-0 bg-emerald-900 text-white hover:bg-emerald-800"
                        disabled={pending || !draft.trim()}><Send size={18} /></button>
                </div>
            </form>
        </section>
    );
}