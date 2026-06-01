'use client';

import React, { useState, useRef, useEffect } from 'react';

type TicketStatus = 'OPEN' | 'REVIEWING' | 'CLOSED';
type TicketCategory = 'Pagos' | 'Cuenta' | 'Técnico' | 'Otro';

interface Message {
  id: string;
  content: string;
  attachment?: string;
  createdAt: string;
  isStaff: boolean;
}

interface Ticket {
  id: string;
  subject: string;
  category: TicketCategory;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

const initialMockTickets: Ticket[] = [
  {
    id: 'TKT-9281A',
    subject: 'Problema con la activación de mi licencia Office',
    category: 'Técnico',
    status: 'REVIEWING',
    createdAt: '2026-05-30T10:00:00Z',
    updatedAt: '2026-05-31T14:30:00Z',
    messages: [
      { id: 'm1', content: 'Hola, compré una licencia ayer y me da error al activarla.', createdAt: '2026-05-30T10:00:00Z', isStaff: false },
      { id: 'm2', content: 'Hola, por favor envíanos una captura del error.', createdAt: '2026-05-30T10:15:00Z', isStaff: true },
      { id: 'm3', content: 'Claro, aquí está el código de error: 0xC004C003.', createdAt: '2026-05-31T14:30:00Z', isStaff: false }
    ]
  },
  {
    id: 'TKT-8224B',
    subject: 'Cobro duplicado en mi tarjeta',
    category: 'Pagos',
    status: 'OPEN',
    createdAt: '2026-06-01T08:00:00Z',
    updatedAt: '2026-06-01T08:00:00Z',
    messages: [
      { id: 'm1', content: 'Revisando mi estado de cuenta veo dos cargos de Gamna este mes.', createdAt: '2026-06-01T08:00:00Z', isStaff: false }
    ]
  },
  {
    id: 'TKT-1029C',
    subject: '¿Cómo me afilio al programa de vendedores?',
    category: 'Cuenta',
    status: 'CLOSED',
    createdAt: '2026-05-15T09:00:00Z',
    updatedAt: '2026-05-16T11:00:00Z',
    messages: [
      { id: 'm1', content: 'Quiero ser vendedor de sus licencias, ¿cuáles son los pasos?', createdAt: '2026-05-15T09:00:00Z', isStaff: false },
      { id: 'm2', content: 'Hola, puedes revisar los requisitos y llenar el formulario en /partners. Saludos.', createdAt: '2026-05-16T11:00:00Z', isStaff: true }
    ]
  }
];

/* ─────────────────────────────────────────────
   ICONOS INSTITUCIONALES
   Solo negro (#1A1A1A), rojo (#dd523f) y grises.
   Estilo: dual-tone minimalista (fill tenue + trazo)
   ───────────────────────────────────────────── */

const IconEmail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="4" width="20" height="16" rx="3" fill="#1A1A1A" fillOpacity="0.06" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m2 7 8.913 5.37a2 2 0 0 0 2.174 0L22 7" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconCalendar = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="18" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 2v4M16 2v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const IconChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="m10 7 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconBack = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconStaffAvatar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M21 18a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.8" />
    <path d="M3 18a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.8" />
  </svg>
);

const IconAttach = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconSend = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M22 2 11 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 2 15 22l-4-9-9-4 20-7z" fill="white" fillOpacity="0.12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconClose = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const IconChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconUpload = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 3v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="m7 8 5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconChat = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="white" fillOpacity="0.12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8.5" cy="10.5" r="1" fill="white" />
    <circle cx="12" cy="10.5" r="1" fill="white" />
    <circle cx="15.5" cy="10.5" r="1" fill="white" />
  </svg>
);

const IconNewDoc = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#1A1A1A" fillOpacity="0.05" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2v6h6" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18v-6M9 15l3-3 3 3" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fillOpacity="0.4"/>
  </svg>
);

