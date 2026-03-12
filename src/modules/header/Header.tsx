import { Container } from '@ui/index';
import styles from './Header.module.scss';
import { ChefHat, Heart } from 'lucide-react';

export const Header = () => {
  return (
    <Container variant='header'>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <ChefHat size={24} color='white' />
          </div>
          <h1 className={styles.logoText}>RecipeHub</h1>
        </div>

        <div className={styles.links}>
          <a className={styles.recipes} href='#recipes'>
            <p>Recipes</p>
          </a>

          <a
            className={`${styles.favorites} ${styles.active}`}
            href='#favorites'
          >
            <Heart size={16} />
            <p>Favorites</p>
          </a>
        </div>
      </header>
    </Container>
  );
};
