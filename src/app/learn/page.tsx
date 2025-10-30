import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { learningContent } from '@/lib/data';

export default function LearnPage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Learn Emergency Procedures
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Essential knowledge for critical moments. These guides are available
          offline.
        </p>
      </header>

      <Accordion type="single" collapsible className="w-full">
        {learningContent.map((item, index) => (
          <AccordionItem value={`item-${index}`} key={item.title}>
            <AccordionTrigger className="text-xl font-headline hover:no-underline">
              <div className="flex items-center gap-4">
                <span className="text-primary">{item.icon}</span>
                {item.title}
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="prose prose-lg max-w-none dark:prose-invert">
                <p>{item.description}</p>
                <h3 className="font-headline">Steps:</h3>
                <ol>
                  {item.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ol>
                {item.note && (
                  <p>
                    <strong>Note:</strong> {item.note}
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
