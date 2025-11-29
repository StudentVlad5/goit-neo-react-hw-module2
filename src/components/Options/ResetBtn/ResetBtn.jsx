import { surveySummary } from '../../../CONSTANTS/constants';
import css from '../Options.module.css';

const ResetBtn = ({ setOpinionSummary }) => {
  return (
    <li>
      <button
        type="button"
        className={css.btnOption}
        onClick={() => setOpinionSummary(surveySummary)}
      >
        Reset
      </button>
    </li>
  );
};
export default ResetBtn;
