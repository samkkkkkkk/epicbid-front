import { useState } from 'react';
import { postBid } from '@/service/api/product-api';

export const useBid = (productId: number | string) => {
  const [bidAmount, setBidAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    const amount = Number(bidAmount);
    
    if (!amount || amount <= 0) {
      setError('올바른 입찰 금액을 입력하세요.');
      return;
    }

    setIsLoading(true);
    try {
      await postBid(productId, amount);
      setSuccessMsg('입찰에 성공했습니다!');
      setBidAmount('');
    } catch (err: any) {
      setError(err.response?.data?.message || '입찰에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return { bidAmount, setBidAmount, isLoading, error, successMsg, handleBidSubmit };
};
