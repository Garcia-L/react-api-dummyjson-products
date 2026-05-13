import { useEffect, useState, useMemo } from 'react'
import styles from './App.module.css'
import { getData } from './api/api'

// componentes 
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ArticleProduct from './components/ArticleProduct.jsx';

function App() {

  const [users, setUsers] = useState({ products: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(
    () => {
      getData(setUsers, setLoading, setError);
    }, []
  );

  const productsFilter = useMemo(() => {
    if (!users || !users.products) return [];

    return users.products.filter( (item) => item.title.toLowerCase().includes(search.toLocaleLowerCase()));

  }, [search]
  );

  if (loading) return <h2>Cargando usuarios...</h2>;
  if (error) return <h2>Error, {error}</h2>;

  return (
    <div className={styles.containerApp}>
      
      <Header setSearch={setSearch} />


      <main>
        
        {
          search && <h2 className={styles.search}>Buscando: {search}</h2>
        }

        <section className={styles.containerProducts}>
          {productsFilter.map((user) => (
            <ArticleProduct user={user} key={user.id} />
          ))}
        </section>
        
      </main>

      <Footer />
    </div>
  )
}

export default App
