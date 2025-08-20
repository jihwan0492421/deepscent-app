import Link from 'next/link';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.smokeEffect}></div>
      <main className={styles.heroSection}>
        <div className={styles.content}>
          <h1 className={styles.slogan}>나만을 위한 향, 딥센트에서 찾다</h1>
          <div className={styles.coreValueSection}>
            <p className={styles.description}>
              딥센트는 고객님의 취향, 건강 데이터를 분석하여 세상에 단 하나뿐인 맞춤형 향을 추천해드립니다. 
              더 이상 헤매지 마세요. 당신의 스토리가 담긴 향기를 지금 바로 만나보세요.
            </p>
          </div>
          <Link href="/survey" passHref>
            <button className={styles.ctaButton}>
              나만의 향기 찾기
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}