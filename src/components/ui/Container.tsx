import { cn } from '../../lib/utils';

type ContainerSize = 'xs' | 'sm' | 'default';

type ContainerProps = {
  children: React.ReactNode;
  size?: ContainerSize;
  className?: string;
};

const sizeMap: Record<ContainerSize, string> = {
  xs: 'max-w-container-xs',
  sm: 'max-w-container-sm',
  default: 'max-w-container',
};

export function Container({ children, size = 'default', className }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        sizeMap[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
