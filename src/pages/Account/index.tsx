import React, { useEffect, useState } from 'react';
import { Card, Tabs, Form, Input, Button, message, Table, Typography, Tag } from 'antd';
import { useAuth } from '../../contexts/AuthContext';
import { mockGetUserOrders } from '../../mock/mockData';
import './index.less';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

interface Order {
  id: string;
  orderDate: string;
  totalPrice: number;
  status: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

const Account: React.FC = () => {
  const { user, updateUserInfo } = useAuth();
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        address1: user.address1,
        address2: user.address2,
        city: user.city,
        state: user.state,
        zip: user.zip,
        country: user.country
      });
    }
  }, [user, form]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user?.username) {
        setLoading(true);
        try {
          const userOrders = await mockGetUserOrders(user.username);
          setOrders(userOrders);
        } catch (error) {
          console.error('获取订单失败:', error);
        }
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const onFinish = async (values: any) => {
    try {
      const success = await updateUserInfo({ ...values, username: user?.username });
      if (success) {
        messageApi.success('个人信息更新成功！');
      }
    } catch (error) {
      console.error('Error updating user info:', error);
      messageApi.error('更新失败，请重试！');
    }
  };

  const onPasswordFinish = async (values: any) => {
    if (values.newPassword !== values.confirmPassword) {
      messageApi.error('两次输入的密码不一致！');
      return;
    }
    passwordForm.resetFields();
    messageApi.success('密码修改成功！');
  };

  const columns = [
    {
      title: '订单号',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '下单时间',
      dataIndex: 'orderDate',
      key: 'orderDate',
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: '订单总额',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      render: (price: number) => `¥${price.toFixed(2)}`,
    },
    {
      title: '订单状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          PENDING: { color: 'orange', text: '待处理' },
          PROCESSING: { color: 'blue', text: '处理中' },
          SHIPPED: { color: 'green', text: '已发货' },
          DELIVERED: { color: 'success', text: '已送达' },
          CANCELLED: { color: 'red', text: '已取消' },
        };
        const statusInfo = statusMap[status] || { color: 'default', text: status };
        return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>;
      },
    },
    {
      title: '商品数量',
      key: 'itemCount',
      render: (record: Order) => record.items.reduce((sum, item) => sum + item.quantity, 0),
    },
  ];

  return (
    <div className="account-page">
      {contextHolder}
      <Card>
        <Title level={2}>我的账户</Title>
        <Tabs defaultActiveKey="orders">
          <TabPane tab="我的订单" key="orders">
            <Table
              columns={columns}
              dataSource={orders}
              rowKey="id"
              loading={loading}
              pagination={{ pageSize: 10 }}
              expandable={{
                expandedRowRender: (record) => (
                  <div className="order-details">
                    <Title level={5}>订单详情</Title>
                    <Table
                      dataSource={record.items}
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
                          render: (item: any) => `¥${(item.price * item.quantity).toFixed(2)}`,
                        },
                      ]}
                      pagination={false}
                    />
                  </div>
                ),
              }}
            />
          </TabPane>
          <TabPane tab="个人信息" key="profile">
            <Form
              form={form}
              name="userInfo"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 16 }}
              onFinish={onFinish}
              autoComplete="off"
            >
              <Form.Item
                label="姓"
                name="firstName"
                rules={[{ required: true, message: '请输入姓！' }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="名"
                name="lastName"
                rules={[{ required: true, message: '请输入名！' }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="邮箱"
                name="email"
                rules={[
                  { required: true, message: '请输入邮箱！' },
                  { type: 'email', message: '请输入有效的邮箱地址！' }
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="电话"
                name="phone"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="地址1"
                name="address1"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="地址2"
                name="address2"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="城市"
                name="city"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="省份"
                name="state"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="邮编"
                name="zip"
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="国家"
                name="country"
              >
                <Input />
              </Form.Item>

              <Form.Item wrapperCol={{ offset: 4, span: 16 }}>
                <Button type="primary" htmlType="submit">
                  保存修改
                </Button>
              </Form.Item>
            </Form>
          </TabPane>
          <TabPane tab="修改密码" key="password">
            <Form
              form={passwordForm}
              name="password"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 16 }}
              onFinish={onPasswordFinish}
              autoComplete="off"
            >
              <Form.Item
                label="原密码"
                name="oldPassword"
                rules={[{ required: true, message: '请输入原密码！' }]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                label="新密码"
                name="newPassword"
                rules={[
                  { required: true, message: '请输入新密码！' },
                  { min: 6, message: '密码长度不能小于6位！' }
                ]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                label="确认密码"
                name="confirmPassword"
                rules={[
                  { required: true, message: '请确认新密码！' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPassword') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不一致！'));
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item wrapperCol={{ offset: 4, span: 16 }}>
                <Button type="primary" htmlType="submit">
                  修改密码
                </Button>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default Account; 