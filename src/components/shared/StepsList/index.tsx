// libraries
import { Children, type FC } from 'react';
// static
import ChevronDownFancy from 'assets/images/icon_chevron_down_fancy.svg?react';

type StepsListProps = {
  children: React.ReactNode;
};

const StepsList:FC<StepsListProps> = ({ children }) => {
  const childrenArray = Children.map(children, (child, index) => (
    // eslint-disable-next-line react/no-array-index-key
    <li key={index} className="steps-list-item">
      <div className="steps-list-marker-container">
        <span className="steps-list-marker">
          {index + 1}
        </span>
        <ChevronDownFancy className="steps-list-icon" />
      </div>
      {child}
    </li>
  ));

  return (
    <ol className="steps-list">
      {childrenArray}
    </ol>
  );
};

export default StepsList;
