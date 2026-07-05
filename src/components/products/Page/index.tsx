// components
import Footer from 'components/layout/Footer';
import Header from 'components/layout/Header';
import ProductsBanner from 'components/products/Banner';
import ProductsContent from 'components/products/Content';
import ProductsHeader from 'components/products/Header';

const ProductsPage = () => (
  <>
    <Header />

    <ProductsHeader />
    <ProductsBanner />
    <ProductsContent />

    <Footer />
  </>
);

export default ProductsPage;
