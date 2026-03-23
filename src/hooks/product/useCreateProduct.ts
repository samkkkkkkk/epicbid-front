import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAdminProduct, type AdminProductRequest } from '@/service/api/product-api';

export const useCreateProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<AdminProductRequest>({
    isbn: '',
    title: '',
    author: '',
    publisher: '',
    conditionGrade: 'NEW',
    price: 0,
    stock: 1,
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

    try {
      await createAdminProduct(formData);
      alert('상품이 성공적으로 등록되었습니다.');
      navigate('/products');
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
