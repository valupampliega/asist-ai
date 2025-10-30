import { ChatInterface } from '@/app/chat-interface';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Hospital, MessageSquareWarning, Phone } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-hidden">
        <ChatInterface />
      </div>
      <Card className="rounded-none border-x-0 border-b-0">
        <CardContent className="p-4">
          <p className="mb-2 text-center text-sm font-semibold text-muted-foreground">
            Quick Actions
          </p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant="outline"
              className="h-auto flex-col gap-1 py-2"
              asChild
            >
              <a href="tel:911">
                <Phone className="size-5" />
                <span className="text-xs">Call 911</span>
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col gap-1 py-2"
              asChild
            >
              <a href="sms:?&body=I%20am%20in%20an%20emergency.%20My%20current%20location%20is:">
                <MessageSquareWarning className="size-5" />
                <span className="text-xs">Notify Contacts</span>
              </a>
            </Button>
            <Button
              variant="outline"
              className="h-auto flex-col gap-1 py-2"
              asChild
            >
              <a
                href="https://www.google.com/maps/search/?api=1&query=hospital+near+me"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Hospital className="size-5" />
                <span className="text-xs">Find Hospital</span>
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
