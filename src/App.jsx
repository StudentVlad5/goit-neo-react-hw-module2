import { useEffect, useState } from 'react';
import './App.css';
import Description from './components/Description/Description';
import { cafeName, titleDescription, btnOptions } from './CONSTANTS/constants';
import Options from './components/Options/Options';
import Feedback from './components/Feedback/Feedback';
import Notification from './components/Notification/Notification';
import Statistic from './components/Statistic/Statistic';
import { readFromLocalStorage, saveToLocalStorage } from './assets/helper';

function App() {
  const [opinionSummary, setOpinionSummary] = useState(() => {
    const savedData = readFromLocalStorage('data');
    return savedData ? JSON.parse(savedData) : { good: 0, neutral: 0, bad: 0 };
  });

  useEffect(() => {
    saveToLocalStorage(opinionSummary);
  }, [opinionSummary]);

  const totalFeedback = Object.values(opinionSummary).reduce(
    (acc, it) => acc + it,
    0
  );

  const updateFeedback = feedbackType => {
    setOpinionSummary(prev => ({
      ...prev,
      [feedbackType]: prev[feedbackType] + 1,
    }));
  };

  const resetFeedback = () => {
    setOpinionSummary({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const positiveParth = totalFeedback
    ? Math.round((opinionSummary.good / totalFeedback) * 100)
    : 0;

  return (
    <>
      <Description cafeName={cafeName} titleDescription={titleDescription} />

      <Options
        btnOptions={btnOptions}
        updateFeedback={updateFeedback}
        totalFeedback={totalFeedback}
        onReset={resetFeedback}
      />

      {totalFeedback > 0 ? (
        <Feedback opinionSummary={opinionSummary} />
      ) : (
        <Notification />
      )}

      <Statistic positiveParth={positiveParth} totalFeedback={totalFeedback} />
    </>
  );
}

export default App;
