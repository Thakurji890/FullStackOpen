const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercise, 0);
  return <p>Number of exercise {total}</p>;
};

export default Total;
