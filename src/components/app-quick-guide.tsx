
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import {
  BookOpen,
  Gamepad2,
  MessageCircle,
  User,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { Button } from './ui/button';
import { useTranslation } from '@/context/i18n-context';

export function AppQuickGuide() {
  const { t } = useTranslation();

  const sections = [
    {
      icon: <MessageCircle className="size-6 text-primary" />,
      title: t('quickGuide.sections.chat.title'),
      description: t('quickGuide.sections.chat.description'),
    },
    {
      icon: <BookOpen className="size-6 text-primary" />,
      title: t('quickGuide.sections.learn.title'),
      description: t('quickGuide.sections.learn.description'),
    },
    {
      icon: <Gamepad2 className="size-6 text-primary" />,
      title: t('quickGuide.sections.gamification.title'),
      description: t('quickGuide.sections.gamification.description'),
    },
    {
      icon: <User className="size-6 text-primary" />,
      title: t('quickGuide.sections.profile.title'),
      description: t('quickGuide.sections.profile.description'),
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:bg-pink-100 transition-colors shadow-md bg-pink-50 dark:bg-pink-950/20 dark:hover:bg-pink-950/40">
            <CardContent className="p-4 flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                    <HelpCircle className="size-6 text-primary" />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-sm">{t('gamification.quickGuideTitle')}</h4>
                    <p className="text-xs text-muted-foreground">{t('gamification.quickGuideDescription')}</p>
                </div>
                <ChevronRight className="size-5 text-muted-foreground" />
            </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            {t('quickGuide.title')}
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            {t('quickGuide.description')}
          </p>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {sections.map((section) => (
            <div key={section.title} className="flex items-start gap-4">
              <div className="flex-shrink-0">{section.icon}</div>
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <DialogClose asChild>
          <Button type="button" variant="secondary" className="w-full">
            {t('quickGuide.close')}
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