/* Icono de ticket por categoría — SOLO colores institucionales */
const IconTicket = ({ category }: { category: TicketCategory }) => {
  const icons: Record<TicketCategory, React.ReactNode> = {
    'Pagos': (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="3" fill="#1A1A1A" fillOpacity="0.06" stroke="#1A1A1A" strokeWidth="1.8"/>
        <path d="M2 10h20" stroke="#1A1A1A" strokeWidth="1.8"/>
        <path d="M6 15h4" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M14 15h4" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" fillOpacity="0.3"/>
      </svg>
    ),
    'Cuenta': (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="#1A1A1A" fillOpacity="0.06" stroke="#1A1A1A" strokeWidth="1.8"/>
        <path d="M20 21a8 8 0 1 0-16 0" fill="#1A1A1A" fillOpacity="0.04" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    'Técnico': (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="#1A1A1A" fillOpacity="0.05" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'Otro': (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#1A1A1A" fillOpacity="0.04" stroke="#1A1A1A" strokeWidth="1.8"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="17" r="1" fill="#1A1A1A"/>
      </svg>
    )
  };

  return (
    <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0">
      {icons[category] || icons['Otro']}
    </div>
  );
};

export default function SoportePage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialMockTickets);
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  
  const [newSubject, setNewSubject] = useState('');
  const [newCategory, setNewCategory] = useState<TicketCategory>('Otro');
  const [newContent, setNewContent] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTicket) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeTicket, activeTicket?.messages]);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newContent.trim()) return;
    const newTicket: Ticket = {
      id: `TKT-${Math.floor(Math.random() * 10000)}X`,
      subject: newSubject, category: newCategory, status: 'OPEN',
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      messages: [{ id: `m-${Date.now()}`, content: newContent, createdAt: new Date().toISOString(), isStaff: false }]
    };
    setTickets([newTicket, ...tickets]);
    setIsModalOpen(false); setNewSubject(''); setNewContent(''); setNewCategory('Otro');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeTicket) return;
    const msg: Message = { id: `m-${Date.now()}`, content: newMessage, createdAt: new Date().toISOString(), isStaff: false };
    const updatedTicket = { ...activeTicket, updatedAt: new Date().toISOString(), messages: [...activeTicket.messages, msg] };
    setActiveTicket(updatedTicket);
    setTickets(tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
    setNewMessage('');
  };

  const getStatusBadge = (status: TicketStatus) => {
    switch (status) {
      case 'OPEN':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            <span className="text-[11px] font-bold tracking-wide uppercase text-gray-500">Pendiente</span>
          </div>
        );
      case 'REVIEWING':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-gray-200 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] animate-pulse"></span>
            <span className="text-[11px] font-bold tracking-wide uppercase text-gray-700">En Revisión</span>
          </div>
        );
      case 'CLOSED':
        return (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200">
            <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
            <span className="text-[11px] font-bold tracking-wide uppercase text-gray-900">Resuelto</span>
          </div>
        );
    }
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(d);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24 relative">
      
      {/* ═══ Cabecera ═══ */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Soporte</h1>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">Gestiona tus consultas y comunícate con nuestro equipo.</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex items-start gap-4 max-w-sm">
            <div className="w-11 h-11 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-gray-100">
              <IconEmail />
            </div>
            <div>
              <h3 className="text-[13px] font-bold text-gray-900">¿Necesitas ayuda urgente?</h3>
              <p className="text-[12px] text-gray-600 mt-0.5">Escríbenos directamente a <a href="mailto:support@gamna.com" className="font-semibold text-[#dd523f] hover:underline">support@gamna.com</a></p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!activeTicket ? (
          /* ═══ DASHBOARD ═══ */
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h2 className="text-lg font-bold text-gray-900">Mis Consultas</h2>
              <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2.5 bg-[#1A1A1A] hover:bg-black text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm">
                <IconPlus />
                Nuevo Ticket
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {tickets.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round"/><rect x="9" y="3" width="6" height="4" rx="1.5" fill="#9ca3af" fillOpacity="0.1" stroke="#9ca3af" strokeWidth="1.8"/></svg>
                  </div>
                  <p className="text-gray-500 font-medium">No tienes tickets de soporte en este momento.</p>
                  <p className="text-gray-400 text-sm mt-1">Crea uno nuevo para comenzar.</p>
                </div>
              ) : (
                tickets.map(ticket => (
                  <div key={ticket.id} onClick={() => setActiveTicket(ticket)} className="px-6 py-5 hover:bg-gray-50/80 cursor-pointer transition-all duration-200 flex items-center gap-5 group">
                    <IconTicket category={ticket.category} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md tracking-wide">{ticket.id}</span>
                        <span className="text-[11px] font-medium text-gray-400 flex items-center gap-1.5">
                          <IconCalendar />
                          {formatDate(ticket.updatedAt)}
                        </span>
                      </div>
                      <h3 className="text-[15px] font-bold text-gray-900 truncate group-hover:text-[#dd523f] transition-colors">{ticket.subject}</h3>
                      <p className="text-[13px] text-gray-500 mt-0.5 truncate">{ticket.messages[ticket.messages.length - 1].content}</p>
                    </div>
                    <div className="flex items-center gap-5 shrink-0">
                      <div className="flex flex-col items-end gap-1.5">
                        {getStatusBadge(ticket.status)}
                        <span className="text-[11px] font-medium text-gray-400">{ticket.category}</span>
                      </div>
                      <div className="text-gray-300 group-hover:text-[#dd523f] group-hover:translate-x-1 transition-all">
                        <IconChevronRight />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* ═══ CONVERSACIÓN ═══ */
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col h-[700px] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-4 bg-white z-10 shrink-0">
              <button onClick={() => setActiveTicket(null)} className="p-2 -ml-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
                <IconBack />
              </button>
              <IconTicket category={activeTicket.category} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <h2 className="text-[15px] font-bold text-gray-900 truncate">{activeTicket.subject}</h2>
                  {getStatusBadge(activeTicket.status)}
                </div>
                <div className="text-[11px] text-gray-400 mt-0.5 font-medium">{activeTicket.id} · {activeTicket.category} · {formatDate(activeTicket.createdAt)}</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-[#F8F9FA] flex flex-col gap-6">
              {activeTicket.messages.map((msg) => {
                const isUser = !msg.isStaff;
                return (
                  <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className="flex items-end gap-2.5 max-w-[85%] sm:max-w-[70%]">
                      {!isUser && (
                        <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] flex items-center justify-center shrink-0 shadow-sm">
                          <IconStaffAvatar />
                        </div>
                      )}
                      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                        <span className="text-[11px] text-gray-400 font-medium mb-1.5 px-1">{isUser ? 'Tú' : 'Soporte Gamna'} · {formatDate(msg.createdAt)}</span>
                        <div className={`px-5 py-3.5 rounded-2xl text-[14px] leading-relaxed ${
                          isUser ? 'bg-[#1A1A1A] text-white rounded-br-md shadow-md' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-md shadow-sm'
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                      {isUser && (
                        <div className="w-9 h-9 rounded-xl bg-[#FAECE7] border-[1.5px] border-[#F5C4B3] text-[#712B13] flex items-center justify-center shrink-0 text-[11px] font-bold">DP</div>
                      )}
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            {activeTicket.status !== 'CLOSED' ? (
              <div className="p-4 bg-white border-t border-gray-100 shrink-0">
                <form onSubmit={handleSendMessage} className="flex items-end gap-3">
                  <div className="flex-1 relative">
                    <textarea value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Escribe tu respuesta aquí..."
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-[14px] rounded-2xl py-3.5 pl-4 pr-12 outline-none focus:border-gray-300 focus:bg-white transition-all resize-none min-h-[52px] max-h-[120px]"
                      rows={1} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(e); } }} />
                    <button type="button" className="absolute right-3 bottom-3 p-1.5 text-gray-400 hover:text-gray-600 bg-white rounded-lg shadow-sm border border-gray-100 transition-colors">
                      <IconAttach />
                    </button>
                  </div>
                  <button type="submit" disabled={!newMessage.trim()} className="p-3.5 bg-[#1A1A1A] text-white rounded-xl hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm shrink-0">
                    <IconSend />
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-5 bg-gray-50 border-t border-gray-200 text-center shrink-0">
                <span className="text-sm font-medium text-gray-500">Este ticket ha sido cerrado. Si tienes otra consulta, por favor abre un nuevo ticket.</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ═══ MODAL ═══ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center">
                  <IconNewDoc />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Crear Nuevo Ticket</h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
                <IconClose />
              </button>
            </div>
            
            <form onSubmit={handleCreateTicket} className="p-6 flex flex-col gap-5 overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Asunto de la consulta</label>
                <input type="text" value={newSubject} onChange={e => setNewSubject(e.target.value)} placeholder="Ej. Problema con mi pago"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-gray-400 focus:bg-white transition-all font-medium" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Categoría</label>
                <div className="relative">
                  <select value={newCategory} onChange={e => setNewCategory(e.target.value as TicketCategory)}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-gray-400 focus:bg-white transition-all appearance-none font-medium cursor-pointer">
                    <option value="Pagos">Pagos y Facturación</option>
                    <option value="Cuenta">Mi Cuenta</option>
                    <option value="Técnico">Soporte Técnico</option>
                    <option value="Otro">Otro</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"><IconChevronDown /></div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Descripción detallada</label>
                <textarea value={newContent} onChange={e => setNewContent(e.target.value)} placeholder="Explica tu problema o duda con la mayor cantidad de detalles posible..."
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 outline-none focus:border-gray-400 focus:bg-white transition-all min-h-[120px] resize-none font-medium" required></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Adjuntar Archivos (Opcional)</label>
                <label className="flex items-center justify-center w-full h-28 border-2 border-dashed border-gray-200 rounded-2xl hover:border-gray-300 hover:bg-gray-50/50 transition-all cursor-pointer group">
                  <div className="flex flex-col items-center text-gray-400 group-hover:text-gray-500 transition-colors">
                    <IconUpload />
                    <span className="text-[13px] font-medium mt-2">Haz clic para subir imágenes (PNG, JPG)</span>
                  </div>
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
              <div className="pt-2">
                <button type="submit" disabled={!newSubject.trim() || !newContent.trim()} className="w-full bg-[#1A1A1A] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  <IconSend />
                  Enviar Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══ Botón Flotante ═══ */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-[#1A1A1A] hover:bg-black text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-black/25 transition-all duration-300 hover:scale-105 z-50">
        <IconChat />
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#dd523f] border-2 border-white rounded-full animate-pulse"></span>
      </button>

    </div>
  );
}
