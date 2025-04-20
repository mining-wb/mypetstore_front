import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AutoComplete, Badge, Dropdown, MenuProps } from 'antd';
import { ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { mockProducts } from '../../mock/mockData';
import './Header.less';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [searchOptions, setSearchOptions] = useState<{ value: string; label: string }[]>([]);

  const onSearch = (value: string) => {
    if (value.trim()) {
      navigate(`/search/${encodeURIComponent(value.trim())}`);
    }
  };

  const handleSearch = (value: string) => {
    if (!value) {
      setSearchOptions([]);
      return;
    }

    // 从 mock 数据中搜索匹配的商品
    const filteredProducts = mockProducts.filter(product =>
      product.name.toLowerCase().includes(value.toLowerCase()) ||
      product.description.toLowerCase().includes(value.toLowerCase())
    );

    // 转换为 AutoComplete 需要的格式
    const options = filteredProducts.map(product => ({
      value: product.name,
      label: (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>{product.name}</span>
          <span style={{ color: '#999' }}>¥{product.price}</span>
        </div>
      )
    }));

    setSearchOptions(options);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'account',
      label: <Link to="/account">我的账户</Link>
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      label: '退出登录',
      onClick: handleLogout
    }
  ];

  const cartItemCount = cart?.items.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <div className="header">
      <div className="left-section">
        <Link to="/home" className="logo"> 
          <img src="/images/logo-topbar.gif" alt="JPetStore" />
          <span className="demo-text">JPetStore Demo</span>
        </Link>
        
        <div className="search-container">
          <AutoComplete
            style={{ width: 200 }}
            options={searchOptions}
            onSearch={handleSearch}
            onSelect={onSearch}
            placeholder="搜索商品"
            allowClear
          />
        </div>
      </div>

      <div className="right-section">
        <div className="user-actions">
          {user ? (
            <>
              <Dropdown menu={{ items: menuItems }} placement="bottomRight">
                <span className="user-info" style={{ cursor: 'pointer', color: '#fff' }}>
                  <UserOutlined style={{ marginRight: 8 }} />
                  {user.username}
                </span>
              </Dropdown>
            </>
          ) : (
            <Link to="/login">登录</Link>
          )}
          <span>|</span>
          <Link to="/help">帮助</Link>
          <span>|</span> 
          <Link to="/cart" className="cart-icon">
            <Badge count={cartItemCount}> 
              <ShoppingCartOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />
            </Badge>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header; 