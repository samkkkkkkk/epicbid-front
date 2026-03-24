import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUsedProduct, type UsedProductRequest } from '@/service/api/product-api';

export const useCreateUsedProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UsedProductRequest>({
    isbn: '',
    title: '',
    author: '',
    publisher: '',
    conditionGrade: 'S',
    price: 0,
    stock: 1,
    saleType: 'USED',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // 추가 유효성 검사 로직 적용 (요구사항)
    if (formData.conditionGrade as string === 'NEW') {
      setError('중고 상품은 "NEW" 상태로 등록할 수 없습니다.');
      setIsLoading(false);
      return;
    }

    if (formData.price <= 0) {
      setError('희망 가격은 0원을 초과해야 합니다.');
      setIsLoading(false);
      return;
    }

    try {
      await createUsedProduct(formData);
      alert('중고 상품이 성공적으로 등록되었습니다.');
      navigate('/products?saleType=USED');
    } catch (err: any) {
      setError(err.response?.data?.message || '상품 등록에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    isLoading,
    error,
    handleChange,
    handleSubmit,
  };
};
