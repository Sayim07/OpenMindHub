
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { getChatbotResponse } from '@/app/actions';
import { useTranslations } from 'next-intl';

type Message = {
  role: 'user' | 'bot';
  text: string;
};

export default function Chatbot() {
  const t = useTranslations('Chatbot');
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([{ role: 'bot', text: t('greeting') }]);
    } else {
      setMessages([]);
    }
  }, [isOpen, t]);

  useEffect(() => {
    // Auto-scroll to the bottom
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = { role: 'user', text: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const response = await getChatbotResponse({ message: inputValue });
    
    const botMessage: Message = { role: 'bot', text: response.reply };
    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button onClick={() => setIsOpen(!isOpen)} size="icon" className="rounded-full h-16 w-16 shadow-lg bg-primary text-primary-foreground hover:bg-primary/90">
          {isOpen ? <X className="h-8 w-8" /> : <MessageCircle className="h-8 w-8" />}
          <span className="sr-only">{t('toggleChat')}</span>
        </Button>
      </div>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50">
          <Card className="w-80 sm:w-96 h-[70vh] flex flex-col shadow-2xl rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground rounded-t-xl">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot />
                {t('assistantTitle')}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
              <ScrollArea className="flex-1" ref={scrollAreaRef}>
                <div className="space-y-4 p-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex items-end gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'bot' && <AvatarIcon><Bot className="h-6 w-6" /></AvatarIcon>}
                      <div
                        className={`max-w-[80%] rounded-lg px-3 py-2 text-sm break-word ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-muted rounded-bl-none'
                        }`}
                      >
                        {message.text}
                      </div>
                       {message.role === 'user' && <AvatarIcon><User className="h-6 w-6" /></AvatarIcon>}
                    </div>
                  ))}
                  {isLoading && (
                     <div className="flex items-end gap-3 justify-start">
                        <AvatarIcon><Bot className="h-6 w-6" /></AvatarIcon>
                        <div className="max-w-[80%] rounded-lg px-3 py-2 text-sm bg-muted rounded-bl-none">
                           <div className="flex items-center justify-center gap-1 h-5">
                              <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                              <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                              <span className="h-2 w-2 bg-foreground/50 rounded-full animate-bounce"></span>
                           </div>
                        </div>
                     </div>
                  )}
                </div>
              </ScrollArea>
              <div className="p-4 border-t bg-background/50 rounded-b-xl">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={t('inputPlaceholder')}
                    autoComplete="off"
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} aria-label={t('sendAriaLabel')}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}


function AvatarIcon({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
            {children}
        </div>
    )
}
