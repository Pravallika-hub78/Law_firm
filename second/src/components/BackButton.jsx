import React, { useState } from 'react';
import { commonStyles } from '../styles/commonStyles';

const BackButton = ({ href = '#dashboard' }) => {
  return (
    <a href={href} style={commonStyles.backButton}>
      Back
    </a>
  );
};

export default BackButton;