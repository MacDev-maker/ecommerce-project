import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { useSearchParams } from 'react-router';
import { ProductsGrid } from './ProductsGrid';
import BasketImage from '../../assets/icons/basket.png';
import './HomePage.css';

export function HomePage({ cart, loadCart }) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getHomeData = async () => {
      if (search) {
        const response = await axios.get(`/api/products?search=${search}`)
        setProducts(response.data);
      } else {
        const response = await axios.get('/api/products')
        setProducts(response.data);
      }
    }
    getHomeData();
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/png" href={BasketImage} />

      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}