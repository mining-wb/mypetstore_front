import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Button, message } from 'antd';
import { Product, Item } from '../../types/product';
import { useCart } from '../../contexts/CartContext';
import './index.less';

// 商品数据（简化版，实际应从ProductDetail复制完整数据）
const mockItems: { [key: string]: Item } = {
  'EST-1': {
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
  'EST-2': {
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
  },
  'EST-6': {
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
  'EST-7': {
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
  },
  'EST-11': {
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
  'EST-12': {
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
  },
  'EST-14': {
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
  'EST-15': {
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
  },
  'EST-18': {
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
  },
  'EST-19': {
    id: 'EST-19',
    productId: 'AV-SB-02',
    listPrice: 15.50,
    unitCost: 8.00,
    supplierId: 1,
    status: 'P',
    attribute1: 'Adult',
    attribute2: '',
    attribute3: '',
    attribute4: '',
    attribute5: '',
    quantity: 20
  },
  'EST-20': {
    id: 'EST-20',
    productId: 'AV-SB-02',
    listPrice: 12.50,
    unitCost: 6.00,
    supplierId: 1,
    status: 'P',
    attribute1: 'Baby',
    attribute2: '',
    attribute3: '',
    attribute4: '',
    attribute5: '',
    quantity: 30
  },
  'EST-3': {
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
  'EST-4': {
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
  },
  'EST-5': {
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
  'EST-21': {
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
  },
  'EST-22': {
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
  'EST-23': {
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
  },
  'EST-8': {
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
  'EST-24': {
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
  },
  'EST-9': {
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
  'EST-10': {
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
  },
  'EST-25': {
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
  'EST-26': {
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
  },
  'EST-27': {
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
  'EST-28': {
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
  },
  'EST-29': {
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
  'EST-30': {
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
  },
  'EST-16': {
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
  'EST-17': {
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
  },
  'EST-13': {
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
  'EST-31': {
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
};

// 产品数据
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

// 模拟分类名称映射
const mockCategoryNames: { [key: string]: string } = {
  'FISH': 'Fish',
  'DOGS': 'Dogs',
  'CATS': 'Cats',
  'REPTILES': 'Reptiles',
  'BIRDS': 'Birds'
};

const getProductImage = (productId: string) => {
  const categoryMap: { [key: string]: string } = {
    'FI-SW-01': 'fish',
    'K9-BD-01': 'dog',
    'FL-DSH-01': 'cat',
    'RP-SN-01': 'snake',
    'AV-CB-01': 'bird',
    'AV-SB-02': 'bird2'
  };
  
  const imageType = categoryMap[productId] || 'default';
  return `/src/images/${imageType}.jpg`;
};

const ItemDetail: React.FC = () => {
  const { itemId } = useParams<{ itemId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [item, setItem] = useState<Item | null>(null);
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (itemId) {
      const foundItem = mockItems[itemId];
      setItem(foundItem || null);
      
      if (foundItem) {
        const foundProduct = mockProducts[foundItem.productId];
        setProduct(foundProduct || null);
      }
    }
  }, [itemId]);

  const handleAddToCart = () => {
    if (item && product) {
      addToCart({
        itemId: item.id,
        name: product.name,
        price: item.listPrice,
        quantity: 1
      });
      message.success('Added to cart!');
      navigate('/cart');
    }
  };

  if (!item || !product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="item-detail-container">
      <div className="back-link">
        <Link to={`/products/${item.productId}/items`}>Return to {product.id}</Link>
      </div>

      <div className="item-info">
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
          className="product-image"
        />
        <h2>{item.id}</h2>
        <p>{item.attribute1} {product.name}</p>
        <p>{item.quantity} in stock.</p>
        <p>${item.listPrice.toFixed(2)}</p>
        <Button 
          type="primary"
          onClick={handleAddToCart}
          disabled={item.quantity <= 0}
          className="add-to-cart"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ItemDetail; 