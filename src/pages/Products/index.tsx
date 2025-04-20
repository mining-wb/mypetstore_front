import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Product, Category } from '../../types/product';
import { Table, Typography } from 'antd';
import './index.less';

const { Title } = Typography;

// 模拟产品数据
const mockProducts: { [key: string]: Product[] } = {
  'fish': [
    {
      id: 'FI-SW-01',
      categoryId: 'FISH',
      name: 'Angelfish',
      description: 'Salt Water fish from Australia'
    },
    {
      id: 'FI-SW-02',
      categoryId: 'FISH',
      name: 'Tiger Shark',
      description: 'Salt Water fish from Australia'
    },
    {
      id: 'FI-FW-01',
      categoryId: 'FISH',
      name: 'Koi',
      description: 'Fresh Water fish from Japan'
    },
    {
      id: 'FI-FW-02',
      categoryId: 'FISH',
      name: 'Goldfish',
      description: 'Fresh Water fish from China'
    }
  ],
  'dogs': [
    {
      id: 'K9-BD-01',
      categoryId: 'DOGS',
      name: 'Bulldog',
      description: 'Friendly dog from England'
    },
    {
      id: 'K9-PO-02',
      categoryId: 'DOGS',
      name: 'Poodle',
      description: 'Cute dog from France'
    },
    {
      id: 'K9-DL-01',
      categoryId: 'DOGS',
      name: 'Dalmation',
      description: 'Great dog for a Fire Station'
    },
    {
      id: 'K9-RT-01',
      categoryId: 'DOGS',
      name: 'Golden Retriever',
      description: 'Great family dog'
    },
    {
      id: 'K9-RT-02',
      categoryId: 'DOGS',
      name: 'Labrador Retriever',
      description: 'Great hunting dog'
    },
    {
      id: 'K9-CW-01',
      categoryId: 'DOGS',
      name: 'Chihuahua',
      description: 'Great companion dog'
    }
  ],
  'cats': [
    {
      id: 'FL-DSH-01',
      categoryId: 'CATS',
      name: 'Manx',
      description: 'Tailless cat from Isle of Man'
    },
    {
      id: 'FL-DLH-02',
      categoryId: 'CATS',
      name: 'Persian',
      description: 'Friendly cat from Persia'
    }
  ],
  'reptiles': [
    {
      id: 'RP-SN-01',
      categoryId: 'REPTILES',
      name: 'Rattlesnake',
      description: 'Venomous snake from America'
    },
    {
      id: 'RP-LI-02',
      categoryId: 'REPTILES',
      name: 'Iguana',
      description: 'Friendly green reptile from South America'
    }
  ],
  'birds': [
    {
      id: 'AV-CB-01',
      categoryId: 'BIRDS',
      name: 'Amazon Parrot',
      description: 'Colorful talking bird from the Amazon'
    },
    {
      id: 'AV-SB-02',
      categoryId: 'BIRDS',
      name: 'Finch',
      description: 'Musical bird from the tropics'
    }
  ]
};

// 模拟分类数据
const mockCategories: Category[] = [
  {
    id: 'FISH',
    name: 'Fish',
    description: '海水鱼、淡水鱼'
  },
  {
    id: 'DOGS',
    name: 'Dogs',
    description: '各种品种'
  },
  {
    id: 'CATS',
    name: 'Cats',
    description: '各种品种，包括异国品种'
  },
  {
    id: 'REPTILES',
    name: 'Reptiles',
    description: '蜥蜴、乌龟、蛇'
  },
  {
    id: 'BIRDS',
    name: 'Birds',
    description: '异国品种'
  }
];

const ProductList: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (categoryId) {
      const currentCategoryId = categoryId.toLowerCase();
      
      // 设置当前分类
      const foundCategory = mockCategories.find(
        cat => cat.id.toLowerCase() === currentCategoryId
      );
      setCategory(foundCategory || null);
      
      // 设置产品列表
      setProducts(mockProducts[currentCategoryId] || []);
    } else {
      // 如果没有指定分类，显示所有产品
      const allProducts = Object.values(mockProducts).flat();
      setProducts(allProducts);
    }
  }, [categoryId]);

  const columns = [
    {
      title: 'Product ID',
      dataIndex: 'id',
      key: 'id',
      render: (text: string, record: Product) => (
        <Link to={`/products/${record.id}/items`}>{text}</Link>
      ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
  ];

  return (
    <div className="product-container">
      {/* 分类导航 */}
      <div className="category-links">
        {mockCategories.map((cat, index) => (
          <React.Fragment key={cat.id}>
            <Link to={`/products/${cat.id.toLowerCase()}`}>{cat.name}</Link>
            {index < mockCategories.length - 1 && <span>|</span>}
          </React.Fragment>
        ))}
      </div>

      {/* 返回链接 */}
      <div className="back-link">
        <Link to="/category">Back to Categories</Link>
      </div>

      {/* 产品列表 */}
      <div className="product-list">
        {category && (
          <div className="banner">
            <img 
              src={`/images/banner_${category.id.toLowerCase()}.gif`} 
              alt={category.name} 
            />
            <h2>{category.name}</h2>
          </div>
        )}

        <Table
          columns={columns}
          dataSource={products}
          rowKey="id"
          loading={loading}
          pagination={false}
        />
      </div>
    </div>
  );
};

export default ProductList; 