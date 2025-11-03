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
          Aprender Procedimientos de Emergencia
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Conocimiento esencial para momentos críticos. Estas guías están disponibles sin conexión.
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
                <h3 className="font-headline">Pasos:</h3>
                <ol>
                  {item.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{step}</li>
                  ))}
                </ol>
                {item.note && (
                  <p>
                    <strong>Nota:</strong> {item.note}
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
