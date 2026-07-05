// libraries
import clsx from 'clsx';

type PageBannerProps = {
  src: string;
  className?: string;
};

const PageBanner: React.FC<PageBannerProps> = ({ src, className }) => (
  <div className={clsx('page-banner', className)}>
    <div className="page-banner-main">
      <img alt="" className="page-banner-main-img" src={src} />
    </div>
  </div>
);

export default PageBanner;
