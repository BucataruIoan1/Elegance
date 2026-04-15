import { useCallback, useState } from 'react';

export const useDashboardSidebar = (initialCollapsed = false) => {
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((v) => !v);
  }, []);

  return { collapsed, setCollapsed, toggleCollapsed };
};

