import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { mockRegister, mockUsers } from '../../mock/mockData';
import './index.less';

interface RegisterForm {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
  phone: string;
}

const Register: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  // 检查用户名是否存在
  const checkUsernameExists = async (username: string) => {
    return mockUsers.some(user => user.username === username);
  };

  // 用户名验证
  const validateUsername = async (_: any, value: string) => {
    if (!value) {
      return Promise.reject('请输入用户名!');
    }
    if (value.length < 3) {
      return Promise.reject('用户名至少3个字符!');
    }
    
    const exists = await checkUsernameExists(value);
    if (exists) {
      return Promise.reject('用户名已存在!');
    }
    
    return Promise.resolve();
  };

  // 提交注册表单
  const onFinish = async (values: RegisterForm) => {
    try {
      setLoading(true);
      
      // 从表单数据中提取需要的字段
      const { confirmPassword, ...registerData } = values;
      
      const user = await mockRegister({
        ...registerData,
        firstName: '',
        lastName: '',
        status: 'OK'
      });
      
      if (user) {
        message.success('注册成功!');
        // 跳转到登录页
        navigate('/login');
      } else {
        message.error('注册失败，请稍后重试');
      }
    } catch (error) {
      message.error('注册失败，请稍后重试');
      console.error('注册错误:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <div className="logo-wrapper">
          <Link to="/">
            <img src="/images/logo-topbar.gif" alt="JPetStore" />
            <span>JPetStore Demo</span>
          </Link>
        </div>
        
        <div className="register-form-container">
          <h2>用户注册</h2>
          
          <Form
            form={form}
            name="register"
            className="register-form"
            onFinish={onFinish}
            scrollToFirstError
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: '请输入用户名!' },
                { validator: validateUsername }
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="用户名"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: '请输入密码!' },
                { min: 6, message: '密码至少6个字符!' }
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="密码"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: '请确认密码!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject('两次输入的密码不一致!');
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="确认密码"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: '请输入邮箱!' },
                { type: 'email', message: '请输入有效的邮箱地址!' }
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="邮箱"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              rules={[
                { required: true, message: '请输入手机号!' },
                { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号!' }
              ]}
            >
              <Input
                prefix={<PhoneOutlined />}
                placeholder="手机号"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
              >
                注册
              </Button>
            </Form.Item>

            <div className="login-link">
              已有账号？<Link to="/login">立即登录</Link>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Register; 