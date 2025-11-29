import css from './Options.module.css';
import ResetBtn from './ResetBtn/ResetBtn';

const Options = ({ btnOptions, setOpinionSummary, totalFeedback }) => {
  const updateFeedback = feedbackType => {
    setOpinionSummary(prev => ({
      ...prev,
      [feedbackType]: prev[feedbackType] + 1,
    }));
  };

  return (
    <ul className={css.btnContainer}>
      {Array.isArray(btnOptions) &&
        btnOptions.length > 0 &&
        btnOptions.map(btn => {
          return (
            <li key={btn}>
              <button
                type="button"
                className={css.btnOption}
                onClick={() => updateFeedback(btn)}
              >
                {btn}
              </button>
            </li>
          );
        })}
      {totalFeedback !== 0 && (
        <ResetBtn setOpinionSummary={setOpinionSummary} />
      )}
    </ul>
  );
};

export default Options;
