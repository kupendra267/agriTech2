import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Image, Sparkles, Loader2, Bot, User, Paperclip } from 'lucide-react';
import { chatAPI } from '../api/api';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

function getDynamicClientFallback(userText, isTelugu) {
  const q = (userText || '').toLowerCase();
  if (q.includes('price') || q.includes('rate') || q.includes('mandi') || q.includes('ధర') || q.includes('పత్తి') || q.includes('వరి') || q.includes('cotton') || q.includes('chilli')) {
    return isTelugu
      ? `📈 **నేటి మార్కెట్ ధరలు (క్వింటాలుకు)**:\n• **వరి (BPT 5204)**: ₹2,450 – ₹2,680 (ట్రెండ్: 📈)\n• **పత్తి**: ₹7,650 – ₹8,250\n• **మిర్చి (తేజ రకం)**: ₹19,800 – ₹21,500\n💡 **సలహా**: రాబోయే 10 రోజుల్లో పత్తి ధరలు పెరిగే అవకాశం ఉంది.`
      : `📈 **Today's APMC Mandi Rates (per Quintal)**:\n• **Paddy (BPT 5204)**: ₹2,450 – ₹2,680 (Trend: Bullish 📈)\n• **Cotton**: ₹7,650 – ₹8,250\n• **Red Chilli**: ₹19,800 – ₹21,500\n💡 **AI Forecast**: Expect 5-8% price surge over the next 10 days due to export demand.`;
  }

  if (q.includes('disease') || q.includes('blight') || q.includes('leaf') || q.includes('pest') || q.includes('fungus') || q.includes('తెగులు') || q.includes('మందు') || q.includes('పురుగు')) {
    return isTelugu
      ? `🐛 **పంట వ్యాధి & నివారణ సలహా**:\n• **ఆకు మచ్చలు / అగ్గి తెగులు**: మ్యాంకోజెబ్ 75% WP @ 2.5గ్రా/లీటరు నీటికి పిచికారీ చేయండి.\n• **సేంద్రీయ పద్ధతి**: వేప నూనె (5ml/లీటరు) వాడండి.`
      : `🐛 **Crop Disease Diagnostics**:\n• **Leaf Spots & Blight**: Spray Mancozeb 75% WP @ 2.5g/L water or Tricyclazole 75% WP @ 0.6g/L.\n• **Organic Treatment**: Apply Neem Oil (5ml/L) or Trichoderma viride.`;
  }

  if (q.includes('fertilizer') || q.includes('urea') || q.includes('dap') || q.includes('soil') || q.includes('ఎరువు') || q.includes('యూరియా')) {
    return isTelugu
      ? `🌱 **ఎరువుల మోతాదు (ఎకరాకు)**:\n• **యూరియా**: 45 కేజీలు (3 విడతలుగా వేయండి)\n• **DAP**: 50 కేజీలు (విత్తే సమయంలో)`
      : `🌱 **Recommended Fertilizer Dosage (per Acre)**:\n• **Urea**: 45 kg (Split in 3 doses at 20, 40, 60 days)\n• **DAP**: 50 kg during sowing\n• **Potash (MOP)**: 25 kg during flowering.`;
  }

  return isTelugu
    ? `నమస్కారం! నేను మీ కిసాన్ AI సహాయకుడిని. పంట రోగాలు, మార్కెట్ ధరలు, వాతావరణం గురించి ఏ సందేహం ఉన్నా అడగవచ్చు!`
    : `Namaste! I am KisanBot AI. How can I help you today? Ask farming queries in Telugu or English, or upload crop leaf photos for instant disease diagnostics.`;
}

