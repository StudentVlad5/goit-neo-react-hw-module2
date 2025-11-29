import css from './Statistic.module.css';

const Statistic = ({ positiveParth, totalFeedback }) => {
  return (
    <ul className={css.statisticContainer}>
      <div>Total: {totalFeedback}</div>
      <div>Positive: {positiveParth} %</div>
    </ul>
  );
};

export default Statistic;
