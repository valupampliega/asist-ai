'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { EmergencyAssistant } from '@/components/emergency-assistant';
import { EmergencyActions } from '@/components/emergency-actions';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <div className="container mx-auto h-full max-w-4xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex h-full flex-col md:col-span-2">
            <EmergencyAssistant messages={messages} setMessages={setMessages} />
          </div>
          <div className="md:col-span-1">
            <EmergencyActions />
          </div>
        </div>
      </div>
    </div>
  );
}
