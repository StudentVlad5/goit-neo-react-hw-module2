import { useEffect, useState } from 'react';
import './App.css';
import Title from './components/Title/Title';
import {
  cafeName,
  titleDescription,
  btnOptions,
  surveySummary,
} from './CONSTANTS/constants';
import Options from './components/Options/Options';
import Feedback from './components/Feedback/Feedback';
import Notification from './components/Notification/Notification';
import Statistic from './components/Statistic/Statistic';
import { readFromLocalStorage, saveToLocalStorage } from './assets/helper';

function App() {
  const [opinionSummary, setOpinionSummary] = useState(
    readFromLocalStorage('data')
      ? JSON.parse(readFromLocalStorage('data'))
      : surveySummary
  );

  useEffect(() => {
    saveToLocalStorage(opinionSummary);
  }, [opinionSummary]);

  const totalFeedback = Object.values(opinionSummary).reduce(
    (acc, it) => acc + it,
    0
  );

  const handlePositiveParth = () => {
    if (
      totalFeedback !== 0 &&
      typeof totalFeedback === 'number' &&
      opinionSummary &&
      typeof opinionSummary?.good === 'number'
    )
      return Math.round((opinionSummary?.good / totalFeedback) * 100);
  };

  const positiveParth = handlePositiveParth();

  return (
    <>
      <Title cafeName={cafeName} titleDescription={titleDescription} />
      <Options
        btnOptions={btnOptions}
        setOpinionSummary={setOpinionSummary}
        totalFeedback={totalFeedback}
      />
      {totalFeedback ? (
        <Feedback opinionSummary={opinionSummary} />
      ) : (
        <Notification />
      )}
      <Statistic positiveParth={positiveParth} totalFeedback={totalFeedback} />
    </>
  );
}

export default App;
