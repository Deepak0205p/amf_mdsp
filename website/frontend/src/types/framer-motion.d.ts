import type React from 'react';

declare module 'framer-motion' {
  export type MotionComponentProps<T extends keyof React.JSX.IntrinsicElements = 'div'> =
    React.ComponentPropsWithRef<T> & {
      initial?: any;
      animate?: any;
      exit?: any;
      transition?: any;
      variants?: any;
      whileHover?: any;
      whileTap?: any;
      whileFocus?: any;
      whileDrag?: any;
      whileInView?: any;
      viewport?: any;
      layout?: boolean | 'position' | 'size' | 'preserve-aspect';
      layoutId?: string;
      drag?: boolean | 'x' | 'y';
      dragConstraints?: any;
      onAnimationStart?: (...args: any[]) => void;
      onAnimationComplete?: (...args: any[]) => void;
      [key: string]: any;
    };

  export const motion: {
    [K in keyof React.JSX.IntrinsicElements]: React.ForwardRefExoticComponent<
      MotionComponentProps<K>
    >;
  } & Record<string, React.ComponentType<any>>;

  export const AnimatePresence: React.ComponentType<{
    children?: React.ReactNode;
    mode?: 'sync' | 'wait' | 'popLayout';
    initial?: boolean;
    onExitComplete?: () => void;
    custom?: any;
  }>;

  export function useInView(ref: React.RefObject<any>, options?: any): boolean;
  export function useScroll(options?: any): any;
  export function useTransform(...args: any[]): any;
  export function useSpring(...args: any[]): any;
  export function useMotionValue(initial: any): any;
  export function useMotionTemplate(strings: TemplateStringsArray, ...values: any[]): any;
  export function useReducedMotion(): boolean | null;
  export function useAnimation(): any;
  export type Variants = Record<string, any>;
  export type Transition = Record<string, any>;
  export type MotionValue<T = any> = any;
}
