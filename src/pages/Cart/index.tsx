import React, { useState } from 'react';
import { Card, Table, Button, InputNumber, Empty, List, Typography, message } from 'antd';
import { DeleteOutlined, LoadingOutlined } from '@ant-design/icons';
import { useCart } from '../../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './index.less';

const { Title, Text } = Typography;

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      message.warning('请先登录');
      navigate('/login');
      return;
    }
    if (cart.items.length === 0) {
      message.warning('购物车为空');
      return;
    }

    setCheckoutLoading(true);
    // 添加1秒的延迟效果
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCheckoutLoading(false);
    navigate('/order');
  };

  const columns = [
    {
      title: '商品',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '单价',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `¥${price.toFixed(2)}`,
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (_: any, record: any) => (
        <InputNumber
          min={1}
          max={99}
          value={record.quantity}
          onChange={(value) => updateQuantity(record.itemId, value || 1)}
        />
      ),
    },
    {
      title: '小计',
      key: 'total',
      render: (record: any) => `¥${(record.price * record.quantity).toFixed(2)}`,
    },
    {
      title: '操作',
      key: 'action',
      render: (record: any) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => removeFromCart(record.itemId)}
        >
          删除
        </Button>
      ),
    },
  ];

  return (
    <div className="cart-container">
      <Card title="购物车">
        {cart.items.length === 0 ? (
          <Empty description="购物车为空" />
        ) : (
          <>
            <Table
              columns={columns}
              dataSource={cart.items}
              rowKey="itemId"
              pagination={false}
            />
            <div className="cart-footer">
              <div className="total">
                总计: <span className="price">¥{cart.total.toFixed(2)}</span>
              </div>
              <Button
                type="primary"
                size="large"
                onClick={handleCheckout}
                disabled={!user || cart.items.length === 0 || checkoutLoading}
                loading={checkoutLoading}
                icon={checkoutLoading ? <LoadingOutlined /> : null}
              >
                {checkoutLoading ? '处理中...' : '结算'}
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default Cart; 