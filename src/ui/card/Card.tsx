import styles from "./Card.module.scss";
import { Clock, Star } from "lucide-react";

type CardProps = {
  image: string;
  title: string;
  rating: number;
  time: number;
};

export const Card = ({ image, title, rating, time }: CardProps) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.info}>
          <div className={styles.rating}>
            <Star size={16} fill="#FFD700" stroke="none" />
            <span>{rating}</span>
          </div>

          <div className={styles.time}>
            <Clock size={16} />
            <span>{time} min</span>
          </div>
        </div>
      </div>
    </div>
  );
};