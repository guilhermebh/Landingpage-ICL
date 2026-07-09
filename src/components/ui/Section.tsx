import { cn } from '../../lib/utils';
import { Container } from './Container';

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  background?: string;
  id?: string;
  containerSize?: 'xs' | 'sm' | 'default';
};

export function Section({
  children,
  className,
  background,
  id,
  containerSize = 'default',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('section-padding', className)}
      style={background ? { backgroundColor: background } : undefined}
    >
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
}
