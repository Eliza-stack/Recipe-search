import styles from './Recipes.module.scss';
import { Container, Card } from '@ui';
import axios from 'axios';
import { useEffect, useState } from 'react';

type Recipe = {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

export const Recipes = () => {
  const [recipes, setRecipes] =  useState<Recipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/search.php?s=cake',
      );

      setRecipes(res.data.meals);
    };
    fetchRecipes();
  }, []);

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
