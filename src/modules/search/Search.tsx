import styles from './Search.module.scss';
import { Container } from '@ui/container/Container';
import { Search } from 'lucide-react';
import { useState } from 'react';

export const SearchSection = () => {
  const [value, setValue] = useState('');
  const [isOpen, setOpen] = useState(false);

  const recipes = [
    'Chocolate Brownie',
    'New York Cheesecake',
    'Honey Cake',
    'Strawberry Tart',
    'Banana Pancakes',
    'Vanilla Cupcakes',
    'Tiramisu',
    'Lemon Cake',
    'Pasta Carbonara',
    'Chicken in Cream Sauce',
    'Homemade Lasagna',
    'Beef Steak with Potatoes',
    'Vegetable Stew',
    'Rice with Chicken and Vegetables',
    'Buckwheat with Mushrooms',
    'Caesar Salad',
    'Greek Salad',
    'Tuna Salad',
    'Avocado Egg Salad',
    'Shrimp Salad',
    'Cheese Omelette',
    'Avocado Toast',
    'Oatmeal with Berries',
    'Cottage Cheese Pancakes',
    'Fried Eggs with Bacon',
    'Strawberry Smoothie',
    'Banana Milkshake',
    'Mint Lemonade',
    'Hot Chocolate',
    'Cappuccino',
  ];

  const handleValue = function (e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
    setOpen(e.target.value.length > 0);
  };

  const handleSelect = (recipe: string) => {
    setValue(recipe);
    setOpen(false);
  };

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.toLowerCase().includes(value.toLowerCase()),
  );

  return (
    <Container variant='section'>
      <section className={styles.search}>
        <div className={styles.searchDiv}>
          <div className={styles.search__container}>
            <Search size={20} className={styles.searchIcon} />
            <input
              placeholder='Search recipe'
              type='search'
              value={value}
              className={styles.searchInput}
              onChange={handleValue}
            />
          </div>

          {isOpen && value && filteredRecipes.length > 0 && (
            <div className={styles.dropdown__container}>
              <ul>
                {filteredRecipes.map((recipe) => (
                  <li
                    className={styles.list}
                    key={recipe}
                    onClick={() => handleSelect(recipe)}
                  >
                    {recipe}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </Container>
  );
};
