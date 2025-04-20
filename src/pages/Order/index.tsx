import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Row, Col, Typography, message, Table } from 'antd';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { mockCreateOrder } from '../../mock/mockData';
import './index.less';

const { Title, Text } = Typography;

const Order: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, clearCart } = useCart();
  const [order, setOrder] = useState<any>(null);
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    try {
      const orderData = {
        userId: user?.username,
        items: cart.items,
        totalPrice: cart.total,
        ...values,
        shipToFirstName: values.firstName,
        shipToLastName: values.lastName,
        billToFirstName: values.firstName,
        billToLastName: values.lastName,
        status: 'PENDING',
      };

      const newOrder = await mockCreateOrder(orderData);
      setOrder(newOrder);
      clearCart();
      message.success('订单创建成功！');
    } catch (error) {
      message.error('创建订单失败，请重试');
    }
  };

  if (order) {
    return (
      <div className="order-confirmation">
        <Card>
          <Title level={2}>订单确认</Title>
          <div className="order-info-section">
            <Title level={4}>订单基本信息</Title>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Text strong>订单号：</Text>
                <Text>{order.id}</Text>
              </Col>
              <Col span={12}>
                <Text strong>下单时间：</Text>
                <Text>{new Date(order.orderDate).toLocaleString()}</Text>
              </Col>
              <Col span={12}>
                <Text strong>订单状态：</Text>
                <Text>{order.status}</Text>
              </Col>
              <Col span={12}>
                <Text strong>订单总额：</Text>
                <Text className="price">¥{order.totalPrice.toFixed(2)}</Text>
              </Col>
            </Row>
          </div>

          <div className="order-info-section">
            <Title level={4}>用户信息</Title>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Text strong>用户名：</Text>
                <Text>{order.userId}</Text>
              </Col>
              <Col span={12}>
                <Text strong>邮箱：</Text>
                <Text>{order.email}</Text>
              </Col>
            </Row>
          </div>

          <div className="order-info-section">
            <Title level={4}>收货信息</Title>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Text strong>收货人：</Text>
                <Text>{order.shipToFirstName} {order.shipToLastName}</Text>
              </Col>
              <Col span={24}>
                <Text strong>收货地址：</Text>
                <Text>
                  {order.shipAddress1}
                  {order.shipAddress2 ? `, ${order.shipAddress2}` : ''}
                  , {order.shipCity}, {order.shipState}, {order.shipZip}, {order.shipCountry}
                </Text>
              </Col>
            </Row>
          </div>

          <div className="order-info-section">
            <Title level={4}>支付信息</Title>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Text strong>支付方式：</Text>
                <Text>{order.cardType}</Text>
              </Col>
              <Col span={12}>
                <Text strong>卡号：</Text>
                <Text>**** **** **** {order.creditCard.slice(-4)}</Text>
              </Col>
              <Col span={12}>
                <Text strong>有效期：</Text>
                <Text>{order.expiryDate}</Text>
              </Col>
            </Row>
          </div>

          <div className="order-info-section">
            <Title level={4}>商品清单</Title>
            <Table
              dataSource={order.items}
              columns={[
                {
                  title: '商品名称',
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
                },
                {
                  title: '小计',
                  key: 'total',
                  render: (record: any) => `¥${(record.price * record.quantity).toFixed(2)}`,
                },
              ]}
              pagination={false}
            />
          </div>

          <div className="order-actions">
            <Button type="primary" onClick={() => navigate('/home')}>
              返回首页
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="order-page">
      <Card>
        <Title level={2}>订单信息</Title>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            firstName: user?.firstName,
            lastName: user?.lastName,
            email: user?.email,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label="名字"
                rules={[{ required: true, message: '请输入名字' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                label="姓氏"
                rules={[{ required: true, message: '请输入姓氏' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="shipAddress1"
            label="收货地址"
            rules={[{ required: true, message: '请输入收货地址' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="shipAddress2"
            label="地址补充（可选）"
          >
            <Input />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="shipCity"
                label="城市"
                rules={[{ required: true, message: '请输入城市' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="shipState"
                label="州/省"
                rules={[{ required: true, message: '请输入州/省' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="shipZip"
                label="邮编"
                rules={[{ required: true, message: '请输入邮编' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="shipCountry"
                label="国家"
                rules={[{ required: true, message: '请输入国家' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="creditCard"
            label="信用卡号"
            rules={[{ required: true, message: '请输入信用卡号' }]}
          >
            <Input />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="expiryDate"
                label="有效期"
                rules={[{ required: true, message: '请输入有效期' }]}
              >
                <Input placeholder="MM/YY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="cardType"
                label="卡类型"
                rules={[{ required: true, message: '请输入卡类型' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              提交订单
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Order; 