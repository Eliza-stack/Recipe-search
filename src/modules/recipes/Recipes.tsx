import styles from './Recipes.module.scss';
import { Container } from '@ui';

export const Recipes = () => {
  return (
    <Container variant='section'> 
        <section className={styles.recipes}>Recipes</section>
    </Container>
  );
};
