import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PreventBack = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handlePopState = () => {
      // Replace this with whatever logic you want
      navigate(1); // Pushes user forward in history (cancels going back)
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  return null;
};

export default PreventBack;
