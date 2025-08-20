
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '@/app/survey/Survey.module.css';

const questions = [
  {
    question: '당신의 성별을 알려주세요.',
    options: ['남성', '여성', '그 외'],
    key: 'gender',
  },
  {
    question: '당신의 연령대를 알려주세요.',
    options: ['10대', '20대', '30대', '40대 이상'],
    key: 'age',
  },
  {
    question: '어떤 향기를 좋아하나요?',
    options: [
      { value: 'floral', description: '꽃 향기' },
      { value: 'fruity', description: '과일 향기' },
      { value: 'woody', description: '나무와 흙의 향기' },
      { value: 'spicy', description: '따뜻하고 자극적인 향신료 향기' },
      { value: 'citrus', description: '상큼한 감귤류 향기' },
      { value: 'musk', description: '부드럽고 관능적인 향기' },
      { value: 'powdery', description: '부드럽고 포근한 아기 파우더 같은 향기' },
    ],
    key: 'preferredScent',
  },
  {
    question: '향기를 가장 즐기는 순간은?',
    options: [
      '아침에 상쾌하게 시작할 때',
      '일할 때 집중이 필요할 때',
      '자기 전 이완할 때',
      '연인 또는 사람을 만날 때',
    ],
    key: 'enjoymentMoment',
  },
  {
    question: '피부타입을 알려주세요.',
    options: ['민감성', '건성', '지성', '복합성'],
    key: 'skinType',
  },
  {
    question: '특별히 피해야 할 성분이 있나요?',
    options: ['라벤더', '시나몬', '시트러스류', '기타 (직접 입력)', '없음'],
    key: 'avoidedIngredients',
    allowCustom: true,
  },
  {
    question: '향기를 맡을 때 불편했던 경험이 있다면 알려주세요.',
    options: ['두통', '피부트러블', '호흡 불편', '없음'],
    key: 'discomfortExperience',
  },
  {
    question: '평소 활동량은 어떤 편인가요?',
    options: ['매우 활동적', '보통', '주로 실내활동 위주'],
    key: 'activityLevel',
  },
  {
    question: '하루 중 가장 집중하고 싶은 시간대는 언제인가요?',
    options: ['아침', '점심', '저녁', '자기 전'],
    key: 'focusTime',
  },
  {
    question: '지금 당신에게 가장 필요한 향기 효과는 무엇인가요?',
    options: [
      '스트레스 완화',
      '활력/에너지 충전',
      '집중력 향상',
      '숙면 유도',
      '기분 전환',
    ],
    key: 'desiredEffect',
  },
];

const calculateRecommendation = (answers: Record<string, string>): string => {
    const scores: Record<string, number> = {
      floral: 0,
      fruity: 0,
      woody: 0,
      spicy: 0,
      citrus: 0,
      musk: 0,
      powdery: 0,
    };
  
    const preferred = answers.preferredScent;
    if (preferred && scores.hasOwnProperty(preferred)) {
      scores[preferred] += 10;
    }
  
    switch (answers.desiredEffect) {
      case '스트레스 완화':
        scores.woody += 2;
        scores.powdery += 2;
        break;
      case '활력/에너지 충전':
        scores.citrus += 2;
        scores.fruity += 2;
        break;
      case '집중력 향상':
        scores.woody += 2;
        scores.spicy += 1;
        break;
      case '숙면 유도':
        scores.powdery += 2;
        scores.floral += 1;
        break;
      case '기분 전환':
          scores.citrus += 2;
          scores.fruity += 1;
          break;
    }
  
    switch (answers.enjoymentMoment) {
      case '아침에 상쾌하게 시작할 때':
        scores.citrus += 2;
        break;
      case '자기 전 이완할 때':
        scores.powdery += 2;
        scores.woody += 1;
        break;
      case '연인 또는 사람을 만날 때':
        scores.floral += 2;
        scores.musk += 2;
        scores.fruity += 1;
        break;
    }
  
    let topScent = 'floral';
    let maxScore = 0;
    for (const scent in scores) {
      if (scores[scent] > maxScore) {
        maxScore = scores[scent];
        topScent = scent;
      }
    }
  
    return topScent;
  };

export default function SurveyForm() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [customAnswer, setCustomAnswer] = useState('');

  const handleAnswer = (answer: string) => {
    const currentKey = questions[currentQuestion].key;
    const newAnswers = { ...answers };

    if (answer === '기타 (직접 입력)') {
        newAnswers[currentKey] = customAnswer;
    } else {
        newAnswers[currentKey] = answer;
    }
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCustomAnswer('');
    } else {
      const finalAnswers = { ...newAnswers, [currentKey]: answer };
      const resultScent = calculateRecommendation(finalAnswers);
      router.push(`/survey/result?scent=${resultScent}`);
    }
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className={styles.surveyContainer}>
      <div className={styles.smokeEffect}></div>
      <div className={styles.contentWrapper}>
        <div className={styles.progressContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
        </div>
        <h2 className={styles.questionText}>
          {question.question}
        </h2>
        <div className={styles.optionsGrid}>
          {question.options.map((option, index) => {
            if (typeof option === 'string' && option === '기타 (직접 입력)') return null;

            const optionValue = typeof option === 'object' ? option.value : option;
            const optionDescription = typeof option === 'object' ? option.description : null;
            
            return (
              <button
                key={index}
                onClick={() => handleAnswer(optionValue)}
                className={styles.optionButton}
              >
                {optionValue}
                {optionDescription && <span className={styles.optionDescription}>{optionDescription}</span>}
              </button>
            );
          })}
        </div>
        {question.allowCustom && (
          <div className={styles.customInputWrapper}>
            <input
              type="text"
              placeholder="피해야 할 성분을 입력하세요..."
              value={customAnswer}
              className={styles.customInput}
              onChange={(e) => setCustomAnswer(e.target.value)}
            />
            <button
              onClick={() => handleAnswer('기타 (직접 입력)')}
              className={styles.nextButton}
              disabled={!customAnswer}
            >
              입력 완료 및 다음
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
