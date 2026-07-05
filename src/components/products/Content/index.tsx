// libraries
import { useState } from 'react';
import { generatePath, Link } from 'react-router-dom';
// components
import Button from 'components/shared/Button';
import Tabs from 'components/shared/Tabs';
import TabsContent from 'components/shared/Tabs/Content';
import TabsList from 'components/shared/Tabs/List';
import TabsTrigger from 'components/shared/Tabs/Trigger';
// config
import { CATEGORIES, DEFAULT_CATEGORY } from 'components/products/Content/config';

const ProductsContent = () => {
  const [activeTab, setActiveTab] = useState(DEFAULT_CATEGORY);

  const handleChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <div className="products-content">
      <div className="products-content-container">
        <Tabs className="products-content-tabs" onChange={handleChange} value={activeTab}>
          <TabsList className="products-content-tabs-list">
            {CATEGORIES.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                <span>{category.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIES.map((category) => (
            <TabsContent key={category.id} className="products-content-tabs-content" value={category.id}>
              {category.items.map((item) => (
                <div className="card products-content-card">
                  <h3 className="products-content-card-title">Сумма</h3>
                  <div className="products-content-card-amount">{item.title}</div>
                  <hr className="products-content-card-hr" />
                  <p className="products-content-card-text">0% - 0,8% в день</p>
                  <Link className="products-content-card-link" to={generatePath(item.href, { id: item.id })}>
                    <Button className="products-content-card-button" size="xl" variant="secondary">Подробнее</Button>
                  </Link>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default ProductsContent;
