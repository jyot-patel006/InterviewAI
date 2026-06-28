import React, { useEffect, useRef, useState, useCallback } from 'react';
import Vapi from '@vapi-ai/web';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router';
import { saveVoiceAssistantHistory, getVoiceAssistantHistory } from '../services/voice.api';
import '../style/voice-assistant.scss';

const PUBLIC_KEY = '44204677-cdf2-4646-b474-c468a5e85ac0';
const ASSISTANT_ID = '0ccc457f-31ac-4d44-91f6-b0af7943f809';

const VoiceAssistantPage = () => {
    const [isCalling, setIsCalling] = useState(false);
    const [connecting, setConnecting] = useState(false);
    const [volume, setVolume] = useState(0);
    const [transcript, setTranscript] = useState([]);
    const [history, setHistory] = useState([]);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState(null);
    const [apiError, setApiError] = useState(null);

    // Refs that are safe to read inside Vapi event callbacks (no stale closures)
    const vapiRef = useRef(null);
    const transcriptRef = useRef([]);
    const sessionStartRef = useRef(null);

    const navigate = useNavigate();
    const transcriptEndRef = useRef(null);

    // ─── Fetch history from backend ───────────────────────────────────────────
    const fetchHistory = useCallback(async () => {
        try {
            setApiError(null);
            const data = await getVoiceAssistantHistory();
            setHistory(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('fetchHistory error:', err);
            setApiError('Could not load history. Are you logged in?');
        }
    }, []);

    // ─── Vapi lifecycle – init ONCE ───────────────────────────────────────────
    useEffect(() => {
        fetchHistory();

        const vapi = new Vapi(PUBLIC_KEY);
        vapiRef.current = vapi;

        vapi.on('call-start', () => {
            console.log('[Vapi] call-start');
            setIsCalling(true);
            setConnecting(false);
            sessionStartRef.current = new Date();
            transcriptRef.current = [];
            setTranscript([]);
        });

        vapi.on('call-end', async () => {
            console.log('[Vapi] call-end, transcript:', transcriptRef.current);
            setIsCalling(false);
            setConnecting(false);
            setVolume(0);

            const endedAt = new Date();
            const startedAt = sessionStartRef.current || endedAt;
            const durationSeconds = Math.round((endedAt - startedAt) / 1000);

            const messages = transcriptRef.current.map(m => ({
                role: m.role === 'user' ? 'user' : 'ai',   // normalise to enum
                text: m.text,
            }));

            console.log('[Vapi] saving', messages.length, 'messages');

            if (messages.length > 0) {
                try {
                    await saveVoiceAssistantHistory({ messages, startedAt, endedAt, durationSeconds });
                    console.log('[Vapi] saved successfully');
                } catch (err) {
                    console.error('[Vapi] save failed:', err?.response?.data || err.message);
                }
                await fetchHistory();
            }

            transcriptRef.current = [];
            sessionStartRef.current = null;
            setTranscript([]);
        });

        vapi.on('volume-level', (v) => setVolume(v));

        // Real transcript messages from Vapi
        vapi.on('message', (msg) => {
            console.log('[Vapi] message:', msg.type, msg);
            if (msg.type === 'transcript' && msg.transcriptType === 'final') {
                const entry = { role: msg.role, text: msg.transcript };
                transcriptRef.current = [...transcriptRef.current, entry];
                setTranscript(prev => [...prev, entry]);
            }
        });

        vapi.on('error', (e) => {
            console.error('[Vapi] error:', e);
            setConnecting(false);
        });

        return () => {
            vapi.stop();
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // ─── Auto-scroll transcript ───────────────────────────────────────────────
    useEffect(() => {
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [transcript]);

    // ─── Call toggle ──────────────────────────────────────────────────────────
    const toggleCall = () => {
        if (isCalling) {
            vapiRef.current.stop();
        } else {
            setConnecting(true);
            vapiRef.current.start(ASSISTANT_ID);
        }
    };

    // ─── Helpers ──────────────────────────────────────────────────────────────
    const formatDate = (d) => {
        const dt = new Date(d);
        return dt.toLocaleDateString() + ' ' + dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <div className="voice-assistant-page">
            <Navbar />
            <div className="voice-assistant-page__bg" />

            <main className="voice-assistant-page__content">

                {/* ── Centre Card ── */}
                <div className="assistant-container">

                    {/* Orb visualiser */}
                    <div className="visualizer-stage">
                        <div className={`status-badge${isCalling ? ' status-badge--active' : ''}`}>
                            {connecting ? 'Connecting…' : isCalling ? 'Live' : 'AI Ready'}
                        </div>

                        <div className="vapi-orb-wrap">
                            <div className="vapi-orb" style={{
                                transform: `scale(${1 + volume * 2})`,
                                opacity: isCalling ? 0.7 + volume : 0.4,
                                background: isCalling
                                    ? 'radial-gradient(circle, #ff2d78 0%, transparent 70%)'
                                    : 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                            }} />
                            <div className="vapi-orb vapi-orb--outer" style={{
                                transform: `scale(${1 + volume * 4})`,
                                opacity: isCalling ? 0.2 + volume : 0.1,
                            }} />
                        </div>
                    </div>

                    {/* Interface Card */}
                    <div className="interface-card">
                        <h1>Practice with AI</h1>
                        <p>Build your confidence with real-time feedback and immersive AI interaction.</p>

                        {apiError && (
                            <div style={{ color: '#ff4d4d', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
                                ⚠️ {apiError}
                            </div>
                        )}

                        <div className="cta-area">
                            {/* Start / Stop button */}
                            <button
                                className={`control-btn${isCalling ? ' control-btn--stop' : ' control-btn--start'}`}
                                onClick={toggleCall}
                                disabled={connecting}
                            >
                                {connecting ? (
                                    <div className="voice-loader">
                                        <span /><span /><span />
                                    </div>
                                ) : isCalling ? (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <rect x="6" y="6" width="12" height="12" rx="2" />
                                        </svg>
                                        End Session
                                    </>
                                ) : (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                                            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                                        </svg>
                                        Start Interview
                                    </>
                                )}
                            </button>

                            {/* Live transcript */}
                            {isCalling && (
                                <div className="transcript-view">
                                    {transcript.length === 0 ? (
                                        <p style={{ color: '#555', textAlign: 'center', margin: 0 }}>
                                            🎙 Listening… start speaking!
                                        </p>
                                    ) : (
                                        transcript.map((m, i) => (
                                            <div key={i} className={`message message--${m.role === 'user' ? 'user' : 'ai'}`}>
                                                <strong>{m.role === 'user' ? 'You: ' : 'AI: '}</strong>
                                                {m.text}
                                            </div>
                                        ))
                                    )}
                                    <div ref={transcriptEndRef} />
                                </div>
                            )}

                            <div
                                onClick={() => navigate('/')}
                                style={{ cursor: 'pointer', color: '#8b949e', fontSize: '0.9rem', fontWeight: 500, marginTop: '1rem' }}
                            >
                                ← Back to Home
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Floating History Toggle ── */}
                <div
                    className="history-toggle"
                    onClick={() => setIsHistoryOpen(v => !v)}
                    title={isHistoryOpen ? 'Close History' : 'View Session History'}
                >
                    {isHistoryOpen ? (
                        /* X icon */
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        /* Clock icon */
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                </div>

                {/* ── History Drawer ── */}
                <aside className={`history-drawer${isHistoryOpen ? ' history-drawer--open' : ''}`}>
                    <div className="drawer-header">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Past Sessions
                        </h3>
                        <button className="close-drawer" onClick={() => setIsHistoryOpen(false)}>&times;</button>
                    </div>

                    <div className="history-list">
                        {history.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#555', fontSize: '0.9rem' }}>
                                No sessions saved yet.<br />Complete an interview to see history here.
                            </div>
                        ) : (
                            history.map((item, idx) => (
                                <div
                                    key={item._id || idx}
                                    className="history-item"
                                    onClick={() => { setSelectedSession(item); setIsHistoryOpen(false); }}
                                >
                                    <div className="item-date">{formatDate(item.createdAt)}</div>
                                    <div className="item-preview">
                                        {item.messages?.length > 0
                                            ? item.messages[item.messages.length - 1].text
                                            : 'No messages'}
                                    </div>
                                    <div className="item-footer">
                                        <span>{item.durationSeconds}s · {item.messages?.length || 0} msgs</span>
                                        <span className="view-link">View →</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </aside>

                {/* ── Session Detail Modal ── */}
                {selectedSession && (
                    <div className="session-detail-overlay" onClick={() => setSelectedSession(null)}>
                        <div className="session-detail-card" onClick={e => e.stopPropagation()}>
                            <div className="session-detail-header">
                                <div>
                                    <h2>Conversation History</h2>
                                    <span>{formatDate(selectedSession.createdAt)}</span>
                                </div>
                                <button className="close-btn" onClick={() => setSelectedSession(null)}>&times;</button>
                            </div>
                            <div className="session-detail-body">
                                <div className="stats-row">
                                    <div className="stat-item">
                                        <div className="stat-label">Duration</div>
                                        <div className="stat-value">{selectedSession.durationSeconds}s</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-label">Messages</div>
                                        <div className="stat-value">{selectedSession.messages?.length || 0}</div>
                                    </div>
                                </div>
                                <div className="full-transcript">
                                    {selectedSession.messages?.map((m, i) => (
                                        <div key={i} className={`chat-bubble chat-bubble--${m.role}`}>
                                            <div className="bubble-role">{m.role === 'user' ? 'You' : 'AI Interviewer'}</div>
                                            <div className="bubble-text">{m.text}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default VoiceAssistantPage;
