"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

const TypingIndicator = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center space-x-1 p-3 bg-white shadow-sm rounded-2xl rounded-tl-none w-fit", className)}>
    <div className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.3s]"></div>
    <div className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.15s]"></div>
    <div className="h-2 w-2 animate-bounce rounded-full bg-green-500"></div>
  </div>
);

type Message = {
  id: string;
  type: 'text' | 'cta';
  content: React.ReactNode;
  sender: 'agent' | 'user';
};

const WhatsappButton = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [teaserState, setTeaserState] = useState<'hidden' | 'avatar-only' | 'typing' | 'message'>('hidden');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isChatTyping, setIsChatTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Timers refs
  const teaserTypingTimer = useRef<NodeJS.Timeout | null>(null);
  const teaserMessageTimer = useRef<NodeJS.Timeout | null>(null);
  const chatTypingTimer = useRef<NodeJS.Timeout | null>(null);

  const phoneNumber = "5531986730918";
  const finalWhatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá! Vi no Google e gostaria de um orçamento.')}`;

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatTyping]);

  // Teaser Sequence
  useEffect(() => {
    // Reset teaser state when chat is closed/mounted
    if (!isChatOpen) {
      setTeaserState('avatar-only');

      // Clear existing timers
      if (teaserTypingTimer.current) clearTimeout(teaserTypingTimer.current);
      if (teaserMessageTimer.current) clearTimeout(teaserMessageTimer.current);

      // Start sequence
      teaserTypingTimer.current = setTimeout(() => {
        setTeaserState('typing');
        
        teaserMessageTimer.current = setTimeout(() => {
          setTeaserState('message');
        }, 2000); // Typing for 2s
      }, 2000); // Wait 2s after avatar appears to show bubble (reduced from 5s)
    }

    return () => {
      if (teaserTypingTimer.current) clearTimeout(teaserTypingTimer.current);
      if (teaserMessageTimer.current) clearTimeout(teaserMessageTimer.current);
    };
  }, [isChatOpen]);

  // Chat Flow Logic
  useEffect(() => {
    if (isChatOpen && messages.length === 0) {
      // Clear chat timers
      if (chatTypingTimer.current) clearTimeout(chatTypingTimer.current);

      // Step 1: Immediate first message
      setMessages([
        { id: '1', type: 'text', content: 'Oi, tudo bem?', sender: 'agent' }
      ]);

      // Step 2: Start typing
      setIsChatTyping(true);

      // Step 3: Show second message after delay
      chatTypingTimer.current = setTimeout(() => {
        setIsChatTyping(false);
        setMessages(prev => [
          ...prev,
          { 
            id: '2', 
            type: 'cta', 
            content: (
              <div className="flex flex-col gap-3">
                <p>
                  Quer receber um <strong>orçamento rápido</strong>?
                </p>
                <Button 
                  asChild 
                  className="w-full rounded-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <a href={finalWhatsappLink} target="_blank" rel="noopener noreferrer">
                    Sim, eu quero &rarr;
                  </a>
                </Button>
                <p className="text-[10px] text-gray-500 text-center leading-tight">
                  Clicando acima você aceita nossas <span className="underline cursor-pointer">Políticas de privacidade</span>
                </p>
              </div>
            ), 
            sender: 'agent' 
          }
        ]);
      }, 3000); // 3s delay for chat typing
    }

    return () => {
      if (chatTypingTimer.current) clearTimeout(chatTypingTimer.current);
    };
  }, [isChatOpen]); // Dependency on isChatOpen only

  const handleOpenChat = () => {
    setIsChatOpen(true);
    setTeaserState('hidden');
  };
  
  const handleCloseChat = () => {
    setIsChatOpen(false);
    setMessages([]); // Reset messages to restart flow next time
    setIsChatTyping(false);
  }

  return (
    <div className="flex fixed bottom-20 md:bottom-5 right-5 z-50 flex-col items-end gap-4 font-sans">
      
      {/* Teaser Bubble & Avatar */}
      {!isChatOpen && (
        <div className="flex items-center gap-4">
          
          {/* Bubble Area */}
          {(teaserState === 'typing' || teaserState === 'message') && (
            <div 
              className="relative animate-in fade-in slide-in-from-right-4 duration-500"
              onClick={handleOpenChat}
            >
              {teaserState === 'typing' ? (
                <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center justify-center min-h-[50px] min-w-[80px]">
                   <div className="flex space-x-1">
                     <div className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.3s]"></div>
                     <div className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.15s]"></div>
                     <div className="h-2 w-2 animate-bounce rounded-full bg-green-500"></div>
                   </div>
                </div>
              ) : (
                <div className="bg-white text-gray-800 px-5 py-3 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all max-w-[250px] border border-gray-100">
                  <p className="text-sm font-medium leading-tight">
                    Que tal receber um <strong className="text-gray-900">Orçamento Rápido?</strong>
                  </p>
                </div>
              )}
              {/* Arrow pointing right */}
              <div className="absolute top-1/2 -right-2 -mt-2 border-t-8 border-t-transparent border-l-8 border-l-white border-b-8 border-b-transparent"></div>
            </div>
          )}

          {/* Avatar Button */}
          <div className="relative cursor-pointer group" onClick={handleOpenChat}>
             <Avatar className="h-14 w-14 border-2 border-white shadow-md transition-transform group-hover:scale-105">
                <AvatarImage src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200" alt="Atendente" className="object-cover" />
                <AvatarFallback>AT</AvatarFallback>
             </Avatar>
             <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 animate-pulse"></span>
          </div>
        </div>
      )}

      {/* Main Widget */}
      {isChatOpen && (
        <Card className="w-[90vw] max-w-[350px] overflow-hidden rounded-2xl shadow-2xl border-0 animate-in fade-in slide-in-from-bottom-5 duration-300 flex flex-col max-h-[600px]">
          {/* Header */}
          <CardHeader className="bg-green-600 p-4 flex flex-row items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-white/20">
                  <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200" alt="Atendente" />
                  <AvatarFallback>AT</AvatarFallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full border-2 border-green-600 bg-green-400"></span>
              </div>
              <div className="text-white">
                <p className="font-bold text-sm leading-tight">Atendente - DF Informática</p>
                <p className="text-xs opacity-90">Online agora</p>
              </div>
            </div>
            <button 
              onClick={handleCloseChat} 
              className="text-white/80 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1"
            >
              <X className="h-5 w-5" />
            </button>
          </CardHeader>

          {/* Chat Body */}
          <CardContent className="bg-gray-100 p-4 flex-1 overflow-y-auto min-h-[300px] flex flex-col gap-4">
            <div className="flex-1">
              <div className="flex flex-col gap-4">
                {/* Agent Profile Small */}
                <div className="flex items-center gap-2 mb-2 opacity-60">
                   <Avatar className="h-6 w-6">
                      <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200" />
                      <AvatarFallback>AT</AvatarFallback>
                   </Avatar>
                   <span className="text-xs text-gray-500">Atendente - DF Informática</span>
                </div>

                {/* Messages */}
                {messages.map((msg) => (
                  <div key={msg.id} className="flex flex-col gap-1 items-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div 
                      className={cn(
                        "p-3.5 max-w-[85%] shadow-sm text-sm text-gray-800",
                        msg.type === 'cta' ? "bg-gray-200 rounded-2xl rounded-tl-none" : "bg-white rounded-2xl rounded-tl-none"
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isChatTyping && (
                  <div className="animate-in fade-in duration-300">
                    <TypingIndicator />
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>
          </CardContent>

          {/* Footer (Input Simulation) */}
          <div className="bg-white p-3 border-t border-gray-100 flex items-center gap-2 shrink-0">
             <div className="flex-1 bg-gray-100 rounded-full h-10 px-4 flex items-center text-gray-400 text-sm cursor-not-allowed">
               Digite sua mensagem...
             </div>
             <Button size="icon" className="rounded-full h-10 w-10 bg-green-600 hover:bg-green-700 shrink-0" disabled>
               <Send className="h-4 w-4 text-white" />
             </Button>
          </div>
          <div className="bg-gray-50 py-1 text-center">
             <p className="text-[10px] text-gray-400">DF Informática BH &copy; 2024</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default WhatsappButton;
