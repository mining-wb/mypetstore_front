import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types/product';
import './index.less';

// 模拟数据
const mockCategories: Category[] = [
  {
    id: 'FISH',
    name: 'Fish',
    description: 'Saltwater, Freshwater'
  },
  {
    id: 'DOGS',
    name: 'Dogs',
    description: 'Various Breeds'
  },
  {
    id: 'CATS',
    name: 'Cats',
    description: 'Various Breeds, Exotic Breeds'
  },
  {
    id: 'REPTILES',
    name: 'Reptiles',
    description: 'Lizards, Turtles, Snakes'
  },
  {
    id: 'BIRDS',
    name: 'Birds',
    description: 'Exotic Varieties'
  }
];

const CategoryList: React.FC = () => {
  return (
    <div className="category-container">
      {/* 分类导航 */}
      <div className="category-links">
        {mockCategories.map((category, index) => (
          <React.Fragment key={category.id}>
            <Link to={`/products/${category.id.toLowerCase()}`}>{category.name}</Link>
            {index < mockCategories.length - 1 && <span>|</span>}
          </React.Fragment>
        ))}
      </div>

      {/* 分类列表 */}
      <div className="category-list">
        {mockCategories.map(category => (
          <div key={category.id} className="category-item">
            <h2>{category.name}</h2>
            <p>{category.description}</p>
            <Link to={`/products/${category.id.toLowerCase()}`}>查看商品</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList; 