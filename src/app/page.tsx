'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { EmergencyAssistant } from '@/components/emergency-assistant';
import { EmergencyActions } from '@/components/emergency-actions';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 p-4 md:p-8">
        <div className="flex flex-col gap-8 pb-24">
          <EmergencyAssistant messages={messages} setMessages={setMessages} />
          <EmergencyActions />
        </div>
      </div>
    </div>
  );
}
