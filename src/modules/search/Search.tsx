import styles from './Search.module.scss';
import { Container } from '@ui/container/Container';
import { Search } from 'lucide-react';
import axios from 'axios';
import { useState, useEffect, useRef } from 'react';
import type { SearchProps,Meals } from '../types';

export const SearchSection = ({
  value,
  setValue,
  onSearch,
}: SearchProps) => {
  const [isOpen, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSelected, setIsSelected] = useState(false); // 🔥 фикс бага
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isActive = true;

    const timeout = setTimeout(() => {
      if (!value.trim() || isSelected) {
        setSuggestions([]);
        setOpen(false);
        return;
      }

      const fetchSuggestions = async () => {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`
        );

        if (!isActive) return;

        const meals = res.data.meals || [];
        const names = meals.map((meal: Meals) => meal.strMeal);

        setSuggestions(names.slice(0, 5));
        setOpen(true);
      };

      fetchSuggestions();
    }, 400);

    return () => {
      isActive = false;
      clearTimeout(timeout);
    };
  }, [value, isSelected]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setIsSelected(false); 
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      onSearch(value);
      setOpen(false);
      setIsSelected(true); // 🔥 фикс
    }
  };

  const handleSelect = (recipe: string) => {
    setValue(recipe);
    onSearch(recipe);
    setOpen(false);
    setIsSelected(true); 
  };

  return (
    <Container variant='section'>
      <section className={styles.search}>
        <div className={styles.searchDiv} ref={wrapperRef}>
          <div className={styles.search__container}>
            <Search size={20} className={styles.searchIcon} />
            <input
              placeholder='Search recipe'
              type='search'
              value={value}
              className={styles.searchInput}
              onChange={handleValue}
              onKeyDown={handleKeyDown}
            />
          </div>

          {isOpen && suggestions.length > 0 && (
            <div className={styles.dropdown__container}>
              <ul>
                {suggestions.map((recipe) => (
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