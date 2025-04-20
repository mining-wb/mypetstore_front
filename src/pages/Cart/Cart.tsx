import React from 'react';
import './Cart.less'; // 可以稍后创建样式文件

const Cart: React.FC = () => {
  return (
    <div className="cart-container">
      <h1>我的购物车</h1>
      {/* 购物车内容将在这里显示 */}
      <p>购物车当前是空的。</p>
    </div>
  );
};

export default Cart; 