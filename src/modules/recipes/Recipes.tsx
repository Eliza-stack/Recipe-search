import styles from './Recipes.module.scss';
import { Container, Card } from '@ui';
import axios from 'axios';
import { useEffect, useState } from 'react';
import type { RecipeProps, Meals } from '../types';

export const Recipes = ({ query }: RecipeProps) => {
  const [recipes, setRecipes] = useState<Meals[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`,
      );

      setRecipes(res.data.meals || []);
    };
    fetchRecipes();
  }, [query]);

  return (
    <Container variant='section'>
      <section className={styles.recipes}>
        {recipes.map((recipe) => (
          <Card
            key={recipe.idMeal}
            image={recipe.strMealThumb}
            title={recipe.strMeal}
            rating={4.8}
            time={30}
          />
        ))}
      </section>
    </Container>
  );
};
