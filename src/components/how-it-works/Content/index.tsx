// components
import StepsList from 'components/shared/StepsList';
import { StepsListItem } from 'components/shared/StepsList/Item';
// config
import { HOW_IT_WORKS_CONTENT, HOW_IT_WORKS_STEPS } from 'components/how-it-works/Content/config';

const HowItWorksContent = () => (
  <div className="howitworks-content">
    <h2 className="howitworks-content-title">Как оформить заем онлайн?</h2>
    <div className="howitworks-content-text">
      {HOW_IT_WORKS_CONTENT.map((item) => (
        <p key={item.id}>{item.text}</p>
      ))}
    </div>

    <h2 className="howitworks-content-title">Три простых шага для получения денег</h2>
    <div className="card card-subdued howitworks-content-steps">
      <StepsList>
        {HOW_IT_WORKS_STEPS.map((step) => (
          <StepsListItem key={step.id}>
            <h3 className="howitworks-content-steps-title">{step.title}</h3>
            <div>
              {step.content}
            </div>
          </StepsListItem>
        ))}
      </StepsList>
      <a className="howitworks-content-steps-link" href="/">Получить деньги</a>
    </div>
  </div>
);

export default HowItWorksContent;
