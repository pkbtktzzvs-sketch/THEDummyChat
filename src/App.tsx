import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Copy, 
  Check, 
  Download, 
  Smartphone, 
  Code2, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

const KOTLIN_CODE = `package com.example.dummychat

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

// 1. Message data class to track sender (user vs app)
data class Message(
    val id: Long = System.currentTimeMillis() + (0..1000).random(),
    val text: String,
    val isUser: Boolean
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    ChatScreen()
                }
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ChatScreen() {
    // 2. Chat state managed using an immutable list
    var messages by remember {
        mutableStateOf<List<Message>>(
            listOf(
                Message(text = "Hello! Send a message to start chatting.", isUser = false)
            )
        )
    }
    var inputText by remember { mutableStateOf("") }
    val coroutineScope = rememberCoroutineScope()
    val listState = rememberLazyListState()

    // Random hardcoded replies
    val hardcodedReplies = remember {
        listOf(
            "That's interesting! Tell me more.",
            "I see what you mean.",
            "Thanks for sharing that with me!",
            "Got it! Let's keep the conversation going.",
            "Fascinating! What do you think about that?",
            "I'm just a dummy bot, but I completely agree!",
            "Sounds like a plan to me.",
            "Could you elaborate on that?"
        )
    }

    // Auto-scroll to bottom on new message
    LaunchedEffect(messages.size) {
        if (messages.isNotEmpty()) {
            listState.animateScrollToItem(messages.size - 1)
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Dummy Chat") },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.primaryContainer,
                    titleContentColor = MaterialTheme.colorScheme.onPrimaryContainer
                )
            )
        },
        bottomBar = {
            // Bottom text input with send button
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .imePadding()
                    .padding(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    modifier = Modifier.weight(1f),
                    placeholder = { Text("Type a message...") },
                    shape = RoundedCornerShape(24.dp),
                    singleLine = true
                )
                Spacer(modifier = Modifier.width(8.dp))
                IconButton(
                    onClick = {
                        val trimmed = inputText.trim()
                        if (trimmed.isNotEmpty()) {
                            val userMsg = Message(text = trimmed, isUser = true)
                            // Update state immutably
                            messages = messages + userMsg
                            inputText = ""

                            // 1-second delay coroutine for automatic reply
                            coroutineScope.launch {
                                delay(1000L)
                                val randomReply = hardcodedReplies.random()
                                val appMsg = Message(text = randomReply, isUser = false)
                                messages = messages + appMsg
                            }
                        }
                    },
                    enabled = inputText.isNotBlank()
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.Send,
                        contentDescription = "Send",
                        tint = if (inputText.isNotBlank()) {
                            MaterialTheme.colorScheme.primary
                        } else {
                            MaterialTheme.colorScheme.onSurface.copy(alpha = 0.38f)
                        }
                    )
                }
            }
        }
    ) { innerPadding ->
        // LazyColumn for message history
        LazyColumn(
            state = listState,
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            items(messages, key = { it.id }) { message ->
                MessageBubble(message = message)
            }
        }
    }
}

@Composable
fun MessageBubble(message: Message) {
    // User message aligned right; App message aligned left
    Box(
        modifier = Modifier.fillMaxWidth(),
        contentAlignment = if (message.isUser) Alignment.CenterEnd else Alignment.CenterStart
    ) {
        Box(
            modifier = Modifier
                .widthIn(max = 280.dp)
                .clip(
                    RoundedCornerShape(
                        topStart = 16.dp,
                        topEnd = 16.dp,
                        bottomStart = if (message.isUser) 16.dp else 4.dp,
                        bottomEnd = if (message.isUser) 4.dp else 16.dp
                    )
                )
                .background(
                    if (message.isUser) MaterialTheme.colorScheme.primary
                    else MaterialTheme.colorScheme.surfaceVariant
                )
                .padding(horizontal = 14.dp, vertical = 10.dp)
        ) {
            Text(
                text = message.text,
                color = if (message.isUser) MaterialTheme.colorScheme.onPrimary
                else MaterialTheme.colorScheme.onSurfaceVariant,
                style = MaterialTheme.typography.bodyLarge
            )
        }
    }
}`;

