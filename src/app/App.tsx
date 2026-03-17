import '@style/global.scss';
import { useState } from 'react';
import { Header, Recipes, SearchSection } from '@modules';

export function App() {
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('cake');

  return (
    <>
      <Header />
      <SearchSection
        value={inputValue}
        setValue={setInputValue}
        onSearch={setQuery}
      />
      <Recipes query={query} />
    </>
  );
}
