import React from 'react';
import Image from 'next/image';
import styles from './ProfileCard.module.css';

const ProfileCard: React.FC = () => {
  return (
    <div className={styles.card}>
      <Image
        src="https://picsum.photos/200"
        alt="Profile Picture"
        width={150}
        height={150}
      />
      <h2>Jacqueline</h2>
      <p>Age: 25</p>
      <p>A passionate developer learning Next.js.</p>
    </div>
  );
};

export default ProfileCard;