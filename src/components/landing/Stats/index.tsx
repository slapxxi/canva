// libraries
import type { FC } from 'react';
// config
import { STATS_LIST } from 'components/landing/Stats/config';
// static
import userImg from 'assets/images/avatar.png';

const Stats: FC = () => (
  <div className="stats">
    <div className="stats-container">
      <div className="stats-author">
        <img alt="User" className="stats-author-avatar" src={userImg} />
        <p className="stats-author-text">
          <strong className="stats-author-em">Кирилл Краснюк</strong>
          , эксперт в области микрофинансирования.
          Работает в финансовой сфере с 2007 года.
          Закончил Высшую школу экономики и финансовый университет при правительстве КЗ.
          В настоящее время является руководителем профильного комитета по PR и GR в СРО МиР.
        </p>
      </div>

      <div className="stats-info">
        <ul className="stats-info-list">
          {STATS_LIST.map((stat) => (
            <li key={stat.id} className="stats-info-list-item">
              <div>
                {stat.elem}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default Stats;
