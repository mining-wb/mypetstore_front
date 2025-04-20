import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Row, Col, Empty, Typography } from 'antd';
import { mockProducts, mockItems } from '../../mock/mockData';
import './index.less';

const { Title } = Typography;

interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  image?: string;
}

const SearchResults: React.FC = () => {
  const { keyword } = useParams<{ keyword: string }>();
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  useEffect(() => {
    if (keyword) {
      // 在本地数据中搜索
      const results = [...mockProducts, ...mockItems].filter(item => 
        item.name.toLowerCase().includes(keyword.toLowerCase()) ||
        item.description.toLowerCase().includes(keyword.toLowerCase()) ||
        item.id.toLowerCase().includes(keyword.toLowerCase())
      );
      setSearchResults(results);
    }
  }, [keyword]);

  if (!keyword) {
    return <Empty description="请输入搜索关键词" />;
  }

  return (
    <div className="search-results">
      <Title level={2}>搜索结果: {keyword}</Title>
      {searchResults.length === 0 ? (
        <Empty description="未找到相关商品" />
      ) : (
        <Row gutter={[16, 16]}>
          {searchResults.map(item => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
              <Link to={`/items/${item.id}`}>
                <Card
                  hoverable
                  cover={
                    <img
                      alt={item.name}
                      src={item.image || '/images/default-product.jpg'}
                      style={{ height: 200, objectFit: 'cover' }}
                    />
                  }
                >
                  <Card.Meta
                    title={item.name}
                    description={
                      <>
                        <p>{item.description}</p>
                        <p className="price">￥{item.price}</p>
                      </>
                    }
                  />
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default SearchResults; 