import styles from './Target.module.css';

interface Props {
  x: number;
  y: number;
  state: 'waiting' | 'active' | 'done';
}

const SIZE = 40;

export default function Target({ x, y, state }: Props) {
  return (
    <div
      className={`${styles.target} ${styles[state]}`}
      style={{
        left: x - SIZE / 2,
        top: y - SIZE / 2,
        width: SIZE,
        height: SIZE,
      }}
    >
      {/* crosshair lines */}
      <div className={styles.hLine} />
      <div className={styles.vLine} />
      <div className={styles.dot} />
    </div>
  );
}
