import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Button, message } from 'antd';
import { Product, Item } from '../../types/product';
import { useCart } from '../../contexts/CartContext';
import './index.less';

// 模拟产品数据
const mockProducts: { [key: string]: Product } = {
  'FI-SW-01': {
    id: 'FI-SW-01',
    categoryId: 'FISH',
    name: 'Angelfish',
    description: 'Salt Water fish from Australia'
  },
  'FI-SW-02': {
    id: 'FI-SW-02',
    categoryId: 'FISH',
    name: 'Tiger Shark',
    description: 'Salt Water fish from Australia'
  },
  'FI-FW-01': {
    id: 'FI-FW-01',
    categoryId: 'FISH',
    name: 'Koi',
    description: 'Fresh Water fish from Japan'
  },
  'FI-FW-02': {
    id: 'FI-FW-02',
    categoryId: 'FISH',
    name: 'Goldfish',
    description: 'Fresh Water fish from China'
  },
  'K9-BD-01': {
    id: 'K9-BD-01',
    categoryId: 'DOGS',
    name: 'Bulldog',
    description: 'Friendly dog from England'
  },
  'K9-PO-02': {
    id: 'K9-PO-02',
    categoryId: 'DOGS',
    name: 'Poodle',
    description: 'Cute dog from France'
  },
  'K9-DL-01': {
    id: 'K9-DL-01',
    categoryId: 'DOGS',
    name: 'Dalmation',
    description: 'Great dog for a Fire Station'
  },
  'K9-RT-01': {
    id: 'K9-RT-01',
    categoryId: 'DOGS',
    name: 'Golden Retriever',
    description: 'Great family dog'
  },
  'K9-RT-02': {
    id: 'K9-RT-02',
    categoryId: 'DOGS',
    name: 'Labrador Retriever',
    description: 'Great hunting dog'
  },
  'K9-CW-01': {
    id: 'K9-CW-01',
    categoryId: 'DOGS',
    name: 'Chihuahua',
    description: 'Great companion dog'
  },
  'FL-DSH-01': {
    id: 'FL-DSH-01',
    categoryId: 'CATS',
    name: 'Manx',
    description: 'Tailless cat from Isle of Man'
  },
  'FL-DLH-02': {
    id: 'FL-DLH-02',
    categoryId: 'CATS',
    name: 'Persian',
    description: 'Friendly cat from Persia'
  },
  'RP-SN-01': {
    id: 'RP-SN-01',
    categoryId: 'REPTILES',
    name: 'Rattlesnake',
    description: 'Venomous snake from America'
  },
  'RP-LI-02': {
    id: 'RP-LI-02',
    categoryId: 'REPTILES',
    name: 'Iguana',
    description: 'Friendly green reptile from South America'
  },
  'AV-CB-01': {
    id: 'AV-CB-01',
    categoryId: 'BIRDS',
    name: 'Amazon Parrot',
    description: 'Colorful talking bird from the Amazon'
  },
  'AV-SB-02': {
    id: 'AV-SB-02',
    categoryId: 'BIRDS',
    name: 'Finch',
    description: 'Musical bird from the tropics'
  }
};

