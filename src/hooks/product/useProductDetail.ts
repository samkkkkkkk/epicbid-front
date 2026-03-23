import { useState, useEffect } from 'react';
import { getProductById } from '@/service/api/product-api';

export const useProductDetail = (id: string | undefined) => {
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      return;
    }
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err: any) {
        setError(err.response?.data?.message || '상품 상세 정보를 불러오지 못했습니다.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  return { product, isLoading, error };
};
