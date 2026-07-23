import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Loader } from 'lucide-react';

const API = 'http://localhost:5000';

const RoomChat = ({ roomId, roomOwner }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const token = localStorage.getItem('token');
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwner = currentUser.id === roomOwner?._id;

  useEffect(() => {
    if (open && token) fetchMessages();
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  });

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/room-messages/${roomId}`, { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success) setMessages(data.messages);
    } catch {}
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || sending || !token) return;
    const text = input.trim();
    setInput('');
    setSending(true);
    setMessages((prev) => [...prev, { _id: 'temp_' + Date.now(), sender: { _id: currentUser.id, name: currentUser.name }, message: text, createdAt: new Date().toISOString() }]);
    try {
      const res = await fetch(`${API}/api/room-messages`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ roomId, message: text }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.map((m) => m._id.startsWith('temp_') ? data.data : m));
      }
    } catch {}
    setSending(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  if (!token) return null;

  return (
    <>
      {open && (
        <div className="fixed bottom-20 right-20 z-50 w-80 h-96 bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden">
          <div className="bg-green-600 text-white px-4 py-3 flex items-center justify-between">
            <span className="font-semibold text-sm">Chat with {isOwner ? 'Tenant' : 'Owner'}</span>
            <button onClick={() => setOpen(false)} className="p-1 hover:bg-green-500 rounded-full transition"><X size={16} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
            {loading ? (
              <div className="flex justify-center py-8"><Loader size={20} className="animate-spin text-green-600" /></div>
            ) : messages.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                <MessageCircle size={32} className="mx-auto mb-2" />
                <p>No messages yet.</p>
                <p className="text-xs">Send a message to {isOwner ? 'the tenant' : 'the property owner'}.</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg._id} className={`flex ${msg.sender?._id === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${msg.sender?._id === currentUser.id ? 'bg-green-600 text-white rounded-br-sm' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'}`}>
                    {msg.sender?._id !== currentUser.id && <p className="text-xs font-semibold text-green-600 mb-0.5">{msg.sender?.name || 'Unknown'}</p>}
                    <p>{msg.message}</p>
                    <p className={`text-xs mt-1 ${msg.sender?._id === currentUser.id ? 'text-green-200' : 'text-gray-400'}`}>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t p-3 flex gap-2 bg-white">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type a message..." disabled={sending} className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:border-green-500 transition" />
            <button onClick={sendMessage} disabled={sending || !input.trim()} className="bg-green-600 text-white p-2 rounded-xl hover:bg-green-700 disabled:opacity-50 transition"><Send size={16} /></button>
          </div>
        </div>
      )}

      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition shadow-md">
        <MessageCircle size={16} /> {open ? 'Close Chat' : 'Chat with Owner'}
      </button>
    </>
  );
};

export default RoomChat;
