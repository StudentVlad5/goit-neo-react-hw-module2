import css from './Feedback.module.css';
const Feedback = ({ opinionSummary }) => {
  const optionsKeys = Object.keys(opinionSummary);

  return (
    <ul className={css.feedbackContainer}>
      {optionsKeys &&
        optionsKeys.map(option => (
          <li key={option}>
            <span>{option + ': ' + opinionSummary[option]}</span>
          </li>
        ))}
    </ul>
  );
};
export default Feedback;
