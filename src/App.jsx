import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ProductListPage } from './pages/ProductListPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { FavouritesPage } from './pages/FavouritesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useFavourites } from './hooks/useFavourites';
import { useRecentlyViewed } from './hooks/useRecentlyViewed';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const { favourites, isFavourite, toggleFavourite } = useFavourites();
  const { recentlyViewed, addRecentlyViewed } = useRecentlyViewed();
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        favouritesCount={favourites.length}
      />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <ProductListPage
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
                recentlyViewed={recentlyViewed}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductDetailsPage
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
                onView={addRecentlyViewed}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <FavouritesPage
                favourites={favourites}
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
