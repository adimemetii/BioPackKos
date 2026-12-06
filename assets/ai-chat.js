// AI Chat Agent - provider-backed conversation.
        // The actual API call is made from the Netlify Function at /.netlify/functions/chat
        // (or via the /api/chat rewrite). The API key never leaves the server.

        const AI_CHAT_LABELS = {
            en: {
                assistantTitle: 'AI Assistant',
                assistantSubtitle: 'We Go We Shine',
                welcome: 'Hello! I am the BioPackKos AI assistant. How can I help you today?',
                inputPlaceholder: 'Type your message...',
                send: 'Send',
                clear: 'Clear conversation',
                close: 'Close',
                typing: 'Thinking...',
                emptyReply: "I don't have that information available. Please contact BioPackKos directly for accurate information.",
                networkError: "Sorry, the AI assistant could not answer right now. Please try again, or contact BioPackKos directly.",
                retry: 'Retry',
                suggestions: [
                    'What kinds of bags do you produce?',
                    'Can I customize the bag with my logo?',
                    'How can I place an order?',
                    'How can I contact you?',
                ],
            },
            sq: {
                assistantTitle: 'AI Assistant',
                assistantSubtitle: 'We Go We Shine',
                welcome: 'Përshëndetje! Unë jam asistenti AI i BioPackKos. Si mund t‘ju ndihmoj sot?',
                inputPlaceholder: 'Shkruani mesazhin tuaj...',
                send: 'Dërgo',
                clear: 'Fshi bisedën',
                close: 'Mbyll',
                typing: 'Po mendoj...',
                emptyReply: 'Nuk kam këtë informacion të disponueshme. Ju lutem kontaktoni BioPackKos drejtpërdrejt për informacion të saktë.',
                networkError: 'Ndjesë, asistenti AI nuk mundi të përgjigjet tani. Ju lutem provoni përsëri, ose kontaktoni BioPackKos drejtpërdrejt.',
                retry: 'Provo përsëri',
                suggestions: [
                    'Çfarë lloj qesesh prodhoni?',
                    'A mund ta personalizoj qesen me logon time?',
                    'Si mund të bëj një porosi?',
                    'Si mund t‘ju kontaktoj?',
                ],
            },
            de: {
                assistantTitle: 'AI-Assistent',
                assistantSubtitle: 'We Go We Shine',
                welcome: 'Hallo! Ich bin der BioPackKos KI-Assistent. Wie kann ich Ihnen heute helfen?',
                inputPlaceholder: 'Geben Sie Ihre Nachricht ein...',
                send: 'Senden',
                clear: 'Gespräch löschen',
                close: 'Schließen',
                typing: 'Denke nach...',
                emptyReply: 'Diese Information habe ich nicht. Bitte kontaktieren Sie BioPackKos direkt für genaue Auskunft.',
                networkError: 'Entschuldigung, der KI-Assistent kann gerade nicht antworten. Bitte versuchen Sie es erneut oder kontaktieren Sie BioPackKos direkt.',
                retry: 'Erneut versuchen',
                suggestions: [
                    'Welche Arten von Beuteln produzieren Sie?',
                    'Kann ich den Beutel mit meinem Logo personalisieren?',
                    'Wie kann ich eine Bestellung aufgeben?',
                    'Wie kann ich Sie kontaktieren?',
                ],
            },
            fr: {
                assistantTitle: 'Assistant IA',
                assistantSubtitle: 'We Go We Shine',
                welcome: 'Bonjour ! Je suis l‘assistant IA de BioPackKos. Comment puis-je vous aider aujourd‘hui ?',
                inputPlaceholder: 'Tapez votre message...',
                send: 'Envoyer',
                clear: 'Effacer la conversation',
                close: 'Fermer',
                typing: 'Réflexion...',
                emptyReply: "Je n‘ai pas cette information. Veuillez contacter BioPackKos directement pour une information précise.",
                networkError: "Désolé, l‘assistant IA ne peut pas répondre pour le moment. Veuillez réessayer ou contacter BioPackKos directement.",
                retry: 'Réessayer',
                suggestions: [
                    'Quels types de sacs produisez-vous ?',
                    'Puis-je personnaliser le sac avec mon logo ?',
                    'Comment passer une commande ?',
                    'Comment vous contacter ?',
                ],
            },
            it: {
                assistantTitle: 'Assistente IA',
                assistantSubtitle: 'We Go We Shine',
                welcome: 'Ciao! Sono l‘assistente IA di BioPackKos. Come posso aiutarti oggi?',
                inputPlaceholder: 'Scrivi il tuo messaggio...',
                send: 'Invia',
                clear: 'Cancella conversazione',
                close: 'Chiudi',
                typing: 'Sto pensando...',
                emptyReply: 'Non ho questa informazione. Contatta direttamente BioPackKos per informazioni accurate.',
                networkError: "L‘assistente IA non riesce a rispondere in questo momento. Riprova o contatta direttamente BioPackKos.",
                retry: 'Riprova',
                suggestions: [
                    'Che tipi di sacchetti producete?',
                    'Posso personalizzare il sacchetto con il mio logo?',
                    'Come posso effettuare un ordine?',
                    'Come posso contattarvi?',
                ],
            },
        };

        const orderedAIChatLabels = Object.fromEntries(
            supportedLanguages.map((language) => [language, AI_CHAT_LABELS[language]])
        );
        Object.keys(AI_CHAT_LABELS).forEach((language) => delete AI_CHAT_LABELS[language]);
        Object.assign(AI_CHAT_LABELS, orderedAIChatLabels);

        const AI_API_ENDPOINT = (() => {
            if (typeof window === 'undefined' || !window.location) return '/api/chat';

            const { hostname, port, origin, protocol } = window.location;
            const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1';

            // Live Server (usually :5500) does not execute Netlify Functions.
            // The local adapter listens on :8888 and keeps the production URL unchanged.
            if (protocol === 'file:' || (isLocalHost && port && port !== '8888')) {
                return 'http://127.0.0.1:8888/api/chat';
            }

            return origin + '/api/chat';
        })();
        const AI_REQUEST_TIMEOUT_MS = 30000;

        function aiLabels() {
            return AI_CHAT_LABELS[currentLang] || AI_CHAT_LABELS[supportedLanguages[0]];
        }

        function aiEscape(text) {
            return String(text || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function aiFormatTime(date) {
            try {
                return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            } catch (_) {
                const h = String(date.getHours()).padStart(2, '0');
                const m = String(date.getMinutes()).padStart(2, '0');
                return h + ':' + m;
            }
        }

        const AI_STATE = {
            open: false,
            history: [],
            busy: false,
            pendingRetry: null,
        };

        function aiIcon(name) {
            return `<svg class="icon icon-${name}" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
        }

        function aiRenderWelcome() {
            const messages = document.getElementById('ai-chat-messages');
            const labels = aiLabels();
            messages.innerHTML = '';
            appendAIMessage('bot', labels.welcome);
        }

        function aiScrollToLatest() {
            const messages = document.getElementById('ai-chat-messages');
            if (!messages) return;

            // Wait for the browser to calculate the new bubble height before scrolling.
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    messages.scrollTop = messages.scrollHeight;
                });
            });
        }

        function appendAIMessage(role, text, opts) {
            const messages = document.getElementById('ai-chat-messages');
            if (!messages) return null;

            const wrap = document.createElement('div');
            wrap.className = 'ai-message ai-' + role + '-message';

            const avatar = document.createElement('div');
            avatar.className = 'ai-message-avatar';
            avatar.innerHTML = role === 'user' ? aiIcon('user') : aiIcon('robot');

            const bubble = document.createElement('div');
            bubble.className = 'ai-message-content';

            const textEl = document.createElement('div');
            textEl.className = 'ai-message-text';
            textEl.textContent = text;

            const timeEl = document.createElement('span');
            timeEl.className = 'ai-message-time';
            timeEl.textContent = aiFormatTime(new Date());

            bubble.appendChild(textEl);
            bubble.appendChild(timeEl);
            wrap.appendChild(avatar);
            wrap.appendChild(bubble);

            if (opts && opts.error) {
                wrap.classList.add('ai-error');
                if (opts.retryText) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'ai-message-retry';
                    btn.textContent = opts.retryText;
                    btn.addEventListener('click', () => {
                        if (opts.onRetry) opts.onRetry();
                    });
                    bubble.appendChild(btn);
                }
            }

            messages.appendChild(wrap);
            aiScrollToLatest();
            return wrap;
        }

        function aiAppendTyping() {
            const messages = document.getElementById('ai-chat-messages');
            if (!messages) return null;
            const wrap = document.createElement('div');
            wrap.className = 'ai-message ai-bot-message ai-typing-message';
            const avatar = document.createElement('div');
            avatar.className = 'ai-message-avatar';
            avatar.innerHTML = aiIcon('robot');
            const bubble = document.createElement('div');
            bubble.className = 'ai-message-content';
            bubble.innerHTML = '<span class="ai-typing"><span></span><span></span><span></span></span>';
            wrap.appendChild(avatar);
            wrap.appendChild(bubble);
            messages.appendChild(wrap);
            aiScrollToLatest();
            return wrap;
        }

        function aiSetBusy(busy) {
            AI_STATE.busy = !!busy;
            const sendBtn = document.getElementById('ai-chat-send');
            const input = document.getElementById('ai-chat-input');
            if (sendBtn) {
                sendBtn.disabled = !!busy;
                const icon = sendBtn.querySelector('.icon');
                if (icon) {
                    const iconName = busy ? 'spinner' : 'paper-plane';
                    icon.className = `icon icon-${iconName}`;
                    icon.innerHTML = `<use href="#icon-${iconName}"></use>`;
                }
            }
            if (input) {
                input.disabled = !!busy;
            }
            const status = document.getElementById('ai-chat-status');
            if (status) status.textContent = busy ? aiLabels().typing : '';
        }

        function aiRenderSuggestions() {
            const wrap = document.getElementById('ai-chat-suggestions');
            if (!wrap) return;
            wrap.innerHTML = '';
            if (AI_STATE.history.length > 0) {
                wrap.setAttribute('hidden', '');
                return;
            }
            wrap.removeAttribute('hidden');
            const labels = aiLabels();
            if (!labels.suggestions || labels.suggestions.length === 0) return;
            labels.suggestions.forEach(function (q) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'ai-chat-suggestion';
                b.textContent = q;
                b.addEventListener('click', function () {
                    const input = document.getElementById('ai-chat-input');
                    if (input) {
                        input.value = q;
                        input.focus();
                    }
                    aiSendMessage();
                });
                wrap.appendChild(b);
            });
        }

        function aiHideSuggestions() {
            const wrap = document.getElementById('ai-chat-suggestions');
            if (!wrap) return;
            wrap.innerHTML = '';
            wrap.setAttribute('hidden', '');
        }

        async function aiSendMessage() {
            const input = document.getElementById('ai-chat-input');
            if (!input) return;
            const text = (input.value || '').trim();
            if (!text || AI_STATE.busy) return;

            const labels = aiLabels();
            appendAIMessage('user', text);
            AI_STATE.history.push({ role: 'user', content: text });
            aiHideSuggestions();
            input.value = '';
            input.style.height = 'auto';

            aiSetBusy(true);
            const typingEl = aiAppendTyping();

            try {
                const reply = await aiCallBackend(AI_STATE.history.slice());
                if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);

                const finalText = reply || labels.emptyReply;
                appendAIMessage('bot', finalText);
                AI_STATE.history.push({ role: 'assistant', content: finalText });

                // Keep the history bounded.
                const MAX = 20;
                if (AI_STATE.history.length > MAX) {
                    AI_STATE.history.splice(0, AI_STATE.history.length - MAX);
                }
            } catch (err) {
                if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
                const lastUser = AI_STATE.history[AI_STATE.history.length - 1];
                if (lastUser && lastUser.role === 'user') {
                    AI_STATE.history.pop();
                }
                appendAIMessage('bot', (err && err.userMessage) || labels.networkError, {
                    error: true,
                    retryText: labels.retry,
                    onRetry: function () {
                        const retryInput = document.getElementById('ai-chat-input');
                        if (!retryInput || AI_STATE.busy) return;
                        retryInput.value = text;
                        aiAutoResize();
                        aiSendMessage();
                    },
                });
            } finally {
                aiSetBusy(false);
                if (input) input.focus();
            }
        }

        async function aiCallBackend(history) {
            let response;
            let data = null;
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), AI_REQUEST_TIMEOUT_MS);

            try {
                response = await fetch(AI_API_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ language: currentLang, messages: history }),
                    signal: controller.signal,
                });
                try { data = await response.json(); } catch (_) { data = null; }

                if (!response.ok) {
                    const detail = data && data.error ? data.error : `HTTP ${response.status}`;
                    const e = new Error(`AI backend request failed: ${detail}`);
                    e.status = response.status;
                    e.code = data && data.code ? data.code : `HTTP_${response.status}`;
                    console.error('BioPackKos AI request failed', e);
                    e.userMessage = aiLabels().networkError;
                    throw e;
                }

                return (data && typeof data.reply === 'string') ? data.reply : '';
            } catch (err) {
                if (err && err.name === 'AbortError') {
                    console.error('BioPackKos AI request timed out after 30 seconds');
                } else if (!err || !err.status) {
                    console.error('BioPackKos AI request failed', err);
                }
                if (err && !err.userMessage) err.userMessage = aiLabels().networkError;
                throw err;
            } finally {
                clearTimeout(timeoutId);
            }
        }

        function aiIsMobileViewport() {
            return typeof window !== 'undefined'
                && window.matchMedia
                && window.matchMedia('(max-width: 600px)').matches;
        }

        function aiSyncMobileViewport() {
            const container = document.getElementById('ai-chat-container');
            if (!container || typeof window === 'undefined') return;

            if (!AI_STATE.open || !aiIsMobileViewport()) {
                container.style.removeProperty('--ai-visual-height');
                document.documentElement.classList.remove('ai-chat-lock');
                if (document.body) document.body.classList.remove('ai-chat-lock');
                return;
            }

            const viewport = window.visualViewport;
            if (viewport) {
                container.style.setProperty('--ai-visual-height', `${Math.round(viewport.height)}px`);
            }
        }

        function aiOpen(open) {
            const widget = document.getElementById('ai-chat-widget');
            const container = document.getElementById('ai-chat-container');
            const toggle = document.getElementById('ai-chat-toggle');
            if (!widget || !container || !toggle) return;
            AI_STATE.open = !!open;
            if (AI_STATE.open) {
                widget.classList.add('is-open');
                container.classList.add('active');
                container.removeAttribute('hidden');
                container.setAttribute('aria-hidden', 'false');
                toggle.setAttribute('aria-expanded', 'true');
                toggle.setAttribute('aria-label', 'Close AI Assistant');
                if (aiIsMobileViewport()) {
                    document.documentElement.classList.add('ai-chat-lock');
                    document.body.classList.add('ai-chat-lock');
                }
                requestAnimationFrame(aiSyncMobileViewport);
                const input = document.getElementById('ai-chat-input');
                if (input) setTimeout(function () { input.focus(); }, 50);
            } else {
                widget.classList.remove('is-open');
                container.classList.remove('active');
                if (document.activeElement && container.contains(document.activeElement)) {
                    toggle.focus();
                }
                container.setAttribute('aria-hidden', 'true');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Open AI Assistant');
                container.style.removeProperty('--ai-visual-height');
                document.documentElement.classList.remove('ai-chat-lock');
                document.body.classList.remove('ai-chat-lock');
            }
        }

        function aiClearConversation() {
            AI_STATE.history = [];
            aiRenderWelcome();
            aiRenderSuggestions();
        }

        function aiAutoResize() {
            const input = document.getElementById('ai-chat-input');
            if (!input) return;
            input.style.height = 'auto';
            const max = 140;
            const next = Math.min(input.scrollHeight, max);
            input.style.height = next + 'px';
        }

        // Legacy shim (the old static AI widget called this; the new widget
        // reacts directly to language changes via aiLabels()/aiRenderWelcome()).
        function updateAIChatLanguage() { /* no-op */ }

        function initAIChat() {
            const toggle = document.getElementById('ai-chat-toggle');
            const container = document.getElementById('ai-chat-container');
            const closeBtn = document.getElementById('ai-chat-close');
            const clearBtn = document.getElementById('ai-chat-clear');
            const sendBtn = document.getElementById('ai-chat-send');
            const input = document.getElementById('ai-chat-input');
            if (!toggle || !container || !closeBtn || !sendBtn || !input) return;

            aiRenderWelcome();
            aiRenderSuggestions();

            toggle.addEventListener('click', function () {
                aiOpen(!AI_STATE.open);
            });
            closeBtn.addEventListener('click', function () {
                aiOpen(false);
            });
            if (clearBtn) {
                clearBtn.addEventListener('click', function () {
                    aiClearConversation();
                });
            }

            sendBtn.addEventListener('click', function () {
                aiSendMessage();
            });

            input.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
                    e.preventDefault();
                    aiSendMessage();
                }
            });
            input.addEventListener('input', aiAutoResize);

            window.addEventListener('resize', aiSyncMobileViewport, { passive: true });
            window.addEventListener('orientationchange', aiSyncMobileViewport, { passive: true });
            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', aiSyncMobileViewport, { passive: true });
                window.visualViewport.addEventListener('scroll', aiSyncMobileViewport, { passive: true });
            }
        }

        // Initialize AI Chat when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initAIChat);
        } else {
            initAIChat();
        }
        window.__biopackAIReady = true;


        // Modal functions for catalog
        function openModal(imageSrc, number) {
            const modal = document.getElementById('catalogModal');
            const modalImage = document.getElementById('modalImage');
            const catalogText = currentLang === 'sq' ? 'Katalog' : 'Catalog';
            modalImage.src = imageSrc;
            modalImage.alt = `${catalogText} ${number}`;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            const modal = document.getElementById('catalogModal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close modal on ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });

        // Close modal when clicking outside
        document.getElementById('catalogModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
