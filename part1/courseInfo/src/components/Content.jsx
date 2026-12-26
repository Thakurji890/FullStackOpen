import Part from "./Part.jsx";

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map((part) => (
        <Part key={part.name} name={part.name} exercise={part.exercise} />
      ))}
    </div>
  );
};

export default Content;
