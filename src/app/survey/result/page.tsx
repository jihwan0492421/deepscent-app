'use client';

import { useSearchParams } from 'next/navigation';
import styles from './Result.module.css';
import Link from 'next/link';
import { Suspense } from 'react';

type ScentType = 'floral' | 'fruity' | 'woody' | 'spicy' | 'citrus' | 'musk' | 'powdery';

const scentData = {
  floral: {
    name: '플로럴 (Floral)',
    description: '만개한 꽃다발을 품에 안은 듯, 다채롭고 로맨틱한 향입니다. 장미, 자스민, 라일락 등 다양한 꽃에서 영감을 받아 여성스럽고 우아한 분위기를 연출합니다.',
    image: '/images/floral.jpg', // Placeholder image path
  },
  fruity: {
    name: '프루티 (Fruity)',
    description: '잘 익은 과일의 달콤하고 상큼한 향이 특징입니다. 복숭아, 사과, 딸기 등이 어우러져 젊고 생동감 넘치는 에너지를 선사합니다.',
    image: '/images/fruity.jpg',
  },
  woody: {
    name: '우디 (Woody)',
    description: '고요한 숲속을 걷는 듯, 차분하고 깊이 있는 향입니다. 샌달우드, 시더우드와 같은 나무 향이 안정감을 주며 중성적이고 세련된 매력을 더합니다.',
    image: '/images/woody.jpg',
  },
  spicy: {
    name: '스파이시 (Spicy)',
    description: '따뜻하고 이국적인 느낌을 주는 개성 있는 향입니다. 시나몬, 클로브, 핑크 페퍼 등이 사용되어 신비롭고 매혹적인 인상을 남깁니다.',
    image: '/images/spicy.jpg',
  },
  citrus: {
    name: '시트러스 (Citrus)',
    description: '레몬, 오렌지, 베르가못처럼 상큼하고 청량한 향이 특징입니다. 햇살 가득한 지중해의 아침을 연상시키며, 기분 전환에 도움을 줍니다.',
    image: '/images/citrus.jpg',
  },
  musk: {
    name: '머스크 (Musk)',
    description: '살결처럼 부드럽고 포근하게 감싸주는 관능적인 향입니다. 깨끗하면서도 은은한 매력으로, 본연의 체취와 어우러져 자연스러운 분위기를 연출합니다.',
    image: '/images/musk.jpg',
  },
  powdery: {
    name: '파우더리 (Powdery)',
    description: '방금 샤워를 마친 듯, 보송보송하고 부드러운 비누 향을 닮았습니다. 아이리스, 바이올렛 등이 어우러져 깨끗하고 순수한 이미지를 만들어줍니다.',
    image: '/images/powdery.jpg',
  },
};

function SurveyResult() {
  const searchParams = useSearchParams();
  const scent = searchParams.get('scent') as ScentType | null;

  const result = scent && scentData[scent] ? scentData[scent] : null;

  return (
    <div className={styles.container}>
      <div className={styles.smokeEffect}></div>
      <main className={styles.main}>
        <h1 className={styles.title}>당신을 위한 향수 추천</h1>
        {result ? (
          <div className={styles.card}>
            <div className={styles.imagePlaceholder} style={{backgroundImage: `url(${result.image})`}}>
                <span className={styles.imageText}>향수 이미지</span>
            </div>
            <div className={styles.cardContent}>
                <h2 className={styles.scentName}>{result.name}</h2>
                <p className={styles.description}>{result.description}</p>
            </div>
          </div>
        ) : (
          <div className={styles.card}>
            <p className={styles.description}>
              추천된 향수 정보가 없습니다. 설문을 먼저 진행해주세요.
            </p>
          </div>
        )}
        <Link href="/survey" className={styles.retryButton}>
          설문 다시하기
        </Link>
      </main>
    </div>
  );
}


export default function SurveyResultPage() {
  return (
    <Suspense fallback={<div>결과를 불러오는 중...</div>}>
      <SurveyResult />
    </Suspense>
  );
}