// libraries
import type { FC } from 'react';
// components
import IconButton from 'components/shared/IconButton';
// config
import { LATEST_NEWS_LIST } from 'components/landing/LatestNews/config';
// static
import IconArrowRightFancy from 'assets/images/icon_arrow_right_fancy.svg?react';

const LatestNews: FC = () => (
  <section className="news">
    <h2 className="news-title section-title">Самое важное</h2>

    <ul className="news-list">
      {LATEST_NEWS_LIST.map((item) => (
        <li key={item.id} className="news-card card">
          <a className="news-card-title" href="/">
            {item.title}
          </a>
          <time className="news-card-datetime" dateTime={item.datetime}>
            {item.datetime}
          </time>
        </li>
      ))}
    </ul>

    <div className="news-buttons">
      <IconButton icon={<IconArrowRightFancy />} size="sm">Блог</IconButton>
      <IconButton icon={<IconArrowRightFancy />} size="sm">Новости</IconButton>
    </div>
  </section>
);

export default LatestNews;
