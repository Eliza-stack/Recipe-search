export type SearchProps = {
  value: string;
  setValue: (val: string) => void;
  onSearch: (val: string) => void;
};

export type RecipeProps = {
  query: string;
};

export type Meals = {
  idMeal: string
  strMeal: string
  strMealThumb: string
}