function detectFraud(transaction) {
  const fraudScore = calculateScore(transaction);
  return fraudScore > 50;
}
