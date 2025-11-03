'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { EmergencyAssistant } from '@/components/emergency-assistant';
import { EmergencyActions } from '@/components/emergency-actions';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8 flex flex-col h-full">
      {messages.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-2">
            <EmergencyAssistant messages={messages} setMessages={setMessages} />
          </div>
          <div className="mt-8 md:mt-0">
            <EmergencyActions />
          </div>
        </div>
      ) : (
        <EmergencyAssistant messages={messages} setMessages={setMessages} />
      )}
    </div>
  );
}
