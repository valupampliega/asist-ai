'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { EmergencyAssistant } from '@/components/emergency-assistant';
import { EmergencyActions } from '@/components/emergency-actions';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <div className="flex-1 overflow-hidden p-4 md:p-8">
      <div className="container mx-auto h-full max-w-4xl">
        <div className="grid h-full grid-cols-1 gap-8 md:grid-cols-3">
          {/* On mobile, show actions first. On desktop, they will move to the right column. */}
          <div className="md:col-start-3">
            <EmergencyActions />
          </div>
          <div className="flex h-full flex-col md:col-span-2 md:col-start-1 md:row-start-1">
            <EmergencyAssistant messages={messages} setMessages={setMessages} />
          </div>
        </div>
      </div>
    </div>
  );
}
