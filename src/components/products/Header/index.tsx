// components
import PageHeader from 'components/shared/PageHeader';
// config
import { TEXT, TITLE } from 'components/products/Header/config';

const ProductsHeader = () => (
  <PageHeader className="products-header" size="lg" text={TEXT} title={TITLE} />
);

export default ProductsHeader;
