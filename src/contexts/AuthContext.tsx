import React, { createContext, useContext, useState, useEffect } from 'react';
import { message } from 'antd';
import { User, mockLogin, mockRegister, mockUpdateUserInfo } from '../mock/mockData';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (userData: User) => Promise<boolean>;
  logout: () => void;
  updateUserInfo: (userData: Partial<User>) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 从 localStorage 恢复用户会话
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      setLoading(true);
      const result = await mockLogin(username, password);
      if (result) {
        setUser(result);
        localStorage.setItem('user', JSON.stringify(result));
        message.success('登录成功！');
        return true;
      } else {
        message.error('用户名或密码错误！');
        return false;
      }
    } catch (error) {
      message.error('登录失败，请重试！');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: User) => {
    try {
      setLoading(true);
      const result = await mockRegister(userData);
      if (result) {
        setUser(result);
        localStorage.setItem('user', JSON.stringify(result));
        message.success('注册成功！');
        return true;
      } else {
        message.error('用户名已存在！');
        return false;
      }
    } catch (error) {
      message.error('注册失败，请重试！');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    message.success('已退出登录');
  };

  const updateUserInfo = async (userData: Partial<User>) => {
    try {
      if (!user) return false;
      setLoading(true);
      
      const result = await mockUpdateUserInfo(user.username, userData);
      if (result) {
        setUser(result);
        localStorage.setItem('user', JSON.stringify(result));
        message.success('个人信息更新成功！');
        return true;
      }
      message.error('更新失败，请重试！');
      return false;
    } catch (error) {
      message.error('更新失败，请重试！');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUserInfo
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 