const HARDCODED_REPLIES = [
  "That's interesting! Tell me more.",
  "I see what you mean.",
  "Thanks for sharing that with me!",
  "Got it! Let's keep the conversation going.",
  "Fascinating! What do you think about that?",
  "I'm just a dummy bot, but I completely agree!",
  "Sounds like a plan to me.",
  "Could you elaborate on that?"
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! Send a message to start chatting.",
      isUser: false,
      timestamp: "10:00 AM"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'simulator' | 'code'>('simulator');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isTyping) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage: Message = {
      id: Date.now(),
      text: trimmed,
      isUser: true,
      timestamp: timeStr
    };

    // Immutable update
    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // 1-second delay for reply
    setTimeout(() => {
      const reply = HARDCODED_REPLIES[Math.floor(Math.random() * HARDCODED_REPLIES.length)];
      const botMessage: Message = {
        id: Date.now() + 1,
        text: reply,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(KOTLIN_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadCode = () => {
    const blob = new Blob([KOTLIN_CODE], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MainActivity.kt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! Send a message to start chatting.",
        isUser: false,
        timestamp: "10:00 AM"
      }
    ]);
    setIsTyping(false);
    setInputText("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg">
              K
            </div>
            <div>
              <h1 className="font-semibold text-slate-100 text-sm tracking-tight flex items-center gap-2">
                Kotlin Jetpack Compose
                <span className="text-xs text-indigo-400 font-normal border border-indigo-500/30 px-1.5 py-0.5 rounded">
                  Material 3
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Dummy Chat Architecture · MainActivity.kt
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-0.5 rounded-lg border border-slate-700 flex items-center text-xs">
              <button
                onClick={() => setActiveTab('simulator')}
                className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-all ${
                  activeTab === 'simulator'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Live Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-all ${
                  activeTab === 'code'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Kotlin Code
              </button>
            </div>

            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Copy Kotlin Code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy .kt'}
            </button>

            <button
              onClick={handleDownloadCode}
              className="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-1.5 transition-colors font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive Phone Simulator */}
        <section className={`lg:col-span-6 flex flex-col items-center justify-center ${activeTab === 'code' ? 'hidden lg:flex' : ''}`}>
          <div className="w-full max-w-[390px] flex flex-col items-center">
            {/* Phone Bezel */}
            <div className="w-full bg-slate-900 border-4 border-slate-700/80 rounded-[44px] shadow-2xl overflow-hidden flex flex-col h-[700px] relative">
              {/* Dynamic Island / Notch */}
              <div className="w-full bg-slate-900 pt-3 pb-2 px-6 flex items-center justify-between text-[11px] text-slate-400 font-mono select-none">
                <span>9:41</span>
                <div className="h-4 w-20 bg-slate-950 rounded-full mx-auto" />
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span>5G</span>
                  <div className="w-4 h-2 border border-slate-400 rounded-xs p-0.5">
                    <div className="w-full h-full bg-slate-400 rounded-2xs" />
                  </div>
                </div>
              </div>

              {/* Compose Scaffold */}
              <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 overflow-hidden relative">
                {/* Compose Material 3 TopAppBar */}
                <div className="bg-[#e8def8] text-[#1d192b] px-4 py-3 shadow-sm flex items-center justify-between border-b border-purple-200/40">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#6750a4] text-white flex items-center justify-center text-xs font-bold">
                      DC
                    </div>
                    <div>
                      <h2 className="text-base font-semibold leading-tight text-[#1d192b]">
                        Dummy Chat
                      </h2>
                      <span className="text-[10px] text-purple-900/70 font-medium">
                        Material 3 Scaffold
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={resetChat}
                    className="p-1.5 text-purple-900 hover:bg-purple-200/50 rounded-full transition-colors"
                    title="Reset chat"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Compose LazyColumn */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fdf8fd]/5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.isUser ? 'items-end' : 'items-start'
                      } transition-all duration-200`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          msg.isUser
                            ? 'bg-[#6750a4] text-white rounded-br-xs shadow-md'
                            : 'bg-[#e7e0ec] text-[#49454f] rounded-bl-xs shadow-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 px-1">
                        {msg.isUser ? 'You' : 'Dummy Bot'} · {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {/* 1-second delay typing simulation */}
                  {isTyping && (
                    <div className="flex flex-col items-start animate-fade-in">
                      <div className="bg-[#e7e0ec] text-[#49454f] rounded-2xl rounded-bl-xs px-4 py-3 flex items-center gap-1.5 shadow-xs">
                        <span className="w-1.5 h-1.5 bg-[#6750a4] rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-[#6750a4] rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-[#6750a4] rounded-full animate-bounce" />
                      </div>
                      <span className="text-[10px] text-indigo-400 mt-1 px-1 font-mono">
                        delay(1000L)...
                      </span>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Compose BottomBar: OutlinedTextField + IconButton */}
                <div className="p-3 bg-slate-900 border-t border-slate-800">
                  <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#6750a4] transition-all"
                    />
                    <button
                      type="submit"
                      disabled={!inputText.trim() || isTyping}
                      className={`p-2.5 rounded-full transition-all flex items-center justify-center ${
                        inputText.trim() && !isTyping
                          ? 'bg-[#6750a4] text-white hover:bg-[#574191] shadow-md active:scale-95'
                          : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                      }`}
                      title="Send message"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Android Navigation Bar indicator */}
                <div className="bg-slate-900 pb-2 pt-1 flex justify-center">
                  <div className="w-32 h-1 bg-slate-700 rounded-full" />
                </div>
              </div>
            </div>

            {/* Quick Helper under Phone */}
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Simulates 1-second coroutine delay & random hardcoded replies.</span>
            </div>
          </div>
        </section>

        {/* Right Side: Code Viewer & Architecture Spec */}
        <section className={`lg:col-span-6 flex flex-col gap-4 ${activeTab === 'simulator' ? 'hidden lg:flex' : ''}`}>
          {/* Spec Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              Compose Architecture Specifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-indigo-400 block mb-1">State Management</span>
                <p className="text-slate-400">
                  <code className="text-slate-300">mutableStateOf&lt;List&lt;Message&gt;&gt;</code> with immutable list concatenation (<code className="text-slate-300">messages + newMsg</code>).
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-indigo-400 block mb-1">Material 3 Theming</span>
                <p className="text-slate-400">
                  Uses <code className="text-slate-300">primary</code> & <code className="text-slate-300">surfaceVariant</code> containers with corresponding on-colors.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-indigo-400 block mb-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  1-Second Delay Reply
                </span>
                <p className="text-slate-400">
                  <code className="text-slate-300">coroutineScope.launch &#123; delay(1000L); ... &#125;</code> picking random reply without external APIs.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-indigo-400 block mb-1 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Alignment Logic
                </span>
                <p className="text-slate-400">
                  User message aligned to <code className="text-slate-300">CenterEnd</code> (right); App reply aligned to <code className="text-slate-300">CenterStart</code> (left).
                </p>
              </div>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col">
            <div className="px-4 py-2.5 bg-slate-800/70 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="font-mono text-slate-300 font-medium">MainActivity.kt</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied to Clipboard' : 'Copy Code'}
              </button>
            </div>

            <div className="p-4 bg-slate-950 text-xs font-mono text-slate-300 overflow-x-auto max-h-[500px] overflow-y-auto leading-relaxed selection:bg-indigo-900 selection:text-white">
              <pre>{KOTLIN_CODE}</pre>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