// 模拟商品数据
const mockItems: { [key: string]: Item[] } = {
  'FI-SW-01': [
    {
      id: 'EST-1',
      productId: 'FI-SW-01',
      listPrice: 16.50,
      unitCost: 10.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Large',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 10
    },
    {
      id: 'EST-2',
      productId: 'FI-SW-01',
      listPrice: 16.50,
      unitCost: 10.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Small',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    }
  ],
  'FI-SW-02': [
    {
      id: 'EST-3',
      productId: 'FI-SW-02',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Spotted Adult',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 8
    },
    {
      id: 'EST-4',
      productId: 'FI-SW-02',
      listPrice: 15.50,
      unitCost: 10.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Spotless Young',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 12
    }
  ],
  'K9-BD-01': [
    {
      id: 'EST-6',
      productId: 'K9-BD-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Male Adult',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 35
    },
    {
      id: 'EST-7',
      productId: 'K9-BD-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Female Puppy',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 23
    }
  ],
  'FL-DSH-01': [
    {
      id: 'EST-14',
      productId: 'FL-DSH-01',
      listPrice: 58.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Tailless',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    },
    {
      id: 'EST-15',
      productId: 'FL-DSH-01',
      listPrice: 23.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'With tail',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 25
    }
  ],
  'RP-SN-01': [
    {
      id: 'EST-11',
      productId: 'RP-SN-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Venomless',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 12
    },
    {
      id: 'EST-12',
      productId: 'RP-SN-01',
      listPrice: 38.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Rattleless',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 2
    }
  ],
  'AV-CB-01': [
    {
      id: 'EST-18',
      productId: 'AV-CB-01',
      listPrice: 193.50,
      unitCost: 92.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    }
  ],
  'AV-SB-02': [
    {
      id: 'EST-19',
      productId: 'AV-SB-02',
      listPrice: 15.50,
      unitCost: 9.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 20
    },
    {
      id: 'EST-20',
      productId: 'AV-SB-02',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    }
  ],
  'FI-FW-01': [
    {
      id: 'EST-5',
      productId: 'FI-FW-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Large Koi',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    },
    {
      id: 'EST-21',
      productId: 'FI-FW-01',
      listPrice: 15.50,
      unitCost: 10.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Small Koi',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 20
    }
  ],
  'FI-FW-02': [
    {
      id: 'EST-22',
      productId: 'FI-FW-02',
      listPrice: 5.50,
      unitCost: 2.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 25
    },
    {
      id: 'EST-23',
      productId: 'FI-FW-02',
      listPrice: 5.50,
      unitCost: 2.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 25
    }
  ],
  'K9-PO-02': [
    {
      id: 'EST-8',
      productId: 'K9-PO-02',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Male Puppy',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 12
    },
    {
      id: 'EST-24',
      productId: 'K9-PO-02',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Female Adult',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 18
    }
  ],
  'K9-DL-01': [
    {
      id: 'EST-9',
      productId: 'K9-DL-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Spotless Male Puppy',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 10
    },
    {
      id: 'EST-10',
      productId: 'K9-DL-01',
      listPrice: 18.50,
      unitCost: 12.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Spotted Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    }
  ],
  'K9-RT-01': [
    {
      id: 'EST-25',
      productId: 'K9-RT-01',
      listPrice: 155.50,
      unitCost: 90.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 12
    },
    {
      id: 'EST-26',
      productId: 'K9-RT-01',
      listPrice: 165.50,
      unitCost: 100.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 9
    }
  ],
  'K9-RT-02': [
    {
      id: 'EST-27',
      productId: 'K9-RT-02',
      listPrice: 135.50,
      unitCost: 100.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    },
    {
      id: 'EST-28',
      productId: 'K9-RT-02',
      listPrice: 145.49,
      unitCost: 100.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 18
    }
  ],
  'K9-CW-01': [
    {
      id: 'EST-29',
      productId: 'K9-CW-01',
      listPrice: 55.50,
      unitCost: 30.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 16
    },
    {
      id: 'EST-30',
      productId: 'K9-CW-01',
      listPrice: 65.50,
      unitCost: 40.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 14
    }
  ],
  'FL-DLH-02': [
    {
      id: 'EST-16',
      productId: 'FL-DLH-02',
      listPrice: 93.50,
      unitCost: 50.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Male',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 10
    },
    {
      id: 'EST-17',
      productId: 'FL-DLH-02',
      listPrice: 93.50,
      unitCost: 50.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Adult Female',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 15
    }
  ],
  'RP-LI-02': [
    {
      id: 'EST-13',
      productId: 'RP-LI-02',
      listPrice: 75.50,
      unitCost: 40.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Green Adult',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 8
    },
    {
      id: 'EST-31',
      productId: 'RP-LI-02',
      listPrice: 65.50,
      unitCost: 35.00,
      supplierId: 1,
      status: 'P',
      attribute1: 'Green Young',
      attribute2: '',
      attribute3: '',
      attribute4: '',
      attribute5: '',
      quantity: 12
    }
  ]
};

// 模拟分类ID
const mockCategoryMap: { [key: string]: string } = {
  'FI-SW-01': 'FISH',
  'FI-SW-02': 'FISH',
  'FI-FW-01': 'FISH',
  'FI-FW-02': 'FISH',
  'K9-BD-01': 'DOGS',
  'K9-PO-02': 'DOGS',
  'K9-DL-01': 'DOGS',
  'K9-RT-01': 'DOGS',
  'K9-RT-02': 'DOGS',
  'K9-CW-01': 'DOGS',
  'FL-DSH-01': 'CATS',
  'FL-DLH-02': 'CATS',
  'RP-SN-01': 'REPTILES',
  'RP-LI-02': 'REPTILES',
  'AV-CB-01': 'BIRDS',
  'AV-SB-02': 'BIRDS'
};

// 模拟分类名称映射
const mockCategoryNames: { [key: string]: string } = {
  'FISH': 'Fish',
  'DOGS': 'Dogs',
  'CATS': 'Cats',
  'REPTILES': 'Reptiles',
  'BIRDS': 'Birds'
};

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [categoryId, setCategoryId] = useState<string>('');
  const [categoryName, setCategoryName] = useState<string>('');
  const { addToCart } = useCart();

  useEffect(() => {
    if (productId && mockProducts[productId]) {
      setProduct(mockProducts[productId]);
      setItems(mockItems[productId] || []);
      
      // 设置分类ID
      const catId = mockCategoryMap[productId];
      setCategoryId(catId);
      setCategoryName(mockCategoryNames[catId] || '');
    }
  }, [productId]);

  const handleAddToCart = (item: Item) => {
    if (product) {
      addToCart({
        itemId: item.id,
        name: `${item.attribute1} ${product.name}`,
        price: item.listPrice,
        quantity: 1
      });
      message.success(`${item.attribute1} ${product.name} added to cart!`);
      navigate('/cart');  // 添加到购物车后导航到购物车页面
    }
  };

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="product-detail-container">
      {/* Category Navigation */}
      <div className="category-links">
        {Object.entries(mockCategoryNames).map(([id, name], index) => (
          <React.Fragment key={id}>
            <Link to={`/products/${id.toLowerCase()}`}>{name}</Link>
            {index < Object.keys(mockCategoryNames).length - 1 && <span>|</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Back Link */}
      <div className="back-link">
        {categoryId && (
          <Link to={`/products/${categoryId.toLowerCase()}`}>
            Back to {categoryName}
          </Link>
        )}
      </div>

      {/* Product Details */}
      <div className="product-detail">
        <div className="product-info">
          <div className="product-image">
            <img 
              src={`/images/${
                product.id === 'FI-SW-01' ? 'fish1.gif' :
                product.id === 'FI-SW-02' ? 'fish2.gif' :
                product.id === 'FI-FW-01' ? 'fish3.gif' :
                product.id === 'FI-FW-02' ? 'fish4.gif' :
                product.id === 'K9-BD-01' ? 'dog1.gif' :
                product.id === 'K9-PO-02' ? 'dog2.gif' :
                product.id === 'K9-DL-01' ? 'dog3.gif' :
                product.id === 'K9-RT-01' ? 'dog4.gif' :
                product.id === 'K9-RT-02' ? 'dog5.gif' :
                product.id === 'K9-CW-01' ? 'dog6.gif' :
                product.id === 'FL-DSH-01' ? 'cat1.gif' :
                product.id === 'FL-DLH-02' ? 'cat2.gif' :
                product.id === 'RP-SN-01' ? 'snake1.gif' :
                product.id === 'RP-LI-02' ? 'lizard1.gif' :
                product.id === 'AV-CB-01' ? 'bird1.gif' :
                product.id === 'AV-SB-02' ? 'bird2.gif' :
                'default.gif'
              }`} 
              alt={product.name}
            />
          </div>
          <div className="product-text">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
          </div>
        </div>

        {/* Item List */}
        <div className="items-list">
          <h3>Available Items</h3>
          <table>
            <thead>
              <tr>
                <th>Item ID</th>
                <th>Description</th>
                <th>List Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <Link to={`/items/${item.id}`}>{item.id}</Link>
                  </td>
                  <td>{item.attribute1}</td>
                  <td>${item.listPrice.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <Button 
                      type="primary"
                      onClick={() => handleAddToCart(item)}
                      disabled={item.quantity <= 0}
                    >
                      Add to Cart
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail; 