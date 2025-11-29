// import { surveySummary } from '../../../CONSTANTS/constants';
import css from '../Options.module.css';

const ResetBtn = ({ setOpinionSummary }) => {
  return (
    <li>
      <button
        type="button"
        className={css.btnOption}
        onClick={() =>
          setOpinionSummary({
            good: 0,
            neutral: 0,
            bad: 0,
          })
        }
      >
        Reset
      </button>
    </li>
  );
};
export default ResetBtn;