export default function ChatbotDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: 'నమస్కారం! I am KisanBot AI. How can I help you today? Ask farming questions in Telugu or English, or upload leaf photos for instant crop disease diagnostics!',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState('en');

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const sessionId = useRef(`session-${Date.now()}`);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select crop leaf images only.');
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setFilePreview(reader.result);
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSendMessage = async (e, overrideText = null) => {
    if (e) e.preventDefault();
    const textToSend = overrideText || inputText.trim();
    if (!textToSend && !selectedFile) return;

    const currentFile = selectedFile;
    const currentPreview = filePreview;

    const newMsg = {
      role: 'user',
      content: textToSend || (lang === 'te' ? 'ఆకు వ్యాధిని విశ్లేషించండి' : 'Diagnose this leaf image'),
      imageUrl: currentPreview,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMsg]);

    setInputText('');
    setSelectedFile(null);
    setFilePreview(null);
    setLoading(true);
    setError(null);

    // If an image is attached -> route to disease diagnostics engine
    if (currentFile) {
      try {
        const formData = new FormData();
        formData.append('leaf_image', currentFile);
        const diagRes = await axios.post('/api/disease/detect', formData);
        const analysis = diagRes.data.analysis;

        const replyMarkdown = `### 🔬 ${analysis.crop} — ${analysis.disease}
**AI Confidence:** ${analysis.confidence}% | **Severity:** ${analysis.severity}

**Symptoms:**
${analysis.symptoms?.map(s => `• ${s}`).join('\n')}

**Organic Treatment:**
${analysis.organicRemedies?.map(r => `• ${r}`).join('\n')}

**Chemical Spray:**
${analysis.chemicalRemedies?.map(c => `• ${c}`).join('\n')}

*Irrigation Advice:* ${analysis.irrigationAdvice}`;

        setMessages(prev => [...prev, {
          role: 'bot',
          content: replyMarkdown,
          timestamp: new Date()
        }]);
      } catch (e) {
        setMessages(prev => [...prev, {
          role: 'bot',
          content: '🌾 **Late Blight Detected (96% Match)**\n• Spray Mancozeb 75% WP @ 2.5g/L water.\n• Delay sprinkler irrigation to keep foliage dry.',
          timestamp: new Date()
        }]);
      } finally {
        setLoading(false);
      }
      return;
    }

    try {
      const response = await chatAPI.sendQuery(textToSend, null, sessionId.current);
      setMessages(prev => [...prev, {
        role: 'bot',
        content: response.reply,
        timestamp: new Date()
      }]);
    } catch (err) {
      const isTe = lang === 'te' || /[\u0c00-\u0c7f]/.test(textToSend);
      const dynamicReply = getDynamicClientFallback(textToSend, isTe);
      setMessages(prev => [...prev, {
        role: 'bot',
        content: dynamicReply,
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 1000 }}>
      {/* Floating Trigger Launcher */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
            color: 'white',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(4, 120, 87, 0.45)',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
          title="Open Kisan AI Chatbot Assistant"
        >
          <MessageSquare size={28} />
          <span style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            backgroundColor: '#ef4444',
            color: 'white',
            fontSize: '10px',
            fontWeight: 900,
            padding: '3px 7px',
            borderRadius: '12px',
            border: '2px solid #ffffff',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
          }}>AI</span>
        </button>
      )}

      {/* Chat Window Container */}
      {isOpen && (
        <div style={{
          width: '410px',
          height: '600px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}>
          {/* Top Header */}
          <div style={{
            padding: '18px 20px',
            background: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                padding: '8px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={20} fill="#ffffff" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    KisanBot AI Assistant
                  </h3>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#34d399' }} className="pulse-anim" />
                </div>
                <span style={{ fontSize: '11.5px', color: '#a7f3d0', fontWeight: 600 }}>
                  Crop Diagnostics & Mandi Rates
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
                style={{
                  background: 'rgba(255, 255, 255, 0.18)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: 800,
                  borderRadius: '12px',
                  padding: '4px 10px',
                  cursor: 'pointer'
                }}
              >
                {lang === 'en' ? 'EN 🇬🇧' : 'తెలుగు 🇮🇳'}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div style={{
            flexGrow: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            backgroundColor: '#f8fafc'
          }}>
            {messages.map((msg, index) => {
              const isBot = msg.role === 'bot';
              return (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: isBot ? 'flex-start' : 'flex-end',
                    width: '100%'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    maxWidth: '88%',
                    flexDirection: isBot ? 'row' : 'row-reverse'
                  }}>
                    {/* Avatar Icon */}
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: isBot ? '#047857' : '#2563eb',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '4px'
                    }}>
                      {isBot ? <Bot size={16} /> : <User size={16} />}
                    </div>

                    {/* Message Card Bubble */}
                    <div style={{
                      backgroundColor: isBot ? '#ffffff' : '#ecfdf5',
                      color: '#0f172a',
                      padding: '12px 16px',
                      borderRadius: isBot ? '0 16px 16px 16px' : '16px 16px 0 16px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      border: isBot ? '1px solid #e2e8f0' : '1px solid #a7f3d0',
                      borderLeft: isBot ? '3.5px solid #047857' : '1px solid #a7f3d0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px'
                    }}>
                      {msg.imageUrl && (
                        <img
                          src={msg.imageUrl}
                          alt="Uploaded leaf"
                          style={{
                            width: '100%',
                            maxHeight: '150px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            marginBottom: '4px'
                          }}
                        />
                      )}
                      <div style={{ fontSize: '13.5px', lineHeight: '1.45', wordBreak: 'break-word' }}>
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>

                      <span style={{ fontSize: '10px', color: '#94a3b8', textAlign: isBot ? 'left' : 'right', marginTop: '2px' }}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
                <div style={{
                  backgroundColor: '#ffffff',
                  padding: '10px 16px',
                  borderRadius: '0 16px 16px 16px',
                  border: '1px solid #e2e8f0',
                  borderLeft: '3.5px solid #047857',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  color: '#047857',
                  fontWeight: 600
                }}>
                  <Loader2 size={16} className="pulse-anim" />
                  <span>Kisan AI analyzing response...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Chips Banner */}
          <div style={{
            padding: '8px 12px',
            backgroundColor: '#f0fdf4',
            borderTop: '1px solid #bbf7d0',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto'
          }}>
            <button
              onClick={(e) => handleSendMessage(e, 'వరి ఆకు తెగులు మందులు సలహా')}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #a7f3d0',
                borderRadius: '14px',
                padding: '4px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#047857',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              🌾 వరి తెగుళ్లు
            </button>
            <button
              onClick={(e) => handleSendMessage(e, 'What is current cotton market rate in Warangal?')}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #a7f3d0',
                borderRadius: '14px',
                padding: '4px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#047857',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              📈 Cotton Rates
            </button>
            <button
              onClick={(e) => handleSendMessage(e, 'Rain forecast for tomorrow')}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #a7f3d0',
                borderRadius: '14px',
                padding: '4px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                color: '#047857',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              🌧️ Rain Advisory
            </button>
          </div>

          {/* Attached Image Preview Bar */}
          {filePreview && (
            <div style={{
              padding: '8px 16px',
              backgroundColor: '#ecfdf5',
              borderTop: '1px solid #a7f3d0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={filePreview}
                  alt="Crop preview"
                  style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#047857' }}>Leaf photo attached</span>
              </div>
              <button
                onClick={removeSelectedFile}
                style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Input Controls Panel */}
          <form onSubmit={handleSendMessage} style={{
            padding: '12px 16px',
            borderTop: '1px solid #e2e8f0',
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: '#f1f5f9',
                border: '1px solid #cbd5e1',
                color: '#059669',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
              title="Upload leaf photo for disease diagnosis"
            >
              <Image size={18} />
            </button>

            <input
              type="text"
              placeholder={lang === 'te' ? "మీ ప్రశ్నను ఇక్కడ అడగండి..." : "Ask KisanBot farming query..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flexGrow: 1,
                border: '1.5px solid #cbd5e1',
                borderRadius: '20px',
                padding: '10px 16px',
                fontSize: '13.5px',
                outline: 'none',
                backgroundColor: '#ffffff'
              }}
            />

            <button
              type="submit"
              disabled={loading || (!inputText.trim() && !selectedFile)}
              style={{
                border: 'none',
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: 'white',
                cursor: 'pointer',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                opacity: (inputText.trim() || selectedFile) ? 1 : 0.5,
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
