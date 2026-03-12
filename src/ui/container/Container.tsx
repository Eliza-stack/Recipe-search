import styles from './Container.module.scss';
import type { containerProps } from './types';

export const Container = ({ variant, children }: containerProps) => {
  return <div className={styles[variant]}>{children}</div>;
};
