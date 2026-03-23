import { useState, useEffect } from 'react';
import { getProducts } from '@/service/api/product-api';

export const useProductList = (saleType?: string | null) => {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await getProducts(saleType);
        // Assume data contains list of products, otherwise data.content
        setProducts(data.content || data || []);
      } catch (err: any) {
        setError(err.response?.data?.message || '상품 목록을 불러오지 못했습니다.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [saleType]);

  return { products, isLoading, error };
};
